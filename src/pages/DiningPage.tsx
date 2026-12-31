import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Loader2, MapPin } from 'lucide-react';
import {
  ApiDiningVenue,
  DiningCategoryOption,
  fetchDiningCategories,
  fetchDiningList,
} from '../api/diningIntegration';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { stripHtmlTags } from '../components/RichTextContent';

interface DiningPageProps {
  onOpenInquiry?: () => void;
}

export const DiningPage: React.FC<DiningPageProps> = ({ onOpenInquiry }) => {
  const [venues, setVenues] = useState<ApiDiningVenue[]>([]);
  const [apiCategories, setApiCategories] = useState<DiningCategoryOption[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(9);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchDiningList(), fetchDiningCategories()])
      .then(([{ venues: fetched }, cats]) => {
        if (!active) return;
        setVenues(fetched);
        setApiCategories(cats);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, DiningCategoryOption>();
    apiCategories.forEach((c) => {
      map.set(c.slug, c);
    });
    venues.forEach((v) => {
      if (v.badge) {
        const key = v.categorySlug || v.categoryId || v.badge.toLowerCase();
        if (!map.has(key)) {
          map.set(key, {
            id: v.categoryId || key,
            name: v.badge,
            slug: key,
          });
        }
      }
    });
    return Array.from(map.values());
  }, [apiCategories, venues]);

  const filteredVenues = useMemo(
    () =>
      selectedCategory === 'all'
        ? venues
        : venues.filter(
            (v) =>
              v.categorySlug === selectedCategory ||
              v.categoryId === selectedCategory ||
              v.badge === selectedCategory
          ),
    [venues, selectedCategory]
  );

  const visibleVenues = filteredVenues.slice(0, visibleCount);
  const hasMore = filteredVenues.length > visibleCount;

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
              Fresh Nepali &amp;{' '}
              <span className="text-[#9C7228]">International Dining</span>
            </h1>
            <p className="text-sm sm:text-base text-[#2B1317]/80 leading-relaxed">
              Freshly cooked Nepali dishes, pure vegetarian and non-veg meals, and international favorites prepared with clean, healthy ingredients near Pashupatinath Temple and Kathmandu Airport.
            </p>
          </div>

          {!loading && categories.length > 0 && (
            <div className="w-full flex items-center gap-2 overflow-x-auto pb-1.5">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#5E1622] text-[#FAF5EE]'
                    : 'bg-[#FFFDF9] text-[#5E1622]/80 border border-[#5E1622]/15 hover:border-[#5E1622]/40'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.slug
                      ? 'bg-[#5E1622] text-[#FAF5EE]'
                      : 'bg-[#FFFDF9] text-[#5E1622]/80 border border-[#5E1622]/15 hover:border-[#5E1622]/40'
                  }`}
                >
                  {cat.name}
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
          ) : filteredVenues.length === 0 ? (
            <div className="rounded-3xl glass-ivory p-10 text-center space-y-3 border border-[#C89B45]/40">
              <h2 className="text-2xl font-editorial font-bold text-[#5E1622]">
                No dining venues found
              </h2>
              <p className="text-sm sm:text-base text-[#2B1317]/80 max-w-lg mx-auto">
                No dining concepts are currently available in this category.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {visibleVenues.map((exp) => (
                <Link
                  key={exp.id}
                  to={`/dining/${exp.slug}`}
                  className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24090F]">
                      {exp.image && (
                        <img
                          src={exp.image}
                          alt={exp.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      {exp.badge && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#5E1622]/90 text-[#F2DFB0] text-[11px] uppercase tracking-widest font-semibold">
                          {exp.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <h2 className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                        {exp.title}
                      </h2>
                      {exp.subtitle && (
                        <p className="text-xs font-semibold text-[#9C7228]">{exp.subtitle}</p>
                      )}
                      {exp.summary && (
                        <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed line-clamp-3">
                          {stripHtmlTags(exp.summary)}
                        </p>
                      )}
                      {(exp.hours || exp.seating) && (
                        <div className="pt-2 space-y-1.5 text-xs text-[#5E1622]/80">
                          {exp.hours && (
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-[#5E1622] shrink-0" />
                              <span>{exp.hours}</span>
                            </div>
                          )}
                          {exp.seating && (
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#5E1622] shrink-0" />
                              <span>{exp.seating}</span>
                            </div>
                          )}
                        </div>
                      )}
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
        eyebrow="Aishwarya Kitchen: Veg, Non-Veg & Multi-Cuisine"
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
