import { API_BASE_URL, categoriesApi, diningApi } from './backendapi';

type RawRecord = Record<string, unknown>;

export interface DiningCategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface ApiDiningMenuItem {
  id: string;
  name: string;
  tag: string;
  note: string;
  priceNpr: number;
  currency: string;
}

export interface ApiDiningVenue {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  categoryId: string;
  badge: string;
  categorySlug: string;
  summary: string;
  story: string;
  hours: string;
  seating: string;
  image: string;
  items: ApiDiningMenuItem[];
  dietaryNotes: string[];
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

function sortByOrder<T extends RawRecord>(items: T[]): T[] {
  return [...items].sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0));
}

function parseMenuItems(value: unknown): ApiDiningMenuItem[] {
  if (!Array.isArray(value)) return [];
  const rawObjects = value.filter((item): item is RawRecord => Boolean(item && typeof item === 'object'));
  return sortByOrder(rawObjects)
    .map((obj, idx) => {
      const name = String(obj.name ?? obj.title ?? '').trim();
      if (!name) return null;
      const rawPrice = Number(obj.price ?? obj.price_npr ?? obj.priceNpr ?? 0);
      return {
        id: String(obj.id ?? `${name}-${idx}`),
        name,
        tag: String(obj.badge ?? obj.tag ?? '').trim(),
        note: String(obj.description ?? obj.note ?? '').trim(),
        priceNpr: Number.isFinite(rawPrice) ? rawPrice : 0,
        currency: String(obj.currency ?? 'NPR').trim() || 'NPR',
      };
    })
    .filter((item): item is ApiDiningMenuItem => item !== null);
}

function parseDietaryNotes(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const rawObjects = value.filter((item): item is RawRecord => Boolean(item && typeof item === 'object'));
  const sorted = sortByOrder(rawObjects);
  const fromObjects = sorted
    .map((obj) => String(obj.note ?? obj.title ?? obj.description ?? '').trim())
    .filter(Boolean);
  const fromStrings = value
    .filter((item): item is string => typeof item === 'string')
    .map((s) => s.trim())
    .filter(Boolean);
  return Array.from(new Set([...fromObjects, ...fromStrings]));
}

export function normalizeDiningVenue(raw: unknown): ApiDiningVenue | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as RawRecord;

  const title = String(r.title ?? r.name ?? '').trim();
  const slug = String(r.slug ?? r.id ?? '').trim();
  if (!title || !slug) return null;

  const status = r.status ? String(r.status).trim().toUpperCase() : 'ACTIVE';
  if (status && status !== 'ACTIVE') return null;

  const catObj =
    r.category && typeof r.category === 'object' ? (r.category as RawRecord) : undefined;
  const categoryId = String(r.category_id ?? catObj?.id ?? '').trim();
  const badge = String(
    catObj?.name ?? (typeof r.category === 'string' ? r.category : r.badge ?? '')
  ).trim();
  const categorySlug = String(catObj?.slug ?? categoryId).trim();

  const rawImage = r.image_url ?? r.image ?? '';
  const image = rawImage ? resolveAssetUrl(String(rawImage)) : '';

  return {
    id: String(r.id ?? slug),
    slug,
    title,
    subtitle: String(r.subtitle ?? '').trim(),
    categoryId,
    badge,
    categorySlug,
    summary: r.short_description
      ? String(r.short_description).trim()
      : String(r.summary ?? '').trim(),
    story: r.description ? String(r.description).trim() : String(r.story ?? '').trim(),
    hours: r.service_hours ? String(r.service_hours).trim() : String(r.hours ?? '').trim(),
    seating: r.seating_location ? String(r.seating_location).trim() : String(r.seating ?? '').trim(),
    image,
    items: parseMenuItems(r.menu_items ?? r.items),
    dietaryNotes: parseDietaryNotes(r.dietary_notes ?? r.dietaryNotes),
  };
}

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.dining)) return obj.dining;
    if (Array.isArray(obj.venues)) return obj.venues;
  }
  return [];
}

function extractItem(payload: unknown): unknown {
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) return obj.data;
    if (obj.dining && typeof obj.dining === 'object') return obj.dining;
  }
  return payload;
}

export async function fetchDiningCategories(): Promise<DiningCategoryOption[]> {
  try {
    const res = await categoriesApi.getByType<unknown>('DINING');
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
      .filter((c): c is DiningCategoryOption => c !== null);
  } catch {
    return [];
  }
}

export async function fetchDiningList(): Promise<{
  venues: ApiDiningVenue[];
  error: boolean;
}> {
  try {
    const res = await diningApi.index<unknown>();
    const venues = extractList(res)
      .map(normalizeDiningVenue)
      .filter((v): v is ApiDiningVenue => v !== null);
    return { venues, error: false };
  } catch {
    return { venues: [], error: true };
  }
}

export async function fetchDiningDetail(slugOrId: string): Promise<{
  venue: ApiDiningVenue | null;
  error: boolean;
}> {
  try {
    const res = await diningApi.show<unknown>(slugOrId);
    const venue = normalizeDiningVenue(extractItem(res));
    return { venue, error: venue === null };
  } catch {
    return { venue: null, error: true };
  }
}
