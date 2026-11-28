import type { OfferPackage } from '../types/hotel';

/**
 * Returns offers that are currently marked available and not past their expiration date.
 */
export function getAvailableOffers(
  offers: OfferPackage[],
  referenceDate: Date = new Date()
): OfferPackage[] {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  const todayIso = `${year}-${month}-${day}`;

  return offers.filter((offer) => {
    if (offer.isAvailable === false) return false;
    if (offer.validUntilDate && todayIso > offer.validUntilDate) return false;
    return true;
  });
}
