import React from 'react';
import { Link } from 'react-router-dom';

interface PageCtaBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  onPrimaryClick?: () => void;
  primaryTo?: string;
  secondaryLabel: string;
  secondaryTo: string;
}

export const PageCtaBanner: React.FC<PageCtaBannerProps> = ({
  eyebrow,
  title,
  description,
  primaryLabel,
  onPrimaryClick,
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}) => (
  <section className="w-full bg-gradient-to-r from-[#2E0B13] via-[#4E121B] to-[#24090F] text-[#FAF5EE] border-t border-[#DFBA6E]/40 py-14 sm:py-16 px-5 sm:px-8 lg:px-10">
    <div className="max-w-[1160px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="max-w-2xl space-y-2.5">
        <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#DFBA6E]">
          {eyebrow}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold text-[#FAF5EE]">
          {title}
        </h2>
        <p className="text-sm text-[#EADBC8]/85 leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {onPrimaryClick ? (
          <button
            type="button"
            onClick={onPrimaryClick}
            className="gold-gradient-btn px-7 py-3.5 rounded-xl text-sm font-semibold cursor-pointer"
          >
            {primaryLabel}
          </button>
        ) : (
          <Link
            to={primaryTo}
            className="gold-gradient-btn px-7 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center"
          >
            {primaryLabel}
          </Link>
        )}
        <Link
          to={secondaryTo}
          className="px-6 py-3.5 rounded-xl border border-[#DFBA6E]/55 text-sm font-semibold text-[#F2DFB0] hover:bg-white/10 transition"
        >
          {secondaryLabel}
        </Link>
      </div>
    </div>
  </section>
);
