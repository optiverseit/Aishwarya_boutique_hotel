import { OfferPackage, RoomCategory } from '../types/hotel';
import { API_BASE_URL, offersApi } from './backendapi';
import { normalizeRoomCategory } from './roomsIntegration';

type RawRecord = Record<string, unknown>;

export interface OfferWithRoom {
  offer: OfferPackage;
  embeddedRoom: RoomCategory | null;
}

function resolveAssetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|data:|blob:|\/assets\/)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) {
    try {
      const origin = new URL(API_BASE_URL).origin;
      return `${origin}${trimmed}`;
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

function formatValidUntil(validTo: unknown): { label: string; isoDate?: string } {
  if (typeof validTo !== 'string' || !validTo.trim()) {
    return { label: '' };
  }
  const isoDate = validTo.trim().slice(0, 10);
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return { label: '' };
  }
  const formatted = parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return { label: `Valid till ${formatted}`, isoDate };
}

function formatPriceSuffix(priceType: unknown): string {
  const normalized = String(priceType ?? '').trim().toUpperCase();
  if (normalized === 'TOTAL_STAY' || normalized === 'TOTAL') return 'total stay';
  if (normalized === 'PER_STAY') return 'per stay';
  return 'per night';
}

function parsePerks(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const items = value
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object') {
        const obj = item as RawRecord;
        const text = obj.perk ?? obj.title ?? obj.name ?? obj.label;
        return text ? String(text).trim() : '';
      }
      return '';
    })
    .filter(Boolean);
  return Array.from(new Set(items));
}

function parseStayRhythms(value: unknown): OfferPackage['itineraryHighlights'] {
  if (!Array.isArray(value)) return [];
  const sorted = [...value].sort((a, b) => {
    const ao = a && typeof a === 'object' ? Number((a as RawRecord).sort_order ?? 0) : 0;
    const bo = b && typeof b === 'object' ? Number((b as RawRecord).sort_order ?? 0) : 0;
    return ao - bo;
  });

  return sorted
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as RawRecord;
      const step = String(obj.title ?? obj.step ?? '').trim();
      const detail = String(obj.description ?? obj.detail ?? '').trim();
      if (!step && !detail) return null;
      return { step, detail };
    })
    .filter((x): x is { step: string; detail: string } => x !== null);
}

export function normalizeOfferPackage(raw: unknown): OfferWithRoom | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as RawRecord;

  const title = String(r.title ?? r.name ?? '').trim();
  const slug = String(r.slug ?? r.id ?? '').trim();
  if (!title || !slug) return null;

  const status = r.status ? String(r.status).trim().toUpperCase() : 'ACTIVE';
  const { label: validUntil, isoDate: validUntilDate } = formatValidUntil(
    r.valid_to ?? r.validUntilDate
  );

  const rawPrice = Number(r.price ?? r.baseNpr ?? 0);
  const baseNpr = Number.isFinite(rawPrice) ? rawPrice : 0;

  const rawImage = r.image_url ?? r.image ?? '';
  const image = rawImage ? resolveAssetUrl(String(rawImage)) : '';

  const embeddedRoom = r.room ? normalizeRoomCategory(r.room) : null;

  const offer: OfferPackage = {
    id: String(r.id ?? slug),
    slug,
    title,
    offerType: String(r.category_badge ?? r.offerType ?? '').trim(),
    validUntil: validUntil || String(r.validUntil ?? '').trim(),
    validUntilDate,
    isAvailable: status === 'ACTIVE',
    badge: String(r.offer_badge ?? r.badge ?? '').trim(),
    targetAudience: r.ideal_for
      ? String(r.ideal_for).trim()
      : String(r.targetAudience ?? '').trim(),
    durationHint: r.duration_label
      ? String(r.duration_label).trim()
      : String(r.durationHint ?? '').trim(),
    baseNpr,
    priceSuffix: formatPriceSuffix(r.price_type ?? r.priceSuffix),
    summary: String(r.description ?? r.summary ?? '').trim(),
    perks: parsePerks(r.perks),
    itineraryHighlights: parseStayRhythms(r.stay_rhythms ?? r.itineraryHighlights),
    recommendedRoomId: String(r.room_id ?? embeddedRoom?.id ?? r.recommendedRoomId ?? '').trim(),
    image,
    purpose: 'all',
  };

  return { offer, embeddedRoom };
}

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.offers)) return obj.offers;
  }
  return [];
}

