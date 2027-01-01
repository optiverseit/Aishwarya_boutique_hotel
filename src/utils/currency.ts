import type { Currency } from '../types/hotel';

// Verified baseline from open.er-api.com/v6/latest/NPR; replaced live in browser
export const DEFAULT_NPR_TO_USD = 0.006723;

const CACHE_KEY = 'abh_fx_npr_usd_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;
const CURRENCY_COOKIE_NAME = 'abh_currency';

/**
 * Reads selected currency from session cookie (persists across reloads until browser close).
 */
export function getCurrencySessionCookie(): Currency {
  if (typeof document === 'undefined') return 'NPR';
  try {
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${CURRENCY_COOKIE_NAME}=`));
    const value = match?.split('=')[1];
    return value === 'USD' ? 'USD' : 'NPR';
  } catch {
    return 'NPR';
  }
}

/**
 * Writes selected currency as a browser session cookie (omits Max-Age/Expires so
 * it persists until the browser closes or the user selects another currency).
 */
export function setCurrencySessionCookie(currency: Currency): void {
  if (typeof document === 'undefined') return;
  try {
    const secureFlag =
      typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${CURRENCY_COOKIE_NAME}=${currency}; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore restricted cookie environments
  }
}

export interface ExchangeRateResult {
  rate: number;
  isLive: boolean;
  updatedAt: string;
}

function isValidNprToUsd(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val > 0.003 && val < 0.02;
}

/**
 * Fetches realtime NPR -> USD exchange rate with session cache and dual-endpoint fallback.
 */
export async function fetchLiveNprToUsdRate(): Promise<ExchangeRateResult> {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { rate: number; ts: number; updatedAt: string };
      if (Date.now() - parsed.ts < CACHE_TTL_MS && isValidNprToUsd(parsed.rate)) {
        return { rate: parsed.rate, isLive: true, updatedAt: parsed.updatedAt || '' };
      }
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/NPR', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const data = (await res.json()) as {
        result?: string;
        rates?: { USD?: number };
        time_last_update_utc?: string;
      };
      const usdRate = data?.rates?.USD;
      if (isValidNprToUsd(usdRate)) {
        const updatedAt = data.time_last_update_utc ?? '';
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ rate: usdRate, ts: Date.now(), updatedAt })
          );
        } catch {
          // Ignore storage errors
        }
        return { rate: usdRate, isLive: true, updatedAt };
      }
    }
  } catch {
    // Try secondary CDN endpoint below
  }

  try {
    const res = await fetch(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/npr.json',
      { method: 'GET', headers: { Accept: 'application/json' } }
    );
    if (res.ok) {
      const data = (await res.json()) as { date?: string; npr?: { usd?: number } };
      const usdRate = data?.npr?.usd;
      if (isValidNprToUsd(usdRate)) {
        const updatedAt = data.date ?? '';
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ rate: usdRate, ts: Date.now(), updatedAt })
          );
        } catch {
          // Ignore storage errors
        }
        return { rate: usdRate, isLive: true, updatedAt };
      }
    }
  } catch {
    // Fall back to baseline rate below
  }

  return { rate: DEFAULT_NPR_TO_USD, isLive: false, updatedAt: '' };
}

export function convertNprToUsd(nprAmount: number, nprToUsdRate: number): number {
  const safeRate = isValidNprToUsd(nprToUsdRate) ? nprToUsdRate : DEFAULT_NPR_TO_USD;
  const raw = nprAmount * safeRate;
  return raw < 20 ? Math.round(raw * 100) / 100 : Math.round(raw);
}

export function formatPriceFromNpr(
  nprAmount: number,
  currency: Currency,
  nprToUsdRate: number
): string {
  if (currency === 'NPR') {
    return `NPR ${Math.round(nprAmount).toLocaleString()}`;
  }
  const usd = convertNprToUsd(nprAmount, nprToUsdRate);
  if (usd < 20 && usd % 1 !== 0) {
    return `$${usd.toFixed(2)}`;
  }
  return `$${usd.toLocaleString()}`;
}
