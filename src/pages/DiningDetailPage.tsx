import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Loader2, MapPin } from 'lucide-react';
import { Currency } from '../types/hotel';
import {
  ApiDiningVenue,
  fetchDiningDetail,
  fetchDiningList,
} from '../api/diningIntegration';
import { formatPriceFromNpr } from '../utils/currency';
import { updatePageSeo } from '../utils/seo';
import { RichTextContent, stripHtmlTags } from '../components/RichTextContent';

interface DiningDetailPageProps {
  currency: Currency;
  nprToUsdRate: number;
}

export const DiningDetailPage: React.FC<DiningDetailPageProps> = ({
  currency,
  nprToUsdRate,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const [exp, setExp] = useState<ApiDiningVenue | null>(null);
  const [allVenues, setAllVenues] = useState<ApiDiningVenue[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    let active = true;

    const detailPromise = slug
      ? fetchDiningDetail(slug).then(({ venue }) => {
          if (active) setExp(venue);
        })
      : Promise.resolve().then(() => {
          if (active) setExp(null);
        });

    const listPromise = fetchDiningList().then(({ venues }) => {
      if (active) setAllVenues(venues);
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
    const desc = stripHtmlTags(exp.summary || exp.subtitle || exp.story || '').slice(0, 160);
    updatePageSeo({
      title: `${exp.title} | Aishwarya Kitchen Kathmandu`,
      description:
        desc ||
        `${exp.title} at Aishwarya Kitchen, Aishwarya Boutique Hotel in Pingalasthan, Gaushala, Kathmandu.`,
      path: `/dining/${exp.slug}`,
      image: exp.image,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Aishwarya Kitchen', path: '/dining' },
        { name: exp.title, path: `/dining/${exp.slug}` },
      ],
      schema: {
        '@type': 'MenuItem',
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
            No dining venue found
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            This dining venue is currently unavailable or could not be loaded from the server.
          </p>
          <Link
            to="/dining"
            className="maroon-gold-btn inline-flex items-center px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
          >
            Back to Dining
          </Link>
        </div>
      </div>
    );
  }

  const others = allVenues.filter((d) => d.id !== exp.id && d.slug !== exp.slug);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-10 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1320px] mx-auto space-y-8">
        <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
          <div className="relative h-[220px] sm:h-[320px] lg:h-[360px] rounded-2xl overflow-hidden bg-[#24090F]">
            {exp.image && (
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C]/85 via-transparent to-black/25" />
            {exp.badge && (
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3.5 py-1.5 rounded-full bg-[#5E1622] text-[#F2DFB0] text-xs uppercase tracking-widest border border-[#DFBA6E]/45">
                {exp.badge}
              </span>
            )}
            <div className="absolute bottom-5 left-5 right-5 text-[#FAF5EE]">
              <h1 className="text-2xl sm:text-4xl font-editorial font-bold">{exp.title}</h1>
              {exp.subtitle && (
                <p className="text-xs sm:text-sm text-[#F2DFB0] mt-1">{exp.subtitle}</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-7">
          <div className="rounded-3xl glass-ivory p-6 sm:p-8 space-y-6">
            {(exp.hours || exp.seating) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exp.hours && (
                  <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#5E1622] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                        Service Hours
                      </div>
                      <div className="text-sm font-semibold break-words">{exp.hours}</div>
                    </div>
                  </div>
                )}
                {exp.seating && (
                  <div className="p-3.5 rounded-2xl bg-white/85 border border-[#C89B45]/30 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#5E1622] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                        Seating
                      </div>
                      <div className="text-sm font-semibold break-words">{exp.seating}</div>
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

            {exp.items.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-3">
                  Featured Menu Selection
                </h2>
                <div className="space-y-3">
                  {exp.items.map((dish) => (
                    <div
                      key={dish.id}
                      className="p-4 rounded-2xl bg-white/90 border border-[#C89B45]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-xl font-bold text-[#5E1622]">
                            {dish.name}
                          </h3>
                          {dish.tag && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#5E1622]/10 text-[#5E1622] text-[10px] font-semibold uppercase tracking-wider">
                              {dish.tag}
                            </span>
                          )}
                        </div>
                        {dish.note && (
                          <p className="text-sm sm:text-base text-[#2B1317]/80 mt-1">{dish.note}</p>
                        )}
                      </div>
                      {dish.priceNpr > 0 && (
                        <span className="shrink-0 text-sm font-bold text-[#9C7228]">
                          {formatPriceFromNpr(dish.priceNpr, currency, nprToUsdRate)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {exp.dietaryNotes.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#5E1622] font-bold mb-2.5">
                  Kitchen Care &amp; Dietary Notes
                </h2>
                <div className="space-y-2">
                  {exp.dietaryNotes.map((note) => (
                    <div key={note} className="flex items-start gap-2.5 text-sm text-[#5E1622]">
                      <CheckCircle2 className="w-4 h-4 text-[#5E1622] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {others.length > 0 && (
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
                  {d.image && (
                    <img
                      src={d.image}
                      alt={d.title}
                      className="w-28 h-24 rounded-2xl object-cover shrink-0"
                    />
                  )}
                  <div>
                    {d.badge && (
                      <span className="text-[10px] uppercase tracking-widest text-[#9C7228] font-bold">
                        {d.badge}
                      </span>
                    )}
                    <h3 className="font-editorial text-2xl font-bold text-[#5E1622]">{d.title}</h3>
                    {d.hours && <p className="text-xs text-[#5E1622]/75 mt-1">{d.hours}</p>}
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
