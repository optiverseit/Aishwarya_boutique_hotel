import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BedDouble,
  Check,
  Clock,
  Compass,
  Landmark,
  MapPin,
  Phone,
  Plane,
  Tag,
  Users,
} from 'lucide-react';
import { Currency, OfferPackage, RoomCategory, SearchQuery } from '../types/hotel';
import {
  COMPETITOR_ADVANTAGES,
  HOTEL_BRAND,
  NEARBY_LANDMARKS,
  PRESS_COVERAGE,
} from '../data/hotelData';
import { ApiBlogDestination, fetchBlogsList } from '../api/blogsIntegration';
import { ApiDiningVenue, fetchDiningList } from '../api/diningIntegration';
import { fetchRoomsList } from '../api/roomsIntegration';
import { fetchOffersList } from '../api/offersIntegration';
import { formatPriceFromNpr } from '../utils/currency';
import { getAvailableOffers } from '../utils/offers';
import { buildQuickRequestWhatsAppUrl } from '../utils/security';
import { stripHtmlTags } from '../components/RichTextContent';
import { RoomAmenitiesList } from '../components/AmenityBadge';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { StaySearchBar } from '../components/StaySearchBar';
import { VideoShowcaseSection } from '../components/VideoShowcaseSection';
import { hotelImages } from '../assets/images';

interface HomePageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
  onSearchChange: (updated: SearchQuery) => void;
  onOpenInquiry: (note?: string, room?: RoomCategory) => void;
}

const HERO_SLIDES = [
  {
    src: hotelImages.hotelShowcase,
    label: 'Aishwarya Boutique Hotel',
    caption: 'Clean, comfortable 42-room hotel in Pingalasthan, Gaushala',
  },
  {
    src: hotelImages.diningShowcase,
    label: 'Aishwarya Kitchen & Dining',
    caption: 'Fresh Nepali, pure vegetarian Sattvic & non-veg meals daily',
  },
  {
    src: hotelImages.bedroomShowcase,
    label: 'Traditional Nepali Reception',
    caption: 'Warm 24/7 welcome with classic Nepali wood and brick design',
  },
];

let cachedHomeRooms: RoomCategory[] = [];
let cachedHomeOffers: OfferPackage[] = [];
let cachedHomeDining: ApiDiningVenue[] = [];
let cachedHomeBlogs: ApiBlogDestination[] = [];

