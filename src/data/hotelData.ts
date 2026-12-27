import {
  DiningExperience,
  LandmarkItem,
  OfferPackage,
  PressArticle,
  RoomCategory,
  VideoReel,
} from '../types/hotel';
import { diningImages, hotelImages, roomImages } from '../assets/images';

export const HOTEL_BRAND = {
  name: 'Aishwarya Boutique Hotel',
  legalName: 'Aishwarya Boutique Hotel Pvt. Ltd.',
  nepaliName: 'ऐश्वर्य बुटिक होटल',
  tagline: 'Stay with Comfort, Experience the Difference',
  locationShort: 'Pingalasthan, Gaushala, Kathmandu',
  fullAddress: 'Pingalasthan, Gaushala, Kathmandu 44600, Bagmati Province, Nepal',
  phoneDisplay: '+977 985-1407219',
  phoneDigits: '9779851407219',
  secondaryPhoneDisplay: '+977 981-9160172',
  secondaryPhoneDigits: '9779819160172',
  landlines: ['01-5928359', '01-5928339'],
  email: 'aishwaryaboutiquehotel@gmail.com',
  vatNo: '623620856',
  openingHours: 'Open 24/7',
  businessCategories: ['Hotel', 'Boutique Hotel', 'Restaurant', 'Lodging'],
  officialDescription:
    'Aishwarya Boutique Hotel Pvt. Ltd. is a welcoming boutique hotel located in Pingalasthan, Gaushala, Kathmandu, Nepal. Situated conveniently near Tribhuvan International Airport and the sacred Pashupatinath Temple, our hotel offers comfortable accommodation, quality hospitality, and a pleasant stay for domestic and international travellers. We focus on guest comfort, friendly service, and a relaxing environment. Whether you are visiting Kathmandu for tourism, business, pilgrimage, or transit, Aishwarya Boutique Hotel aims to make your stay comfortable and memorable. Experience warm Nepalese hospitality in a convenient location in Kathmandu.',
  facebookUrl: 'https://www.facebook.com/p/Aishwarya-Boutique-Hotel-61591696476488/',
  instagramUrl: 'https://www.instagram.com/hotelaishwaryaboutique/',
  tiktokUrl: 'https://www.tiktok.com/@hotelaishwaryaboutique',
  googleBusinessUrl: 'https://maps.app.goo.gl/PgM7qSrqYXenyt797',
  totalRooms: 42,
  investmentNote: 'NPR 6 Crore Flagship Hospitality Venture',
  openedDate: 'November 2026 (20 Kartik 2083)',
  investmentGroup: 'Aishwarya Investment Group',
  googleRating: '5.0',
  googleReviewsSnapshot: 21,
  checkInTime: '2:00 PM Nepal Time (NPT)',
  checkOutTime: '12:00 PM Nepal Time (NPT)',
  leadership: [
    {
      name: 'Amrit Pokharel',
      role: 'Chairman, Aishwarya Investment Group',
      initials: 'AP',
      image: '/images/leader-amrit.jpg',
      focus: 'Vision & Domestic Investment',
      voice:
        'Our goal is to prove that Nepali entrepreneurs can build world-class hospitality right here at home, creating meaningful local employment, retaining young talent in Nepal, and welcoming every guest with genuine pride and integrity. Through Aishwarya Investment Group, we are committed to long-term quality, honest business practices, and making Kathmandu a warmer, more reliable destination for travelers from around the world.',
    },
    {
      name: 'Arjun Adhikari',
      role: 'Managing Director, Aishwarya Boutique Hotel',
      initials: 'AA',
      image: '/images/leader-arjun.jpg',
      focus: 'Guest Experience & Operations',
      voice:
        'Great hospitality is felt in the details: spotless rooms, nourishing food, honest direct pricing, and a team available around the clock. Whether a guest arrives late at night from the airport, wakes up early for Pashupatinath temple darshan, or stays with us for business, our promise is simple: attentive care, peaceful rest, and service that feels personal from check-in to departure.',
    },
    {
      name: 'Shrikrishna Pant & Co-Founders',
      role: 'Entrepreneur & Investment Collective',
      initials: 'SP',
      image: '/images/leader-shrikrishna.jpg',
      focus: 'Tourism & Community Growth',
      voice:
        'Aishwarya Boutique Hotel was built through shared conviction among young Nepali founders, uniting long-term investment discipline with warm cultural hospitality to raise the standard of boutique stays in Kathmandu. Together, we focus on supporting local tourism, empowering our hospitality staff, and ensuring every visitor leaves with lasting trust and fond memories of Nepal.',
    },
  ],
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-heritage-queen',
    slug: 'deluxe-heritage-queen',
    name: 'Deluxe Heritage Queen',
    nepaliSubtitle: 'डिलक्स हेरिटेज क्वीन',
    category: 'Deluxe',
    tagline: 'Serene boutique comfort designed for peaceful rest near Pashupatinath.',
    roomCount: 16,
    sizeSqFt: 280,
    sizeSqM: 26,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: '1 Queen Bed (Orthopedic Luxury Mattress)',
    orientation: 'Quiet Courtyard',
    rateUsd: 48,
    rateNpr: 6400,
    bestFor: ['pilgrimage', 'airport', 'business'],
    description:
      'Thoughtfully crafted with warm wood paneling, acoustic double-glazed windows facing our quieter inner facade, and soothing ambient lighting. Ideal for solo pilgrims, couples, and overnight airport travelers seeking tranquil rest.',
    architecturalStory:
      'Positioned along Levels 2 and 3 with acoustic separation from the Gaushala avenue, this room blends crisp ivory linen with subtle royal maroon runners and antique brass reading sconces.',
    highlights: [
      'Acoustic courtyard orientation away from Gaushala traffic',
      'Warm Newari brick-inspired palette & brass reading sconces',
      'Flexible transit check-in coordination upon request',
    ],
    keyAmenities: ['High-Speed Wi-Fi', 'Air Conditioning', 'Rain Shower', 'Smart TV'],
    amenities: [
      'Climate-controlled Air Conditioning',
      'Complimentary High-Speed Wi-Fi',
      '43" Smart HD Television',
      'Tea & Artisan Coffee Maker',
      'Private Rain Shower Ensuite',
      'In-Room Electronic Safe',
      '24-Hour Front Desk & Room Service',
      'Daily Housekeeping',
    ],
    policies: [
      'Standard Check-In: 2:00 PM Nepal Time (NPT) • Check-Out: 12:00 PM Nepal Time (NPT)',
      'Early Darshan / Transit check-in coordinated upon prior request',
      '100% Smoke-Free Sanctuary Rooms',
    ],
    images: [
      { url: roomImages.deluxe, caption: 'Warm boutique bedding & bespoke cove lighting' },
      { url: roomImages.bathroom, caption: 'Travertine stone bath with brass rain shower' },
      { url: hotelImages.lobbySanctuary, caption: 'Direct elevator access from brick-arch lobby' },
    ],
    featured: true,
  },
  {
    id: 'executive-twin-business',
    slug: 'executive-twin-business',
    name: 'Executive Twin & Business',
    nepaliSubtitle: 'एक्जिक्युटिभ ट्विन र बिजनेस',
    category: 'Executive',
    tagline: 'Dual plush beds with dedicated workspace for corporate & companion stays.',
    roomCount: 12,
    sizeSqFt: 330,
    sizeSqM: 31,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: '2 Plush Twin / Queen Beds',
    orientation: 'City & Temple Horizon',
    rateUsd: 62,
    rateNpr: 8250,
    bestFor: ['business', 'airport', 'pilgrimage'],
    description:
      'Tailored for visiting executives, diplomatic travelers, and dual-traveler companions. Combines generous floor space, an ergonomic marble-and-walnut writing desk, and warm boutique textures.',
    architecturalStory:
      'Designed around productivity and effortless jet-lag recovery, featuring blackout drapery, dual independent bedside lighting zones, and high-speed fiber Wi-Fi across every workstation.',
    highlights: [
      'Dedicated ergonomic executive desk & brass task lamp',
      'Dual luxury beds with independent bedside controls',
      'Express laundry & airport drop-off coordination available',
    ],
    keyAmenities: ['Work Desk & Hub', 'Fiber Wi-Fi', 'Air Conditioning', 'Blackout Drapes'],
    amenities: [
      'Dedicated Work Desk & Universal Power Hub',
      'Climate-controlled Air Conditioning',
      'High-Speed Fiber Wi-Fi',
      'Mini-Chiller & Bottled Himalayan Water',
      'Walk-in Rain Shower & Bath Amenities',
      'Wardrobe & Luggage Bench',
      'Blackout Drapery for Jet-Lag Recovery',
      '43" Smart HD Television',
    ],
    policies: [
      'Standard Check-In: 2:00 PM Nepal Time (NPT) • Check-Out: 12:00 PM Nepal Time (NPT)',
      'Flight-aligned airport pickup coordination available on inquiry',
      'Corporate invoice & multi-night business rates available',
    ],
    images: [
      { url: roomImages.deluxe, caption: 'Executive twin sanctuary & writing desk' },
      { url: roomImages.bathroom, caption: 'Contemporary brass-fitted private bath' },
      { url: hotelImages.rooftopKathmandu, caption: 'Evening access to rooftop skyline terrace' },
    ],
    featured: true,
  },
  {
    id: 'pashupati-family-sanctuary',
    slug: 'pashupati-family-sanctuary',
    name: 'Pashupati Family Sanctuary',
    nepaliSubtitle: 'पशुपति पारिवारिक सुइट',
    category: 'Family',
    tagline: 'Spacious multi-generational sanctuary steps from the sacred temple.',
    roomCount: 8,
    sizeSqFt: 420,
    sizeSqM: 39,
    maxAdults: 4,
    maxChildren: 2,
    bedConfig: '2 Queen Beds + Lounge Seating Nook',
    orientation: 'Quiet Courtyard',
    rateUsd: 82,
    rateNpr: 10900,
    bestFor: ['family', 'pilgrimage'],
    description:
      'Designed specifically for visiting families and pilgrims traveling together to Pashupatinath Temple. Features two generous queen beds, an intimate conversation nook, and calm lighting suited for elders and children alike.',
    architecturalStory:
      'Occupying Level 4 of our quieter courtyard side, this sanctuary gives multi-generational families room to gather before dawn temple visits without feeling cramped.',
    highlights: [
      'Spacious multi-generational layout for up to 6 guests',
      'Quiet-wing placement for undisturbed early morning temple darshan',
      'Sattvic / pure vegetarian dining service available on request',
    ],
    keyAmenities: ['2 Queen Beds', 'Elevator Access', 'Air Conditioning', 'High-Speed Wi-Fi'],
    amenities: [
      'Two Plush Queen Beds',
      'Lounge Seating & Tea Corner',
      'Spacious Ensuite Bathroom with Dual Vanity',
      'Climate Control & Extra Pillows Menu',
      'High-Speed Wi-Fi & Smart TV',
      'Elevator Access to All Floors',
      '24-Hour Hot & Cold Water',
      'Temple Walk Concierge Assistance',
    ],
    policies: [
      'Elevator access directly from lobby for senior travelers',
      'Pure vegetarian & no-onion-garlic Sattvic meal coordination',
      'Adjacent rooms available for larger family yatra groups',
    ],
    images: [
      { url: roomImages.family, caption: 'Double-queen sanctuary with peaceful seating nook' },
      { url: roomImages.bathroom, caption: 'Spa-inspired ensuite marble bathroom' },
      { url: diningImages.saffron, caption: 'Family dining options downstairs' },
    ],
    featured: true,
  },
  {
    id: 'aishwarya-royal-corner-suite',
    slug: 'aishwarya-royal-corner-suite',
    name: 'Aishwarya Royal Corner Suite',
    nepaliSubtitle: 'ऐश्वर्य रोयल कर्नर सुइट',
    category: 'Suite',
    tagline: 'Our signature boutique residence blending teak artistry, velvet, and calm.',
    roomCount: 6,
    sizeSqFt: 540,
    sizeSqM: 50,
    maxAdults: 3,
    maxChildren: 2,
    bedConfig: '1 King Canopy Bed + Separate Living Parlor',
    orientation: 'Corner Panoramic',
    rateUsd: 115,
    rateNpr: 15300,
    bestFor: ['pilgrimage', 'business', 'family', 'airport'],
    description:
      'The crown jewel of Aishwarya Boutique Hotel. Offering corner windows bathed in golden Kathmandu light, handcrafted Nepali teak accents, deep royal burgundy velvet upholstery, and priority concierge care.',
    architecturalStory:
      'Located on the upper Level 5 corner wing, our flagship suites celebrate the exact palette of our crest: rich royal maroon textiles, champagne gold brasswork, and serene carved timber.',
    highlights: [
      'Upper-floor corner panoramic sanctuary with living parlor',
      'Complimentary welcome herbal infusion & priority airport coordination',
      'Curated champagne gold & royal burgundy bespoke interiors',
    ],
    keyAmenities: ['Living Parlor', 'King Canopy Bed', 'Espresso Bar', 'Acoustic Glazing'],
    amenities: [
      'Signature King Bed with Luxury Linen',
      'Separate Living & Guest Seating Parlor',
      'Designer Travertine Bath & Rain Shower',
      'Robes, Slippers & Artisanal Toiletries',
      'Espresso & Herbal Tea Bar',
      'Dedicated Luggage & Concierge Desk',
      'High-Speed Fiber Wi-Fi & 50" Smart TV',
      'Acoustic Glazing & Blackout Curtains',
    ],
    policies: [
      'Priority room view selection upon direct inquiry',
      'Dedicated WhatsApp concierge from pre-arrival to departure',
      'Complimentary access to Twilight Rooftop Terrace lounge seating',
    ],
    images: [
      { url: roomImages.royal, caption: 'King bedroom with royal maroon & antique gold palette' },
      { url: roomImages.bathroom, caption: 'Ensuite travertine bath sanctuary' },
      { url: hotelImages.rooftopKathmandu, caption: 'Twilight views from the upper terrace' },
    ],
    featured: true,
  },
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'nepali-newari-heritage',
    slug: 'nepali-newari-heritage',
    title: 'Nepali & Newari Kitchen',
    subtitle: 'Authentic Local Tastes Crafted Fresh Daily',
    badge: 'Local Craft',
    hours: '6:30 AM – 10:30 PM Nepal Time (NPT)',
    seating: 'Main Brick-Arch Dining Hall & Terrace',
    image: diningImages.saffron,
    summary:
      'Enjoy authentic Nepali flavors with slow-cooked black lentils, fragrant Himalayan rice, traditional Newari dishes, and handmade momos.',
    story:
      'Inside Aishwarya Kitchen, our chefs partner with local Kathmandu spice merchants to bring traditional warmth without heavy oils, welcoming both international explorers and local connoisseurs.',
    dietaryNotes: [
      'Customizable spice levels for international guests',
      'Locally sourced Himalayan buckwheat, timur & mountain herbs',
      'Private family or executive table setups available',
    ],
    items: [
      {
        name: 'Aishwarya Royal Nepali Thali',
        note: 'Slow-simmered black lentils, aromatic basmati, seasonal greens, spiced mountain chutney & ghee',
        tag: 'Signature',
        priceNpr: 1150,
      },
      {
        name: 'Kathmandu Courtyard Choila & Bara',
        note: 'Traditional Newari smoky spiced platter served with crisp lentil patties',
        tag: 'Local Classic',
        priceNpr: 850,
      },
      {
        name: 'Artisanal Himalayan Momo Platter',
        note: 'Hand-pleated dumplings with roasted tomato-timur sesame dipping sauce',
        tag: 'Guest Favorite',
        priceNpr: 650,
      },
    ],
  },
  {
    id: 'sattvic-pilgrim-kitchen',
    slug: 'sattvic-pilgrim-kitchen',
    title: 'Veg, Non-Veg & Indian Kitchen',
    subtitle: 'Pure Vegetarian, Non-Veg & Healthy Dining',
    badge: 'Veg & Non-Veg',
    hours: '6:00 AM – 10:00 PM Nepal Time (NPT)',
    seating: 'Dedicated Pure-Veg Prep Zone & Room Service',
    image: hotelImages.lobbySanctuary,
    summary:
      'Fresh, hygienic vegetarian and non-veg meals prepared with care for Pashupatinath visitors, families, and guests who enjoy clean, healthy food.',
    story:
      'Understanding the needs of pilgrims visiting Pashupatinath Temple, we offer no-onion, no-garlic Sattvic meal preparations as well as comforting North & South Indian favorites.',
    dietaryNotes: [
      'No-onion & no-garlic Sattvic thali available on advance notice',
      'Early morning 6:00 AM hot tea & breakfast for Aarti visitors',
      'Jain-friendly customization available via concierge',
    ],
    items: [
      {
        name: 'Pure Veg Sattvic Temple Thali',
        note: 'Prepared without onion or garlic on request: comforting, light, and deeply nourishing',
        tag: 'Pure Veg / Sattvic',
        priceNpr: 950,
      },
      {
        name: 'Saffron Paneer & Dal Tadka',
        note: 'Rich velvety cottage cheese, smoky cumin lentils, and tandoori-baked butter naan',
        tag: 'North Indian',
        priceNpr: 980,
      },
      {
        name: 'South Indian Morning Tiffin',
        note: 'Crisp masala dosa, steamed idli, coconut chutney & filter coffee',
        tag: 'Breakfast',
        priceNpr: 680,
      },
    ],
  },
  {
    id: 'international-terrace-lounge',
    slug: 'international-terrace-lounge',
    title: 'Continental & Rooftop Lounge',
    subtitle: 'Global Classics & Sunset Masala Chai Above Gaushala',
    badge: 'Rooftop Lounge',
    hours: '7:00 AM – 11:00 PM Nepal Time (NPT)',
    seating: 'Rooftop Glass Terrace & Lobby Café',
    image: hotelImages.rooftopKathmandu,
    summary:
      'Fresh international dishes for travelers and airport guests, served with relaxing evening tea and views over Kathmandu.',
    story:
      'Whether unwinding after an international arrival at Tribhuvan Airport or watching dusk settle over the Bagmati valley hills, our terrace and lounge bring quiet global hospitality to Pingalasthan.',
    dietaryNotes: [
      'Early-flight takeaway breakfast boxes available',
      'Freshly brewed espresso & Himalayan loose-leaf teas',
      'Quiet acoustic ambiance for evening meetings',
    ],
    items: [
      {
        name: 'Traveler’s Sunrise Breakfast',
        note: 'Farm-fresh eggs to order, toasted brioche, seasonal Himalayan fruit bowl & freshly brewed coffee',
        tag: 'Morning',
        priceNpr: 850,
      },
      {
        name: 'Herb-Crusted Grill & Roasted Vegetables',
        note: 'Balanced international plate ideal after long-haul flights into Kathmandu',
        tag: 'All-Day',
        priceNpr: 1250,
      },
      {
        name: 'Artisanal Espresso & Spiced Masala Chai',
        note: 'Served in our brick-arch lobby lounge or twilight terrace',
        tag: 'Lounge',
        priceNpr: 320,
      },
    ],
  },
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-sanctuary',
    title: 'Inside Aishwarya Boutique Hotel',
    subtitle: '42 Boutique Rooms • Pingalasthan, Gaushala',
    category: 'Hotel Tour',
    duration: '0:45',
    badge: 'Flagship Showcase',
    description:
      'Welcome to Aishwarya Boutique Hotel in Pingalasthan, Gaushala — a clean, peaceful 42-room hotel built by Aishwarya Investment Group.',
    frames: [
      {
        image: hotelImages.bedroomShowcase,
        caption: 'Traditional Nepali wood and brick reception desk to welcome you',
        timestamp: 'Reception',
      },
      {
        image: hotelImages.lobbyRoom,
        caption: 'Comfortable seating area with Nepali wood carvings and brick walls',
        timestamp: 'The Lobby',
      },
      {
        image: hotelImages.hotelShowcase,
        caption: 'Our hotel building in Pingalasthan, Gaushala, Kathmandu',
        timestamp: 'Hotel Building',
      },
    ],
  },
  {
    id: 'reel-suites',
    title: 'Suites & Quiet Courtyard Walkthrough',
    subtitle: 'Royal Corner, Family Sanctuary & Executive Twin',
    category: 'Room Tour',
    duration: '0:52',
    badge: 'Virtual Tour',
    description:
      'See our quiet, clean rooms with comfortable beds, carved wood details, and modern bathrooms for a good night’s sleep.',
    frames: [
      {
        image: hotelImages.brightTwinRoom,
        caption: 'Bright twin-bed room with plenty of space for work and rest',
        timestamp: 'Twin Room',
      },
      {
        image: hotelImages.luxuryBedroom,
        caption: 'Comfortable king-bed suite with Nepali wood and brick details',
        timestamp: 'Royal Suite',
      },
      {
        image: hotelImages.warmBedroom,
        caption: 'Warm, quiet room designed for a relaxing stay',
        timestamp: 'Contemporary Room',
      },
    ],
  },
  {
    id: 'reel-dining',
    title: 'Aishwarya Kitchen: Nepali, Indian & Global Flavors',
    subtitle: 'Multi-Cuisine Restaurant & Sattvic Pilgrim Dining',
    category: 'Culinary Reel',
    duration: '0:38',
    badge: 'Dining',
    description:
      'Enjoy freshly cooked Nepali thalis, pure vegetarian (no-onion, no-garlic) Sattvic meals, non-veg dishes, and international favorites.',
    frames: [
      {
        image: diningImages.restaurantInterior,
        caption: 'Warm, comfortable dining hall for fresh meals with family and friends',
        timestamp: 'Dining Hall',
      },
      {
        image: diningImages.livingRoom,
        caption: 'Relaxed dining and lounge seating at Aishwarya Kitchen',
        timestamp: 'Dining Lounge',
      },
    ],
  },
  {
    id: 'reel-kathmandu',
    title: 'Sacred Proximity: Pashupatinath & Airport Gateway',
    subtitle: 'Minutes from Kathmandu’s Spiritual & Aviation Heart',
    category: 'Destination',
    duration: '0:40',
    badge: 'Location',
    description:
      'Stay just a 4–5 minute walk from Pashupatinath Temple and a 5–7 minute drive from Tribhuvan International Airport.',
    frames: [
      {
        image: hotelImages.pashupatinathCard,
        caption: 'Walk 4–5 minutes from our hotel to Pashupatinath Temple',
        timestamp: 'Pashupatinath',
      },
      {
        image: hotelImages.rooftopKathmandu,
        caption: 'Evening views across Kathmandu, 5–7 minutes from TIA Airport',
        timestamp: 'City Views',
      },
      {
        image: hotelImages.nepalAirport,
        caption: '5–7 minute drive to Tribhuvan International Airport (TIA)',
        timestamp: 'TIA Airport',
      },
    ],
  },
];

