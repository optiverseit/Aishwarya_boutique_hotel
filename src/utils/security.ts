const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;
const HTML_TAG_CHARS = /[<>]/g;

/**
 * Strips angle brackets and control characters to prevent reflected/DOM injection.
 */
export function sanitizeText(value: string, maxLength = 300): string {
  return value
    .replace(CONTROL_CHARS, '')
    .replace(HTML_TAG_CHARS, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates standard guest email format safely without catastrophic backtracking.
 */
export function validateEmail(email: string): boolean {
  const cleaned = email.trim();
  if (cleaned.length < 5 || cleaned.length > 120) return false;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(cleaned);
}

/**
 * Validates phone numbers across Nepal (+977), India (+91), and international formats.
 */
export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

export function addDaysIsoDate(baseIso: string, days: number): string {
  const date = new Date(`${baseIso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return getTodayIsoDate();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().split('T')[0];
}

export function validateDateRange(
  checkIn: string,
  checkOut: string
): { valid: boolean; nights: number; error?: string } {
  const today = getTodayIsoDate();
  if (!checkIn || !checkOut) {
    return { valid: false, nights: 0, error: 'Please select both check-in and check-out dates.' };
  }
  const inDate = new Date(`${checkIn}T00:00:00`);
  const outDate = new Date(`${checkOut}T00:00:00`);
  const todayDate = new Date(`${today}T00:00:00`);

  if (Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime())) {
    return { valid: false, nights: 0, error: 'Invalid date format selected.' };
  }
  if (inDate < todayDate) {
    return { valid: false, nights: 0, error: 'Check-in date cannot be in the past.' };
  }
  const diffMs = outDate.getTime() - inDate.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  if (nights <= 0) {
    return { valid: false, nights: 0, error: 'Check-out must be at least 1 night after check-in.' };
  }
  if (nights > 60) {
    return { valid: false, nights: 0, error: 'For stays over 60 nights, please request a corporate long-stay quote.' };
  }
  return { valid: true, nights };
}

/**
 * Constructs a safe WhatsApp deep link using encodeURIComponent.
 */
export function buildSafeWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^\d]/g, '');
  const cleanMessage = sanitizeText(message, 1200);
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Builds a structured WhatsApp redirect URL with associated room, offer, experience, or Kathmandu details.
 */
export function buildQuickRequestWhatsAppUrl(
  phoneDigits: string,
  details: {
    type: 'Room' | 'Offer' | 'Experience' | 'Kathmandu';
    title: string;
    subtitle?: string;
    rateLabel?: string;
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    rooms?: number;
  }
): string {
  const lines = [
    'Namaste Aishwarya Boutique Hotel,',
    `Quick Request (${details.type}): ${details.title}`,
    details.subtitle ? `Details: ${details.subtitle}` : '',
    details.rateLabel ? `Rate: ${details.rateLabel}` : '',
    details.checkIn && details.checkOut
      ? `Dates: ${details.checkIn} to ${details.checkOut}`
      : '',
    details.adults !== undefined
      ? `Guests: ${details.adults} Adult(s)${details.children ? `, ${details.children} Child(ren)` : ''}${details.rooms ? ` • ${details.rooms} Room(s)` : ''}`
      : '',
  ].filter(Boolean);
  return buildSafeWhatsAppUrl(phoneDigits, lines.join('\n'));
}

/**
 * Generates an inquiry reference code for guest tracking without needing a backend DB.
 */
export function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const randomValues = new Uint32Array(5);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(randomValues);
    for (let i = 0; i < 5; i++) {
      suffix += chars[randomValues[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 5; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return `ABH-2026-${suffix}`;
}

let lastSubmissionTimestamp = 0;
const SUBMISSION_COOLDOWN_KEY = 'abh_last_inquiry_ts';

/**
 * Client-side flood guard preventing accidental double-submits or spam loops,
 * persisted across page reloads via sessionStorage.
 */
export function canSubmitInquiry(): { allowed: boolean; waitSeconds: number } {
  const now = Date.now();
  const cooldownMs = 5000;
  let lastTs = lastSubmissionTimestamp;

  try {
    const stored = Number(sessionStorage.getItem(SUBMISSION_COOLDOWN_KEY) || '0');
    if (Number.isFinite(stored) && stored > lastTs) {
      lastTs = stored;
    }
  } catch {
    // Ignore storage access errors
  }

  const elapsed = now - lastTs;
  if (elapsed < cooldownMs) {
    return { allowed: false, waitSeconds: Math.ceil((cooldownMs - elapsed) / 1000) };
  }

  lastSubmissionTimestamp = now;
  try {
    sessionStorage.setItem(SUBMISSION_COOLDOWN_KEY, String(now));
  } catch {
    // Ignore storage access errors
  }
  return { allowed: true, waitSeconds: 0 };
}
