import React, { useEffect, useState } from 'react';
import { Maximize2, Pause, Play, X } from 'lucide-react';
import { VIDEO_REELS } from '../data/hotelData';
import { VideoReel } from '../types/hotel';

interface VideoShowcaseSectionProps {
  onOpenInquiry: (note?: string) => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  onOpenInquiry,
}) => {
  const [selectedReel, setSelectedReel] = useState<VideoReel>(VIDEO_REELS[0]);
  const [frameIdx, setFrameIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [theaterOpen, setTheaterOpen] = useState<boolean>(false);

  useEffect(() => {
    setFrameIdx(0);
  }, [selectedReel.id]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % selectedReel.frames.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, selectedReel]);

  const activeFrame = selectedReel.frames[frameIdx] ?? selectedReel.frames[0];

  return (
    <section
      id="video-showcase"
      className="relative py-20 lg:py-24 px-5 sm:px-8 lg:px-10 bg-gradient-to-b from-[#1A070C] via-[#2E0B13] to-[#1D070C] text-[#FCF8F2] overflow-hidden"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-bold text-[#FCF8F2]">
              Inside Aishwarya:{' '}
              <span className="gold-shimmer-text">The Comfort Retreat</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#EADBC8]/80 max-w-md">
            Take a look inside our boutique hotel: comfortable rooms, honest hospitality, and great food steps from Pashupatinath Temple.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-8 rounded-3xl glass-maroon p-3 sm:p-4 flex flex-col justify-between">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black">
              {selectedReel.frames.map((frame, i) => (
                <img
                  key={frame.image + i}
                  src={frame.image}
                  alt={frame.caption}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    isPlaying ? 'animate-ken-burns' : ''
                  } ${i === frameIdx ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#1D070C] via-transparent to-black/35" />

              <div className="absolute top-4 right-4">
                <button
                  type="button"
                  onClick={() => setTheaterOpen(true)}
                  className="p-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white hover:border-[#DFBA6E] transition cursor-pointer"
                  aria-label="Open cinema theater view"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="hidden sm:flex justify-end absolute bottom-9 inset-x-4 pointer-events-none">
                <div className="glass-maroon px-4 py-3 rounded-2xl max-w-[240px] w-full pointer-events-auto">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#DFBA6E]">
                    {activeFrame.timestamp}
                  </div>
                  <p className="text-xs sm:text-sm text-[#FCF8F2] font-medium mt-1 leading-snug">
                    {activeFrame.caption}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4">
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${selectedReel.frames.length}, minmax(0, 1fr))` }}
                >
                  {selectedReel.frames.map((frame, i) => (
                    <button
                      key={frame.timestamp}
                      type="button"
                      onClick={() => setFrameIdx(i)}
                      aria-label={`Jump to ${frame.timestamp}`}
                      className="h-1.5 rounded-full overflow-hidden bg-white/25 cursor-pointer"
                    >
                      <div
                        className={`h-full transition-all duration-500 ${
                          i <= frameIdx
                            ? 'w-full bg-gradient-to-r from-[#C89B45] to-[#F2DFB0]'
                            : 'w-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sm:hidden mt-2.5 glass-maroon px-3.5 py-2.5 rounded-2xl">
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#DFBA6E]">
                {activeFrame.timestamp}
              </div>
              <p className="text-xs text-[#FCF8F2] font-medium mt-0.5">
                {activeFrame.caption}
              </p>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-editorial font-semibold text-[#FCF8F2]">
                  {selectedReel.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#EADBC8]/80 mt-1">
                  {selectedReel.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry(`Experience Inquiry: ${selectedReel.title}`)}
                className="shrink-0 px-4 py-2.5 rounded-xl border border-[#DFBA6E]/45 text-xs sm:text-sm font-medium text-[#F2DFB0] hover:bg-[#C89B45]/15 transition inline-flex items-center gap-2 cursor-pointer"
              >
                Plan Your Stay
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3.5 justify-between">
            {VIDEO_REELS.map((reel) => {
              const active = reel.id === selectedReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setSelectedReel(reel);
                    setIsPlaying(true);
                  }}
                  className={`text-left rounded-2xl p-4 transition-all duration-300 flex gap-3.5 items-center cursor-pointer ${
                    active
                      ? 'glass-maroon border-[#DFBA6E]/70 shadow-[0_12px_32px_rgba(91,20,29,0.55)]'
                      : 'bg-white/6 border border-[#C89B45]/20 hover:border-[#DFBA6E]/45 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-white/15">
                    <img
                      src={reel.frames[0].image}
                      alt={reel.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <Play className="w-4 h-4 text-[#F2DFB0]" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#DFBA6E]">
                      <span>{reel.category}</span>
                    </div>
                    <h4 className="font-editorial text-lg font-semibold text-[#FCF8F2] truncate mt-0.5">
                      {reel.title}
                    </h4>
                    <p className="text-xs text-[#EADBC8]/75 truncate">{reel.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {theaterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Cinema theater preview"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#DFBA6E]">
                {selectedReel.category}
              </span>
              <h3 className="text-2xl font-editorial text-white">{selectedReel.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => setTheaterOpen(false)}
              className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#5E1622] cursor-pointer"
              aria-label="Close theater mode"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative my-4 flex-1 rounded-3xl overflow-hidden border border-[#DFBA6E]/30 max-w-6xl w-full mx-auto">
            <img
              src={activeFrame.image}
              alt={activeFrame.caption}
              className="w-full h-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#DFBA6E]">
                  {activeFrame.timestamp}
                </div>
                <p className="text-lg sm:text-xl text-white font-medium mt-1">
                  {activeFrame.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="p-3.5 rounded-full gold-gradient-btn cursor-pointer"
                aria-label="Toggle playback"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
