import { API_BASE_URL, categoriesApi, galleriesApi } from './backendapi';

type RawRecord = Record<string, unknown>;

export interface GalleryCategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface ApiGalleryImage {
  id: string;
  galleryId: string;
  imageUrl: string;
  caption: string;
  sortOrder: number;
}

export interface ApiGalleryItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  category: string;
  categoryId: string;
  categorySlug: string;
  images: ApiGalleryImage[];
  coverImage: string;
  sortOrder: number;
  updatedAt?: string;
  createdAt?: string;
}

function resolveAssetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/(?!f_auto|q_auto|w_)/i.test(trimmed)) {
    return trimmed.replace(
      /\/image\/upload\//i,
      '/image/upload/f_auto,q_auto,w_1600/'
    );
  }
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

function extractList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    const obj = payload as RawRecord;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.galleries)) return obj.galleries;
  }
  return [];
}

function normalizeImages(value: unknown, fallbackGalleryId: string): ApiGalleryImage[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is RawRecord => Boolean(item && typeof item === 'object'))
    .map((img, idx) => {
      const imageUrl = resolveAssetUrl(String(img.image_url ?? img.url ?? img.image ?? ''));
      if (!imageUrl) return null;
      return {
        id: String(img.id ?? `${fallbackGalleryId}-${idx}`),
        galleryId: String(img.gallery_id ?? fallbackGalleryId),
        imageUrl,
        caption: img.caption ? String(img.caption).trim() : '',
        sortOrder: Number.isFinite(Number(img.sort_order)) ? Number(img.sort_order) : idx,
      };
    })
    .filter((img): img is ApiGalleryImage => img !== null)
    .sort((a, b) => {
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });
}

export function normalizeGalleryItem(raw: unknown): ApiGalleryItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as RawRecord;

  const status = r.status ? String(r.status).trim().toUpperCase() : 'ACTIVE';
  if (status && status !== 'ACTIVE') return null;

  const id = String(r.id ?? r.slug ?? '').trim();
  const title = String(r.title ?? r.name ?? '').trim();
  const slug = String(r.slug ?? id).trim();
  if (!id || !title) return null;

  const catObj =
    r.category && typeof r.category === 'object' ? (r.category as RawRecord) : undefined;
  const catStatus = catObj?.status ? String(catObj.status).trim().toUpperCase() : 'ACTIVE';
  if (catObj && catStatus && catStatus !== 'ACTIVE') return null;

  const categoryId = String(r.category_id ?? catObj?.id ?? '').trim();
  const category = String(
    catObj?.name ?? (typeof r.category === 'string' ? r.category : 'Gallery')
  ).trim();
  const categorySlug = String(catObj?.slug ?? categoryId ?? category.toLowerCase()).trim();

  const images = normalizeImages(r.images, id);
  const fallbackImage = r.image_url ?? r.image ?? '';
  if (images.length === 0 && fallbackImage) {
    const resolved = resolveAssetUrl(String(fallbackImage));
    if (resolved) {
      images.push({
        id: `${id}-0`,
        galleryId: id,
        imageUrl: resolved,
        caption: '',
        sortOrder: 0,
      });
    }
  }

  if (images.length === 0) return null;

  return {
    id,
    slug,
    title,
    subtitle: r.subtitle ? String(r.subtitle).trim() : '',
    shortDescription: r.short_description ? String(r.short_description).trim() : '',
    description: r.description ? String(r.description).trim() : '',
    category: category || 'Gallery',
    categoryId,
    categorySlug,
    images,
    coverImage: images[0].imageUrl,
    sortOrder: Number.isFinite(Number(r.sort_order)) ? Number(r.sort_order) : 0,
    updatedAt: r.updated_at ? String(r.updated_at).trim() : undefined,
    createdAt: r.created_at ? String(r.created_at).trim() : undefined,
  };
}

export async function fetchGalleryCategories(): Promise<GalleryCategoryOption[]> {
  try {
    const res = await categoriesApi.getByType<unknown>('GALLERY');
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
      .filter((c): c is GalleryCategoryOption => c !== null);
  } catch {
    return [];
  }
}

export async function fetchGalleriesList(): Promise<{
  galleries: ApiGalleryItem[];
  error: boolean;
}> {
  try {
    const res = await galleriesApi.index<unknown>();
    const galleries = extractList(res)
      .map(normalizeGalleryItem)
      .filter((g): g is ApiGalleryItem => g !== null)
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
    return { galleries, error: false };
  } catch {
    return { galleries: [], error: true };
  }
}
