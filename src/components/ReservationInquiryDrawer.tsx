import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, X } from 'lucide-react';
import { Currency, RoomCategory, SearchQuery } from '../types/hotel';
import { HOTEL_BRAND } from '../data/hotelData';
import { InlineReservationForm } from './InlineReservationForm';

interface ReservationInquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: SearchQuery;
  selectedRoom: RoomCategory;
  initialNote?: string;
  currency: Currency;
  nprToUsdRate: number;
}

export const ReservationInquiryDrawer: React.FC<ReservationInquiryDrawerProps> = ({
  isOpen,
  onClose,
  searchQuery,
  selectedRoom,
  initialNote = '',
  currency,
  nprToUsdRate,
}) => {
  const { pathname } = useLocation();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (isOpen) onClose();
    }
  }, [pathname, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="relative z-[35] min-h-screen bg-[#FAF5EE] text-[#2B1317] pt-24 sm:pt-28 pb-24 xl:pb-16"
      role="dialog"
      aria-modal="true"
      aria-label="Full-Page Direct Reservation & Stay Inquiry"
    >
      {/* Centered Full-Page Reservation Experience */}
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-4 sm:py-6 space-y-8 relative">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#5E1622]/8 border border-[#5E1622]/20 text-xs font-semibold text-[#5E1622] hover:bg-[#5E1622] hover:text-white transition cursor-pointer"
            aria-label="Close booking page"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#9C7228]">
            Direct Reservations Concierge
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-extrabold text-[#5E1622]">
            Book or Inquire Your Stay
          </h2>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            Complete your stay details below to receive an instant booking reference ID and connect directly with our Pingalasthan desk.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#5E1622] font-medium">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#C89B45]/35">
            <MapPin className="w-3.5 h-3.5 text-[#9C7228]" />
            {HOTEL_BRAND.locationShort}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#C89B45]/35">
            <Phone className="w-3.5 h-3.5 text-[#9C7228]" />
            24/7 Desk: {HOTEL_BRAND.phoneDisplay}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#C89B45]/35">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            Best Direct Rate • Zero Middleman Fees
          </span>
        </div>

        <div className="rounded-3xl glass-ivory p-6 sm:p-8 lg:p-10 border-2 border-[#C89B45]/45 shadow-xl">
          <InlineReservationForm
            searchQuery={searchQuery}
            selectedRoom={selectedRoom}
            initialNote={initialNote}
            currency={currency}
            nprToUsdRate={nprToUsdRate}
            surface="light"
            layout="full"
          />
        </div>
      </div>
    </div>
  );
};
