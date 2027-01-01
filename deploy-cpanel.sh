#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="$REPO_DIR/dist"

# Build on cPanel only if explicitly requested or if dist/ is missing
if [ "${BUILD_ON_CPANEL:-0}" = "1" ] || [ ! -f "$DIST_DIR/index.html" ]; then
  if command -v npm >/dev/null 2>&1; then
    echo "[cPanel Deploy] Installing dependencies and building Vite app..."
    cd "$REPO_DIR"
    npm ci --prefer-offline --no-audit || npm install --no-audit
    npm run build
  elif [ ! -f "$DIST_DIR/index.html" ]; then
    echo "[cPanel Deploy] ERROR: dist/index.html not found and npm is not available." >&2
    exit 1
  fi
fi

# Collect candidate cPanel document roots
CANDIDATES=()
if [ -n "${DEPLOY_TARGETS:-}" ]; then
  for p in $DEPLOY_TARGETS; do
    CANDIDATES+=("$p")
  done
else
  CANDIDATES+=(
    "$HOME/public_html"
    "$HOME/aishwaryaboutiquehotel.com"
    "$HOME/aishwaryaboutiquehotel.com.np"
    "$HOME/public_html/aishwaryaboutiquehotel.com"
    "$HOME/public_html/aishwaryaboutiquehotel.com.np"
    "$HOME/domains/aishwaryaboutiquehotel.com/public_html"
    "$HOME/domains/aishwaryaboutiquehotel.com.np/public_html"
  )
fi

# Filter existing directories and deduplicate by realpath
TARGETS=()
SEEN_REALPATHS=""
for dir in "${CANDIDATES[@]}"; do
  if [ -d "$dir" ]; then
    real="$(cd "$dir" && pwd -P)"
    case ":$SEEN_REALPATHS:" in
      *":$real:"*) ;;
      *)
        SEEN_REALPATHS="${SEEN_REALPATHS}:$real"
        TARGETS+=("$real")
        ;;
    esac
  fi
done

if [ "${#TARGETS[@]}" -eq 0 ]; then
  echo "[cPanel Deploy] ERROR: No target document root found under $HOME." >&2
  exit 1
fi

detect_domain_for_target() {
  local target_path="$1"
  case "$target_path" in
    *aishwaryaboutiquehotel.com.np*)
      echo "aishwaryaboutiquehotel.com.np"
      return
      ;;
    *aishwaryaboutiquehotel.com*)
      echo "aishwaryaboutiquehotel.com"
      return
      ;;
  esac

  if [ -r /etc/userdomains ] && [ -n "${USER:-}" ]; then
    local matched
    matched="$(grep -E ":[[:space:]]*${USER}$" /etc/userdomains 2>/dev/null | cut -d: -f1 | grep -E '^aishwaryaboutiquehotel\.com(\.np)?$' | head -n 1 || true)"
    if [ -n "$matched" ]; then
      echo "$matched"
      return
    fi
  fi

  echo "aishwaryaboutiquehotel.com"
}

sync_to_target() {
  local target="$1"
  local domain
  domain="$(detect_domain_for_target "$target")"

  echo "[cPanel Deploy] Deploying dist/ -> $target (primary domain hint: $domain)"

  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete \
      --exclude='.well-known' \
      --exclude='cgi-bin' \
      --exclude='error_log' \
      --exclude='.ftpquota' \
      "$DIST_DIR/" "$target/"
  else
    # Fallback when rsync is unavailable
    cp -Rf "$DIST_DIR/." "$target/"
  fi

  # Update static fallback files to match the detected domain for this document root
  # (Apache + robots.php/sitemap.php + index.html script also detect the request domain at runtime)
  if [ "$domain" != "aishwaryaboutiquehotel.com" ]; then
    for f in "$target/robots.txt" "$target/sitemap.xml" "$target/index.html"; do
      if [ -f "$f" ]; then
        sed -i.bak "s|https://aishwaryaboutiquehotel\.com|https://${domain}|g" "$f" && rm -f "${f}.bak"
      fi
    done
  fi
}

for target in "${TARGETS[@]}"; do
  sync_to_target "$target"
done

echo "[cPanel Deploy] Completed successfully for ${#TARGETS[@]} target(s)."
