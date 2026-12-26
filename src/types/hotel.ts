export type Currency = 'USD' | 'NPR';

export type StayPurpose = string;

export type WingOrientation = 'Quiet Courtyard' | 'City & Temple Horizon' | 'Corner Panoramic';

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  nepaliSubtitle: string;
  tagline: string;
  category: 'Deluxe' | 'Executive' | 'Family' | 'Suite';
  categoryId?: string;
  categorySlug?: string;
  categoryName?: string;
  roomCount: number;
  sizeSqFt: number;
  sizeSqM: number;
  maxAdults: number;
  maxChildren: number;
  bedConfig: string;
  orientation: WingOrientation;
  rateUsd: number;
  rateNpr: number;
  bestFor: StayPurpose[];
  description: string;
  architecturalStory: string;
  highlights: string[];
  keyAmenities: string[];
  amenities: string[];
  policies: string[];
  images: {
    url: string;
    caption: string;
  }[];
  featured?: boolean;
}

export interface SearchQuery {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  purpose: StayPurpose;
}

export interface VideoReel {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  badge: string;
  description: string;
  frames: {
    image: string;
    caption: string;
    timestamp: string;
  }[];
}

export interface DiningExperience {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  hours: string;
  seating: string;
  image: string;
  summary: string;
  story: string;
  dietaryNotes: string[];
  items: {
    name: string;
    note: string;
    tag: string;
    priceNpr: number;
  }[];
}

export interface LandmarkItem {
  id: string;
  slug: string;
  name: string;
  nepaliName: string;
  distance: string;
  driveOrWalk: string;
  category: 'Sacred' | 'Transit' | 'Heritage' | 'Commerce';
  image: string;
  description: string;
  detailedGuide: string;
  bestTimeToVisit: string;
  conciergeTips: string[];
  recommendedRoomId: string;
}

export interface PressArticle {
  publication: string;
  headline: string;
  summary: string;
  language: 'English' | 'Nepali';
  url: string;
}

export interface OfferPackage {
  id: string;
  slug: string;
  title: string;
  offerType: string;
  validUntil: string;
  badge: string;
  targetAudience: string;
  durationHint: string;
  baseNpr: number;
  priceSuffix: string;
  summary: string;
  perks: string[];
  itineraryHighlights: {
    step: string;
    detail: string;
  }[];
  recommendedRoomId: string;
  image: string;
  purpose: StayPurpose;
  isAvailable?: boolean;
  validUntilDate?: string;
}

export interface InquirySubmission {
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  countryCode: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  rooms: number;
  purpose: StayPurpose;
  preferences: string[];
  specialNotes: string;
  estimatedTotalUsd: number;
  estimatedTotalNpr: number;
  submittedAt: string;
}
