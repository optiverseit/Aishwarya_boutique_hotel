import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysIsoDate,
  buildSafeWhatsAppUrl,
  generateReferenceCode,
  getTodayIsoDate,
  sanitizeText,
  validateDateRange,
  validateEmail,
  validatePhone,
} from '../src/utils/security.ts';
import {
  convertNprToUsd,
  formatPriceFromNpr,
} from '../src/utils/currency.ts';

test('sanitizeText strips HTML tags, control chars, and enforces length', () => {
  assert.equal(sanitizeText('<script>alert(1)</script> Aarav   Sharma'), 'scriptalert(1)/script Aarav Sharma');
  assert.equal(sanitizeText('Hello\u0000World', 8), 'HelloWor');
});

test('validateEmail accepts valid emails and rejects malformed input', () => {
  assert.equal(validateEmail('guest@aishwaryahotel.com.np'), true);
  assert.equal(validateEmail('bad-email'), false);
  assert.equal(validateEmail('<xss>@test.com'), false);
});

test('validatePhone checks international digit bounds', () => {
  assert.equal(validatePhone('9851407219'), true);
  assert.equal(validatePhone('+977 985-1407219'), true);
  assert.equal(validatePhone('12345'), false);
});

test('validateDateRange enforces future dates and positive night count', () => {
  const today = getTodayIsoDate();
  const inDate = addDaysIsoDate(today, 1);
  const outDate = addDaysIsoDate(today, 4);
  const res = validateDateRange(inDate, outDate);
  assert.equal(res.valid, true);
  assert.equal(res.nights, 3);

  const sameDay = validateDateRange(inDate, inDate);
  assert.equal(sameDay.valid, false);
});

test('buildSafeWhatsAppUrl encodes text cleanly and strips non-digits', () => {
  const url = buildSafeWhatsAppUrl('+977 985-1407219', 'Namaste & Check-in <test>');
  assert.equal(url.startsWith('https://wa.me/9779851407219?text='), true);
  assert.equal(url.includes('%3C'), false);
});

test('generateReferenceCode matches ABH-2026-XXXXX pattern', () => {
  const code = generateReferenceCode();
  assert.match(code, /^ABH-2026-[A-Z0-9]{5}$/);
});

test('convertNprToUsd and formatPriceFromNpr convert accurately using live rate', () => {
  const rate = 0.006723;
  assert.equal(convertNprToUsd(6400, rate), 43);
  assert.equal(formatPriceFromNpr(6400, 'NPR', rate), 'NPR 6,400');
  assert.equal(formatPriceFromNpr(6400, 'USD', rate), '$43');
  assert.equal(formatPriceFromNpr(320, 'USD', rate), '$2.15');
});
