import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Landmark, Loader2, MapPin } from 'lucide-react';
import { Currency, RoomCategory, SearchQuery } from '../types/hotel';
import { NEARBY_LANDMARKS, ROOM_CATEGORIES } from '../data/hotelData';
import {
  ApiBlogDestination,
  fetchBlogDetail,
  fetchBlogsList,
} from '../api/blogsIntegration';
import { fetchRoomsList } from '../api/roomsIntegration';
import { InlineReservationForm } from '../components/InlineReservationForm';
import { RichMarkdown } from '../components/RichMarkdown';
import { updatePageSeo } from '../utils/seo';
import { RichTextContent, stripHtmlTags } from '../components/RichTextContent';

interface ExperienceDetailPageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
}

export const ExperienceDetailPage: React.FC<ExperienceDetailPageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
}) => {
  const { slug } = useParams<{ slug: string }>();

  const staticMatch = useMemo(
    () => NEARBY_LANDMARKS.find((l) => l.slug === slug) ?? null,
    [slug]
  );

  const [apiBlog, setApiBlog] = useState<ApiBlogDestination | null>(null);
  const [allBlogs, setAllBlogs] = useState<ApiBlogDestination[]>([]);
  const [apiRooms, setApiRooms] = useState<RoomCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(!staticMatch);

  useEffect(() => {
    let active = true;
    setLoading(!staticMatch);

    const detailPromise = staticMatch
      ? Promise.resolve().then(() => {
          if (active) setApiBlog(null);
        })
      : slug
      ? fetchBlogDetail(slug).then(({ blog }) => {
          if (active) setApiBlog(blog);
        })
      : Promise.resolve().then(() => {
          if (active) setApiBlog(null);
        });

    const listPromise = fetchBlogsList().then(({ blogs }) => {
      if (active) setAllBlogs(blogs);
    });

    const roomsPromise = fetchRoomsList().then(({ rooms }) => {
      if (active) setApiRooms(rooms);
    });

    Promise.all([detailPromise, listPromise, roomsPromise]).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug, staticMatch]);

  const item: ApiBlogDestination | null = useMemo(() => {
    if (staticMatch) {
      return {
        id: staticMatch.id,
        slug: staticMatch.slug,
        name: staticMatch.name,
        nepaliName: staticMatch.nepaliName,
        distance: staticMatch.distance,
        driveOrWalk: staticMatch.driveOrWalk,
        category: staticMatch.category,
        categoryId: staticMatch.category.toLowerCase(),
        categorySlug: staticMatch.category.toLowerCase(),
        image: staticMatch.image,
        description: staticMatch.description,
        detailedGuide: staticMatch.detailedGuide,
        bestTimeToVisit: staticMatch.bestTimeToVisit,
        conciergeTips: staticMatch.conciergeTips,
        pairedRoomId: staticMatch.recommendedRoomId,
        pairedRoom: null,
        sortOrder: 0,
      };
    }
    return apiBlog;
  }, [staticMatch, apiBlog]);

  useEffect(() => {
    if (!item) return;
    const desc = stripHtmlTags(item.description || item.detailedGuide || '').slice(0, 160);
    updatePageSeo({
      title: `${item.name} | Kathmandu Travel Guide — Aishwarya Boutique Hotel`,
      description:
        desc ||
        `Explore ${item.name} near Aishwarya Boutique Hotel in Pingalasthan, Gaushala, Kathmandu.`,
      path: `/kathmandu/${item.slug}`,
      image: item.image,
      type: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Kathmandu Guide', path: '/kathmandu' },
        { name: item.name, path: `/kathmandu/${item.slug}` },
      ],
      schema: {
        '@type': 'Article',
        headline: item.name,
        description: desc,
        image: item.image,
      },
    });
  }, [item]);

  const recommendedRoom: RoomCategory | null = useMemo(() => {
    if (!item) return null;

    if (staticMatch) {
      const matchedStatic = ROOM_CATEGORIES.find((r) => r.id === staticMatch.recommendedRoomId);
      if (matchedStatic) {
        const liveMatch = apiRooms.find(
          (r) => r.slug === matchedStatic.slug || r.name === matchedStatic.name
        );
        return liveMatch ?? matchedStatic;
      }
      return apiRooms[0] ?? ROOM_CATEGORIES[0] ?? null;
    }

    if (!item.pairedRoom && !item.pairedRoomId) return null;

    const liveRoom = apiRooms.find(
      (r) =>
        (item.pairedRoomId && (r.id === item.pairedRoomId || r.slug === item.pairedRoomId)) ||
        (item.pairedRoom && (r.id === item.pairedRoom.id || r.slug === item.pairedRoom.slug))
    );
    return liveRoom ?? item.pairedRoom ?? null;
  }, [item, staticMatch, apiRooms]);

  const others = useMemo(() => {
    const staticOthers: ApiBlogDestination[] = NEARBY_LANDMARKS.map((l) => ({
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

    const seen = new Set<string>();
    const combined: ApiBlogDestination[] = [];
    for (const candidate of [...allBlogs, ...staticOthers]) {
      if (item && (candidate.slug === item.slug || candidate.id === item.id)) continue;
      if (seen.has(candidate.slug)) continue;
      seen.add(candidate.slug);
      combined.push(candidate);
    }

    const parseDistanceKm = (label: string): number => {
      const numMatch = label.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
      if (!numMatch) return 999;
      const val = Number(numMatch[1]);
      if (!Number.isFinite(val)) return 999;
      return /\bm\b|meter/i.test(label) && !/km/i.test(label) ? val / 1000 : val;
    };

    const hashPair = (input: string): number => {
      let hash = 2166136261;
      for (let i = 0; i < input.length; i += 1) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return (hash >>> 0) / 4294967296;
    };

    const itemDist = item ? parseDistanceKm(item.distance) : 0;
    const scored = combined.map((candidate) => {
      let score = 0;
      if (
        item?.category &&
        candidate.category &&
        item.category.toLowerCase() === candidate.category.toLowerCase()
      ) {
        score += 3;
      }
      const candDist = parseDistanceKm(candidate.distance);
      if (candDist < 999) {
        const diff = Math.abs(candDist - itemDist);
        score += Math.max(0, 2 - diff * 0.2);
      }
      if (candidate.image) score += 0.5;
      score += hashPair(`${item?.slug ?? 'default'}:${candidate.slug}`) * 2.5;
      return { candidate, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.candidate);
  }, [allBlogs, item]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-5 sm:px-10 bg-[#FAF5EE] text-[#2B1317] min-h-[65vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <Loader2 className="w-10 h-10 text-[#5E1622] animate-spin" />
          <p className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622]">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="pt-32 pb-20 px-5 sm:px-10 bg-[#FAF5EE] text-[#2B1317] min-h-[60vh]">
        <div className="max-w-[960px] mx-auto rounded-3xl glass-ivory p-10 text-center space-y-4 border border-[#C89B45]/40">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#5E1622]">
            No destination found
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            This Kathmandu guide is currently unavailable or could not be loaded from the server.
          </p>
          <Link
            to="/kathmandu"
            className="maroon-gold-btn inline-flex items-center px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
          >
            Back to Kathmandu Guide
          </Link>
        </div>
      </div>
    );
  }

  const showBookingSidebar = Boolean(recommendedRoom);

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1320px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[220px] sm:h-[320px] lg:h-[360px] rounded-2xl overflow-hidden bg-[#24090F]">
            {item.image && (
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            {(item.category || item.driveOrWalk) && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest border border-[#DFBA6E]/45">
                {[item.category, item.driveOrWalk].filter(Boolean).join(' - ')}
              </span>
            )}
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              {item.nepaliName && (
                <p
                  className="text-xs text-[#F2DFB0]"
                  style={{ fontFamily: 'var(--font-devanagari)' }}
                >
                  {item.nepaliName}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl font-editorial font-bold mt-1">
                {item.name}
              </h1>
            </div>
          </div>
        </div>

        <div
          className={
            showBookingSidebar
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'
              : 'space-y-7'
          }
        >
          <div className={showBookingSidebar ? 'lg:col-span-8 space-y-7' : 'space-y-7'}>
            <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-6">
              {(item.distance || item.driveOrWalk || item.bestTimeToVisit) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(item.distance || item.driveOrWalk) && (
                    <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-[#5E1622] shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                          Distance from Hotel
                        </div>
                        <div className="text-sm font-semibold">
                          {item.distance}
                          {item.distance && item.driveOrWalk ? ` (${item.driveOrWalk})` : item.driveOrWalk}
                        </div>
                      </div>
                    </div>
                  )}
                  {item.bestTimeToVisit && (
                    <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#5E1622] shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                          Recommended Hours
                        </div>
                        <div className="text-sm font-semibold">{item.bestTimeToVisit}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(item.description || item.detailedGuide) && (
                <div className="space-y-4">
                  {item.description && (
                    <RichTextContent
                      content={item.description}
                      className="text-sm sm:text-base"
                    />
                  )}
                  {item.detailedGuide && (
                    <div className={item.description ? 'pt-3 border-t border-[#C89B45]/25' : ''}>
                      {/<[a-z][\s\S]*>/i.test(item.detailedGuide) ? (
                        <RichTextContent
                          content={item.detailedGuide}
                          className="text-sm sm:text-base"
                        />
                      ) : (
                        <RichMarkdown content={item.detailedGuide} />
                      )}
                    </div>
                  )}
                </div>
              )}

              {item.conciergeTips.length > 0 && (
                <div>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                    Aishwarya Concierge Insider Tips
                  </h2>
                  <div className="space-y-2.5">
                    {item.conciergeTips.map((tip) => (
                      <div
                        key={tip}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/85 border border-[#C89B45]/25 text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {recommendedRoom && (
                <div className="pt-4 border-t border-[#C89B45]/30">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold mb-3">
                    Ideal Suite Pairing for This Visit
                  </div>
                  <Link
                    to={`/rooms/${recommendedRoom.slug}`}
                    className="flex flex-col sm:flex-row gap-4 items-center p-4 rounded-2xl bg-white border border-[#C89B45]/40 hover:border-[#5E1622] transition"
                  >
                    {recommendedRoom.images[0]?.url && (
                      <img
                        src={recommendedRoom.images[0].url}
                        alt={recommendedRoom.name}
                        className="w-full sm:w-32 h-24 rounded-xl object-cover shrink-0"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-editorial text-xl font-bold text-[#5E1622]">
                        {recommendedRoom.name}
                      </h3>
                      {(recommendedRoom.orientation || recommendedRoom.sizeSqM > 0) && (
                        <p className="text-xs text-[#5E1622]/75 mt-1">
                          {recommendedRoom.orientation}
                          {recommendedRoom.orientation && recommendedRoom.sizeSqM > 0 ? ' • ' : ''}
                          {recommendedRoom.sizeSqM > 0 ? `${recommendedRoom.sizeSqM} m²` : ''}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5E1622]">
                      Open Room →
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {showBookingSidebar && recommendedRoom && (
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-3xl glass-ivory p-5 border-2 border-[#C89B45]/45">
                <div className="pb-4 mb-5 border-b border-[#5E1622]/15">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold inline-flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-[#C89B45]" />
                    Plan Your Visit &amp; Stay
                  </span>
                  <h2 className="text-2xl font-editorial font-bold text-[#5E1622] mt-1">
                    Stay Near {item.name}
                  </h2>
                </div>

                <InlineReservationForm
                  searchQuery={searchQuery}
                  selectedRoom={recommendedRoom}
                  initialNote={`Stay & Concierge Inquiry for ${item.name}`}
                  currency={currency}
                  nprToUsdRate={nprToUsdRate}
                  surface="light"
                  lockedCategoryLabel="Recommended Suite for Stay"
                  lockedCategoryTitle={`${recommendedRoom.name} - ${item.name}`}
                />
              </div>
            </div>
          )}
        </div>

        {others.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#C89B45]/30">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
              More Nearby Kathmandu Destinations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {others.map((o) => (
                <Link
                  key={o.id}
                  to={`/kathmandu/${o.slug}`}
                  className="rounded-3xl glass-ivory p-5 hover:-translate-y-1 transition"
                >
                  {(o.category || o.driveOrWalk) && (
                    <span className="text-[10px] uppercase tracking-widest text-[#9C7228] font-bold">
                      {[o.category, o.driveOrWalk].filter(Boolean).join(' - ')}
                    </span>
                  )}
                  <h3 className="font-editorial text-2xl font-bold text-[#5E1622] mt-1">
                    {o.name}
                  </h3>
                  {o.distance && <p className="text-xs text-[#5E1622]/75 mt-1">{o.distance}</p>}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
