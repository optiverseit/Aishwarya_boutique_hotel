import React, { useState } from 'react';
import { X } from 'lucide-react';
import { VideoShowcaseSection } from '../components/VideoShowcaseSection';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { diningImages, hotelImages, roomImages } from '../assets/images';

interface GalleryVideoPageProps {
  onOpenInquiry: (note?: string) => void;
}

const GALLERY_ITEMS = [
  { src: hotelImages.heroExterior, title: 'Hotel Exterior at Evening', category: 'Architecture' },
  { src: hotelImages.lobbySanctuary, title: 'Warm Reception & Lobby', category: 'Architecture' },
  { src: roomImages.royal, title: 'Aishwarya Royal Corner Suite', category: 'Suites' },
  { src: roomImages.family, title: 'Pashupati Family Suite', category: 'Suites' },
  { src: roomImages.deluxe, title: 'Deluxe & Executive Twin Room', category: 'Suites' },
  { src: roomImages.bathroom, title: 'Modern Marble Rain Shower Bath', category: 'Suites' },
  { src: diningImages.saffron, title: 'Aishwarya Kitchen Dining Hall', category: 'Dining' },
  { src: hotelImages.rooftopKathmandu, title: 'Kathmandu Evening Rooftop Terrace', category: 'Views' },
];

export const GalleryVideoPage: React.FC<GalleryVideoPageProps> = ({
  onOpenInquiry,
}) => {
  const [cat, setCat] = useState('All');
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const visible = GALLERY_ITEMS.filter((g) => (cat === 'All' ? true : g.category === cat));

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-14 sm:pt-16 bg-[#1A070C]">
        <VideoShowcaseSection onOpenInquiry={onOpenInquiry} />
      </div>

      <section className="py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-[1160px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
                Hotel <span className="text-[#9C7228]">Visual Gallery</span>
              </h2>
            </div>

            <div className="w-full md:w-auto flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap">
              {['All', 'Architecture', 'Suites', 'Dining', 'Views'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    cat === c
                      ? 'maroon-gold-btn'
                      : 'bg-white border border-[#C89B45]/35 text-[#5E1622]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visible.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxImg(item)}
                className="group rounded-2xl overflow-hidden glass-ivory text-left cursor-pointer hover:-translate-y-1 transition"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#9C7228] font-bold">
                    {item.category}
                  </div>
                  <div className="font-editorial text-lg font-bold text-[#5E1622]">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/15 text-white hover:bg-[#5E1622] cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-5xl w-full space-y-3">
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[82vh] object-contain rounded-2xl border border-[#DFBA6E]/35"
            />
            <p className="text-center font-editorial text-2xl text-[#F2DFB0]">
              {lightboxImg.title}
            </p>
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