export const NEARBY_LANDMARKS: LandmarkItem[] = [
  {
    id: 'airport-transit-city-views',
    slug: 'airport-transit-city-views',
    name: 'Airport Transit & City Views',
    nepaliName: 'विमानस्थल ट्रान्जिट र काठमाडौँ दृश्य',
    distance: '~1.5 km to TIA',
    driveOrWalk: '5–7 min drive',
    category: 'Transit',
    image: hotelImages.rooftopKathmandu,
    description:
      'Stay 5–7 minutes from Tribhuvan International Airport while enjoying peaceful Kathmandu sunset views and quick access to Boudhanath Stupa and historic squares.',
    detailedGuide: `# Easy Airport Access & Peaceful Kathmandu Views

Staying at **Aishwarya Boutique Hotel** in Pingalasthan, Gaushala gives you the best of both worlds: a *5-to-7-minute drive* to **Tribhuvan International Airport (TIA)** and calm views over Kathmandu’s temples and hills.

## Smooth Arrivals, Departures & Sightseeing

*Save travel time in the city and spend more time relaxing or exploring.*

1. **Quick Airport Transfers (5–7 Min Drive):** Reach both the Domestic and International terminals easily without sitting in long cross-city traffic.
2. **Peaceful Sunset Views:** Relax after your flight with golden-hour views across Gaushala, nearby temple rooftops, and the surrounding Kathmandu Valley hills.
3. **Easy Heritage Trips:** Take short drives to **Boudhanath Stupa (10–12 min)**, **Durbar Marg (15 min)**, and **Patan Durbar Square (20 min)**.

### Why Travelers Love This Location

- **Close to TIA Airport:** About *1.5 km* from the airport gates, ideal for early mountain flights and late-night arrivals.
- **24/7 Front Desk Help:** Our reception team is open *24 hours a day* to help with check-in, flight timing, and local taxi or car arrangements.
- **Fresh Dining Anytime:** Enjoy freshly cooked **Nepali, Indian, continental, pure Sattvic, and non-veg meals** at **Aishwarya Kitchen**.

#### Helpful Transit & Sightseeing Notes

*Plan your flight and Kathmandu city tour smoothly from one central base.*

- Share your flight number and arrival time in our booking form so we can coordinate your arrival smoothly.
- Pair a short morning walk to **Pashupatinath Temple** with an afternoon drive to **Boudhanath Stupa** before your onward flight.

##### Recommended Room for Transit & City Stays

Choose our **Executive Twin & Business** or **Deluxe Heritage Room** for quiet double-glazed windows, comfortable beds, and fast Wi-Fi.

###### 24/7 Front Desk & Travel Help — +977 985-1407219`,
    bestTimeToVisit: '24/7 Airport Transit • Sunset Views 17:00 – 18:30 PM',
    conciergeTips: [
      'Share your flight number in the inquiry form for smooth 24/7 check-in coordination.',
      'Ask our front desk for reliable local taxi or half-day Kathmandu sightseeing car hire.',
      'Enjoy a quiet rest before early 6:00 AM Lukla, Pokhara, or international flights.',
    ],
    recommendedRoomId: 'executive-twin-business',
  },
  {
    id: 'pashupatinath',
    slug: 'pashupatinath-temple-sanctuary',
    name: 'Pashupatinath Temple',
    nepaliName: 'श्री पशुपतिनाथ मन्दिर',
    distance: '~400 meters',
    driveOrWalk: '4–5 min walk',
    category: 'Sacred',
    image: hotelImages.pashupatinathDetail,
    description:
      'UNESCO World Heritage Hindu shrine on the Bagmati River. Ideal for early-morning Darshan, Sandhya Aarti, and spiritual retreats.',
    detailedGuide: `# Temple Visit Just Steps from Our Hotel

Staying at **Aishwarya Boutique Hotel** puts you just a *4-to-5-minute walk* from **Pashupatinath Temple** on the banks of the Bagmati River.

## Morning Darshan & Evening Aarti

*Visit the temple peacefully without morning traffic or taxi delays.*

1. **Morning Prayers (05:00 – 07:30 AM):** Walk from our hotel in Pingalasthan before sunrise to join the morning prayers and temple visit.
2. **Evening Bagmati Aarti (18:00 – 19:30 PM):** Watch the evening lamp ceremony by the Bagmati River and walk back to the hotel in a few minutes.
3. **Quiet Rest:** Return directly to a quiet, comfortable room and warm Nepali hospitality.

### Good to Know for Guests

- **Easy Walking Distance:** About *400 meters* along the Gaushala–Pingalasthan road.
- **Fresh Meals:** Enjoy freshly cooked **pure vegetarian (no-onion, no-garlic)** Sattvic meals, non-veg dishes, or traditional Nepali thalis at **Aishwarya Kitchen**.
- **Great for Everyone:** Comfortable for families, senior citizens, solo visitors, and international guests.

#### Simple Temple Rules

*Wear modest, respectful clothing when visiting the temple area.*

- Leather items and cameras are not allowed inside the main inner temple yard; ask our front desk if you need help storing items before you go.
- Non-Hindu visitors can view the main temple roof and golden top clearly from the open terraces across the Bagmati River.

##### Recommended Room for Your Visit

Stay in our **Quiet Courtyard** wing or **Pashupati Family Sanctuary** for a peaceful night's sleep before early morning prayers.

###### Front Desk Support — Open 24/7`,
    bestTimeToVisit: '05:00 – 07:30 AM (Morning Darshan) & 18:00 – 19:30 PM (Bagmati Evening Aarti)',
    conciergeTips: [
      'Ask our front desk for morning shoe-storage & temple gate walking directions.',
      'Pre-order a light Sattvic breakfast or warm masala tea for your return.',
      'Choose our Quiet Courtyard wing if retiring early before dawn prayers.',
    ],
    recommendedRoomId: 'pashupati-family-sanctuary',
  },
  {
    id: 'tia-airport',
    slug: 'tribhuvan-international-airport-gateway',
    name: 'Tribhuvan International Airport (TIA)',
    nepaliName: 'त्रिभुवन अन्तर्राष्ट्रिय विमानस्थल',
    distance: '~1.5 km',
    driveOrWalk: '5–7 min drive',
    category: 'Transit',
    image: hotelImages.heroExterior,
    description:
      'Seamless access for domestic and international flyers, late-night arrivals, and stress-free morning departures without city-center gridlock.',
    detailedGuide: `# Quick 5–7 Minute Drive to the Airport

Skip long Kathmandu traffic jams before early morning flights or after late-night arrivals. **Aishwarya Boutique Hotel** is only *~1.5 km* from both the **Domestic** and **International** terminals of Tribhuvan International Airport (TIA).

## Made for Transit, Business & Early Flights

*Rest well between flights with 24/7 front desk help.*

1. **Before You Arrive:** Share your flight number and arrival time in our booking form so our 24/7 team can get your room ready.
2. **Quiet Sleep Anytime:** Enjoy quiet double-glazed windows, thick curtains, and fast Wi-Fi in all 42 rooms.
3. **Early Morning Flights:** Easy check-out support for *6:00 AM Lukla, Pokhara, or mountain flights*.

### Why Flyers Choose Us

- **Close to the Terminal:** Just *5–7 minutes* by car depending on road traffic.
- **Fresh Food:** Freshly cooked Nepali, Indian, continental, **pure Sattvic**, and non-veg meals at Aishwarya Kitchen.
- **Work Friendly:** Comfortable desks and fast Wi-Fi for business guests.

#### Check-In & Bag Help

*Standard check-in is 2:00 PM NPT and check-out is 12:00 PM NPT, with helpful transit support when needed.*

##### Recommended Room Choice

Choose our **Executive Twin & Business** or **Deluxe Heritage Room** for a quiet rest before or after your flight.

###### 24/7 Pingalasthan Front Desk — +977 985-1407219`,
    bestTimeToVisit: '24/7 Front Desk & Flight-Aligned Transit Coordination',
    conciergeTips: [
      'Share your flight number in our Reservation Inquiry form for arrival coordination.',
      'Request blackout-draped Executive or Deluxe rooms for deep daytime jet-lag sleep.',
      'Early check-out takeaway breakfast available for 6:00 AM Lukla/Pokhara flyers.',
    ],
    recommendedRoomId: 'executive-twin-business',
  },
  {
    id: 'boudhanath',
    slug: 'boudhanath-stupa-heritage',
    name: 'Boudhanath Stupa',
    nepaliName: 'बौद्धनाथ स्तूप',
    distance: '~3.2 km',
    driveOrWalk: '10–12 min drive',
    category: 'Heritage',
    image: hotelImages.rooftopKathmandu,
    description:
      'One of the largest spherical stupas in the world and the vibrant heart of Tibetan Buddhist culture in Kathmandu.',
    detailedGuide: `# Famous Buddhist Stupa 10 Minutes Away

A short *10-to-12-minute drive* from Gaushala takes you straight to the large white dome and colorful prayer flags of **Boudhanath Stupa**, a UNESCO World Heritage site.

## Evening Walk & Monastery Views

*Enjoy one of the world’s largest stupas at an easy pace.*

1. **Walk Around the Stupa:** Join locals and visitors walking clockwise around the wide circle and spinning prayer wheels.
2. **Evening Lamps:** Visit in the late afternoon (*16:00 – 18:30 PM*) when butter lamps are lit and monks chant inside nearby monasteries.
3. **Local Shops & Cafes:** Browse traditional painting shops, handmade crafts, and rooftop cafes around the plaza.

### Trip Planning Tips

- **Distance from Hotel:** About *3.2 km* via the Chabahil–Boudha road.
- **Full Day Plan:** Easily visit **Pashupatinath Temple in the morning** and **Boudhanath Stupa in the afternoon**.

#### Respectful Visiting Tips

*Walk clockwise around the stupa and ask before taking photos inside prayer rooms.*

##### Dinner Back at the Hotel

Return to Aishwarya Kitchen for a warm Nepali dinner or evening tea after your visit.

###### Front Desk Car Hire Help Available on Request`,
    bestTimeToVisit: '16:00 – 18:30 PM (Golden Hour Kora & Butter Lamps)',
    conciergeTips: [
      'Pair a morning Pashupatinath walk with an afternoon Boudhanath heritage circuit.',
      'Our desk can arrange reliable half-day local car hire on request.',
    ],
    recommendedRoomId: 'aishwarya-royal-corner-suite',
  },
  {
    id: 'guhyeshwari',
    slug: 'guhyeshwari-shakti-peeth',
    name: 'Guhyeshwari Shakti Peeth',
    nepaliName: 'गुह्येश्वरी शक्तिपीठ',
    distance: '~950 meters',
    driveOrWalk: '10 min walk',
    category: 'Sacred',
    image: roomImages.family,
    description:
      'Revered Shakti Peeth temple tucked beside the Bagmati forest grove just beyond Pashupatinath.',
    detailedGuide: `# Peaceful Temple Walk Behind Pashupatinath

Following the quiet tree-lined **Sleshmantak** path behind Pashupatinath brings you to **Guhyeshwari Shakti Peeth** (*~950 meters* / *10-minute walk*), one of Nepal's most important Shakti temples.

## Morning Walk Through the Forest Path

*Visit two famous temples in one easy morning walk.*

1. **Start Early:** Begin with a morning visit to **Pashupatinath Temple**, just 4–5 minutes from our hotel.
2. **Walk the Shaded Path:** Follow the stone steps through the quiet forest path toward the riverside temple.
3. **Return for Breakfast:** Offer your prayers at Guhyeshwari and walk back to Pingalasthan for a fresh hot breakfast.

### Helpful Information

- **Best Time:** *06:00 – 10:00 AM* is calm, cool, and less crowded.
- **Pure Veg Meals:** Pure **Sattvic (no-onion, no-garlic)** meals can be prepared on request at our kitchen.

#### Simple Tips

*Carry only what you need and wear easy slip-off shoes for temple yards.*

##### Best Room for Families

Our **Pashupati Family Sanctuary** gives families and groups plenty of space to relax.

###### Walking Directions Available 24/7 at Reception`,
    bestTimeToVisit: '06:00 – 10:00 AM',
    conciergeTips: [
      'Walkable alongside your Pashupatinath Darshan circuit in one serene morning.',
      'Ideal for family groups staying in our 420 sq ft Family Sanctuary Suites.',
    ],
    recommendedRoomId: 'pashupati-family-sanctuary',
  },
  {
    id: 'durbarmarg',
    slug: 'durbarmarg-business-corridor',
    name: 'Durbar Marg & Royal Palace Museum',
    nepaliName: 'दरबारमार्ग',
    distance: '~4.3 km',
    driveOrWalk: '15 min drive',
    category: 'Commerce',
    image: hotelImages.lobbySanctuary,
    description:
      'Kathmandu’s premier boulevard for corporate meetings, boutiques, embassies, and Narayanhiti Palace Museum.',
    detailedGuide: `# Central Kathmandu’s Business & Museum Street

Stay close to the airport while still being only a *15-minute drive* (*~4.3 km*) from **Durbar Marg**, Narayanhiti Palace Museum, and central Kathmandu’s main office area.

## Easy Work Access & Quiet Evening Rest

*Get your work done in the city and come back to a peaceful hotel.*

1. **Office & Embassy Access:** Quick drive to offices and banks in Kamaladi, Hattisar, and Durbar Marg.
2. **Palace Museum:** Visit Narayanhiti Palace Museum to learn about Nepal’s modern royal history.
3. **Quiet Night’s Sleep:** Leave the busy city noise behind and enjoy fresh food and a calm room at Aishwarya Boutique Hotel.

### Good for Business Guests

- **Fast Wi-Fi:** Reliable internet for online meetings and daily work.
- **Room Work Desks:** Clean desks and good lighting in Executive and Deluxe rooms.

#### Best Visiting Hours

*10:00 AM – 19:00 PM* for office meetings, museum visits, and shopping.

##### Recommended Business Room

Choose our **Executive Twin & Business** room for work trips or twin beds.

###### Direct Corporate & Group Bookings Welcome`,
    bestTimeToVisit: '10:00 AM – 19:00 PM',
    conciergeTips: [
      'Enjoy quiet business work desks and fiber Wi-Fi back at the hotel.',
      'Return to calmer Gaushala hospitality at boutique direct rates.',
    ],
    recommendedRoomId: 'executive-twin-business',
  },
  {
    id: 'patan',
    slug: 'patan-durbar-square',
    name: 'Patan Durbar Square',
    nepaliName: 'पाटन दरबार क्षेत्र',
    distance: '~5.8 km',
    driveOrWalk: '20 min drive',
    category: 'Heritage',
    image: roomImages.royal,
    description:
      'Masterpiece of ancient Newari brick, stone, and bronze craftsmanship across the Bagmati River.',
    detailedGuide: `# Historic Newari Art & Old Palace Square

Located *~5.8 km* (*20-minute drive*) across the Bagmati River, **Patan Durbar Square** is famous for its traditional Newari wood carvings, brick temples, and metal craft.

## Top Places to See in Patan

*A UNESCO World Heritage square full of old temples and local art.*

1. **Krishna Mandir:** See the famous 17th-century stone temple covered in detailed carvings.
2. **Patan Museum:** Walk through a clean, well-kept museum inside the old royal palace courtyard.
3. **Golden Temple:** Visit the nearby Buddhist courtyard known for its shiny golden roof and peaceful atmosphere.

### Planning Your Visit

- **Best Hours:** *09:30 AM – 16:30 PM* for museum entry and clear daylight photos.
- **Traditional Style:** Notice how the warm brick arches in Patan inspired the brick-arch design in Aishwarya Boutique Hotel’s lobby.

#### Travel Help

*Our front desk can help arrange a half-day local taxi or private car on request.*

##### Evening Dinner Back at the Hotel

Enjoy fresh **Nepali & Newari dishes** at Aishwarya Kitchen when you return from Patan.

###### Travel Help — Pingalasthan Front Desk`,
    bestTimeToVisit: '09:30 AM – 16:30 PM',
    conciergeTips: [
      'Ask our concierge for half-day heritage driver arrangements across Patan & Bhaktapur.',
    ],
    recommendedRoomId: 'aishwarya-royal-corner-suite',
  },
];

