import { RoomCategory, SearchQuery, StayPurpose, WingOrientation } from '../types/hotel';
import { API_BASE_URL, categoriesApi, roomsApi } from './backendapi';

export interface RoomCategoryOption {
  id: string;
  name: string;
  slug: string;
}

type RawRecord = Record<string, unknown>;

const VALID_PURPOSES: StayPurpose[] = ['all', 'pilgrimage', 'airport', 'business', 'family'];
const VALID_CATEGORIES: RoomCategory['category'][] = ['Deluxe', 'Executive', 'Family', 'Suite'];
const VALID_ORIENTATIONS: WingOrientation[] = [
  'Quiet Courtyard',
  'City & Temple Horizon',
  'Corner Panoramic',
];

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

function parseStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    const items = value
      .map((item) => {
        if (typeof item === 'string') return item.trim();
        if (item && typeof item === 'object') {
          const obj = item as RawRecord;
          const text = obj.name ?? obj.title ?? obj.policy ?? obj.label;
          return text ? String(text).trim() : '';
        }
        return '';
      })
      .filter(Boolean);
    return Array.from(new Set(items));
  }

  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parseStringArray(parsed);
    } catch {
      return Array.from(
        new Set(
          value
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
    }
  }

  return [];
}

function parsePurposes(value: unknown): StayPurpose[] {
  const raw = parseStringArray(value);
  return raw
    .map((p) => p.toLowerCase() as StayPurpose)
    .filter((p) => VALID_PURPOSES.includes(p));
}

function parseImages(value: unknown, roomName: string): RoomCategory['images'] {
  if (!Array.isArray(value) || value.length === 0) return [];

  const sorted = [...value].sort((a, b) => {
    const ao = a && typeof a === 'object' ? Number((a as RawRecord).sort_order ?? 0) : 0;
    const bo = b && typeof b === 'object' ? Number((b as RawRecord).sort_order ?? 0) : 0;
    return ao - bo;
  });

  return sorted
    .map((item, idx) => {
      if (typeof item === 'string') {
        const url = resolveAssetUrl(item);
        return url ? { url, caption: `${roomName} - Photo ${idx + 1}` } : null;
      }
      if (item && typeof item === 'object') {
        const obj = item as RawRecord;
        const rawUrl = obj.url ?? obj.image_url ?? obj.image ?? obj.path;
        const url = rawUrl ? resolveAssetUrl(String(rawUrl)) : '';
        if (!url) return null;
        const rawCaption = obj.caption ?? obj.alt;
        const caption =
          rawCaption && String(rawCaption).trim()
            ? String(rawCaption).trim()
            : `${roomName} - Photo ${idx + 1}`;
        return { url, caption };
      }
      return null;
    })
    .filter((x): x is { url: string; caption: string } => x !== null);
}

