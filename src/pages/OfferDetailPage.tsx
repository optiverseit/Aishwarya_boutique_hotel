import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Currency, OfferPackage, RoomCategory, SearchQuery } from '../types/hotel';
import {
  fetchOfferDetail,
  fetchOffersList,
  selectAppropriateOffers,
} from '../api/offersIntegration';
import { fetchRoomsList } from '../api/roomsIntegration';
import { formatPriceFromNpr } from '../utils/currency';
import { getAvailableOffers } from '../utils/offers';
import { BookingPopupModal } from '../components/BookingPopupModal';
import { updatePageSeo } from '../utils/seo';
import { RichTextContent, stripHtmlTags } from '../components/RichTextContent';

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
  const [offer, setOffer] = useState<OfferPackage | null>(null);
  const [embeddedRoom, setEmbeddedRoom] = useState<RoomCategory | null>(null);
  const [allOffers, setAllOffers] = useState<OfferPackage[]>([]);
  const [allRooms, setAllRooms] = useState<RoomCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    let active = true;

    const detailPromise = slug
      ? fetchOfferDetail(slug).then(({ offer: fetched, embeddedRoom: room }) => {
          if (!active) return;
          setOffer(fetched);
          setEmbeddedRoom(room);
        })
      : Promise.resolve().then(() => {
          if (!active) return;
          setOffer(null);
          setEmbeddedRoom(null);
        });

    const listPromise = fetchOffersList().then(({ offers }) => {
      if (active) setAllOffers(offers);
    });

    const roomsPromise = fetchRoomsList().then(({ rooms }) => {
      if (active) setAllRooms(rooms);
    });

    Promise.all([detailPromise, listPromise, roomsPromise]).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  const otherOffers = useMemo(() => {
    if (!offer) return [];
    return selectAppropriateOffers(getAvailableOffers(allOffers), offer, 2);
  }, [allOffers, offer]);

  useEffect(() => {
    if (!offer) return;
    const desc = stripHtmlTags(offer.summary || offer.targetAudience || '').slice(0, 160);
    updatePageSeo({
      title: `${offer.title} | Stay Packages — Aishwarya Boutique Hotel`,
      description:
        desc ||
        `${offer.title} direct stay package at Aishwarya Boutique Hotel, Kathmandu.`,
      path: `/offers/${offer.slug}`,
      image: offer.image,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Stay Packages', path: '/offers' },
        { name: offer.title, path: `/offers/${offer.slug}` },
      ],
      schema: {
        '@type': 'Offer',
        name: offer.title,
        description: desc,
        image: offer.image,
        priceCurrency: 'NPR',
        price: offer.baseNpr || undefined,
        availability: 'https://schema.org/InStock',
      },
    });
  }, [offer]);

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

  if (!offer || getAvailableOffers([offer]).length === 0) {
    return (
      <div className="pt-32 pb-20 px-5 sm:px-10 bg-[#FAF5EE] text-[#2B1317] min-h-[60vh]">
        <div className="max-w-[960px] mx-auto rounded-3xl glass-ivory p-10 text-center space-y-4 border border-[#C89B45]/40">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#5E1622]">
            No offers found
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            This offer is currently unavailable or has expired.
          </p>
          <Link
            to="/offers"
            className="maroon-gold-btn inline-flex items-center px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
          >
            Back to Offers &amp; Packages
          </Link>
        </div>
      </div>
    );
  }

  const matchedRoomFromList = allRooms.find(
    (r) => r.id === offer.recommendedRoomId || r.slug === embeddedRoom?.slug
  );
  const recommendedRoom = matchedRoomFromList ?? embeddedRoom ?? allRooms[0] ?? null;

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1320px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[250px] sm:h-[330px] lg:h-[360px] rounded-2xl overflow-hidden bg-[#24090F]">
            {offer.image && (
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/80 via-transparent to-black/25" />
            {offer.offerType && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest font-semibold border border-[#DFBA6E]/35">
                {offer.offerType}
              </span>
            )}
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              {(offer.validUntil || offer.durationHint) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#F2DFB0]">
                  {offer.validUntil && <span>{offer.validUntil}</span>}
                  {offer.durationHint && <span>{offer.durationHint}</span>}
                </div>
              )}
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
                  {offer.offerType && (
                    <span className="px-3 py-1 rounded-full bg-[#5E1622]/10">{offer.offerType}</span>
                  )}
                  {offer.validUntil && <span className="text-[#9C7228]">{offer.validUntil}</span>}
                  {offer.targetAudience && <span>{offer.targetAudience}</span>}
                </div>
                {offer.baseNpr > 0 && (
                  <div className="text-base font-extrabold text-[#5E1622]">
                    From {formatPriceFromNpr(offer.baseNpr, currency, nprToUsdRate)} {offer.priceSuffix}
                  </div>
                )}
                {offer.summary && (
                  <RichTextContent
                    content={offer.summary}
                    className="text-base mt-2"
                  />
                )}
              </div>

              {offer.perks.length > 0 && (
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
              )}

              {offer.itineraryHighlights.length > 0 && (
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
                        <p className="text-sm sm:text-base text-[#2B1317]/85 mt-1">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Linked Recommended Room Card */}
              {recommendedRoom && (
                <div className="pt-4 border-t border-[#C89B45]/30">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold mb-3">
                    Recommended Room Pairing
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
                      {(recommendedRoom.sizeSqM > 0 || recommendedRoom.orientation) && (
                        <p className="text-xs text-[#5E1622]/75 mt-1">
                          {recommendedRoom.sizeSqM > 0 ? `${recommendedRoom.sizeSqM} m²` : ''}
                          {recommendedRoom.sizeSqM > 0 && recommendedRoom.orientation ? ', ' : ''}
                          {recommendedRoom.orientation}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5E1622]">
                      Inspect Room →
                    </span>
                  </Link>
                </div>
              )}
            </div>
        </div>

        {/* Other Packages */}
        {otherOffers.length > 0 && (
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
                  {o.image && (
                    <img
                      src={o.image}
                      alt={o.title}
                      className="w-28 h-24 rounded-2xl object-cover shrink-0"
                    />
                  )}
                  <div>
                    {o.badge && (
                      <span className="text-[10px] uppercase tracking-widest text-[#5E1622] font-bold">
                        {o.badge}
                      </span>
                    )}
                    <h3 className="font-editorial text-2xl font-bold text-[#5E1622]">
                      {o.title}
                    </h3>
                    {o.baseNpr > 0 && (
                      <p className="text-xs text-[#9C7228] font-semibold mt-1">
                        From {formatPriceFromNpr(o.baseNpr, currency, nprToUsdRate)} {o.priceSuffix}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {recommendedRoom && (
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
          offerId={offer.id}
          offerRateNpr={offer.baseNpr}
          offerPriceSuffix={offer.priceSuffix}
        />
      )}
    </div>
  );
};
