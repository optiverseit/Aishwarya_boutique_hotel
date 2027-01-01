#!/usr/bin/env bash
set -euo pipefail

# Automatically pulls new commits from origin and triggers cPanel deployment (.cpanel.yml).
# Intended for a one-time cPanel Cron Job so every `git push` to GitHub deploys automatically.

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$REPO_DIR"

BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo main)"

git fetch origin "$BRANCH" --quiet

LOCAL_HASH="$(git rev-parse HEAD)"
REMOTE_HASH="$(git rev-parse "origin/$BRANCH")"

if [ "$LOCAL_HASH" = "$REMOTE_HASH" ]; then
  exit 0
fi

echo "[cPanel Auto-Sync] New commit detected ($LOCAL_HASH -> $REMOTE_HASH). Pulling and deploying..."

if command -v uapi >/dev/null 2>&1; then
  uapi VersionControl update repository_root="$REPO_DIR" >/dev/null
  uapi VersionControlDeployment create repository_root="$REPO_DIR" >/dev/null
else
  git pull --ff-only origin "$BRANCH"
  /bin/bash "$REPO_DIR/deploy-cpanel.sh"
fi

echo "[cPanel Auto-Sync] Deployed $REMOTE_HASH successfully."
