import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Landmark, Plane } from 'lucide-react';
import { NEARBY_LANDMARKS } from '../data/hotelData';
import { LandmarkItem } from '../types/hotel';
import { PageCtaBanner } from '../components/PageCtaBanner';

const FILTERS: ('All' | LandmarkItem['category'])[] = [
  'All',
  'Sacred',
  'Transit',
  'Heritage',
  'Commerce',
];

interface KathmanduPageProps {
  onOpenInquiry?: () => void;
}

export const KathmanduPage: React.FC<KathmanduPageProps> = ({ onOpenInquiry }) => {
  const [filter, setFilter] = useState<'All' | LandmarkItem['category']>('All');

  const visible = NEARBY_LANDMARKS.filter((item) =>
    filter === 'All' ? true : item.category === filter
  );

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-5 sm:px-8 lg:px-10">
        <div className="max-w-[1160px] mx-auto space-y-12">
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

        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filter === cat
                  ? 'maroon-gold-btn'
                  : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#5E1622]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((item) => (
            <Link
              key={item.id}
              to={`/kathmandu/${item.slug}`}
              className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 inset-x-3 flex justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest font-semibold">
                      {item.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#5E1622] text-[11px] font-bold inline-flex items-center gap-1">
                      {item.category === 'Transit' ? (
                        <Plane className="w-3 h-3 text-[#5E1622]" />
                      ) : (
                        <Landmark className="w-3 h-3 text-[#5E1622]" />
                      )}
                      {item.driveOrWalk}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex flex-col gap-0.5 text-xs text-[#9C7228] font-medium">
                    <span style={{ fontFamily: 'var(--font-devanagari)' }}>
                      {item.nepaliName}
                    </span>
                    <span className="text-[#5E1622]/75">{item.distance}</span>
                  </div>
                  <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                    {item.name}
                  </h2>
                  <p className="text-sm text-[#2B1317]/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
              <div className="px-6 pb-5 text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                Open Full Destination Guide →
              </div>
            </Link>
          ))}
        </div>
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
