export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  lang?: 'en' | 'ne';
  breadcrumbs?: BreadcrumbEntry[];
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function getLiveOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return 'https://aishwaryaboutiquehotel.com';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>): void {
  if (typeof document === 'undefined') return;
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolveAbsoluteImage(image: string | undefined, origin: string): string {
  if (!image) return `${origin}/og-hotel.jpg`;
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith('/')) return `${origin}${image}`;
  return `${origin}/og-hotel.jpg`;
}

export function updatePageSeo(config: PageSeoConfig): void {
  if (typeof document === 'undefined') return;

  const origin = getLiveOrigin();
  const path = config.path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${origin}${cleanPath}`;
  const nepaliUrl = `${canonicalUrl}${canonicalUrl.includes('?') ? '&' : '?'}lang=ne`;
  const activeLang = config.lang === 'ne' ? 'ne' : 'en';
  const imageUrl = resolveAbsoluteImage(config.image, origin);

  document.documentElement.lang = activeLang;
  document.title = config.title;

  upsertMeta('name', 'description', config.description);
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:type', config.type || 'website');
  upsertMeta('property', 'og:locale', activeLang === 'ne' ? 'ne_NP' : 'en_US');
  upsertMeta('property', 'og:locale:alternate', activeLang === 'ne' ? 'en_US' : 'ne_NP');
  upsertMeta('property', 'og:image', imageUrl);
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', imageUrl);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', canonicalUrl, { hreflang: 'en' });
  upsertLink('alternate', nepaliUrl, { hreflang: 'ne' });
  upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });

  const graphNodes: Array<Record<string, unknown>> = [];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${origin}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
      })),
    });
  }

  if (config.schema) {
    if (Array.isArray(config.schema)) {
      graphNodes.push(...config.schema);
    } else {
      graphNodes.push(config.schema);
    }
  }

  const scriptId = 'dynamic-page-jsonld';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (graphNodes.length === 0) {
    if (scriptEl) scriptEl.remove();
    return;
  }

  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  });
}

/**
 * Attaches live Google Business Profile AggregateRating schema to the Hotel entity.
 */
export function updateHotelAggregateRating(rating: number, reviewCount: number): void {
  if (typeof document === 'undefined') return;
  if (!Number.isFinite(rating) || rating <= 0 || !Number.isFinite(reviewCount) || reviewCount <= 0) {
    return;
  }

  const ld = document.getElementById('hotel-jsonld');
  if (!ld) return;
  try {
    const parsed = JSON.parse(ld.textContent || '{}') as {
      '@graph'?: Array<Record<string, unknown>>;
    };
    if (!Array.isArray(parsed['@graph'])) return;
    const hotelNode = parsed['@graph'].find((n) => n['@type'] === 'Hotel');
    if (!hotelNode) return;
    hotelNode.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(rating.toFixed(1)),
      reviewCount: Math.round(reviewCount),
      bestRating: 5,
      worstRating: 1,
    };
    ld.textContent = JSON.stringify(parsed);
  } catch {
    // Ignore JSON-LD parse errors
  }
}
