import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Currency, SearchQuery } from '../types/hotel';
import { ROOM_CATEGORIES } from '../data/hotelData';
import { validateDateRange } from '../utils/security';
import { formatPriceFromNpr } from '../utils/currency';
import { BookingPopupModal } from '../components/BookingPopupModal';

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
  const room = ROOM_CATEGORIES.find((r) => r.slug === slug) ?? ROOM_CATEGORIES[0];
  const [imgIdx, setImgIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  const dateInfo = validateDateRange(searchQuery.checkIn, searchQuery.checkOut);
  const nights = dateInfo.valid ? dateInfo.nights : 1;
  const totalNpr = room.rateNpr * nights * searchQuery.rooms;

  const otherRooms = ROOM_CATEGORIES.filter((r) => r.id !== room.id);

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1160px] mx-auto space-y-8">
        {/* Full-Width Room Gallery */}
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden bg-[#24090F]">
            <img
              src={room.images[imgIdx]?.url ?? room.images[0].url}
              alt={room.images[imgIdx]?.caption ?? room.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/80 via-transparent to-black/25" />

            {room.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImgIdx((p) => (p - 1 + room.images.length) % room.images.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 border border-white/25 text-white hover:border-[#DFBA6E] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setImgIdx((p) => (p + 1) % room.images.length)}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 border border-white/25 text-white hover:border-[#DFBA6E] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="absolute top-4 left-4">
              <span className="px-3.5 py-1.5 rounded-2xl bg-[#5E1622] text-[#FAF5EE] text-[11px] font-semibold uppercase tracking-[0.16em] border border-[#DFBA6E]/50 inline-flex flex-col items-start leading-tight gap-0.5">
                <span>{room.category} Collection</span>
                <span>{room.roomCount} Units</span>
              </span>
            </div>

            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
              <span className="px-3 py-1.5 rounded-xl bg-black/55 backdrop-blur-md text-xs text-[#FAF5EE]">
                {room.images[imgIdx]?.caption}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-3 gap-2.5 mt-2.5">
            {room.images.map((img, i) => (
              <button
                key={img.url + i}
                type="button"
                onClick={() => setImgIdx(i)}
                className={`relative aspect-[21/9] rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                  i === imgIdx
                    ? 'border-[#5E1622] shadow-md'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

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
              <p
                className="text-sm text-[#7A1E2B] font-medium"
                style={{ fontFamily: 'var(--font-devanagari)' }}
              >
                {room.nepaliSubtitle}
              </p>
              <h1 className="text-3xl sm:text-5xl font-editorial font-bold text-[#5E1622] mt-1">
                {room.name}
              </h1>
              <p className="text-base text-[#5E1622]/85 mt-2 font-medium">{room.tagline}</p>
            </div>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                  Dimensions
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1">
                  {room.sizeSqM} m²
                </div>
              </div>
              <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                  Max Guests
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#5E1622] shrink-0" />
                  <span>
                    {room.maxAdults} Adults, {room.maxChildren}{' '}
                    {room.maxChildren === 1 ? 'Child' : 'Children'}
                  </span>
                </div>
              </div>
              <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                  Bedding
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-start gap-1.5 leading-snug">
                  <BedDouble className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                  <span className="min-w-0 break-words">{room.bedConfig}</span>
                </div>
              </div>
              <div className="min-w-0 p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-semibold">
                  Orientation
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#2B1317] mt-1 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-[#5E1622] shrink-0" />
                  <span className="min-w-0 break-words">{room.orientation}</span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
              {room.description}
            </p>
            <div className="p-4 rounded-2xl bg-[#5E1622]/5 border-l-4 border-[#5E1622] text-sm text-[#5E1622]">
              {room.architecturalStory}
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#7A1E2B] font-semibold mb-3">
                Included Comforts & Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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

            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#7A1E2B] font-semibold mb-3">
                Direct Stay Policies
              </h2>
              <ul className="space-y-2">
                {room.policies.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-[#2B1317]/80">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Explore Other Suites */}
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
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={other.images[0].url}
                    alt={other.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest">
                    {other.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-editorial text-2xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B]">
                    {other.name}
                  </h3>
                  <p className="text-xs text-[#5E1622]/75 mt-1">
                    {other.sizeSqM} m² • {other.orientation}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-sm font-semibold text-[#5E1622]">
                    <span>
                      {formatPriceFromNpr(other.rateNpr, currency, nprToUsdRate)}/night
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
