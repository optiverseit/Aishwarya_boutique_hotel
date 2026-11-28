import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock, Compass, Users } from 'lucide-react';
import { HOTEL_EXPERIENCES } from '../data/experiencesData';

export const CuratedExperienceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const exp = HOTEL_EXPERIENCES.find((e) => e.slug === slug) ?? HOTEL_EXPERIENCES[0];
  const others = HOTEL_EXPERIENCES.filter((e) => e.id !== exp.id).slice(0, 3);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1160px] mx-auto space-y-8">
        {/* Full-Width Hero Banner */}
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[240px] sm:h-[380px] lg:h-[440px] rounded-2xl overflow-hidden">
            <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-[10px] sm:text-xs uppercase tracking-widest font-semibold border border-[#DFBA6E]/45">
              {exp.category}
            </span>
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-[#FAF5EE]">
              <div className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#F2DFB0] font-semibold">
                {exp.duration}
              </div>
              <h1 className="text-2xl sm:text-4xl font-editorial font-bold mt-1 leading-snug">
                {exp.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Full-Width Experience Details */}
        <div className="rounded-3xl glass-ivory p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#5E1622] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                  Timing &amp; Access
                </div>
                <div className="text-xs sm:text-sm font-semibold break-words">{exp.duration}</div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
              <Users className="w-5 h-5 text-[#5E1622] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                  Ideal For
                </div>
                <div className="text-xs sm:text-sm font-semibold break-words">{exp.bestFor}</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
            <p>{exp.summary}</p>
            <p>{exp.story}</p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
              What’s Included &amp; Concierge Support
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {exp.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white/85 border border-[#C89B45]/25 text-xs sm:text-sm text-[#2B1317]"
                >
                  <Check className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
              Helpful Guest Tips
            </h2>
            <div className="space-y-2">
              {exp.tips.map((tip) => (
                <div
                  key={tip}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#5E1622]/5 border border-[#5E1622]/15 text-xs sm:text-sm text-[#5E1622]"
                >
                  <Compass className="w-4 h-4 text-[#9C7228] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* More Experiences */}
        <div className="pt-8 border-t border-[#C89B45]/30">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-6">
            More Curated Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((other) => (
              <Link
                key={other.id}
                to={`/experiences/${other.slug}`}
                className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={other.image}
                      alt={other.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-wider font-semibold">
                      {other.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-editorial text-lg font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                      {other.title}
                    </h3>
                    <p className="text-xs text-[#9C7228] font-semibold">{other.duration}</p>
                  </div>
                </div>
                <div className="px-5 pb-4 text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                  View Details →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