export const HomePage: React.FC<HomePageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
  onSearchChange,
  onOpenInquiry,
}) => {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [roomsList, setRoomsList] = useState<RoomCategory[]>(cachedHomeRooms);
  const [offersList, setOffersList] = useState<OfferPackage[]>(cachedHomeOffers);
  const [diningList, setDiningList] = useState<ApiDiningVenue[]>(cachedHomeDining);
  const [blogsList, setBlogsList] = useState<ApiBlogDestination[]>(cachedHomeBlogs);

  useEffect(() => {
    let active = true;
    fetchRoomsList().then(({ rooms }) => {
      if (!active) return;
      cachedHomeRooms = rooms;
      setRoomsList(rooms);
    });
    fetchOffersList().then(({ offers }) => {
      if (!active) return;
      cachedHomeOffers = offers;
      setOffersList(offers);
    });
    fetchDiningList().then(({ venues }) => {
      if (!active) return;
      cachedHomeDining = venues;
      setDiningList(venues);
    });
    fetchBlogsList().then(({ blogs }) => {
      if (!active) return;
      cachedHomeBlogs = blogs;
      setBlogsList(blogs);
    });
    return () => {
      active = false;
    };
  }, []);

  const formatRate = (npr: number) =>
    formatPriceFromNpr(npr, currency, nprToUsdRate);

  const availableOffers = useMemo(() => getAvailableOffers(offersList), [offersList]);

  const nearbyLandmarksToShow = useMemo(() => {
    const defaultTwo = NEARBY_LANDMARKS.slice(0, 2).map((l) => ({
      id: l.id,
      slug: l.slug,
      name: l.name,
      category: l.category as string,
      driveOrWalk: l.driveOrWalk,
      distance: l.distance,
    }));
    const seen = new Set(defaultTwo.map((d) => d.slug));
    const latestFourBlogs = [...blogsList]
      .sort((a, b) => {
        const aTime = Date.parse(a.updatedAt || a.createdAt || '') || 0;
        const bTime = Date.parse(b.updatedAt || b.createdAt || '') || 0;
        if (bTime !== aTime) return bTime - aTime;
        return (Number(b.id) || 0) - (Number(a.id) || 0);
      })
      .filter((b) => {
        if (seen.has(b.slug)) return false;
        seen.add(b.slug);
        return true;
      })
      .slice(0, 4)
      .map((b) => ({
        id: b.id,
        slug: b.slug,
        name: b.name,
        category: b.category,
        driveOrWalk: b.driveOrWalk,
        distance: b.distance,
      }));
    return [...defaultTwo, ...latestFourBlogs].slice(0, 6);
  }, [blogsList]);

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      {/* 1. Hero Sanctuary (Plum-Maroon & Gold Glass over Dusk Architectural Photo + 3D) */}
      <section className="relative min-h-[100dvh] lg:min-h-[94vh] flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#24090F] text-[#FAF5EE]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.label}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] animate-ken-burns ${idx === slideIdx ? 'opacity-60' : 'opacity-0'
                }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#24090F]/88 via-[#5E1622]/58 to-[#24090F]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#24090F]/92 via-[#24090F]/45 to-transparent" />
        </div>

        <div className="max-w-[1360px] mx-auto w-full relative z-10 my-auto pt-4 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-editorial font-extrabold leading-[1.08] tracking-tight text-[#FAF5EE] mb-5">
                Stay with Comfort{' '}
                <span className="block gold-shimmer-text text-[30px] sm:text-[40px] lg:text-[48px] font-extrabold mt-1.5">
                  Experience the Difference.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#EADBC8]/95 max-w-2xl leading-relaxed mb-7">
                Welcome to{' '}
                <strong className="text-white font-semibold">Aishwarya Boutique Hotel Pvt. Ltd.</strong>, a modern Nepali hospitality venture by{' '}
                <strong className="text-[#F2DFB0] font-semibold">Aishwarya Investment Group</strong>, built on honest service, quiet comfort, and dependable care for Nepali &amp; international guests, families, and individual travelers in Kathmandu.
              </p>

              <div className="flex flex-col items-start gap-2.5 text-sm sm:text-[15px]">
                <Link
                  to="/experiences/pashupatinath-temple-sanctuary"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 border border-[#DFBA6E]/35 backdrop-blur-md text-[#FAF5EE] hover:border-[#DFBA6E] transition"
                >
                  <MapPin className="w-4 h-4 text-[#DFBA6E]" />
                  <span>4–5 Min Walk to Pashupatinath</span>
                </Link>
                <Link
                  to="/experiences/tribhuvan-international-airport-gateway"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 border border-[#DFBA6E]/35 backdrop-blur-md text-[#FAF5EE] hover:border-[#DFBA6E] transition"
                >
                  <Plane className="w-4 h-4 text-[#DFBA6E]" />
                  <span>5–7 Min Drive to Tribhuvan International Airport</span>
                </Link>
              </div>
              <div className="inline-grid grid-cols-2 gap-3 max-w-full text-sm sm:text-[15px] mt-5">
                <Link
                  to="/rooms"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DFBA6E] to-[#C89B3C] text-[#28090F] hover:brightness-110 transition font-semibold shadow-sm"
                >
                  <BedDouble className="w-4 h-4 shrink-0" />
                  <span>Explore Rooms</span>
                </Link>
                <a
                  href="tel:+9779851407219"
                  aria-label="Call +977 985-1407219"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#5E1622]/85 border border-[#DFBA6E]/45 text-[#F2DFB0] hover:brightness-110 transition font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#DFBA6E] shrink-0" />
                  <span>Call</span>
                </a>
              </div>
            </motion.div>

            {/* Editorial Preview Card */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="glass-maroon rounded-3xl p-5 space-y-3.5 max-w-[550px] ml-auto w-full">
                <div className="overflow-hidden rounded-2xl h-[365px] xl:h-[405px] border border-[#DFBA6E]/30">
                  <img
                    src={HERO_SLIDES[slideIdx].src}
                    alt={HERO_SLIDES[slideIdx].label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-editorial text-xl text-[#FAF5EE]">
                    {HERO_SLIDES[slideIdx].label}
                  </p>
                  <p className="text-xs sm:text-sm text-[#EADBC8]/85 mt-1 leading-relaxed">
                    {HERO_SLIDES[slideIdx].caption}
                  </p>
                </div>
                <div className="flex gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full cursor-pointer ${idx === slideIdx ? 'w-8 bg-[#DFBA6E]' : 'w-3 bg-white/30'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1360px] mx-auto w-full relative z-10">
          <StaySearchBar
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onExecuteSearch={() => {
              const params = new URLSearchParams({
                checkIn: searchQuery.checkIn,
                checkOut: searchQuery.checkOut,
                adults: String(searchQuery.adults),
                children: String(searchQuery.children),
                rooms: String(searchQuery.rooms),
                purpose: searchQuery.purpose,
              });
              navigate(`/rooms?${params.toString()}`);
            }}
            variant="light"
            ctaLabel="Search Rooms"
          />
        </div>
      </section>

      {/* 2. Signature Rooms & Suites (Clicking ANY Card Opens /rooms/:slug!) */}
      {roomsList.length > 0 && (
        <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1360px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold text-[#5E1622]">
                  Suites & <span className="text-[#9C7228]">Comfort Rooms</span>
                </h2>
                <p className="text-sm sm:text-base text-[#2B1317]/75 mt-2 max-w-2xl">
                  42 thoughtfully appointed rooms and peaceful courtyard suites crafted for restful sleep, executive comfort, and seamless family stays.
                </p>
              </div>

              {roomsList.length > 4 && (
                <Link
                  to="/rooms"
                  className="maroon-gold-btn px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto"
                >
                  Compare All Rooms
                  <ArrowUpRight className="w-4 h-4 text-[#DFBA6E]" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {roomsList.slice(0, 4).map((room) => {
                return (
                  <article
                    key={room.id}
                    onClick={() => navigate(`/rooms/${room.slug}`)}
                    className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                  >
                    <div className="block">
                      <div className="relative h-[230px] sm:h-auto sm:aspect-[16/10] overflow-hidden bg-[#24090F]">
                        {room.images[0]?.url && (
                          <img
                            src={room.images[0].url}
                            alt={room.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#24090F]/85 via-[#24090F]/15 to-black/25" />
                        <div className="absolute top-3 inset-x-3 flex flex-wrap items-start justify-between gap-1.5">
                          <span className="px-2.5 sm:px-3 py-1.5 rounded-2xl bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#DFBA6E]/40 inline-flex flex-col items-start leading-tight gap-0.5">
                            <span>{room.category}</span>
                            {room.roomCount > 0 && <span>{room.roomCount} Rooms</span>}
                          </span>
                          {room.orientation && (
                            <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/90 text-[#5E1622] text-[10px] sm:text-[11px] font-semibold inline-flex items-center gap-1">
                              <Compass className="w-3 h-3 text-[#9C7228]" />
                              {room.orientation}
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 flex items-end justify-between text-white gap-2.5">
                          <div className="min-w-0">
                            {room.nepaliSubtitle && (
                              <p
                                className="text-[11px] sm:text-xs text-[#F2DFB0]"
                                style={{ fontFamily: 'var(--font-devanagari)' }}
                              >
                                {room.nepaliSubtitle}
                              </p>
                            )}
                            <h3 className="text-lg sm:text-2xl font-editorial font-bold leading-snug">
                              {room.name}
                            </h3>
                          </div>
                          {room.rateNpr > 0 && (
                            <div className="text-right shrink-0">
                              <div className="px-2.5 sm:px-3 py-1 rounded-full bg-[#FCF8F2] text-[#5E1622] text-xs sm:text-sm font-extrabold shadow-md">
                                {formatRate(room.rateNpr)}
                              </div>
                              <div className="text-[10px] uppercase tracking-wider text-white/85 mt-1">
                                per night
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        {room.description && (
                          <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed line-clamp-3">
                            {stripHtmlTags(room.description)}
                          </p>
                        )}
                        {(room.sizeSqM > 0 ||
                          room.maxAdults + room.maxChildren > 0 ||
                          Boolean(room.bedConfig)) && (
                            <div className="flex flex-wrap gap-2.5 text-xs text-[#5E1622] font-medium">
                              {room.sizeSqM > 0 && (
                                <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15">
                                  {room.sizeSqM} m²
                                </span>
                              )}
                              {room.maxAdults + room.maxChildren > 0 && (
                                <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15 inline-flex items-center gap-1">
                                  <Users className="w-3.5 h-3.5" />
                                  Up to {room.maxAdults + room.maxChildren} Guests
                                  {searchQuery.rooms > 1 ? ' / room' : ''}
                                </span>
                              )}
                              {room.bedConfig && (
                                <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15 inline-flex items-center gap-1">
                                  <BedDouble className="w-3.5 h-3.5" />
                                  {room.bedConfig.split('+')[0].trim()}
                                </span>
                              )}
                            </div>
                          )}
                        {room.keyAmenities.length > 0 && (
                          <div className="pt-2 border-t border-[#C89B45]/20">
                            <RoomAmenitiesList amenities={room.keyAmenities} />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#C89B45]/25 flex items-center justify-between gap-3">
                      <Link
                        to={`/rooms/${room.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5E1622] hover:text-[#9C7228]"
                      >
                        Open Full Room Details →
                      </Link>
                      <a
                        href={buildQuickRequestWhatsAppUrl(HOTEL_BRAND.phoneDigits, {
                          type: 'Room',
                          title: room.name,
                          subtitle: `${room.sizeSqM > 0 ? `${room.sizeSqM} m²` : ''}${room.bedConfig ? ` • ${room.bedConfig.split('+')[0].trim()}` : ''}${room.orientation ? ` • ${room.orientation}` : ''}`,
                          rateLabel: room.rateNpr > 0 ? `${formatRate(room.rateNpr)}/night` : undefined,
                          checkIn: searchQuery.checkIn,
                          checkOut: searchQuery.checkOut,
                          adults: searchQuery.adults,
                          children: searchQuery.children,
                          rooms: searchQuery.rooms,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="gold-gradient-btn px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center"
                      >
                        Quick Request
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Exclusive Offers & Stay Packages (Shown only when active offers are available) */}
      {availableOffers.length > 0 && (
        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#F3E8D8]/65 border-y border-[#C89B45]/25">
          <div className="max-w-[1360px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold text-[#5E1622]">
                  Special <span className="text-[#9C7228]">Offers &amp; Packages</span>
                </h2>
                <p className="text-sm sm:text-base text-[#2B1317]/75 mt-2 max-w-2xl">
                  Book directly with us for the best rates with no extra fees. Seasonal deals and curated stay packages with added perks, available only here.
                </p>
              </div>
              <Link
                to="/offers"
                className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5E1622] hover:text-[#9C7228]"
              >
                View All Offers →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {availableOffers.slice(0, 3).map((offer) => (
                <Link
                  key={offer.id}
                  to={`/offers/${offer.slug}`}
                  className="group rounded-3xl glass-ivory border-2 border-[#C89B45]/45 hover:border-[#5E1622] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 shadow-lg"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute top-3 inset-x-3 flex flex-wrap items-center justify-between gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-[#5E1622]/95 text-[#F2DFB0] text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold border border-[#DFBA6E]/35">
                          {offer.offerType}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#C89B45] to-[#DFBA6E] text-[#24090F] text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold shadow-md inline-flex items-center gap-1">
                          <Tag className="w-3 h-3 shrink-0" />
                          Offer · {offer.badge}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#9C7228] font-semibold">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>{offer.validUntil}</span>
                      </div>
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                        {offer.title}
                      </h3>
                      <div className="rounded-2xl bg-[#FBF6EE] border border-[#C89B45]/45 px-4 py-2.5 flex items-baseline justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9C7228]">
                          Special Offer Rate
                        </span>
                        <div className="text-right">
                          <span className="text-base sm:text-lg font-extrabold text-[#5E1622]">
                            {formatRate(offer.baseNpr)}
                          </span>
                          <span className="text-[11px] font-medium text-[#2B1317]/70 ml-1">
                            {offer.priceSuffix}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#2B1317]/85 leading-relaxed line-clamp-3">
                        {stripHtmlTags(offer.summary)}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-[#C89B45]/25">
                    <span className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] text-white border border-[#86EFAC]/40 shadow-md group-hover:brightness-110 transition">
                      View & Claim Offer →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Curated Kathmandu Sanctuary Experiences (Just below Offers) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7EFE4]">
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.26em] font-bold text-[#9C7228]">
              Things to Do Nearby
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-extrabold text-[#5E1622]">
              Explore Kathmandu Around Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                title: 'Pashupatinath Temple Walks',
                description:
                  'Walk just four minutes from our Pingalasthan hotel for peaceful morning temple visits or the evening Bagmati River Aarti.',
                image: hotelImages.pashupatinathCard,
                to: '/experiences/pashupatinath-temple-sanctuary',
                cta: 'View Temple Walk',
                featured: false,
              },
              {
                title: 'The Comfort Retreat',
                description:
                  'Rest in our quiet courtyard hotel where warm rooms, calm surroundings, and 24/7 personal service help you feel at home, steps from Pashupatinath Temple.',
                image: hotelImages.lobbySanctuary,
                to: '/about',
                cta: 'Explore Our Hotel',
                featured: true,
              },
              {
                title: 'Airport Transit & City Views',
                description:
                  'Just 5–7 minutes from Tribhuvan International Airport, with peaceful sunset views over Kathmandu and easy access to Boudhanath Stupa and historic squares.',
                image: hotelImages.rooftopKathmandu,
                to: '/experiences/airport-transit-city-views',
                cta: 'Explore Details',
                featured: false,
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className={`group rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${item.featured
                  ? 'relative bg-[#24090F] text-[#FAF5EE] border-2 border-[#DFBA6E]/70 shadow-2xl md:-my-3'
                  : 'bg-white border border-[#C89B45]/30 text-[#2B1317] shadow-md'
                  }`}
              >
                <div className={item.featured ? 'relative flex-1 flex flex-col justify-end min-h-[420px]' : ''}>
                  <div
                    className={
                      item.featured
                        ? 'absolute inset-0 overflow-hidden'
                        : 'aspect-[16/11] overflow-hidden'
                    }
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    {item.featured && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A060B] via-[#24090F]/70 to-black/20" />
                    )}
                  </div>

                  <div
                    className={`relative z-10 p-6 sm:p-7 space-y-3 ${item.featured ? 'border border-[#DFBA6E]/45 m-3 rounded-2xl bg-[#24090F]/75 backdrop-blur-sm' : ''
                      }`}
                  >
                    <h3
                      className={`font-editorial text-2xl font-bold leading-snug ${item.featured ? 'text-[#F2DFB0]' : 'text-[#5E1622]'
                        }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${item.featured ? 'text-[#EADBC8]/90' : 'text-[#2B1317]/75'
                        }`}
                    >
                      {stripHtmlTags(item.description)}
                    </p>
                    <div
                      className={`pt-2 text-[11px] uppercase tracking-[0.18em] font-bold inline-flex items-center gap-1.5 ${item.featured ? 'text-[#DFBA6E]' : 'text-[#5E1622] group-hover:text-[#9C7228]'
                        }`}
                    >
                      <span>{item.cta}</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Culinary Cards Preview (Each Card Opens /dining/:slug!) */}
      {diningList.length > 0 && (
        <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1360px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold text-[#5E1622]">
                  Aishwarya Kitchen &{' '}
                  <span className="text-[#9C7228]">Signature Dining</span>
                </h2>
              </div>
              <Link
                to="/dining"
                className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5E1622] hover:text-[#9C7228]"
              >
                Explore Full Dining Page →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {diningList.slice(0, 3).map((d) => (
                <Link
                  key={d.id}
                  to={`/dining/${d.slug}`}
                  className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24090F]">
                      {d.image && (
                        <img
                          src={d.image}
                          alt={d.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                      )}
                      {d.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest font-semibold">
                          {d.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                        {d.title}
                      </h3>
                      {d.summary && (
                        <p className="text-sm sm:text-base text-[#2B1317]/85 mt-2 leading-relaxed line-clamp-3">
                          {stripHtmlTags(d.summary)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-5 text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                    View Menu & Details →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Video Showcase Reels Section */}
      <VideoShowcaseSection
        onOpenInquiry={(note) => onOpenInquiry(note)}
      />

      {/* 7. Competitor Trust Matrix */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF5EE]">
        <div className="max-w-[1360px] mx-auto space-y-20">
          {/* Why Guests Choose Aishwarya Over Competitors & OTAs */}
          <div className="rounded-3xl glass-ivory p-6 sm:p-10 border-2 border-[#C89B45]/40">
            <div className="max-w-3xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-[#5E1622]">
                The Advantage of Booking Direct with Aishwarya
              </h2>
            </div>

            {/* Mobile Stacked Advantage Cards */}
            <div className="sm:hidden space-y-3">
              {COMPETITOR_ADVANTAGES.map((row) => (
                <div
                  key={row.feature}
                  className="rounded-2xl bg-[#5E1622]/5 border border-[#C89B45]/30 p-4 space-y-1.5"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                    {row.feature}
                  </div>
                  <div className="flex items-start gap-2 text-sm font-medium text-[#2B1317]">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{row.aishwarya}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop/Tablet Advantage Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#5E1622]/20 text-xs uppercase tracking-wider text-[#5E1622]">
                    <th className="py-3 pr-4">Stay Priority</th>
                    <th className="py-3 px-4 bg-[#5E1622]/8 rounded-t-xl">Aishwarya Direct Experience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C89B45]/25 text-sm">
                  {COMPETITOR_ADVANTAGES.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-4 pr-4 font-semibold text-[#5E1622]">{row.feature}</td>
                      <td className="py-4 px-4 bg-[#5E1622]/5 font-medium text-[#2B1317]">
                        <span className="inline-flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                          {row.aishwarya}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sacred Landmarks & Press Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622]">
                  Explore Nearby Landmarks
                </h2>
                <Link
                  to="/kathmandu"
                  className="text-xs font-bold uppercase tracking-wider text-[#5E1622]"
                >
                  Full Guide →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {nearbyLandmarksToShow.map((l) => (
                  <Link
                    key={l.id}
                    to={`/kathmandu/${l.slug}`}
                    className="rounded-2xl glass-ivory p-5 hover:-translate-y-1 transition"
                  >
                    {(l.category || l.driveOrWalk) && (
                      <div className="flex items-center justify-between text-xs text-[#9C7228] font-bold mb-1">
                        <span>{l.category}</span>
                        {l.driveOrWalk && (
                          <span className="inline-flex items-center gap-1">
                            <Landmark className="w-3.5 h-3.5" /> {l.driveOrWalk}
                          </span>
                        )}
                      </div>
                    )}
                    <h3 className="font-editorial text-lg font-bold text-[#5E1622] leading-snug">{l.name}</h3>
                    {l.distance && <p className="text-xs text-[#2B1317]/75 mt-1">{l.distance}</p>}
                    <span className="inline-block mt-3 text-[11px] font-bold uppercase tracking-wider text-[#5E1622]">
                      Read Visit Guide →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl glass-maroon text-[#FAF5EE] p-6 sm:p-8 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#DFBA6E]">
                Verified National Press
              </span>
              <h3 className="text-2xl sm:text-3xl font-editorial font-semibold">
                Featured Across Nepal’s Leading Media
              </h3>
              <div className="space-y-2.5">
                {PRESS_COVERAGE.map((p) => (
                  <a
                    key={p.publication}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3.5 rounded-xl bg-white/8 border border-[#DFBA6E]/25 hover:border-[#DFBA6E] transition"
                  >
                    <div className="text-xs font-bold text-[#F2DFB0]">{p.publication}</div>
                    <div className="text-xs text-[#EADBC8]/85 mt-0.5 line-clamp-1">{p.headline}</div>
                  </a>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-block text-xs font-bold uppercase tracking-wider text-[#DFBA6E] hover:underline pt-1"
              >
                Read Leadership & Full Story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBanner
        eyebrow="Direct Reservations: Best Available Rate"
        title="Ready for a Comfortable Stay in Kathmandu?"
        description="Book directly with Aishwarya Boutique Hotel for honest NPR & USD rates, quiet courtyard rooms, and 24/7 personal service steps from Pashupatinath Temple and Tribhuvan International Airport."
        primaryLabel="Book Now"
        onPrimaryClick={() => onOpenInquiry()}
        secondaryLabel="Explore Rooms & Suites"
        secondaryTo="/rooms"
      />
    </div>
  );
};
