import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Currency, RoomCategory, SearchQuery } from '../types/hotel';
import { fetchRoomDetail, fetchRoomsList } from '../api/roomsIntegration';
import { validateDateRange } from '../utils/security';
import { formatPriceFromNpr } from '../utils/currency';
import { BookingPopupModal } from '../components/BookingPopupModal';
import { RoomAmenitiesList } from '../components/AmenityBadge';
import { updatePageSeo } from '../utils/seo';
import { RichTextContent, stripHtmlTags } from '../components/RichTextContent';

interface RoomDetailPageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
}

export const RoomDetailPage: React.FC<RoomDetailPageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const [room, setRoom] = useState<RoomCategory | null>(null);
  const [allRooms, setAllRooms] = useState<RoomCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [thumbStart, setThumbStart] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    setImgIdx(0);
    setThumbStart(0);
    setLoading(true);

    let active = true;
    const detailPromise = slug
      ? fetchRoomDetail(slug).then(({ room: fetched }) => {
          if (active) setRoom(fetched);
        })
      : Promise.resolve().then(() => {
          if (active) setRoom(null);
        });

    const listPromise = fetchRoomsList().then(({ rooms }) => {
      if (active) setAllRooms(rooms);
    });

    Promise.all([detailPromise, listPromise]).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!room) return;
    const desc = stripHtmlTags(room.description || room.tagline || '').slice(0, 160);
    const primaryImage = room.images?.[0]?.url;
    updatePageSeo({
      title: `${room.name} | Aishwarya Boutique Hotel Kathmandu`,
      description:
        desc ||
        `${room.name} at Aishwarya Boutique Hotel, Pingalasthan, Gaushala, Kathmandu — minutes from Pashupatinath Temple and Tribhuvan International Airport.`,
      path: `/rooms/${room.slug}`,
      image: primaryImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Rooms & Suites', path: '/rooms' },
        { name: room.name, path: `/rooms/${room.slug}` },
      ],
      schema: {
        '@type': 'HotelRoom',
        name: room.name,
        description: desc,
        image: primaryImage,
        occupancy: {
          '@type': 'QuantitativeValue',
          maxValue: (room.maxAdults || 2) + (room.maxChildren || 0),
        },
      },
    });
  }, [room]);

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

  if (!room) {
    return (
      <div className="pt-32 pb-20 px-5 sm:px-10 bg-[#FAF5EE] text-[#2B1317] min-h-[60vh]">
        <div className="max-w-[960px] mx-auto rounded-3xl glass-ivory p-10 text-center space-y-4 border border-[#C89B45]/40">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#5E1622]">
            No rooms found
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            This room is currently unavailable or could not be loaded from the server.
          </p>
          <Link
            to="/rooms"
            className="maroon-gold-btn inline-flex items-center px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
          >
            Back to Rooms &amp; Suites
          </Link>
        </div>
      </div>
    );
  }

  const visibleThumbs = room.images.slice(thumbStart, thumbStart + 3);
  const hasMoreThumbs = room.images.length > 3;

  const selectImage = (nextIdx: number) => {
    setImgIdx(nextIdx);
    if (nextIdx < thumbStart) {
      setThumbStart(nextIdx);
    } else if (nextIdx >= thumbStart + 3) {
      setThumbStart(Math.max(0, nextIdx - 2));
    }
  };

  const dateInfo = validateDateRange(searchQuery.checkIn, searchQuery.checkOut);
  const nights = dateInfo.valid ? dateInfo.nights : 1;
  const totalNpr = room.rateNpr * nights * searchQuery.rooms;

  const otherRooms = allRooms.filter((r) => r.id !== room.id && r.slug !== room.slug);

  return (
    <div className="pt-[62px] sm:pt-[82px] pb-20 bg-[#FAF5EE] text-[#2B1317] space-y-8">
      {/* Full-Width Room Gallery */}
      <div className="w-full">
        <div className="relative w-full h-[300px] sm:h-[410px] lg:h-[480px] overflow-hidden bg-[#24090F]">
          {room.images.length > 0 && (
            <img
              src={room.images[imgIdx]?.url ?? room.images[0].url}
              alt={room.images[imgIdx]?.caption ?? room.name}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />

          <div className="absolute top-7 sm:top-9 left-4 sm:left-6">
            <span className="px-3.5 py-1.5 rounded-2xl bg-[#5E1622] text-[#FAF5EE] text-[11px] font-semibold uppercase tracking-[0.16em] border border-[#DFBA6E]/50 inline-flex flex-col items-start leading-tight gap-0.5">
              <span>{room.category} Collection</span>
              {room.roomCount > 0 && <span>{room.roomCount} Units</span>}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="text-xl sm:text-3xl font-editorial font-bold text-white drop-shadow self-start sm:self-auto">
              {room.name}
            </div>

            {/* Overlaid 3-Thumbnail Selector (bottom-right) */}
            {room.images.length > 1 && (
              <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/45 backdrop-blur-md border border-white/15 self-end">
                {hasMoreThumbs && thumbStart > 0 && (
                  <button
                    type="button"
                    onClick={() => setThumbStart((prev) => Math.max(0, prev - 1))}
                    aria-label="Scroll thumbnails left"
                    className="p-1.5 rounded-xl bg-black/50 text-white hover:text-[#DFBA6E] transition cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}

                <div className="flex items-center gap-1.5">
                  {visibleThumbs.map((img, offset) => {
                    const actualIdx = thumbStart + offset;
                    const isActive = actualIdx === imgIdx;
                    return (
                      <button
                        key={img.url + actualIdx}
                        type="button"
                        onClick={() => selectImage(actualIdx)}
                        aria-label={`View photo ${actualIdx + 1}: ${img.caption}`}
                        className={`relative w-16 h-11 sm:w-24 sm:h-14 md:w-28 md:h-16 rounded-xl overflow-hidden border-2 transition cursor-pointer shrink-0 ${
                          isActive
                            ? 'border-[#DFBA6E] ring-2 ring-[#DFBA6E]/50 opacity-100'
                            : 'border-white/25 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                      </button>
                    );
                  })}
                </div>

                {hasMoreThumbs && (
                  <button
                    type="button"
                    onClick={() =>
                      setThumbStart((prev) =>
                        prev + 3 < room.images.length ? prev + 1 : 0
                      )
                    }
                    aria-label="Scroll thumbnails right"
                    className="p-1.5 rounded-xl bg-black/50 text-white hover:text-[#DFBA6E] transition cursor-pointer shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full px-5 sm:px-10 lg:px-16 space-y-8">

        {/* Room Summary & Book This Room Bar */}
        <div className="rounded-3xl glass-ivory p-5 sm:p-6 border-2 border-[#C89B45]/45 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold">
              Direct Boutique Rate
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <div className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622]">
                {formatPriceFromNpr(room.rateNpr, currency, nprToUsdRate)}
                <span className="text-sm font-sans font-normal text-[#5E1622]/70"> / night</span>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#9C7228]">
                Total for {nights} {nights === 1 ? 'Night' : 'Nights'}, {searchQuery.rooms}{' '}
                {searchQuery.rooms === 1 ? 'Room' : 'Rooms'}:{' '}
                {formatPriceFromNpr(totalNpr, currency, nprToUsdRate)}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="maroon-gold-btn px-7 py-3.5 rounded-xl text-sm font-semibold tracking-wide shrink-0 cursor-pointer"
          >
            Book This Room
          </button>
        </div>

        {/* Full-Width Room Experience */}
        <div className="space-y-7">
          {/* Room Heading & Narrative */}
          <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-5">
            <div>
              {room.nepaliSubtitle && (
                <p
                  className="text-sm text-[#7A1E2B] font-medium"
                  style={{ fontFamily: 'var(--font-devanagari)' }}
                >
                  {room.nepaliSubtitle}
                </p>
              )}
              <h1 className="text-3xl sm:text-5xl font-editorial font-bold text-[#5E1622] mt-1">
                {room.name}
              </h1>
              {room.tagline && (
                <p className="text-base text-[#5E1622]/85 mt-2 font-medium">{room.tagline}</p>
              )}
            </div>

            {(room.sizeSqM > 0 ||
              room.maxAdults + room.maxChildren > 0 ||
              Boolean(room.bedConfig) ||
              Boolean(room.orientation)) && (
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3">
                {room.sizeSqM > 0 && (
                  <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                      Dimensions
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1">
                      {room.sizeSqM} m²
                    </div>
                  </div>
                )}
                {room.maxAdults + room.maxChildren > 0 && (
                  <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                      Max Guests
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#5E1622] shrink-0" />
                      <span>
                        {room.maxAdults} Adults
                        {room.maxChildren > 0
                          ? `, ${room.maxChildren} ${room.maxChildren === 1 ? 'Child' : 'Children'}`
                          : ''}
                      </span>
                    </div>
                  </div>
                )}
                {room.bedConfig && (
                  <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                      Bedding
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-start gap-1.5 leading-snug">
                      <BedDouble className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                      <span className="min-w-0 break-words">{room.bedConfig}</span>
                    </div>
                  </div>
                )}
                {room.orientation && (
                  <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                      Orientation
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-[#5E1622] shrink-0" />
                      <span className="min-w-0 break-words">{room.orientation}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {room.description && (
              <div className="space-y-4 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
                <div className="space-y-2.5">
                  <h3 className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] text-left">
                    Room Overview
                  </h3>
                  <p>
                    <strong className="text-[#5E1622]">{room.name}</strong>
                    {room.sizeSqM > 0 ? ` (${room.sizeSqM} m²)` : ''} offers{' '}
                    <em>peaceful, comfortable accommodation</em> in{' '}
                    <strong className="text-[#5E1622]">Pingalasthan, Gaushala</strong>.
                  </p>
                  <RichTextContent content={room.description} />
                </div>
              </div>
            )}

            {room.architecturalStory && (
              <div className="p-4 rounded-2xl bg-[#5E1622]/5 border-l-4 border-[#5E1622] text-sm text-[#5E1622]">
                {room.architecturalStory}
              </div>
            )}

            {room.amenities.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#7A1E2B] font-semibold mb-3">
                  All Room Amenities
                </h2>
                <RoomAmenitiesList amenities={room.amenities} showLabel={false} size="md" />
              </div>
            )}

            {room.highlights.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#7A1E2B] font-semibold mb-3">
                  Included Comforts & Services
                </h2>
                <div className="flex flex-col gap-2.5">
                  {room.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-[#C89B45]/20 text-sm text-[#2B1317]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {room.policies.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#7A1E2B] font-semibold mb-3">
                  Direct Stay Policies
                </h2>
                <ul className="space-y-2">
                  {room.policies.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm sm:text-base text-[#2B1317]/85">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Explore Other Suites */}
        {otherRooms.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#C89B45]/30">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
              Compare Other Suites & Rooms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherRooms.map((other) => (
                <Link
                  key={other.id}
                  to={`/rooms/${other.slug}`}
                  onClick={() => setImgIdx(0)}
                  className="group rounded-3xl glass-ivory overflow-hidden hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#24090F]">
                    {other.images[0]?.url && (
                      <img
                        src={other.images[0].url}
                        alt={other.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest">
                      {other.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-editorial text-2xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B]">
                      {other.name}
                    </h3>
                    {(other.sizeSqM > 0 || other.orientation) && (
                      <p className="text-xs text-[#5E1622]/75 mt-1">
                        {other.sizeSqM > 0 ? `${other.sizeSqM} m²` : ''}
                        {other.sizeSqM > 0 && other.orientation ? ', ' : ''}
                        {other.orientation}
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between text-sm font-semibold text-[#5E1622]">
                      <span>
                        {other.rateNpr > 0
                          ? `${formatPriceFromNpr(other.rateNpr, currency, nprToUsdRate)}/night`
                          : ''}
                      </span>
                      <span className="text-xs uppercase tracking-wider text-[#9C7228]">
                        View Room →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <BookingPopupModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        searchQuery={searchQuery}
        selectedRoom={room}
        initialNote={`Direct Inquiry for ${room.name}`}
        currency={currency}
        nprToUsdRate={nprToUsdRate}
        lockedCategoryLabel="Selected Room / Suite"
        lockedCategoryTitle={`${room.name} - ${formatPriceFromNpr(room.rateNpr, currency, nprToUsdRate)}/night`}
      />
    </div>
  );
};