function extractItem(payload: unknown): unknown {
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) return obj.data;
    if (obj.offer && typeof obj.offer === 'object') return obj.offer;
  }
  return payload;
}

export async function fetchOffersList(): Promise<{ offers: OfferPackage[]; error: boolean }> {
  try {
    const res = await offersApi.index<unknown>();
    const offers = extractList(res)
      .map((item) => normalizeOfferPackage(item)?.offer ?? null)
      .filter((o): o is OfferPackage => o !== null);
    return { offers, error: false };
  } catch {
    return { offers: [], error: true };
  }
}

const VISITOR_SEED_KEY = 'abh_visitor_seed_v1';

function getVisitorSeed(): number {
  try {
    const existing = localStorage.getItem(VISITOR_SEED_KEY);
    if (existing) {
      const parsed = Number(existing);
      if (Number.isFinite(parsed)) return parsed;
    }
    const nextSeed = Math.floor(Math.random() * 1_000_000_000);
    localStorage.setItem(VISITOR_SEED_KEY, String(nextSeed));
    return nextSeed;
  } catch {
    return 424242;
  }
}

function deterministicHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967296;
}

/**
 * Selects up to `limit` (default 2) most appropriate other offers for the current offer,
 * using a persistent per-visitor seed so different visitors see varied recommendations
 * while keeping the selection stable across clicks/reloads for the same visitor.
 */
export function selectAppropriateOffers(
  candidates: OfferPackage[],
  currentOffer: OfferPackage,
  limit = 2
): OfferPackage[] {
  const others = candidates.filter(
    (o) => o.id !== currentOffer.id && o.slug !== currentOffer.slug
  );
  if (others.length <= limit) return others;

  const visitorSeed = getVisitorSeed();

  const scored = others.map((candidate) => {
    let score = 0;

    // Appropriateness signals: matching category/type, room pairing, completeness, price proximity
    if (
      currentOffer.offerType &&
      candidate.offerType &&
      currentOffer.offerType.toLowerCase() === candidate.offerType.toLowerCase()
    ) {
      score += 3;
    }
    if (
      currentOffer.recommendedRoomId &&
      candidate.recommendedRoomId &&
      currentOffer.recommendedRoomId === candidate.recommendedRoomId
    ) {
      score += 2;
    }
    if (candidate.image) score += 1.5;
    if (candidate.perks.length > 0) score += 1;
    if (candidate.summary.length > 40) score += 1;
    if (currentOffer.baseNpr > 0 && candidate.baseNpr > 0) {
      const ratio =
        Math.min(currentOffer.baseNpr, candidate.baseNpr) /
        Math.max(currentOffer.baseNpr, candidate.baseNpr);
      score += ratio * 2;
    }

    // Per-visitor deterministic variation (changes per person, stable across clicks)
    const visitorJitter = deterministicHash(
      `${visitorSeed}:${currentOffer.id}:${candidate.id}`
    ) * 4;

    return { candidate, totalScore: score + visitorJitter };
  });

  scored.sort((a, b) => b.totalScore - a.totalScore);
  return scored.slice(0, limit).map((item) => item.candidate);
}

export async function fetchOfferDetail(slugOrId: string): Promise<{
  offer: OfferPackage | null;
  embeddedRoom: RoomCategory | null;
  error: boolean;
}> {
  try {
    const res = await offersApi.show<unknown>(slugOrId);
    const normalized = normalizeOfferPackage(extractItem(res));
    if (!normalized) {
      return { offer: null, embeddedRoom: null, error: true };
    }
    return {
      offer: normalized.offer,
      embeddedRoom: normalized.embeddedRoom,
      error: false,
    };
  } catch {
    return { offer: null, embeddedRoom: null, error: true };
  }
}
