import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { VideoShowcaseSection } from '../components/VideoShowcaseSection';
import { PageCtaBanner } from '../components/PageCtaBanner';
import {
  ApiGalleryItem,
  fetchGalleriesList,
  fetchGalleryCategories,
  GalleryCategoryOption,
} from '../api/galleryIntegration';

interface GalleryVideoPageProps {
  onOpenInquiry: (note?: string) => void;
}

const PAGE_SIZE = 12;

export const GalleryVideoPage: React.FC<GalleryVideoPageProps> = ({
  onOpenInquiry,
}) => {
  const [galleries, setGalleries] = useState<ApiGalleryItem[]>([]);
  const [apiCategories, setApiCategories] = useState<GalleryCategoryOption[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [cat, setCat] = useState('All');
  const [visibleCardCount, setVisibleCardCount] = useState(PAGE_SIZE);

  const [selectedItem, setSelectedItem] = useState<ApiGalleryItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [visibleModalImageCount, setVisibleModalImageCount] = useState(PAGE_SIZE);

  const catScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateCatScrollButtons = useCallback(() => {
    const el = catScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([fetchGalleriesList(), fetchGalleryCategories()]).then(
      ([listRes, categoriesRes]) => {
        if (!active) return;
        setGalleries(listRes.galleries);
        setApiCategories(categoriesRes);
        setLoaded(true);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const names: string[] = [];

    apiCategories.forEach((c) => {
      if (c.name && !seen.has(c.name.toLowerCase())) {
        seen.add(c.name.toLowerCase());
        names.push(c.name);
      }
    });

    galleries.forEach((g) => {
      if (g.category && !seen.has(g.category.toLowerCase())) {
        seen.add(g.category.toLowerCase());
        names.push(g.category);
      }
    });

    return ['All', ...names];
  }, [apiCategories, galleries]);

  const filtered = useMemo(
    () =>
      galleries.filter((g) =>
        cat === 'All' ? true : g.category.toLowerCase() === cat.toLowerCase()
      ),
    [galleries, cat]
  );

  const visibleCards = useMemo(
    () => filtered.slice(0, visibleCardCount),
    [filtered, visibleCardCount]
  );

  const hasMoreCards = filtered.length > visibleCardCount;

  useEffect(() => {
    updateCatScrollButtons();
    const el = catScrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateCatScrollButtons);
    observer.observe(el);
    return () => observer.disconnect();
  }, [categories, updateCatScrollButtons]);

  const scrollCategories = (dir: 'left' | 'right') => {
    const el = catScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -220 : 220, behavior: 'smooth' });
  };

  const openModal = (item: ApiGalleryItem) => {
    setSelectedItem(item);
    setActiveImageIdx(0);
    setVisibleModalImageCount(PAGE_SIZE);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight' && selectedItem.images.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % selectedItem.images.length);
      } else if (e.key === 'ArrowLeft' && selectedItem.images.length > 1) {
        setActiveImageIdx(
          (prev) => (prev - 1 + selectedItem.images.length) % selectedItem.images.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const showGallerySection = loaded && galleries.length > 0;
  const activeModalImage = selectedItem?.images[activeImageIdx] ?? selectedItem?.images[0];
  const visibleModalImages = selectedItem
    ? selectedItem.images.slice(0, visibleModalImageCount)
    : [];
  const hasMoreModalImages = selectedItem
    ? selectedItem.images.length > visibleModalImageCount
    : false;

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-14 sm:pt-16 bg-[#1A070C]">
        <VideoShowcaseSection onOpenInquiry={onOpenInquiry} />
      </div>

      {showGallerySection && (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1360px] mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="shrink-0">
                <h2 className="text-3xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
                  Hotel <span className="text-[#9C7228]">Visual Gallery</span>
                </h2>
              </div>

              {categories.length > 1 && (
                <div className="w-full md:flex-1 md:min-w-0 flex items-center gap-1.5">
                  {canScrollLeft && (
                    <button
                      type="button"
                      onClick={() => scrollCategories('left')}
                      aria-label="Scroll categories left"
                      className="shrink-0 p-1.5 rounded-full bg-white border border-[#C89B45]/45 text-[#5E1622] hover:bg-[#5E1622] hover:text-white transition cursor-pointer shadow-xs"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}

                  <div
                    ref={catScrollRef}
                    onScroll={updateCatScrollButtons}
                    className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-0.5"
                  >
                    {categories.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setCat(c);
                          setVisibleCardCount(PAGE_SIZE);
                        }}
                        className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                          cat === c
                            ? 'maroon-gold-btn'
                            : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#C89B45]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  {canScrollRight && (
                    <button
                      type="button"
                      onClick={() => scrollCategories('right')}
                      aria-label="Scroll categories right"
                      className="shrink-0 p-1.5 rounded-full bg-white border border-[#C89B45]/45 text-[#5E1622] hover:bg-[#5E1622] hover:text-white transition cursor-pointer shadow-xs"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleCards.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openModal(item)}
                  className="group rounded-2xl overflow-hidden glass-ivory text-left cursor-pointer hover:-translate-y-1 transition flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBDCC8]/60">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {item.images.length > 1 && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#FAF5EE] border border-[#DFBA6E]/35">
                        <Images className="w-3 h-3 text-[#DFBA6E]" />
                        <span>{item.images.length}</span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-1">
                    <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                      {item.category}
                    </div>
                    <div className="font-editorial text-lg font-bold text-[#5E1622] leading-snug">
                      {item.title}
                    </div>
                    {(item.subtitle || item.shortDescription) && (
                      <p className="text-xs sm:text-sm text-[#2B1317]/75 line-clamp-2 mt-0.5 leading-relaxed">
                        {item.subtitle || item.shortDescription}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {hasMoreCards && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCardCount((prev) => prev + PAGE_SIZE)}
                  className="maroon-gold-btn px-7 py-3 rounded-full text-sm font-semibold cursor-pointer shadow-sm hover:brightness-105 transition"
                >
                  See More ({filtered.length - visibleCardCount} remaining)
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {selectedItem && activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            className="fixed top-5 right-5 z-10 p-2.5 rounded-full bg-white/15 text-white hover:bg-[#5E1622] cursor-pointer transition"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-6xl w-full my-auto space-y-3 py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={activeModalImage.imageUrl}
                alt={activeModalImage.caption || selectedItem.title}
                className={`w-auto max-w-full mx-auto object-contain rounded-2xl ${
                  selectedItem.images.length > 1 ? 'max-h-[68vh]' : 'max-h-[82vh]'
                }`}
              />
              {selectedItem.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx(
                        (prev) =>
                          (prev - 1 + selectedItem.images.length) %
                          selectedItem.images.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#5E1622] border border-[#DFBA6E]/40 cursor-pointer transition"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((prev) => (prev + 1) % selectedItem.images.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#5E1622] border border-[#DFBA6E]/40 cursor-pointer transition"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="text-center space-y-1.5 px-2">
              <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#DFBA6E]">
                {selectedItem.category}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F2DFB0]">
                {selectedItem.title}
              </h3>
            </div>

            {selectedItem.images.length > 1 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {visibleModalImages.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border-2 transition cursor-pointer shrink-0 ${
                        idx === activeImageIdx
                          ? 'border-[#DFBA6E] ring-2 ring-[#DFBA6E]/40'
                          : 'border-white/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.imageUrl}
                        alt={img.caption || `${selectedItem.title} ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>

                {hasMoreModalImages && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleModalImageCount((prev) => prev + PAGE_SIZE)
                      }
                      className="maroon-gold-btn px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer hover:brightness-105 transition"
                    >
                      See More Images ({selectedItem.images.length - visibleModalImageCount}{' '}
                      remaining)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <PageCtaBanner
        eyebrow="See It in Person"
        title="Experience the Warmth of Aishwarya Boutique Hotel"
        description="From handcrafted Newari brick arches and quiet courtyard rooms to rooftop sunset views, reserve your stay directly with our Kathmandu team."
        primaryLabel="Book Your Stay"
        onPrimaryClick={() => onOpenInquiry('Direct Stay Inquiry from Gallery')}
        secondaryLabel="Explore Us"
        secondaryTo="/about"
      />
    </div>
  );
};