export const PRESS_COVERAGE: PressArticle[] = [
  {
    publication: 'Digital Khabar',
    headline: 'Aishwarya Boutique Hotel Opens in Gaushala with NPR 6 Crore Investment & 42 Rooms',
    summary:
      'Covers the formal launch on 20 Kartik 2083, highlighting the 42 boutique rooms near Pashupatinath Temple and Tribhuvan International Airport.',
    language: 'Nepali',
    url: 'https://www.digitalkhabar.com/2026/11/06/44137/',
  },
  {
    publication: 'Fair Express News',
    headline: 'Young Entrepreneurs Launch Aishwarya Boutique Hotel Under Aishwarya Investment Group',
    summary:
      'Profiles the collective entrepreneurial vision led by Chairman Amrit Pokharel and MD Arjun Adhikari to uplift domestic hospitality.',
    language: 'English',
    url: 'https://fairexpressnews.com/content/1304',
  },
  {
    publication: 'Rastra Khabar',
    headline: 'Modern Boutique Sanctuary Adds New Hospitality Destination in Pingalasthan',
    summary:
      'Details the strategic Gaushala location serving spiritual pilgrims, domestic families, and international transit travelers.',
    language: 'Nepali',
    url: 'https://www.rastrakhabar.com/index.php/archives/65268',
  },
  {
    publication: 'Galaxy Samachar & Nepali Patro',
    headline: 'Collective Domestic Investment Creates New Tourism Landmark in Kathmandu',
    summary:
      'Recognizes the collective enterprise behind the property’s contemporary design, comfort standards, and multi-cuisine dining.',
    language: 'Nepali',
    url: 'https://galaxysamachar.com/news/20786/',
  },
];

