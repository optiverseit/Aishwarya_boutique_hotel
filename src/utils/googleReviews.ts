import { HOTEL_BRAND } from '../data/hotelData';
import { updateHotelAggregateRating } from './seo';

export interface GoogleBusinessRatingData {
  rating: number;
  reviewCount: number;
  gbpUrl: string;
  isLiveApi: boolean;
}

const GBP_CACHE_KEY = 'abh_gbp_rating_v2';
const GBP_CACHE_TTL_MS = 60 * 1000;

export function getFallbackGoogleBusinessData(): GoogleBusinessRatingData {
  const customUrl = import.meta.env.VITE_GOOGLE_MAPS_GBP_URL as string | undefined;
  return {
    rating: Number(HOTEL_BRAND.googleRating) || 5.0,
    reviewCount: HOTEL_BRAND.googleReviewsSnapshot || 18,
    gbpUrl:
      customUrl && customUrl.startsWith('https://')
        ? customUrl
        : HOTEL_BRAND.googleBusinessUrl,
    isLiveApi: false,
  };
}

function normalizeLivePayload(
  rating: unknown,
  reviewCount: unknown,
  gbpUrl: unknown,
  fallbackUrl: string
): GoogleBusinessRatingData | null {
  if (
    typeof rating !== 'number' ||
    !Number.isFinite(rating) ||
    rating < 1 ||
    rating > 5 ||
    typeof reviewCount !== 'number' ||
    !Number.isFinite(reviewCount) ||
    reviewCount < 0
  ) {
    return null;
  }

  return {
    rating,
    reviewCount: Math.round(reviewCount),
    gbpUrl:
      typeof gbpUrl === 'string' && gbpUrl.startsWith('https://')
        ? gbpUrl
        : fallbackUrl,
    isLiveApi: true,
  };
}

async function fetchFromCustomEndpoint(
  endpointUrl: string,
  fallbackUrl: string
): Promise<GoogleBusinessRatingData | null> {
  if (!endpointUrl.startsWith('https://') && !endpointUrl.startsWith('/')) {
    return null;
  }

  const res = await fetch(endpointUrl, { cache: 'no-store' });
  if (!res.ok) return null;

  const json = (await res.json()) as {
    rating?: number;
    reviewCount?: number;
    userRatingCount?: number;
    user_ratings_total?: number;
    googleMapsUri?: string;
    gbpUrl?: string;
    result?: {
      rating?: number;
      user_ratings_total?: number;
      url?: string;
    };
  };

  return normalizeLivePayload(
    json.rating ?? json.result?.rating,
    json.reviewCount ?? json.userRatingCount ?? json.user_ratings_total ?? json.result?.user_ratings_total,
    json.googleMapsUri ?? json.gbpUrl ?? json.result?.url,
    fallbackUrl
  );
}

async function fetchFromPlacesApi(
  apiKey: string,
  placeId: string | undefined,
  fallbackUrl: string
): Promise<GoogleBusinessRatingData | null> {
  const fieldMask = 'rating,userRatingCount,googleMapsUri';
  let json: { rating?: number; userRatingCount?: number; googleMapsUri?: string } | undefined;

  if (placeId && placeId.trim()) {
    const cleanPlaceId = encodeURIComponent(placeId.trim());
    const res = await fetch(`https://places.googleapis.com/v1/places/${cleanPlaceId}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'X-Goog-Api-Key': apiKey.trim(),
        'X-Goog-FieldMask': fieldMask,
      },
    });
    if (!res.ok) return null;
    json = (await res.json()) as typeof json;
  } else {
    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey.trim(),
        'X-Goog-FieldMask': `places.${fieldMask}`,
      },
      body: JSON.stringify({
        textQuery: `${HOTEL_BRAND.name} ${HOTEL_BRAND.locationShort}`,
        maxResultCount: 1,
      }),
    });
    if (!res.ok) return null;
    const searchJson = (await res.json()) as {
      places?: Array<{ rating?: number; userRatingCount?: number; googleMapsUri?: string }>;
    };
    json = searchJson.places?.[0];
  }

  return normalizeLivePayload(
    json?.rating,
    json?.userRatingCount,
    json?.googleMapsUri,
    fallbackUrl
  );
}

/**
 * Fetches real-time Google Business Profile stars and review count from either:
 * 1. A serverless JSON proxy (VITE_GOOGLE_REVIEWS_ENDPOINT), or
 * 2. Google Places API v1 (VITE_GOOGLE_PLACES_API_KEY + optional VITE_GOOGLE_PLACE_ID).
 * Falls back cleanly to the latest verified snapshot when unconfigured or offline.
 */
export async function fetchGoogleBusinessRating(
  forceRefresh = false
): Promise<GoogleBusinessRatingData> {
  const fallback = getFallbackGoogleBusinessData();
  const customEndpoint = import.meta.env.VITE_GOOGLE_REVIEWS_ENDPOINT as string | undefined;
  const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY as string | undefined;
  const placeId = import.meta.env.VITE_GOOGLE_PLACE_ID as string | undefined;

  if (!customEndpoint && !apiKey) {
    return fallback;
  }

  if (!forceRefresh) {
    try {
      const cached = sessionStorage.getItem(GBP_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as GoogleBusinessRatingData & { ts: number };
        if (Date.now() - parsed.ts < GBP_CACHE_TTL_MS && typeof parsed.rating === 'number') {
          updateHotelAggregateRating(parsed.rating, parsed.reviewCount);
          return {
            rating: parsed.rating,
            reviewCount: parsed.reviewCount,
            gbpUrl: parsed.gbpUrl || fallback.gbpUrl,
            isLiveApi: true,
          };
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }

  try {
    const liveData = customEndpoint
      ? await fetchFromCustomEndpoint(customEndpoint.trim(), fallback.gbpUrl)
      : await fetchFromPlacesApi(apiKey!.trim(), placeId, fallback.gbpUrl);

    if (liveData) {
      updateHotelAggregateRating(liveData.rating, liveData.reviewCount);
      try {
        sessionStorage.setItem(
          GBP_CACHE_KEY,
          JSON.stringify({ ...liveData, ts: Date.now() })
        );
      } catch {
        // Ignore storage write issues
      }
      return liveData;
    }
  } catch {
    // Fall back gracefully on network/CORS failure
  }

  return fallback;
}
