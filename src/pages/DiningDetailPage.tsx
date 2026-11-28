import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Currency } from '../types/hotel';
import { DINING_EXPERIENCES } from '../data/hotelData';
import { formatPriceFromNpr } from '../utils/currency';

interface DiningDetailPageProps {
  currency: Currency;
  nprToUsdRate: number;
}

export const DiningDetailPage: React.FC<DiningDetailPageProps> = ({
  currency,
  nprToUsdRate,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const exp = DINING_EXPERIENCES.find((d) => d.slug === slug) ?? DINING_EXPERIENCES[0];
  const others = DINING_EXPERIENCES.filter((d) => d.id !== exp.id);

  return (
    <div className="pt-28 pb-20 px-5 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1160px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden">
            <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest border border-[#DFBA6E]/45">
              {exp.badge}
            </span>
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              <h1 className="text-3xl sm:text-4xl font-editorial font-bold">{exp.title}</h1>
              <p className="text-sm text-[#F2DFB0] mt-1">{exp.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="space-y-7">

            <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#5E1622]" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Service Hours
                    </div>
                    <div className="text-sm font-semibold">{exp.hours}</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#5E1622]" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Seating
                    </div>
                    <div className="text-sm font-semibold">{exp.seating}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
                <p>{exp.summary}</p>
                <p>{exp.story}</p>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                  Featured Menu Selection
                </h2>
                <div className="space-y-3">
                  {exp.items.map((dish) => (
                    <div
                      key={dish.name}
                      className="p-4 rounded-2xl bg-white/90 border border-[#C89B45]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-editorial text-xl font-bold text-[#5E1622]">
                            {dish.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#5E1622]/10 text-[#5E1622] text-[10px] font-semibold uppercase tracking-wider">
                            {dish.tag}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#2B1317]/75 mt-1">{dish.note}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#9C7228]">
                        {formatPriceFromNpr(dish.priceNpr, currency, nprToUsdRate)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-2.5">
                  Kitchen Care & Dietary Notes
                </h2>
                <div className="space-y-2">
                  {exp.dietaryNotes.map((note) => (
                    <div key={note} className="flex items-center gap-2.5 text-sm text-[#5E1622]">
                      <CheckCircle2 className="w-4 h-4 text-[#5E1622] shrink-0" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#C89B45]/30">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
            Explore Other Dining Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {others.map((d) => (
              <Link
                key={d.id}
                to={`/dining/${d.slug}`}
                className="rounded-3xl glass-ivory p-5 flex gap-4 items-center hover:-translate-y-1 transition"
              >
                <img
                  src={d.image}
                  alt={d.title}
                  className="w-28 h-24 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#9C7228] font-bold">
                    {d.badge}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#5E1622]">{d.title}</h3>
                  <p className="text-xs text-[#5E1622]/75 mt-1">{d.hours}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
