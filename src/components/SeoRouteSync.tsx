import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { updatePageSeo } from '../utils/seo';

interface RouteSeoMeta {
  title: string;
  description: string;
  breadcrumbName: string;
  schema?: Record<string, unknown>;
}

const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Aishwarya Boutique Hotel Pvt. Ltd. | Pingalasthan, Gaushala, Kathmandu',
    description:
      'Aishwarya Boutique Hotel (ऐश्वर्य बुटिक होटल): 42 well-appointed boutique rooms in Pingalasthan, Gaushala, Kathmandu 44600, minutes from Pashupatinath Temple and Tribhuvan International Airport.',
    breadcrumbName: 'Home',
  },
  '/about': {
    title: 'About & Press | Aishwarya Boutique Hotel Kathmandu',
    description:
      'Learn about Aishwarya Boutique Hotel Pvt. Ltd. by Aishwarya Investment Group — modern Nepali hospitality, 42 quiet rooms, and 24/7 service in Gaushala, Kathmandu.',
    breadcrumbName: 'About & Press',
    schema: {
      '@type': 'AboutPage',
      name: 'About Aishwarya Boutique Hotel Pvt. Ltd.',
    },
  },
  '/rooms': {
    title: 'Suites & 42 Boutique Rooms | Aishwarya Boutique Hotel Kathmandu',
    description:
      'Explore 42 comfortable rooms & suites near Pashupatinath Temple and Kathmandu Airport. Transparent NPR & USD rates with direct booking benefits.',
    breadcrumbName: 'Rooms & Suites',
  },
  '/dining': {
    title: 'Aishwarya Kitchen | Veg, Sattvic & Non-Veg Dining in Gaushala, Kathmandu',
    description:
      'Freshly prepared Pure Vegetarian, Sattvic (pilgrim-friendly), Nepali, Indian, and international cuisine at Aishwarya Kitchen in Pingalasthan, Kathmandu.',
    breadcrumbName: 'Aishwarya Kitchen',
    schema: {
      '@type': 'Restaurant',
      name: 'Aishwarya Kitchen',
      servesCuisine: ['Nepali', 'Indian', 'Sattvic', 'Vegetarian', 'Continental'],
      priceRange: '$$',
    },
  },
  '/offers': {
    title: 'Direct Stay Packages & Offers | Aishwarya Boutique Hotel Kathmandu',
    description:
      'Exclusive direct-booking hotel packages, pilgrimage stays near Pashupatinath, transit offers near TIA Airport, and seasonal deals in Kathmandu.',
    breadcrumbName: 'Stay Packages',
  },
  '/experiences': {
    title: 'Guest Experiences & Curated Stays | Aishwarya Boutique Hotel Kathmandu',
    description:
      'Curated spiritual, cultural, and hospitality experiences around Pashupatinath Temple, Boudhanath, and Kathmandu Valley.',
    breadcrumbName: 'Experiences',
  },
  '/kathmandu': {
    title: 'Pashupatinath & Kathmandu Travel Guide | Aishwarya Boutique Hotel',
    description:
      'Local Kathmandu travel guides, Pashupatinath Temple walking routes, airport transit tips, and cultural stories from Gaushala, Kathmandu.',
    breadcrumbName: 'Kathmandu Guide',
  },
  '/gallery': {
    title: 'Photo & Video Gallery | Aishwarya Boutique Hotel Kathmandu',
    description:
      'View photos and videos of our 42 boutique rooms, Aishwarya Kitchen dining, lobby sanctuary, and nearby Pashupatinath landmarks.',
    breadcrumbName: 'Gallery & Videos',
    schema: {
      '@type': 'ImageGallery',
      name: 'Aishwarya Boutique Hotel Gallery',
    },
  },
  '/contact': {
    title: 'Contact & Direct Booking Desk | Aishwarya Boutique Hotel Kathmandu',
    description:
      'Contact our 24/7 Reservations Desk in Pingalasthan, Gaushala, Kathmandu via phone, WhatsApp, or direct stay inquiry form.',
    breadcrumbName: 'Contact & Direct Booking',
    schema: {
      '@type': 'ContactPage',
      name: 'Direct Reservations Desk',
    },
  },
};

export const SeoRouteSync: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const params = new URLSearchParams(search);
    const activeLang = params.get('lang') === 'ne' ? 'ne' : 'en';
    const exact = ROUTE_SEO_MAP[normalized];

    if (exact) {
      updatePageSeo({
        title: exact.title,
        description: exact.description,
        path: normalized,
        lang: activeLang,
        schema: exact.schema,
        breadcrumbs:
          normalized === '/'
            ? [{ name: 'Home', path: '/' }]
            : [
                { name: 'Home', path: '/' },
                { name: exact.breadcrumbName, path: normalized },
              ],
      });
      return;
    }

    // Dynamic detail routes (/rooms/:slug, /dining/:slug, /offers/:slug, /experiences/:slug, /kathmandu/:slug)
    // Detail pages refine title/description/schema once data loads; set canonical + base breadcrumb immediately.
    const segments = normalized.split('/').filter(Boolean);
    const sectionPath = segments.length > 0 ? `/${segments[0]}` : '/';
    const sectionMeta = ROUTE_SEO_MAP[sectionPath];
    const readableSlug = segments[1]
      ? decodeURIComponent(segments[1])
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : '';

    updatePageSeo({
      title: readableSlug
        ? `${readableSlug} | ${sectionMeta?.breadcrumbName || 'Aishwarya Boutique Hotel'}`
        : ROUTE_SEO_MAP['/'].title,
      description: sectionMeta?.description || ROUTE_SEO_MAP['/'].description,
      path: normalized,
      lang: activeLang,
      type: sectionPath === '/kathmandu' ? 'article' : 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        ...(sectionMeta ? [{ name: sectionMeta.breadcrumbName, path: sectionPath }] : []),
        ...(readableSlug ? [{ name: readableSlug, path: normalized }] : []),
      ],
    });
  }, [pathname, search]);

  return null;
};
