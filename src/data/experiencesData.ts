import { diningImages, hotelImages, roomImages } from '../assets/images';

export type ExperienceCategory =
  | 'All'
  | 'Temple Visits'
  | 'Food & Dining'
  | 'Transit & Business'
  | 'Heritage Tours'
  | 'Wellness';

export interface HotelExperience {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ExperienceCategory, 'All'>;
  duration: string;
  bestFor: string;
  image: string;
  summary: string;
  story: string;
  highlights: string[];
  tips: string[];
  recommendedRoomId: string;
}

export const HOTEL_EXPERIENCES: HotelExperience[] = [
  {
    id: 'dawn-sandhya-aarti',
    slug: 'dawn-sandhya-aarti',
    title: 'Dawn Darshan & Sandhya Aarti Walk',
    category: 'Temple Visits',
    duration: '4–5 Min Walk (Morning & Evening)',
    bestFor: 'Pilgrims, Families & Spiritual Seekers',
    image: hotelImages.heroExterior,
    summary:
      'Step out from our Pingalasthan courtyard for peaceful early-morning Pashupatinath darshan or evening Bagmati River Aarti, with warm masala chai waiting when you return.',
    story:
      'Staying just 400 meters from Pashupatinath Temple allows you to experience the sacred rhythm of Kathmandu without long drives or traffic delays. Our front desk shares optimal darshan windows, prepares early 5:30 AM tea service, and welcomes you back to a quiet courtyard room.',
    highlights: [
      'Guided walking directions to Pashupatinath West Gate',
      'Early 5:30 AM tea service before morning darshan',
      'Quiet courtyard room priority for restful sleep',
      'Optional pure vegetarian Sattvic breakfast after temple visit',
    ],
    tips: [
      'Morning darshan is calmest between 5:30 AM and 7:30 AM Nepal Time (NPT).',
      'Bagmati River Sandhya Aarti begins around dusk; arrive 20 minutes early for seating.',
      'Leather belts and cameras are restricted inside the inner sanctum; leave valuables in your room safe.',
    ],
    recommendedRoomId: 'pashupati-family-sanctuary',
  },
  {
    id: 'sattvic-heritage-dining',
    slug: 'sattvic-heritage-dining',
    title: 'Pure Sattvic & Nepali Heritage Dining',
    category: 'Food & Dining',
    duration: 'Daily, 6:30 AM – 10:30 PM Nepal Time (NPT)',
    bestFor: 'Temple Visitors, Families & Food Lovers',
    image: diningImages.saffron,
    summary:
      'Enjoy freshly cooked pure vegetarian (no-onion, no-garlic) Sattvic meals alongside authentic Nepali thalis and Newari specialties at Aishwarya Kitchen.',
    story:
      'Aishwarya Kitchen prepares every meal fresh to order using clean ingredients and separate utensils for pure vegetarian and Sattvic requests. From comforting dal-bhat and Newari Samay Baji to warm herbal teas and global breakfast favorites, every guest dines with confidence.',
    highlights: [
      'Dedicated pure-veg Sattvic preparation (no onion, no garlic) on request',
      'Signature Aishwarya Royal Nepali Thali & Newari platters',
      'Warm dining service for families and temple groups',
      'Flexible meal timing aligned with darshan and flight schedules',
    ],
    tips: [
      'Let our kitchen know your Sattvic or fasting preferences when booking or at check-in.',
      'Group thali dining can be pre-arranged for families and yatra groups.',
    ],
    recommendedRoomId: 'deluxe-heritage-queen',
  },
  {
    id: 'rooftop-chai-sunset',
    slug: 'rooftop-chai-sunset',
    title: 'Rooftop Masala Chai & Kathmandu Sunset',
    category: 'Wellness',
    duration: 'Daily, 4:00 PM – 8:30 PM Nepal Time (NPT)',
    bestFor: 'Couples, Solo Travelers & Evening Unwinding',
    image: hotelImages.rooftopKathmandu,
    summary:
      'Unwind above Gaushala with freshly brewed spiced masala chai, espresso, and light evening snacks while watching the sun set across Kathmandu’s skyline.',
    story:
      'As dusk settles over Kathmandu Valley, our open-air terrace becomes a peaceful retreat above the city’s evening bustle. Sip freshly steeped Himalayan spiced tea or artisanal coffee while enjoying cool valley breezes and warm hospitality.',
    highlights: [
      'Open-air terrace seating with panoramic valley views',
      'Freshly brewed masala chai, herbal infusions & espresso',
      'Calm evening atmosphere away from street traffic',
      'Light vegetarian & continental evening bites available',
    ],
    tips: [
      'Clear autumn and spring evenings (Oct–Dec, Mar–May) offer crisp views across the valley hills.',
      'Ask our server for ginger-tulsi herbal tea after a long day of temple walks or travel.',
    ],
    recommendedRoomId: 'aishwarya-royal-corner-suite',
  },
  {
    id: 'tia-airport-transit',
    slug: 'tia-airport-transit',
    title: '24/7 Airport Pickup & Smooth Transit Care',
    category: 'Transit & Business',
    duration: '5–7 Min Drive (24/7 Front Desk)',
    bestFor: 'International Flyers, Transit Guests & Executives',
    image: roomImages.deluxe,
    summary:
      'Designed for international flyers and business guests arriving at Tribhuvan International Airport, with fast pickup coordination, quiet rooms, and flexible check-in support.',
    story:
      'Located just 1.5 km from Tribhuvan International Airport (TIA), Aishwarya Boutique Hotel eliminates stressful airport commutes. Whether you land at midnight or catch an early morning mountain flight, our 24/7 front desk coordinates your pickup and prepares a quiet, spotless room.',
    highlights: [
      'Flight-tracked airport transfer arrangement on request',
      'High-speed fiber Wi-Fi & dedicated executive work desk',
      '24/7 front desk support for late-night or early flights',
      'Double-glazed windows & blackout drapery for daytime rest',
    ],
    tips: [
      'Share your flight number in the Special Requests field when booking for smooth arrival coordination.',
      'Early check-in or late check-out can be requested subject to room availability.',
    ],
    recommendedRoomId: 'executive-twin-business',
  },
  {
    id: 'kathmandu-heritage-tours',
    slug: 'kathmandu-heritage-tours',
    title: 'UNESCO Heritage & Valley Day Tours',
    category: 'Heritage Tours',
    duration: 'Half-Day & Full-Day Private Car',
    bestFor: 'International Tourists, Families & Culture Enthusiasts',
    image: hotelImages.lobbySanctuary,
    summary:
      'Let our concierge arrange a comfortable private car and local guide to visit Boudhanath Stupa, Patan Durbar Square, Swayambhunath, and Kathmandu’s historic squares.',
    story:
      'Explore Kathmandu Valley’s centuries-old architecture and living traditions at your own pace. From the towering white dome of Boudhanath Stupa (10–12 minutes away) to the carved courtyards of Patan Durbar Square, we arrange reliable local transport directly from our lobby.',
    highlights: [
      '10-minute drive to Boudhanath Stupa & Guhyeshwari Shakti Peeth',
      'Private air-conditioned car with trusted local driver',
      'Custom itineraries for solo travelers, couples & families',
      'Optional licensed cultural guide on advance request',
    ],
    tips: [
      'Start at 8:30 AM to visit Boudhanath and Patan Durbar Square before midday crowds.',
      'Half-day tours (4 hours) fit easily before an afternoon or evening flight.',
    ],
    recommendedRoomId: 'aishwarya-royal-corner-suite',
  },
  {
    id: 'family-yatra-stays',
    slug: 'family-yatra-stays',
    title: 'Family Yatra & Senior-Friendly Group Care',
    category: 'Temple Visits',
    duration: 'Custom Multi-Night Stays',
    bestFor: 'Multi-Generational Families & Pilgrim Groups',
    image: roomImages.family,
    summary:
      'Thoughtful group coordination for visiting families and multi-generational pilgrims, including adjacent rooms, elevator access to all floors, and tailored meal timing.',
    story:
      'Traveling with elders and children requires extra care and simplicity. We assign adjacent Double-Queen rooms in our quieter wing, provide full elevator access from the lobby to every floor, and coordinate group dining and temple visits seamlessly.',
    highlights: [
      'Full elevator access from lobby for senior guests',
      'Adjacent Double-Queen rooms for families & groups',
      'Coordinated group breakfast, lunch & temple transfers',
      '24-hour hot water & orthopedic mattresses for restorative rest',
    ],
    tips: [
      'Request adjacent rooms in your inquiry when booking 2 or more rooms for a family group.',
      'Let us know if senior travelers need ground/lower-floor convenience or wheelchair assistance.',
    ],
    recommendedRoomId: 'pashupati-family-sanctuary',
  },
];
