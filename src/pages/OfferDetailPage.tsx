import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Currency, SearchQuery } from '../types/hotel';
import { OFFER_PACKAGES, ROOM_CATEGORIES } from '../data/hotelData';
import { formatPriceFromNpr } from '../utils/currency';
import { BookingPopupModal } from '../components/BookingPopupModal';

interface OfferDetailPageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
}

export const OfferDetailPage: React.FC<OfferDetailPageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const [bookingOpen, setBookingOpen] = useState(false);
  const offer = OFFER_PACKAGES.find((o) => o.slug === slug) ?? OFFER_PACKAGES[0];
  const recommendedRoom =
    ROOM_CATEGORIES.find((r) => r.id === offer.recommendedRoomId) ?? ROOM_CATEGORIES[0];
  const otherOffers = OFFER_PACKAGES.filter((o) => o.id !== offer.id);

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1160px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden">
            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/80 via-transparent to-black/25" />
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest font-semibold border border-[#DFBA6E]/35">
              {offer.offerType}
            </span>
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#F2DFB0]">
                <span>{offer.validUntil}</span>
                <span>{offer.durationHint}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-editorial font-bold mt-1">
                {offer.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Offer Rate & Book This Offer Bar */}
        <div className="rounded-3xl glass-ivory p-5 sm:p-6 border-2 border-[#C89B45]/45 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold">
              Special Offer Rate
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <div className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622]">
                {formatPriceFromNpr(offer.baseNpr, currency, nprToUsdRate)}
                <span className="text-sm font-sans font-normal text-[#5E1622]/70">
                  {' '}
                  {offer.priceSuffix}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-[#9C7228]">
                <span>{offer.validUntil}</span>
                <span>{offer.durationHint}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="maroon-gold-btn px-7 py-3.5 rounded-xl text-sm font-semibold tracking-wide shrink-0 cursor-pointer"
          >
            Book This Offer
          </button>
        </div>

        {/* Full-Width Offer Details */}
        <div className="space-y-7">

            <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5E1622] mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#5E1622]/10">{offer.offerType}</span>
                  <span className="text-[#9C7228]">{offer.validUntil}</span>
                  <span>{offer.targetAudience}</span>
                </div>
                <div className="text-base font-extrabold text-[#5E1622]">
                  From {formatPriceFromNpr(offer.baseNpr, currency, nprToUsdRate)} {offer.priceSuffix}
                </div>
                <p className="text-base text-[#2B1317]/85 mt-2 leading-relaxed">
                  {offer.summary}
                </p>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                  Included Direct Package Perks
                </h2>
                <ul className="space-y-2.5">
                  {offer.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#C89B45]/25 text-sm"
                    >
                      <Check className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                  Suggested Stay Rhythm
                </h2>
                <div className="space-y-3">
                  {offer.itineraryHighlights.map((item) => (
                    <div
                      key={item.step}
                      className="p-4 rounded-2xl bg-[#5E1622]/5 border border-[#5E1622]/15"
                    >
                      <div className="font-editorial text-xl font-bold text-[#5E1622]">
                        {item.step}
                      </div>
                      <p className="text-sm text-[#2B1317]/80 mt-1">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Linked Recommended Room Card */}
              <div className="pt-4 border-t border-[#C89B45]/30">
                <div className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold mb-3">
                  Recommended Room Pairing
                </div>
                <Link
                  to={`/rooms/${recommendedRoom.slug}`}
                  className="flex flex-col sm:flex-row gap-4 items-center p-4 rounded-2xl bg-white border border-[#C89B45]/40 hover:border-[#5E1622] transition"
                >
                  <img
                    src={recommendedRoom.images[0].url}
                    alt={recommendedRoom.name}
                    className="w-full sm:w-32 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-editorial text-xl font-bold text-[#5E1622]">
                      {recommendedRoom.name}
                    </h3>
                    <p className="text-xs text-[#5E1622]/75 mt-1">
                      {recommendedRoom.sizeSqM} m², {recommendedRoom.orientation}
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5E1622]">
                    Inspect Room →
                  </span>
                </Link>
              </div>
            </div>
        </div>

        {/* Other Packages */}
        <div className="mt-16 pt-12 border-t border-[#C89B45]/30">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
            More Direct Stay Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherOffers.map((o) => (
              <Link
                key={o.id}
                to={`/offers/${o.slug}`}
                className="rounded-3xl glass-ivory p-5 flex gap-4 items-center hover:-translate-y-1 transition"
              >
                <img
                  src={o.image}
                  alt={o.title}
                  className="w-28 h-24 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#5E1622] font-bold">
                    {o.badge}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#5E1622]">
                    {o.title}
                  </h3>
                  <p className="text-xs text-[#9C7228] font-semibold mt-1">
                    From {formatPriceFromNpr(o.baseNpr, currency, nprToUsdRate)} {o.priceSuffix}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <BookingPopupModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        searchQuery={{ ...searchQuery, purpose: offer.purpose }}
        selectedRoom={recommendedRoom}
        initialNote={`Package Inquiry: ${offer.title}`}
        currency={currency}
        nprToUsdRate={nprToUsdRate}
        lockedCategoryLabel="Selected Offer Package"
        lockedCategoryTitle={`${offer.title} (${recommendedRoom.name})`}
      />
    </div>
  );
};
