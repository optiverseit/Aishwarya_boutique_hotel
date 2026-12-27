import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Landmark, MapPin } from 'lucide-react';
import { Currency, SearchQuery } from '../types/hotel';
import { NEARBY_LANDMARKS, ROOM_CATEGORIES } from '../data/hotelData';
import { InlineReservationForm } from '../components/InlineReservationForm';
import { RichMarkdown } from '../components/RichMarkdown';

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
  const item = NEARBY_LANDMARKS.find((l) => l.slug === slug) ?? NEARBY_LANDMARKS[0];
  const recommendedRoom =
    ROOM_CATEGORIES.find((r) => r.id === item.recommendedRoomId) ?? ROOM_CATEGORIES[0];
  const others = NEARBY_LANDMARKS.filter((l) => l.id !== item.id).slice(0, 3);

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1320px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[220px] sm:h-[320px] lg:h-[360px] rounded-2xl overflow-hidden">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest border border-[#DFBA6E]/45">
              {item.category} - {item.driveOrWalk}
            </span>
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              <p
                className="text-xs text-[#F2DFB0]"
                style={{ fontFamily: 'var(--font-devanagari)' }}
              >
                {item.nepaliName}
              </p>
              <h1 className="text-3xl sm:text-4xl font-editorial font-bold mt-1">
                {item.name}
              </h1>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-7">

            <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#5E1622]" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Distance from Hotel
                    </div>
                    <div className="text-sm font-semibold">
                      {item.distance} ({item.driveOrWalk})
                    </div>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#5E1622]" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Recommended Hours
                    </div>
                    <div className="text-sm font-semibold">{item.bestTimeToVisit}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed text-justify">
                  {item.description}
                </p>
                <div className="pt-3 border-t border-[#C89B45]/25">
                  <RichMarkdown content={item.detailedGuide} />
                </div>
              </div>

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

              <div className="pt-4 border-t border-[#C89B45]/30">
                <div className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold mb-3">
                  Ideal Suite Pairing for This Visit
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
                      {recommendedRoom.orientation} • {recommendedRoom.sizeSqM} m²
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5E1622]">
                    Open Room →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl glass-ivory p-5 border-2 border-[#C89B45]/45">
              <div className="pb-4 mb-5 border-b border-[#5E1622]/15">
                <span className="text-xs uppercase tracking-[0.18em] text-[#7A1E2B] font-semibold inline-flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-[#C89B45]" />
                  Plan Your Visit & Stay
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
        </div>

        <div className="mt-16 pt-12 border-t border-[#C89B45]/30">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
            More Nearby Kathmandu Destinations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.id}
                to={`/experiences/${o.slug}`}
                className="rounded-3xl glass-ivory p-5 hover:-translate-y-1 transition"
              >
                <span className="text-[10px] uppercase tracking-widest text-[#9C7228] font-bold">
                  {o.category} - {o.driveOrWalk}
                </span>
                <h3 className="font-editorial text-2xl font-bold text-[#5E1622] mt-1">
                  {o.name}
                </h3>
                <p className="text-xs text-[#5E1622]/75 mt-1">{o.distance}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
