import { API_BASE_URL, categoriesApi, experiencesApi } from './backendapi';

type RawRecord = Record<string, unknown>;

export interface ExperienceCategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface ApiExperience {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  duration: string;
  bestFor: string;
  image: string;
  summary: string;
  story: string;
  highlights: string[];
  tips: string[];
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

function parseItemTextList(value: unknown, keys: string[]): string[] {
  if (!Array.isArray(value)) return [];
  const items = value
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object') {
        const obj = item as RawRecord;
        for (const k of keys) {
          const v = obj[k];
          if (v !== undefined && v !== null && String(v).trim()) {
            return String(v).trim();
          }
        }
      }
      return '';
    })
    .filter(Boolean);
  return Array.from(new Set(items));
}

export function normalizeExperience(raw: unknown): ApiExperience | null {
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
  const categoryName = String(catObj?.name ?? (typeof r.category === 'string' ? r.category : '')).trim();
  const categorySlug = String(catObj?.slug ?? categoryId).trim();

  const rawImage = r.image_url ?? r.image ?? '';
  const image = rawImage ? resolveAssetUrl(String(rawImage)) : '';

  return {
    id: String(r.id ?? slug),
    slug,
    title,
    categoryId,
    categoryName,
    categorySlug,
    duration: r.timing_access ? String(r.timing_access).trim() : String(r.duration ?? '').trim(),
    bestFor: r.ideal_for ? String(r.ideal_for).trim() : String(r.bestFor ?? '').trim(),
    image,
    summary: r.short_description
      ? String(r.short_description).trim()
      : String(r.summary ?? '').trim(),
    story: r.description ? String(r.description).trim() : String(r.story ?? '').trim(),
    highlights: parseItemTextList(r.inclusions ?? r.highlights, ['title', 'name', 'label']),
    tips: parseItemTextList(r.tips, ['tip', 'title', 'description', 'name']),
  };
}

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.experiences)) return obj.experiences;
  }
  return [];
}

function extractItem(payload: unknown): unknown {
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) return obj.data;
    if (obj.experience && typeof obj.experience === 'object') return obj.experience;
  }
  return payload;
}

export async function fetchExperienceCategories(): Promise<ExperienceCategoryOption[]> {
  try {
    const res = await categoriesApi.getByType<unknown>('EXPERIENCE');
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
      .filter((c): c is ExperienceCategoryOption => c !== null);
  } catch {
    return [];
  }
}

export async function fetchExperiencesList(): Promise<{
  experiences: ApiExperience[];
  error: boolean;
}> {
  try {
    const res = await experiencesApi.index<unknown>();
    const experiences = extractList(res)
      .map(normalizeExperience)
      .filter((e): e is ApiExperience => e !== null);
    return { experiences, error: false };
  } catch {
    return { experiences: [], error: true };
  }
}

export async function fetchExperienceDetail(slugOrId: string): Promise<{
  experience: ApiExperience | null;
  error: boolean;
}> {
  try {
    const res = await experiencesApi.show<unknown>(slugOrId);
    const experience = normalizeExperience(extractItem(res));
    return { experience, error: experience === null };
  } catch {
    return { experience: null, error: true };
  }
}
