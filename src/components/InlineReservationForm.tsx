import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Copy,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  Currency,
  InquirySubmission,
  RoomCategory,
  SearchQuery,
  StayPurpose,
} from '../types/hotel';
import { HOTEL_BRAND, ROOM_CATEGORIES } from '../data/hotelData';
import { COUNTRY_DIAL_CODES } from '../data/countryCodes';
import {
  buildSafeWhatsAppUrl,
  canSubmitInquiry,
  generateReferenceCode,
  getTodayIsoDate,
  sanitizeText,
  validateDateRange,
  validateEmail,
  validatePhone,
} from '../utils/security';
import { convertNprToUsd, formatPriceFromNpr } from '../utils/currency';
import { conciergePreferencesApi } from '../api/backendapi';

interface InlineReservationFormProps {
  searchQuery: SearchQuery;
  selectedRoom: RoomCategory;
  initialNote?: string;
  currency: Currency;
  nprToUsdRate: number;
  surface?: 'light' | 'dark';
  layout?: 'sidebar' | 'full';
  variant?: 'booking' | 'contact';
  lockedCategoryLabel?: string;
  lockedCategoryTitle?: string;
}

export const InlineReservationForm: React.FC<InlineReservationFormProps> = ({
  searchQuery,
  selectedRoom,
  initialNote = '',
  currency,
  nprToUsdRate,
  surface = 'light',
  layout = 'sidebar',
  variant = 'booking',
  lockedCategoryLabel,
  lockedCategoryTitle,
}) => {
  const isContact = variant === 'contact';
  const [roomId, setRoomId] = useState(selectedRoom.id);
  const [checkIn, setCheckIn] = useState(searchQuery.checkIn);
  const [checkOut, setCheckOut] = useState(searchQuery.checkOut);
  const [adults, setAdults] = useState(searchQuery.adults);
  const [children, setChildren] = useState(searchQuery.children);
  const [rooms, setRooms] = useState(searchQuery.rooms);
  const [purpose, setPurpose] = useState<StayPurpose>(searchQuery.purpose);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [countryCode, setCountryCode] = useState('+977');
  const [phone, setPhone] = useState('');
  const [preferenceOptions, setPreferenceOptions] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<string[]>([]);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const prefsRef = useRef<HTMLDivElement>(null);
  const [specialNotes, setSpecialNotes] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'sent' | 'fallback' | null>(null);
  const [submitted, setSubmitted] = useState<InquirySubmission | null>(null);
  const [copied, setCopied] = useState(false);

  const HOTEL_BOOKING_EMAIL = 'amitkus012@gmail.com';

  useEffect(() => {
    let active = true;
    conciergePreferencesApi
      .index<{ data?: Array<{ title?: string; status?: string }> } | Array<{ title?: string; status?: string }>>()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        const titles = Array.from(
          new Set(
            list
              .filter((item) => !item?.status || String(item.status).toUpperCase() === 'ACTIVE')
              .map((item) => String(item?.title ?? '').trim())
              .filter(Boolean)
          )
        );
        setPreferenceOptions(titles);
      })
      .catch(() => {
        if (active) setPreferenceOptions([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (prefsRef.current && !prefsRef.current.contains(event.target as Node)) {
        setPrefsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    setRoomId(selectedRoom.id);
  }, [selectedRoom]);

  useEffect(() => {
    setCheckIn(searchQuery.checkIn);
    setCheckOut(searchQuery.checkOut);
    setAdults(searchQuery.adults);
    setChildren(searchQuery.children);
    setRooms(searchQuery.rooms);
    setPurpose(searchQuery.purpose);
  }, [searchQuery]);

  const activeRoom = ROOM_CATEGORIES.find((r) => r.id === roomId) ?? ROOM_CATEGORIES[0];
  const dateCheck = validateDateRange(checkIn, checkOut);
  const nights = dateCheck.valid ? dateCheck.nights : 1;
  const estTotalNpr = activeRoom.rateNpr * nights * rooms;
  const estTotalUsd = convertNprToUsd(estTotalNpr, nprToUsdRate);

  const isDark = surface === 'dark';
  const labelCls = isDark ? 'text-[#EADBC8]' : 'text-[#5E1622] font-medium';
  const inputCls = isDark
    ? 'bg-black/30 border-white/15 text-[#FAF5EE] focus:border-[#DFBA6E]'
    : 'bg-white border-[#5E1622]/20 text-[#2B1317] focus:border-[#5E1622]';

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (websiteTrap.trim().length > 0) {
      setErrorMsg('Submission could not be verified.');
      return;
    }

    const rateCheck = canSubmitInquiry();
    if (!rateCheck.allowed) {
      setErrorMsg(`Please wait ${rateCheck.waitSeconds}s before submitting another request.`);
      return;
    }

    const cleanName = sanitizeText(fullName, 80);
    const cleanEmail = sanitizeText(email, 120);
    const cleanSubject = sanitizeText(subject, 120);
    const cleanPhone = sanitizeText(phone, 20);
    const cleanNotes = sanitizeText(specialNotes, 500);

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!validateEmail(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(cleanPhone)) {
      setErrorMsg('Please enter a valid phone or WhatsApp number (7–15 digits).');
      return;
    }
    if (!dateCheck.valid) {
      setErrorMsg(dateCheck.error ?? 'Please choose valid check-in and check-out dates.');
      return;
    }

    const submission: InquirySubmission = {
      referenceCode: generateReferenceCode(),
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      countryCode,
      roomId: activeRoom.id,
      roomName: activeRoom.name,
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      rooms,
      purpose,
      preferences,
      specialNotes: cleanNotes,
      estimatedTotalUsd: estTotalUsd,
      estimatedTotalNpr: estTotalNpr,
      submittedAt: new Date().toLocaleString(),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${HOTEL_BOOKING_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: isContact
            ? `Inquiry (${submission.referenceCode})${cleanSubject ? `: ${cleanSubject}` : ''}`
            : `Booking Confirmation Request (${submission.referenceCode}): ${submission.roomName}`,
          _cc: submission.email,
          _template: 'table',
          _autoresponse: `Namaste ${submission.fullName}, thank you for your booking request (${submission.referenceCode}) at Aishwarya Boutique Hotel Pvt. Ltd., Pingalasthan, Gaushala, Kathmandu. Room: ${submission.roomName} (${submission.checkIn} to ${submission.checkOut}, ${submission.nights} night(s)). Our reservations desk will confirm your stay shortly.`,
          Reference: submission.referenceCode,
          ...(cleanSubject ? { Subject: cleanSubject } : {}),
          'Guest Name': submission.fullName,
          email: submission.email,
          'Phone / WhatsApp': `${submission.countryCode} ${submission.phone}`,
          'Room / Package': lockedCategoryTitle
            ? `${lockedCategoryTitle} (${submission.roomName})`
            : submission.roomName,
          'Check-In': submission.checkIn,
          'Check-Out': submission.checkOut,
          Nights: submission.nights,
          Rooms: submission.rooms,
          Guests: `${submission.adults} Adult(s), ${submission.children} Child(ren)`,
          'Estimated Total': `NPR ${submission.estimatedTotalNpr.toLocaleString()} ($${submission.estimatedTotalUsd} USD)`,
          Preferences: submission.preferences.length ? submission.preferences.join('; ') : 'None',
          'Special Requests': submission.specialNotes || 'None',
        }),
      });
      setEmailStatus(response.ok ? 'sent' : 'fallback');
    } catch {
      setEmailStatus('fallback');
    } finally {
      setIsSubmitting(false);
      setSubmitted(submission);
    }
  };

  const formatSummaryText = (s: InquirySubmission) =>
    [
      'Namaste Aishwarya Boutique Hotel Reservations,',
      `Ref: ${s.referenceCode}`,
      `Guest: ${s.fullName} (${s.countryCode} ${s.phone} | ${s.email})`,
      `Room: ${s.roomName} × ${s.rooms} room(s)`,
      `Stay: ${s.checkIn} to ${s.checkOut} (${s.nights} night(s))`,
      `Guests: ${s.adults} Adult(s), ${s.children} Child(ren)`,
      `Est. Direct Rate: $${s.estimatedTotalUsd} USD / NPR ${s.estimatedTotalNpr.toLocaleString()}`,
      s.preferences.length ? `Preferences: ${s.preferences.join('; ')}` : '',
      s.specialNotes ? `Notes: ${s.specialNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopyBrief = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(formatSummaryText(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="space-y-5">
        <div
          className={`rounded-2xl p-5 space-y-2 border ${
            isDark
              ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-100'
              : 'bg-emerald-50 border-emerald-600/30 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {emailStatus === 'sent' ? 'Booking Confirmation Sent' : 'Booking Request Ready'}
          </div>
          <div className="text-xs">
            Reference ID:{' '}
            <strong className="font-mono text-sm underline">{submitted.referenceCode}</strong>
          </div>
          <p className="text-xs opacity-85">
            {emailStatus === 'sent'
              ? `Sent to ${HOTEL_BOOKING_EMAIL} for confirmation, with a copy to ${submitted.email}.`
              : `Email ${HOTEL_BOOKING_EMAIL} (with a copy to ${submitted.email}) or send via WhatsApp below.`}
          </p>
        </div>

        <div className="rounded-2xl glass-maroon text-[#FAF5EE] p-5 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-[#EADBC8]/70">Guest</span>
            <span className="font-medium">{submitted.fullName}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#EADBC8]/70">Room</span>
            <span className="text-[#F2DFB0] font-medium">
              {submitted.roomName} × {submitted.rooms}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#EADBC8]/70">Dates</span>
            <span>
              {submitted.checkIn} → {submitted.checkOut} ({submitted.nights}N)
            </span>
          </div>
          <div className="flex justify-between gap-2 pt-2 border-t border-white/10">
            <span className="text-[#EADBC8]/70">Est. Direct Total</span>
            <span className="text-[#F2DFB0] font-bold">
              ${submitted.estimatedTotalUsd.toLocaleString()} / NPR{' '}
              {submitted.estimatedTotalNpr.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href={`mailto:${HOTEL_BOOKING_EMAIL}?cc=${encodeURIComponent(submitted.email)}&subject=${encodeURIComponent(
              `Booking Confirmation (${submitted.referenceCode}) - ${submitted.roomName}`
            )}&body=${encodeURIComponent(formatSummaryText(submitted))}`}
            className="w-full maroon-gold-btn py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            Send Copy via Email App
          </a>

          <a
            href={buildSafeWhatsAppUrl(HOTEL_BRAND.phoneDigits, formatSummaryText(submitted))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full gold-gradient-btn py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp ({HOTEL_BRAND.phoneDisplay})
          </a>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopyBrief}
              className={`py-2.5 rounded-xl border text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                isDark
                  ? 'border-[#DFBA6E]/35 text-[#FAF5EE]'
                  : 'border-[#5E1622]/30 text-[#5E1622] bg-white'
              }`}
            >
              <Copy className="w-4 h-4" />
              {copied ? 'Copied!' : 'Copy Brief'}
            </button>
            <a
              href={`tel:+${HOTEL_BRAND.phoneDigits}`}
              className={`py-2.5 rounded-xl border text-xs sm:text-sm inline-flex items-center justify-center gap-2 ${
                isDark
                  ? 'border-[#DFBA6E]/35 text-[#FAF5EE]'
                  : 'border-[#5E1622]/30 text-[#5E1622] bg-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              Call Front Desk
            </a>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className={`w-full py-2 text-xs font-medium hover:underline cursor-pointer ${
              isDark ? 'text-[#DFBA6E]' : 'text-[#7A1E2B]'
            }`}
          >
            ← Edit Inquiry Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={websiteTrap}
        onChange={(e) => setWebsiteTrap(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      {!isContact && (
        <div className="rounded-2xl glass-maroon text-[#FAF5EE] p-4 space-y-3">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#DFBA6E] mb-1">
              {lockedCategoryLabel || 'Room / Suite Category'}
            </label>
            {lockedCategoryTitle ? (
              <div className="w-full px-3.5 py-2.5 rounded-xl bg-[#24090F] border border-[#DFBA6E]/35 text-sm font-semibold text-[#F2DFB0]">
                {lockedCategoryTitle}
              </div>
            ) : (
              <select
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#24090F] border border-[#DFBA6E]/30 text-sm text-[#FAF5EE]"
              >
                {ROOM_CATEGORIES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} - {formatPriceFromNpr(r.rateNpr, currency, nprToUsdRate)}/night
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-[11px] uppercase tracking-wider text-[#DFBA6E] mb-1">
                Check-In
              </label>
              <input
                type="date"
                min={getTodayIsoDate()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full min-w-0 max-w-full appearance-none px-3 py-2 rounded-xl bg-[#24090F] border border-white/15 text-sm text-[#FAF5EE] [color-scheme:dark]"
              />
            </div>
            <div className="min-w-0">
              <label className="block text-[11px] uppercase tracking-wider text-[#DFBA6E] mb-1">
                Check-Out
              </label>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-w-0 max-w-full appearance-none px-3 py-2 rounded-xl bg-[#24090F] border border-white/15 text-sm text-[#FAF5EE] [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] uppercase text-[#DFBA6E] mb-1">Adults</label>
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full px-2.5 py-2 rounded-xl bg-[#24090F] border border-white/15 text-sm text-[#FAF5EE]"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#DFBA6E] mb-1">Children</label>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full px-2.5 py-2 rounded-xl bg-[#24090F] border border-white/15 text-sm text-[#FAF5EE]"
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#DFBA6E] mb-1">Rooms</label>
              <select
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full px-2.5 py-2 rounded-xl bg-[#24090F] border border-white/15 text-sm text-[#FAF5EE]"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-[#EADBC8]/85">
              {nights} Night{nights > 1 ? 's' : ''}, {rooms} Room{rooms > 1 ? 's' : ''}
            </span>
            <span className="font-bold text-[#F2DFB0]">
              Est. {currency === 'USD' ? `$${estTotalUsd.toLocaleString()} USD` : `NPR ${estTotalNpr.toLocaleString()}`}
            </span>
          </div>
        </div>
      )}

      <div
        className={`grid gap-3 ${
          layout === 'full' && preferenceOptions.length > 0
            ? 'grid-cols-1 md:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        <div>
          <label className={`block text-xs mb-1 ${labelCls}`}>Full Name *</label>
          <input
            type="text"
            required
            maxLength={80}
            placeholder="e.g., Aarav Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
          />
        </div>
        <div>
          <label className={`block text-xs mb-1 ${labelCls}`}>Email *</label>
          <input
            type="email"
            required
            maxLength={120}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
          />
        </div>
      </div>

      <div
        className={`grid gap-3 ${
          layout === 'full' && preferenceOptions.length > 0
            ? 'grid-cols-1 md:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        <div>
          <label className={`block text-xs mb-1 ${labelCls}`}>WhatsApp / Phone *</label>
          <div className="flex gap-1.5 min-w-0">
            <select
              aria-label="Country dial code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className={`w-24 sm:w-32 shrink-0 px-2 py-2.5 rounded-xl border text-xs ${inputCls}`}
            >
              {COUNTRY_DIAL_CODES.map((c) => (
                <option key={c.iso} value={c.code}>
                  {c.flag} {c.code} {c.name}
                </option>
              ))}
            </select>
            <input
              type="tel"
              required
              maxLength={20}
              placeholder="98XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`min-w-0 flex-1 px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
            />
          </div>
        </div>

        {preferenceOptions.length > 0 && (
          <div ref={prefsRef} className="relative">
            <label className={`block text-xs mb-1 ${labelCls}`}>
              Concierge Preferences
            </label>
            <button
              type="button"
              onClick={() => setPrefsOpen((prev) => !prev)}
              aria-expanded={prefsOpen}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 text-left cursor-pointer transition ${inputCls}`}
            >
              <span className="truncate">
                {preferences.length === 0
                  ? 'Select preferences (optional)...'
                  : preferences.length === 1
                  ? preferences[0]
                  : `${preferences.length} preferences selected`}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${prefsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {prefsOpen && (
              <div
                className={`absolute left-0 right-0 top-full mt-1.5 rounded-xl border shadow-xl p-2 space-y-1 z-30 max-h-[156px] overflow-y-auto ${
                  isDark
                    ? 'bg-[#24090F] border-[#DFBA6E]/35 text-[#FAF5EE]'
                    : 'bg-white border-[#C89B45]/45 text-[#2B1317]'
                }`}
              >
                {preferenceOptions.map((pref) => {
                  const checked = preferences.includes(pref);
                  return (
                    <label
                      key={pref}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs cursor-pointer transition ${
                        checked
                          ? isDark
                            ? 'bg-[#5E1622]/70 text-white font-medium'
                            : 'bg-[#5E1622]/10 text-[#5E1622] font-semibold'
                          : isDark
                          ? 'hover:bg-white/5 text-[#EADBC8]/85'
                          : 'hover:bg-[#FAF5EE] text-[#2B1317]/85'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePreference(pref)}
                        className="accent-[#5E1622]"
                      />
                      <span>{pref}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {isContact && (
        <div className="rounded-2xl bg-[#FAF5EE] border border-[#C89B45]/35 text-[#2B1317] p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="min-w-0">
              <label className="block text-xs font-medium text-[#5E1622] mb-1">
                Check-In
              </label>
              <input
                type="date"
                min={getTodayIsoDate()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full min-w-0 max-w-full appearance-none px-3 py-2.5 rounded-xl bg-white border border-[#5E1622]/20 text-sm text-[#2B1317] [color-scheme:light]"
              />
            </div>
            <div className="min-w-0">
              <label className="block text-xs font-medium text-[#5E1622] mb-1">
                Check-Out
              </label>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-w-0 max-w-full appearance-none px-3 py-2.5 rounded-xl bg-white border border-[#5E1622]/20 text-sm text-[#2B1317] [color-scheme:light]"
              />
            </div>
          </div>
        </div>
      )}

      {isContact && (
        <div>
          <label className={`block text-xs mb-1 ${labelCls}`}>Subject</label>
          <input
            type="text"
            maxLength={120}
            placeholder="e.g., Group stay, room inquiry, or airport pickup"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
          />
        </div>
      )}

      <div>
        <label className={`block text-xs mb-1 ${labelCls}`}>
          {isContact ? 'Description' : 'Flight Arrival / Special Requests'}
        </label>
        <textarea
          rows={4}
          maxLength={500}
          placeholder={
            initialNote ||
            (isContact
              ? 'Write your inquiry details, preferences, or special requests...'
              : 'Flight number, Darshan schedule, or extra bedding...')
          }
          value={specialNotes}
          onChange={(e) => setSpecialNotes(e.target.value)}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-600/15 border border-rose-500/40 text-xs text-rose-700 dark:text-rose-200 font-medium"
        >
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-3.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-60 ${
          isDark ? 'gold-gradient-btn' : 'maroon-gold-btn'
        }`}
      >
        {isSubmitting
          ? isContact
            ? 'Sending Inquiry...'
            : 'Sending Booking...'
          : isContact
          ? 'Send Inquiry'
          : 'Book'}
      </button>
    </form>
  );
};