function toNumber(value: unknown, fallback = 0): number {
  if (value === null || value === undefined || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeCategory(raw: unknown): RoomCategory['category'] {
  if (raw && typeof raw === 'object') {
    const obj = raw as RawRecord;
    return normalizeCategory(obj.name ?? obj.slug);
  }
  if (typeof raw === 'string') {
    const lower = raw.trim().toLowerCase();
    const match = VALID_CATEGORIES.find(
      (c) => lower === c.toLowerCase() || lower.includes(c.toLowerCase())
    );
    if (match) return match;
  }
  return 'Deluxe';
}

function normalizeOrientation(raw: unknown): WingOrientation {
  if (typeof raw === 'string') {
    const match = VALID_ORIENTATIONS.find(
      (o) => o.toLowerCase() === raw.trim().toLowerCase()
    );
    if (match) return match;
  }
  return 'Quiet Courtyard';
}

export function normalizeRoomCategory(raw: unknown): RoomCategory | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as RawRecord;

  const name = String(r.name ?? r.title ?? '').trim();
  const slug = String(r.slug ?? r.id ?? '').trim();
  if (!name || !slug) return null;

  const amenities = parseStringArray(r.amenities);
  const keyAmenitiesRaw = parseStringArray(r.keyAmenities ?? r.key_amenities);
  const keyAmenities = keyAmenitiesRaw.length > 0 ? keyAmenitiesRaw : amenities.slice(0, 4);

  const categoryObj =
    r.category && typeof r.category === 'object' ? (r.category as RawRecord) : undefined;
  const category = normalizeCategory(r.category ?? r.category_obj);
  const categoryId = String(r.category_id ?? categoryObj?.id ?? '').trim() || undefined;
  const categorySlug = String(categoryObj?.slug ?? '').trim() || undefined;
  const categoryName = String(categoryObj?.name ?? '').trim() || undefined;
  const rateNpr = toNumber(
    r.rateNpr ?? r.rate_npr ?? r.price_per_night_npr ?? r.price_npr ?? r.price,
    0
  );

  return {
    id: String(r.id ?? slug),
    slug,
    name,
    nepaliSubtitle: r.name_ne
      ? String(r.name_ne).trim()
      : String(r.nepaliSubtitle ?? r.nepali_subtitle ?? '').trim(),
    tagline: r.tagline
      ? String(r.tagline).trim()
      : String(r.short_tagline ?? '').trim(),
    category,
    categoryId,
    categorySlug,
    categoryName,
    roomCount: toNumber(r.roomCount ?? r.room_count ?? r.total_rooms ?? r.total_units ?? r.units, 0),
    sizeSqFt: toNumber(r.sizeSqFt ?? r.size_sqft, 0),
    sizeSqM: toNumber(r.sizeSqM ?? r.size_sqm ?? r.area_sqm, 0),
    maxAdults: toNumber(r.maxAdults ?? r.max_adults, 0),
    maxChildren: toNumber(r.maxChildren ?? r.max_children, 0),
    bedConfig: String(r.bedConfig ?? r.bed_config ?? r.bedding ?? '').trim(),
    orientation: r.orientation ? normalizeOrientation(r.orientation) : 'Quiet Courtyard',
    rateUsd: toNumber(r.rateUsd ?? r.rate_usd ?? r.price_usd, rateNpr > 0 ? Math.round(rateNpr / 135) : 0),
    rateNpr,
    bestFor: parsePurposes(r.bestFor ?? r.best_for ?? r.purposes),
    description: r.description ? String(r.description).trim() : '',
    architecturalStory: String(
      r.architecturalStory ?? r.architectural_story ?? r.architectural_note ?? ''
    ).trim(),
    highlights: parseStringArray(r.highlights ?? r.included_comforts),
    keyAmenities,
    amenities,
    policies: parseStringArray(r.policies ?? r.stay_policies),
    images: parseImages(r.images ?? r.gallery, name),
    featured: Boolean(r.featured),
  };
}

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.rooms)) return obj.rooms;
    if (obj.data && typeof obj.data === 'object') {
      const inner = obj.data as RawRecord;
      if (Array.isArray(inner.data)) return inner.data;
      if (Array.isArray(inner.rooms)) return inner.rooms;
    }
  }
  return [];
}

function extractItem(payload: unknown): unknown {
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) return obj.data;
    if (obj.room && typeof obj.room === 'object') return obj.room;
  }
  return payload;
}

export async function fetchRoomsList(): Promise<{ rooms: RoomCategory[]; error: boolean }> {
  try {
    const res = await roomsApi.index<unknown>();
    const normalized = extractList(res)
      .map(normalizeRoomCategory)
      .filter((r): r is RoomCategory => r !== null);
    return { rooms: normalized, error: false };
  } catch {
    return { rooms: [], error: true };
  }
}

export async function fetchAvailableRooms(
  query: SearchQuery
): Promise<RoomCategory[] | null> {
  try {
    const res = await roomsApi.available<unknown>({
      check_in: query.checkIn,
      check_out: query.checkOut,
      adults: query.adults,
      children: query.children,
      rooms: query.rooms,
      purpose: query.purpose === 'all' ? undefined : query.purpose,
    });
    return extractList(res)
      .map(normalizeRoomCategory)
      .filter((r): r is RoomCategory => r !== null);
  } catch {
    return null;
  }
}

export async function fetchRoomCategories(): Promise<RoomCategoryOption[]> {
  try {
    const res = await categoriesApi.getByType<unknown>('ROOM');
    return extractList(res)
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const obj = item as RawRecord;
        const status = obj.status ? String(obj.status).toUpperCase() : 'ACTIVE';
        if (status && status !== 'ACTIVE') return null;
        const id = String(obj.id ?? '').trim();
        const name = String(obj.name ?? '').trim();
        const slug = String(obj.slug ?? id).trim();
        if (!name || !slug) return null;
        return { id: id || slug, name, slug };
      })
      .filter((c): c is RoomCategoryOption => c !== null);
  } catch {
    return [];
  }
}

export async function fetchRoomDetail(slugOrId: string): Promise<{
  room: RoomCategory | null;
  error: boolean;
}> {
  try {
    const res = await roomsApi.show<unknown>(slugOrId);
    const normalized = normalizeRoomCategory(extractItem(res));
    return { room: normalized, error: normalized === null };
  } catch {
    return { room: null, error: true };
  }
}
