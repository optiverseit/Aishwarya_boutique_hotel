import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Loader2, Tag } from 'lucide-react';
import { Currency, OfferPackage } from '../types/hotel';
import { fetchOffersList } from '../api/offersIntegration';
import { formatPriceFromNpr } from '../utils/currency';
import { getAvailableOffers } from '../utils/offers';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { stripHtmlTags } from '../components/RichTextContent';

interface OffersPageProps {
  currency: Currency;
  nprToUsdRate: number;
  onOpenInquiry?: () => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({
  currency,
  nprToUsdRate,
  onOpenInquiry,
}) => {
  const [offers, setOffers] = useState<OfferPackage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(9);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchOffersList().then(({ offers: fetched }) => {
      if (!active) return;
      setOffers(fetched);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const availableOffers = useMemo(() => getAvailableOffers(offers), [offers]);
  const categories = useMemo(
    () => [
      'All',
      ...Array.from(
        new Set(availableOffers.map((offer) => offer.offerType).filter((cat): cat is string => Boolean(cat)))
      ),
    ],
    [availableOffers]
  );
  const filteredOffers = useMemo(
    () =>
      selectedCategory === 'All'
        ? availableOffers
        : availableOffers.filter((offer) => offer.offerType === selectedCategory),
    [availableOffers, selectedCategory]
  );
  const visibleOffers = filteredOffers.slice(0, visibleCount);
  const hasMore = filteredOffers.length > visibleCount;

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(9);
  };

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl sm:text-5xl font-editorial font-extrabold text-[#5E1622]">
              Special <span className="text-[#9C7228]">Offers & Packages</span>
            </h1>
            <p className="text-sm sm:text-base text-[#2B1317]/80 leading-relaxed">
              Curated stay packages built around unhurried Pashupatinath darshan, seamless airport transfers, and direct-booking privileges with complete rate transparency.
            </p>
          </div>

          {!loading && categories.length > 1 && (
            <div className="w-full flex items-center gap-2 overflow-x-auto pb-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#5E1622] text-[#FAF5EE]'
                      : 'bg-[#FFFDF9] text-[#5E1622]/80 border border-[#5E1622]/15 hover:border-[#5E1622]/40'
                  }`}
                >
                  {cat}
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
          ) : availableOffers.length === 0 ? (
            <div className="rounded-3xl glass-ivory p-10 text-center space-y-4">
              <h2 className="text-2xl font-editorial font-bold text-[#5E1622]">
                No Seasonal Packages Available Right Now
              </h2>
              <p className="text-sm sm:text-base text-[#2B1317]/80 max-w-lg mx-auto">
                All packages are currently paused or concluded. Explore our rooms and suites for direct-booking rates anytime.
              </p>
              <Link
                to="/rooms"
                className="maroon-gold-btn px-6 py-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center"
              >
                Browse Suites &amp; Rooms →
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {visibleOffers.map((offer) => (
                <Link
                  key={offer.id}
                  to={`/offers/${offer.slug}`}
                  className="group rounded-3xl glass-ivory border-2 border-[#C89B45]/45 hover:border-[#5E1622] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 shadow-lg"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24090F]">
                      {offer.image && (
                        <img
                          src={offer.image}
                          alt={offer.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute top-3 inset-x-3 flex flex-wrap items-center justify-between gap-1.5">
                        {offer.offerType && (
                          <span className="px-2.5 py-1 rounded-full bg-[#5E1622]/95 text-[#F2DFB0] text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold border border-[#DFBA6E]/35">
                            {offer.offerType}
                          </span>
                        )}
                        {offer.badge && (
                          <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#C89B45] to-[#DFBA6E] text-[#24090F] text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold shadow-md inline-flex items-center gap-1">
                            <Tag className="w-3 h-3 shrink-0" />
                            Offer · {offer.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      {offer.validUntil && (
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9C7228]">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{offer.validUntil}</span>
                        </div>
                      )}
                      <h2 className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                        {offer.title}
                      </h2>
                      {offer.baseNpr > 0 && (
                        <div className="rounded-2xl bg-[#FBF6EE] border border-[#C89B45]/45 px-4 py-2.5 flex items-baseline justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9C7228]">
                            Special Offer Rate
                          </span>
                          <div className="text-right">
                            <span className="text-base sm:text-lg font-extrabold text-[#5E1622]">
                              {formatPriceFromNpr(offer.baseNpr, currency, nprToUsdRate)}
                            </span>
                            <span className="text-[11px] font-medium text-[#2B1317]/70 ml-1">
                              {offer.priceSuffix}
                            </span>
                          </div>
                        </div>
                      )}
                      {offer.summary && (
                        <p className="text-sm sm:text-[15px] text-[#2B1317]/85 leading-relaxed line-clamp-3">
                          {stripHtmlTags(offer.summary)}
                        </p>
                      )}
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
              {hasMore && (
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 9)}
                    className="maroon-gold-btn px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    See More →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <PageCtaBanner
        eyebrow="Direct Booking Benefits"
        title="Lock In Seasonal Savings & Package Perks"
        description="Reserve directly with our Pingalasthan desk to claim pilgrim packages, airport transit rates, and complimentary dining or late check-out perks with no middleman fees."
        primaryLabel="Claim an Offer Now"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="Compare All Rooms"
        secondaryTo="/rooms"
      />
    </div>
  );
};
