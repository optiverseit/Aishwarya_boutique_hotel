import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { DINING_EXPERIENCES } from '../data/hotelData';
import { PageCtaBanner } from '../components/PageCtaBanner';

interface DiningPageProps {
  onOpenInquiry?: () => void;
}

export const DiningPage: React.FC<DiningPageProps> = ({ onOpenInquiry }) => {
  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-5 sm:px-8 lg:px-10">
        <div className="max-w-[1160px] mx-auto space-y-12">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl font-editorial font-extrabold text-[#5E1622]">
            Nepali Heritage,{' '}
            <span className="text-[#9C7228]">Sattvic Care & Global Dining</span>
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80 leading-relaxed">
            Thoughtfully crafted for spiritual pilgrims, local connoisseurs, and international guests seeking comforting Himalayan flavors, pure vegetarian Sattvic meals, and effortless hospitality near Pashupatinath and TIA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DINING_EXPERIENCES.map((exp) => (
            <Link
              key={exp.id}
              to={`/dining/${exp.slug}`}
              className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[11px] uppercase tracking-widest font-semibold">
                    {exp.badge}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                    {exp.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#9C7228]">{exp.subtitle}</p>
                  <p className="text-sm text-[#2B1317]/80 leading-relaxed">{exp.summary}</p>
                  <div className="pt-2 space-y-1.5 text-xs text-[#5E1622]/80">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#5E1622]" /> {exp.hours}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#5E1622]" /> {exp.seating}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#C89B45]/25">
                <span className="maroon-gold-btn w-full py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center">
                  Open Full Menu Page →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      </div>

      <PageCtaBanner
        eyebrow="Aishwarya Kitchen • Pure Veg & Multi-Cuisine"
        title="Dine Fresh or Request Pure Sattvic Meals"
        description="Enjoy authentic Nepali thalis, Newari dishes, continental favorites, and freshly prepared no-onion, no-garlic Sattvic meals during your stay in Kathmandu."
        primaryLabel="Plan Stay & Meals"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="Explore Rooms & Suites"
        secondaryTo="/rooms"
      />
    </div>
  );
};
