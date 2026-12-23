import React from 'react';
import { logoImages } from '../assets/images';

interface BrandCrestProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'nav' | 'footer';
  showNepali?: boolean;
  className?: string;
}

/**
 * Displays the official Aishwarya Boutique Hotel Pvt. Ltd. logo
 * cleanly balanced for header and footer proportions.
 */
export const BrandCrest: React.FC<BrandCrestProps> = ({
  variant = 'light',
  compact = false,
  size = 'nav',
  showNepali = false,
  className = '',
}) => {
  const isDarkSurface = variant === 'dark';

  const sizeClasses = compact
    ? 'h-11 sm:h-14'
    : size === 'footer'
    ? 'h-20 sm:h-24'
    : 'h-12 sm:h-[66px]';

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div
        className={`inline-flex items-center justify-center transition ${
          isDarkSurface
            ? 'bg-[#FCF8F2] px-4 py-2.5 rounded-2xl border border-[#DFBA6E]/60 shadow-[0_12px_30px_rgba(29,7,12,0.48)]'
            : ''
        }`}
      >
        <img
          src={logoImages.nav}
          alt="Aishwarya Boutique Hotel Pvt. Ltd. Kathmandu, Nepal"
          className={`w-auto object-contain ${sizeClasses}`}
        />
      </div>

      {showNepali && (
        <div
          className={`mt-2.5 leading-snug ${
            isDarkSurface ? 'text-[#F2DFB0]' : 'text-[#5E1622]'
          }`}
        >
          <div className="text-sm sm:text-base font-semibold tracking-wide">
            Aishwarya Boutique Hotel Pvt. Ltd.
          </div>
          <div className="text-xs sm:text-sm font-normal opacity-90">
            Pingalasthan, Gaushala, Kathmandu
          </div>
        </div>
      )}
    </div>
  );
};
