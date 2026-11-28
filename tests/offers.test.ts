import test from 'node:test';
import assert from 'node:assert/strict';
import { getAvailableOffers } from '../src/utils/offers.ts';
import type { OfferPackage } from '../src/types/hotel.ts';

function makeOffer(overrides: Partial<OfferPackage>): OfferPackage {
  return {
    id: 'test-offer',
    slug: 'test-offer',
    title: 'Test Offer',
    offerType: 'Special',
    validUntil: 'Valid Year-Round',
    badge: 'Badge',
    targetAudience: 'All Guests',
    durationHint: '1 Night',
    baseNpr: 6400,
    priceSuffix: 'per night',
    summary: 'Summary',
    perks: ['Perk 1'],
    itineraryHighlights: [{ step: 'Day 1', detail: 'Detail' }],
    recommendedRoomId: 'deluxe-heritage-queen',
    image: '/images/room-deluxe.jpg',
    purpose: 'relax',
    ...overrides,
  };
}

test('getAvailableOffers filters disabled and expired offers cleanly', () => {
  const refDate = new Date('2026-11-28T12:00:00');
  const offers: OfferPackage[] = [
    makeOffer({ id: 'active-no-expiry', isAvailable: true }),
    makeOffer({ id: 'active-future', isAvailable: true, validUntilDate: '2026-12-31' }),
    makeOffer({ id: 'disabled', isAvailable: false, validUntilDate: '2027-01-31' }),
    makeOffer({ id: 'expired', isAvailable: true, validUntilDate: '2026-11-27' }),
  ];

  const available = getAvailableOffers(offers, refDate);
  assert.deepEqual(
    available.map((o) => o.id),
    ['active-no-expiry', 'active-future']
  );
});

test('getAvailableOffers returns empty array when no offers are available', () => {
  const refDate = new Date('2027-06-01T12:00:00');
  const offers: OfferPackage[] = [
    makeOffer({ id: 'disabled', isAvailable: false }),
    makeOffer({ id: 'expired', isAvailable: true, validUntilDate: '2027-01-31' }),
  ];

  assert.equal(getAvailableOffers(offers, refDate).length, 0);
  assert.equal(getAvailableOffers([], refDate).length, 0);
});
