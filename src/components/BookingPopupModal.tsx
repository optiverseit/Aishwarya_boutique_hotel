import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Currency, RoomCategory, SearchQuery } from '../types/hotel';
import { InlineReservationForm } from './InlineReservationForm';

interface BookingPopupModalProps {
  open: boolean;
  onClose: () => void;
  searchQuery: SearchQuery;
  selectedRoom: RoomCategory;
  initialNote?: string;
  currency: Currency;
  nprToUsdRate: number;
  lockedCategoryLabel: string;
  lockedCategoryTitle: string;
  offerId?: string;
  offerRateNpr?: number;
  offerPriceSuffix?: string;
}

export const BookingPopupModal: React.FC<BookingPopupModalProps> = ({
  open,
  onClose,
  searchQuery,
  selectedRoom,
  initialNote,
  currency,
  nprToUsdRate,
  lockedCategoryLabel,
  lockedCategoryTitle,
  offerId,
  offerRateNpr,
  offerPriceSuffix,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lockedCategoryTitle}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl bg-[#FAF5EE] border-2 border-[#C89B45]/50 p-4 sm:p-6 shadow-2xl my-auto max-h-[92dvh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking popup"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#5E1622]/10 hover:bg-[#5E1622]/20 text-[#5E1622] inline-flex items-center justify-center cursor-pointer transition z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pt-2">
          <InlineReservationForm
            searchQuery={searchQuery}
            selectedRoom={selectedRoom}
            initialNote={initialNote}
            currency={currency}
            nprToUsdRate={nprToUsdRate}
            surface="light"
            layout="full"
            lockedCategoryLabel={lockedCategoryLabel}
            lockedCategoryTitle={lockedCategoryTitle}
            offerId={offerId}
            offerRateNpr={offerRateNpr}
            offerPriceSuffix={offerPriceSuffix}
          />
        </div>
      </div>
    </div>
  );
};
