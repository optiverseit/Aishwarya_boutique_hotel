import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Clock, Compass, MessageCircle } from 'lucide-react';
import { HOTEL_BRAND } from '../data/hotelData';
import {
  ExperienceCategory,
  HOTEL_EXPERIENCES,
} from '../data/experiencesData';
import { buildQuickRequestWhatsAppUrl } from '../utils/security';
import { PageCtaBanner } from '../components/PageCtaBanner';

const CATEGORIES: ExperienceCategory[] = [
  'All',
  'Temple Visits',
  'Food & Dining',
  'Transit & Business',
  'Heritage Tours',
  'Wellness',
];

interface ExperiencesPageProps {
  onOpenInquiry?: () => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({ onOpenInquiry }) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory>('All');

  const visible = HOTEL_EXPERIENCES.filter((item) =>
    selectedCategory === 'All' ? true : item.category === selectedCategory
  );

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-4 sm:px-8 lg:px-10">
        <div className="max-w-[1160px] mx-auto space-y-10 sm:space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <h1 className="text-3xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
                Boutique{' '}
                <span className="text-[#9C7228]">Experiences in Kathmandu</span>
              </h1>
              <p className="text-sm sm:text-base text-[#2B1317]/80 leading-relaxed">
                From morning temple walks at Pashupatinath and fresh veg &amp; non-veg dining to 24/7 airport pickup and private Kathmandu sightseeing tours. Click any experience to view full details.
              </p>
            </div>

            <Link
              to="/kathmandu"
              className="maroon-gold-btn px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start lg:self-auto"
            >
              <Compass className="w-4 h-4 text-[#DFBA6E]" />
              Explore Kathmandu Landmarks
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'maroon-gold-btn'
                    : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#5E1622]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visible.map((exp) => (
              <article
                key={exp.id}
                onClick={() => navigate(`/experiences/${exp.slug}`)}
                className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-widest font-semibold border border-[#DFBA6E]/35">
                      {exp.category}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#9C7228] font-semibold">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{exp.duration}</span>
                    </div>
                    <h2 className="font-editorial text-xl font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                      {exp.title}
                    </h2>
                    <p className="text-sm text-[#2B1317]/80 leading-relaxed">{exp.summary}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#C89B45]/20">
                      {exp.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#2B1317]/85">
                          <Check className="w-3.5 h-3.5 text-[#5E1622] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#C89B45]/25 flex flex-wrap items-center justify-between gap-2.5">
                  <Link
                    to={`/experiences/${exp.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-bold uppercase tracking-wider text-[#5E1622] hover:text-[#9C7228]"
                  >
                    View Details →
                  </Link>
                  <a
                    href={buildQuickRequestWhatsAppUrl(HOTEL_BRAND.phoneDigits, {
                      type: 'Experience',
                      title: exp.title,
                      subtitle: `${exp.category} • ${exp.duration}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="gold-gradient-btn px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Quick Request
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <PageCtaBanner
        eyebrow="Personal Trip Planning"
        title="Let Us Arrange Your Kathmandu Itinerary"
        description="From dawn Pashupatinath walks and private heritage day tours to 24/7 airport pickup, our front desk coordinates every detail around your schedule."
        primaryLabel="Plan Your Experience"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="Explore Kathmandu Guide"
        secondaryTo="/kathmandu"
      />
    </div>
  );
};
