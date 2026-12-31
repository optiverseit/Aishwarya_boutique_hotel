import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Landmark, Loader2, Plane } from 'lucide-react';
import { NEARBY_LANDMARKS } from '../data/hotelData';
import {
  ApiBlogDestination,
  BlogCategoryOption,
  fetchBlogCategories,
  fetchBlogsList,
} from '../api/blogsIntegration';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { stripHtmlTags } from '../components/RichTextContent';

interface KathmanduPageProps {
  onOpenInquiry?: () => void;
}

export const KathmanduPage: React.FC<KathmanduPageProps> = ({ onOpenInquiry }) => {
  const [blogs, setBlogs] = useState<ApiBlogDestination[]>([]);
  const [apiCategories, setApiCategories] = useState<BlogCategoryOption[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchBlogsList(), fetchBlogCategories()])
      .then(([{ blogs: fetched }, cats]) => {
        if (!active) return;
        setBlogs(fetched);
        setApiCategories(cats);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allItems = useMemo(() => {
    const staticItems: ApiBlogDestination[] = NEARBY_LANDMARKS.map((l) => ({
      id: l.id,
      slug: l.slug,
      name: l.name,
      nepaliName: l.nepaliName,
      distance: l.distance,
      driveOrWalk: l.driveOrWalk,
      category: l.category,
      categoryId: l.category.toLowerCase(),
      categorySlug: l.category.toLowerCase(),
      image: l.image,
      description: l.description,
      detailedGuide: l.detailedGuide,
      bestTimeToVisit: l.bestTimeToVisit,
      conciergeTips: l.conciergeTips,
      pairedRoomId: l.recommendedRoomId,
      pairedRoom: null,
      sortOrder: 0,
    }));

    const sortedApiBlogs = [...blogs].sort((a, b) => {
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

    const seenSlugs = new Set<string>();
    const combined: ApiBlogDestination[] = [];
    for (const item of [...staticItems, ...sortedApiBlogs]) {
      if (seenSlugs.has(item.slug)) continue;
      seenSlugs.add(item.slug);
      combined.push(item);
    }
    return combined;
  }, [blogs]);

  const categories = useMemo(() => {
    const map = new Map<string, BlogCategoryOption>();
    apiCategories.forEach((c) => {
      map.set(c.slug, c);
    });
    allItems.forEach((item) => {
      if (item.category) {
        const key = item.categorySlug || item.categoryId || item.category.toLowerCase();
        if (!map.has(key)) {
          map.set(key, {
            id: item.categoryId || key,
            name: item.category,
            slug: key,
          });
        }
      }
    });
    return Array.from(map.values());
  }, [apiCategories, allItems]);

  const visible = useMemo(() => {
    if (filter === 'all') return allItems;
    return allItems.filter(
      (item) =>
        item.categorySlug === filter ||
        item.categoryId === filter ||
        item.category.toLowerCase() === filter.toLowerCase()
    );
  }, [allItems, filter]);

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
                Nearby Landmarks &amp;{' '}
                <span className="text-[#9C7228]">Kathmandu Connectivity</span>
              </h1>
              <p className="text-sm sm:text-base text-[#2B1317]/80 leading-relaxed">
                Perfectly placed at the quiet crossroads of Pashupatinath Temple, Tribhuvan International Airport, and Kathmandu’s timeless UNESCO heritage quarters.
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/z73PCqgYZHxJHwj67"
              target="_blank"
              rel="noopener noreferrer"
              className="maroon-gold-btn px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start lg:self-auto"
            >
              Open Hotel in Google Maps
              <ExternalLink className="w-4 h-4 text-[#DFBA6E]" />
            </a>
          </div>

          {!loading && categories.length > 0 && (
            <div className="w-full flex items-center gap-2 overflow-x-auto pb-1.5">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  filter === 'all'
                    ? 'maroon-gold-btn'
                    : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#5E1622]'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setFilter(cat.slug)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    filter === cat.slug
                      ? 'maroon-gold-btn'
                      : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#5E1622]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="w-10 h-10 text-[#5E1622] animate-spin" />
              <p className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622]">
                Loading...
              </p>
            </div>
          ) : visible.length === 0 ? (
            <div className="rounded-3xl glass-ivory p-10 text-center space-y-3 border border-[#C89B45]/40">
              <h2 className="text-2xl font-editorial font-bold text-[#5E1622]">
                No destinations found
              </h2>
              <p className="text-sm sm:text-base text-[#2B1317]/80 max-w-lg mx-auto">
                No Kathmandu guides are currently available in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visible.map((item) => (
                <Link
                  key={item.id}
                  to={`/kathmandu/${item.slug}`}
                  className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24090F]">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                      )}
                      {(item.category || item.driveOrWalk) && (
                        <div className="absolute top-3 inset-x-3 flex justify-between gap-2">
                          {item.category && (
                            <span className="px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest font-semibold">
                              {item.category}
                            </span>
                          )}
                          {item.driveOrWalk && (
                            <span className="px-3 py-1 rounded-full bg-white/95 text-[#5E1622] text-[11px] font-bold inline-flex items-center gap-1 ml-auto">
                              {item.category.toLowerCase() === 'transit' ? (
                                <Plane className="w-3 h-3 text-[#5E1622]" />
                              ) : (
                                <Landmark className="w-3 h-3 text-[#5E1622]" />
                              )}
                              {item.driveOrWalk}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-2">
                      {(item.nepaliName || item.distance) && (
                        <div className="flex flex-col gap-0.5 text-xs text-[#9C7228] font-medium">
                          {item.nepaliName && (
                            <span style={{ fontFamily: 'var(--font-devanagari)' }}>
                              {item.nepaliName}
                            </span>
                          )}
                          {item.distance && (
                            <span className="text-[#5E1622]/75">{item.distance}</span>
                          )}
                        </div>
                      )}
                      <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                        {item.name}
                      </h2>
                      {item.description && (
                        <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed line-clamp-3">
                          {stripHtmlTags(item.description)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-5 text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                    Open Full Destination Guide →
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <PageCtaBanner
        eyebrow="Pingalasthan, Gaushala: Central Connectivity"
        title="Stay Minutes from Kathmandu’s Sacred & Travel Hubs"
        description="Walk 4–5 minutes to Pashupatinath Temple or reach Tribhuvan International Airport in 5–7 minutes, all from a peaceful boutique retreat."
        primaryLabel="Book Your Stay"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="View Guest Experiences"
        secondaryTo="/experiences"
      />
    </div>
  );
};
