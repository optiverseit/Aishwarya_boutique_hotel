import { RoomCategory } from '../types/hotel';
import { API_BASE_URL, blogsApi, categoriesApi } from './backendapi';
import { normalizeRoomCategory } from './roomsIntegration';

type RawRecord = Record<string, unknown>;

export interface BlogCategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface ApiBlogDestination {
  id: string;
  slug: string;
  name: string;
  nepaliName: string;
  distance: string;
  driveOrWalk: string;
  category: string;
  categoryId: string;
  categorySlug: string;
  image: string;
  description: string;
  detailedGuide: string;
  bestTimeToVisit: string;
  conciergeTips: string[];
  pairedRoomId: string;
  pairedRoom: RoomCategory | null;
  sortOrder: number;
  updatedAt?: string;
  createdAt?: string;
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

function parseInsiderTips(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const rawObjects = value.filter((item): item is RawRecord => Boolean(item && typeof item === 'object'));
  const sorted = [...rawObjects].sort(
    (a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)
  );
  const fromObjects = sorted
    .map((obj) => String(obj.tip ?? obj.title ?? obj.description ?? '').trim())
    .filter(Boolean);
  const fromStrings = value
    .filter((item): item is string => typeof item === 'string')
    .map((s) => s.trim())
    .filter(Boolean);
  return Array.from(new Set([...fromObjects, ...fromStrings]));
}

export function normalizeBlogDestination(raw: unknown): ApiBlogDestination | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as RawRecord;

  const name = String(r.title ?? r.name ?? '').trim();
  const slug = String(r.slug ?? r.id ?? '').trim();
  if (!name || !slug) return null;

  const status = r.status ? String(r.status).trim().toUpperCase() : 'ACTIVE';
  if (status && status !== 'ACTIVE') return null;

  const catObj =
    r.category && typeof r.category === 'object' ? (r.category as RawRecord) : undefined;
  const categoryId = String(r.category_id ?? catObj?.id ?? '').trim();
  const rawCategory = String(
    catObj?.name ?? (typeof r.category === 'string' ? r.category : '')
  ).trim();
  const category = rawCategory.toLowerCase() === 'scared' ? 'Sacred' : rawCategory;
  const rawCategorySlug = String(catObj?.slug ?? categoryId ?? category.toLowerCase()).trim();
  const categorySlug = rawCategorySlug.toLowerCase() === 'scared' ? 'sacred' : rawCategorySlug;

  const rawImage = r.image_url ?? r.image ?? '';
  const image = rawImage ? resolveAssetUrl(String(rawImage)) : '';

  const pairedRoom =
    r.paired_room && typeof r.paired_room === 'object'
      ? normalizeRoomCategory(r.paired_room)
      : null;

  return {
    id: String(r.id ?? slug),
    slug,
    name,
    nepaliName: String(r.title_ne ?? r.nepali_name ?? r.nepaliName ?? '').trim(),
    distance: String(r.distance_label ?? r.distance ?? '').trim(),
    driveOrWalk: String(r.travel_time_label ?? r.driveOrWalk ?? '').trim(),
    category,
    categoryId,
    categorySlug,
    image,
    description: String(r.short_description ?? r.summary ?? '').trim(),
    detailedGuide: String(r.description ?? r.detailedGuide ?? '').trim(),
    bestTimeToVisit: String(r.recommended_hours ?? r.bestTimeToVisit ?? '').trim(),
    conciergeTips: parseInsiderTips(r.insider_tips ?? r.conciergeTips),
    pairedRoomId: String(r.paired_room_id ?? pairedRoom?.id ?? '').trim(),
    pairedRoom,
    sortOrder: Number.isFinite(Number(r.sort_order)) ? Number(r.sort_order) : 0,
    updatedAt: r.updated_at ? String(r.updated_at).trim() : undefined,
    createdAt: r.created_at ? String(r.created_at).trim() : undefined,
  };
}

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.blogs)) return obj.blogs;
  }
  return [];
}

function extractItem(payload: unknown): unknown {
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) return obj.data;
    if (obj.blog && typeof obj.blog === 'object') return obj.blog;
  }
  return payload;
}

export async function fetchBlogCategories(): Promise<BlogCategoryOption[]> {
  try {
    const res = await categoriesApi.getByType<unknown>('BLOG');
    return extractList(res)
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const obj = item as RawRecord;
        const status = obj.status ? String(obj.status).toUpperCase() : 'ACTIVE';
        if (status && status !== 'ACTIVE') return null;
        const id = String(obj.id ?? '').trim();
        const rawName = String(obj.name ?? '').trim();
        const name = rawName.toLowerCase() === 'scared' ? 'Sacred' : rawName;
        const rawSlug = String(obj.slug ?? id).trim();
        const slug = rawSlug.toLowerCase() === 'scared' ? 'sacred' : rawSlug;
        if (!name || !slug) return null;
        return { id: id || slug, name, slug };
      })
      .filter((c): c is BlogCategoryOption => c !== null);
  } catch {
    return [];
  }
}

export async function fetchBlogsList(): Promise<{
  blogs: ApiBlogDestination[];
  error: boolean;
}> {
  try {
    const res = await blogsApi.index<unknown>();
    const blogs = extractList(res)
      .map(normalizeBlogDestination)
      .filter((b): b is ApiBlogDestination => b !== null)
      .sort((a, b) => {
        const aHasOrder = a.sortOrder > 0;
        const bHasOrder = b.sortOrder > 0;
        if (aHasOrder && bHasOrder && a.sortOrder !== b.sortOrder) {
          return a.sortOrder - b.sortOrder;
        }
        if (aHasOrder !== bHasOrder) return aHasOrder ? -1 : 1;
        const aTime = Date.parse(a.updatedAt || a.createdAt || '') || 0;
        const bTime = Date.parse(b.updatedAt || b.createdAt || '') || 0;
        if (bTime !== aTime) return bTime - aTime;
        return (Number(b.id) || 0) - (Number(a.id) || 0);
      });
    return { blogs, error: false };
  } catch {
    return { blogs: [], error: true };
  }
}

export async function fetchBlogDetail(slugOrId: string): Promise<{
  blog: ApiBlogDestination | null;
  error: boolean;
}> {
  try {
    const res = await blogsApi.show<unknown>(slugOrId);
    const blog = normalizeBlogDestination(extractItem(res));
    return { blog, error: blog === null };
  } catch {
    return { blog: null, error: true };
  }
}