export const OFFER_PACKAGES: OfferPackage[] = [
  {
    id: 'pashupati-darshan-retreat',
    slug: 'pashupati-darshan-retreat',
    title: 'Pashupatinath Temple Stay Package',
    offerType: 'Pilgrimage Package',
    validUntil: 'Valid till Dec 31, 2026',
    validUntilDate: '2026-12-31',
    isAvailable: true,
    badge: 'Pilgrim Favorite',
    targetAudience: 'Families, Indian & Nepali Devotees',
    durationHint: '2 Nights / 3 Days',
    baseNpr: 12200,
    priceSuffix: 'total stay',
    summary:
      'A serene 2-night pilgrimage sanctuary built around quiet-wing sleep, Sattvic meal care, and 4-minute walking access to Pashupatinath Temple.',
    perks: [
      'Quiet courtyard-wing allocation for serene early rest',
      'Early morning tea & Sattvic / pure vegetarian dining preferences',
      '4-minute guided walk notes to Pashupatinath West Gate & Sandhya Aarti',
      'Priority flexible check-in coordination via Direct Concierge',
    ],
    itineraryHighlights: [
      { step: 'Day 1: Arrival & Evening Aarti', detail: 'Warm welcome at our brick-arch lobby, quiet-wing room check-in, and sunset walk to Bagmati Sandhya Aarti.' },
      { step: 'Day 2: Dawn Abhishekam & Guhyeshwari', detail: '5:30 AM tea service before morning temple Darshan, followed by nourishing Sattvic breakfast at Aishwarya Kitchen.' },
      { step: 'Day 3: Restful Departure', detail: 'Leisurely morning tea on the terrace and airport drop-off coordination.' },
    ],
    recommendedRoomId: 'pashupati-family-sanctuary',
    image: roomImages.family,
    purpose: 'pilgrimage',
  },
  {
    id: 'tia-transit-executive',
    slug: 'tia-transit-executive',
    title: 'Airport Gateway & Executive Stay',
    offerType: 'Airport Transit Offer',
    validUntil: 'Valid Year-Round (24/7 Flights)',
    isAvailable: true,
    badge: '5 Min to TIA',
    targetAudience: 'International Flyers & Corporate Guests',
    durationHint: '1 Night / Transit Flexible',
    baseNpr: 6400,
    priceSuffix: 'per night',
    summary:
      'Effortless 5-minute Tribhuvan International Airport proximity paired with acoustic double glazing, blackout drapery, and dedicated workspace.',
    perks: [
      '5–7 minute drive to Tribhuvan International Airport terminals',
      'Acoustic windows, blackout curtains & dedicated workspace',
      'Airport pickup / drop-off coordination upon flight schedule confirmation',
      'High-speed fiber Wi-Fi & 24-hour front desk support',
    ],
    itineraryHighlights: [
      { step: 'Flight-Aligned Arrival', detail: '24/7 reception ready for late-night international landings or early mountain-flight departures.' },
      { step: 'Deep Acoustic Recovery', detail: 'Orthopedic bedding, hot rain shower, and fiber Wi-Fi workstation.' },
      { step: 'Swift Terminal Transfer', detail: 'Skip Kathmandu city gridlock with direct 1.5 km airport road access.' },
    ],
    recommendedRoomId: 'executive-twin-business',
    image: roomImages.deluxe,
    purpose: 'airport',
  },
  {
    id: 'royal-direct-sanctuary',
    slug: 'royal-direct-sanctuary',
    title: 'Royal Suite Direct Stay Package',
    offerType: 'Direct Suite Privilege',
    validUntil: 'Valid till Jan 31, 2027',
    validUntilDate: '2027-01-31',
    isAvailable: true,
    badge: 'Direct Booking Perk',
    targetAudience: 'Couples & Luxury Boutique Travelers',
    durationHint: 'Weekend or Extended Stay',
    baseNpr: 15300,
    priceSuffix: 'per night',
    summary:
      'Experience our flagship 50 m² corner suite with direct-only perks, priority view selection, and dedicated WhatsApp concierge care.',
    perks: [
      'Direct reservation advantage with zero third-party OTA commissions',
      'Priority room view selection & personalized welcome refreshment',
      'Curated dinner reservation at Aishwarya Kitchen & Terrace',
      'Dedicated WhatsApp concierge from pre-arrival to checkout',
    ],
    itineraryHighlights: [
      { step: 'Priority Corner Suite Allocation', detail: 'Enjoy upper-floor panoramic natural light, separate living parlor, and royal maroon velvet comfort.' },
      { step: 'Curated Himalayan Dining', detail: 'Reserved evening table for authentic Nepali Thali or International grill.' },
      { step: 'Bespoke Kathmandu Guidance', detail: 'Private assistance for Pashupatinath, Boudhanath, and Patan excursions.' },
    ],
    recommendedRoomId: 'aishwarya-royal-corner-suite',
    image: roomImages.royal,
    purpose: 'business',
  },
];

