import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock, Compass, Loader2, Users } from 'lucide-react';
import {
  ApiExperience,
  fetchExperienceDetail,
  fetchExperiencesList,
} from '../api/experiencesIntegration';
import { updatePageSeo } from '../utils/seo';
import { RichTextContent, stripHtmlTags } from '../components/RichTextContent';

export const CuratedExperienceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [exp, setExp] = useState<ApiExperience | null>(null);
  const [allExperiences, setAllExperiences] = useState<ApiExperience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    let active = true;

    const detailPromise = slug
      ? fetchExperienceDetail(slug).then(({ experience }) => {
          if (active) setExp(experience);
        })
      : Promise.resolve().then(() => {
          if (active) setExp(null);
        });

    const listPromise = fetchExperiencesList().then(({ experiences }) => {
      if (active) setAllExperiences(experiences);
    });

    Promise.all([detailPromise, listPromise]).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!exp) return;
    const desc = stripHtmlTags(exp.summary || exp.story || '').slice(0, 160);
    updatePageSeo({
      title: `${exp.title} | Guest Experiences — Aishwarya Boutique Hotel`,
      description:
        desc ||
        `${exp.title} curated guest experience at Aishwarya Boutique Hotel, Kathmandu.`,
      path: `/experiences/${exp.slug}`,
      image: exp.image,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Experiences', path: '/experiences' },
        { name: exp.title, path: `/experiences/${exp.slug}` },
      ],
      schema: {
        '@type': 'TouristAttraction',
        name: exp.title,
        description: desc,
        image: exp.image,
      },
    });
  }, [exp]);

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

  if (!exp) {
    return (
      <div className="pt-32 pb-20 px-5 sm:px-10 bg-[#FAF5EE] text-[#2B1317] min-h-[60vh]">
        <div className="max-w-[960px] mx-auto rounded-3xl glass-ivory p-10 text-center space-y-4 border border-[#C89B45]/40">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#5E1622]">
            No experiences found
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            This experience is currently unavailable or could not be loaded from the server.
          </p>
          <Link
            to="/experiences"
            className="maroon-gold-btn inline-flex items-center px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
          >
            Back to Experiences
          </Link>
        </div>
      </div>
    );
  }

  const others = allExperiences
    .filter((e) => e.id !== exp.id && e.slug !== exp.slug)
    .slice(0, 3);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1320px] mx-auto space-y-8">
        {/* Full-Width Hero Banner */}
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[220px] sm:h-[320px] lg:h-[360px] rounded-2xl overflow-hidden bg-[#24090F]">
            {exp.image && (
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            {exp.categoryName && (
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-[10px] sm:text-xs uppercase tracking-widest font-semibold border border-[#DFBA6E]/45">
                {exp.categoryName}
              </span>
            )}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-[#FAF5EE]">
              {exp.duration && (
                <div className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#F2DFB0] font-semibold">
                  {exp.duration}
                </div>
              )}
              <h1 className="text-2xl sm:text-4xl font-editorial font-bold mt-1 leading-snug">
                {exp.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Full-Width Experience Details */}
        <div className="rounded-3xl glass-ivory p-5 sm:p-8 space-y-6">
          {(exp.duration || exp.bestFor) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exp.duration && (
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#5E1622] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Timing &amp; Access
                    </div>
                    <div className="text-xs sm:text-sm font-semibold break-words">{exp.duration}</div>
                  </div>
                </div>
              )}
              {exp.bestFor && (
                <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#5E1622] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      Ideal For
                    </div>
                    <div className="text-xs sm:text-sm font-semibold break-words">{exp.bestFor}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {exp.summary && (
            <RichTextContent
              content={exp.summary}
              className="text-sm sm:text-base"
            />
          )}

          {exp.story && (
            <div className="pt-2 border-t border-[#C89B45]/25">
              <RichTextContent
                content={exp.story}
                className="text-sm sm:text-base"
              />
            </div>
          )}

          {exp.highlights.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                What’s Included &amp; Concierge Support
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {exp.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-[#C89B45]/25 text-xs sm:text-sm"
                  >
                    <Check className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {exp.tips.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                Helpful Guest Tips
              </h2>
              <div className="space-y-2">
                {exp.tips.map((tip) => (
                  <div
                    key={tip}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#5E1622]/5 border border-[#5E1622]/15 text-xs sm:text-sm sm:text-base text-[#2B1317]/85"
                  >
                    <Compass className="w-4 h-4 text-[#9C7228] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Explore Other Experiences */}
        {others.length > 0 && (
          <div className="pt-6 border-t border-[#C89B45]/30">
            <h2 className="text-2xl font-editorial font-bold text-[#5E1622] mb-5">
              More Curated Experiences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {others.map((o) => (
                <Link
                  key={o.id}
                  to={`/experiences/${o.slug}`}
                  className="group rounded-3xl glass-ivory overflow-hidden hover:-translate-y-1 transition"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#24090F]">
                    {o.image && (
                      <img
                        src={o.image}
                        alt={o.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    {o.categoryName && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] uppercase tracking-wider font-semibold">
                        {o.categoryName}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-editorial text-lg font-bold text-[#5E1622]">
                      {o.title}
                    </h3>
                    {o.duration && (
                      <p className="text-xs text-[#9C7228] font-medium mt-1">{o.duration}</p>
                    )}
                    <div className="mt-3 text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                      View Details →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