export const COMPETITOR_ADVANTAGES = [
  {
    feature: 'Best Direct Rate',
    aishwarya: 'No middleman fees, with clear, honest prices in NPR & USD',
    typicalCompetitor: 'Extra platform fees & fluctuating OTA markups',
  },
  {
    feature: 'Quiet & Comfortable Rooms',
    aishwarya: 'Peaceful courtyard-facing rooms assigned on priority',
    typicalCompetitor: 'General room assignment near busy streets',
  },
  {
    feature: 'Dining & Airport Support',
    aishwarya: 'Pure veg & non-veg healthy, hygienic food & 5-minute airport pickup support',
    typicalCompetitor: 'Standard menus & inflexible check-in schedules',
  },
  {
    feature: 'Modern Boutique Rooms',
    aishwarya: 'Crafted rooms blending Nepali heritage with modern comfort',
    typicalCompetitor: 'Dated interiors or standardized budget layouts',
  },
  {
    feature: '24/7 Personal Service',
    aishwarya: 'Fast booking confirmation and direct help from our front desk anytime',
    typicalCompetitor: 'Slow inquiry forms with limited follow-up',
  },
];

export const FAQS = [
  {
    q: 'How far is Aishwarya Boutique Hotel from Pashupatinath Temple and Kathmandu Airport?',
    a: 'We are located in Pingalasthan, Gaushala (Kathmandu 44600), approximately a 4 to 5 minute walk (~400m) from Pashupatinath Temple and a 5 to 7 minute drive (~1.5 km) from Tribhuvan International Airport (TIA).',
  },
  {
    q: 'How do reservations work on this website?',
    a: 'You can search dates, compare our 42 rooms and suites in detail, and submit a structured Direct Reservation Request on any room, offer, or booking page. You immediately receive a Reference ID (ABH-2026-XXXXX) and can send your itinerary directly to our reservations desk via WhatsApp (+977 985-1407219).',
  },
  {
    q: 'Can we request quiet rooms away from main road traffic?',
    a: 'Yes! Because Gaushala is a lively transit hub, we allocate our Quiet Courtyard-facing rooms on priority for families, pilgrims resting before early darshan, and light sleepers.',
  },
  {
    q: 'Do you offer pure vegetarian or Sattvic meals for temple visitors?',
    a: 'Yes. Aishwarya Kitchen serves multi-cuisine Nepali, Indian, and International dishes and prepares pure vegetarian / no-onion-garlic Sattvic meals when noted in your stay inquiry.',
  },
  {
    q: 'Can early check-in or late-night airport pickup be arranged?',
    a: 'Our front desk operates 24/7 for airport transit guests. Share your flight arrival time in your inquiry, and our concierge will coordinate availability, early check-in options, and airport pickup details directly with you.',
  },
];
