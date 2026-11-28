import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Languages,
  Loader2,
  Newspaper,
  Quote,
  Star,
  Target,
  TrendingUp,
  User,
} from 'lucide-react';
import {
  FAQS,
  HOTEL_BRAND,
  PRESS_COVERAGE,
} from '../data/hotelData';
import {
  fetchGoogleBusinessRating,
  getFallbackGoogleBusinessData,
  GoogleBusinessRatingData,
} from '../utils/googleReviews';
import { translateFaqListToNepali } from '../utils/translator';
import { PageCtaBanner } from '../components/PageCtaBanner';

type FaqDisplayMode = 'both' | 'en' | 'ne';

interface AboutPressPageProps {
  onOpenInquiry?: () => void;
}

export const AboutPressPage: React.FC<AboutPressPageProps> = ({ onOpenInquiry }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqLang, setFaqLang] = useState<FaqDisplayMode>('both');
  const [translatedFaqs, setTranslatedFaqs] = useState<Array<{ q: string; a: string }> | null>(null);
  const [isTranslatingFaqs, setIsTranslatingFaqs] = useState(false);
  const [failedLeaderImgs, setFailedLeaderImgs] = useState<Record<string, boolean>>({});
  const [gbpData, setGbpData] = useState<GoogleBusinessRatingData>(() =>
    getFallbackGoogleBusinessData()
  );

  useEffect(() => {
    if (faqLang === 'en' || translatedFaqs) return;

    let active = true;
    setIsTranslatingFaqs(true);
    translateFaqListToNepali(FAQS).then((items) => {
      if (!active) return;
      setTranslatedFaqs(items);
      setIsTranslatingFaqs(false);
    });

    return () => {
      active = false;
    };
  }, [faqLang, translatedFaqs]);

  useEffect(() => {
    let active = true;

    const refreshRating = (forceRefresh = false) => {
      fetchGoogleBusinessRating(forceRefresh).then((res) => {
        if (active) setGbpData(res);
      });
    };

    refreshRating(false);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        refreshRating(true);
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    const intervalId = window.setInterval(() => refreshRating(true), 120_000);

    return () => {
      active = false;
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.clearInterval(intervalId);
    };
  }, []);

  const businessPillars = [
    {
      number: '01',
      eyebrow: 'Business Perspective',
      title: 'Heritage Warmth Meets Modern Boutique Excellence',
      subtitle: 'Value-Led Sanctuary in Kathmandu',
      icon: Compass,
      image: '/images/lobby-sanctuary.jpg',
      imageAlt: 'Warm brick arches and handcrafted reception inside Aishwarya Boutique Hotel',
      description:
        'From the heart of Pingalasthan, Gaushala, we bring together timeless Nepali hospitality and international comfort standards. Guests visiting sacred Pashupatinath Temple or arriving through Tribhuvan International Airport deserve tranquil rest, refined surroundings, and honest direct-booking transparency.',
      highlights: [
        'Best-rate transparency with zero intermediary commissions',
        'Quiet courtyard architecture engineered for restorative sleep',
      ],
    },
    {
      number: '02',
      eyebrow: 'Service',
      title: 'Personal Care Tailored to Every Journey',
      subtitle: '24/7 Attentive Hospitality',
      icon: Target,
      image: '/images/dining-saffron.jpg',
      imageAlt: 'Aishwarya Kitchen culinary dining sanctuary in Kathmandu',
      description:
        'Whether hosting families for dawn temple darshan, business executives on tight Kathmandu schedules, or international flyers landing late at night, our front desk and Aishwarya Kitchen adapt seamlessly around every guest’s pace.',
      highlights: [
        'Dedicated Sattvic pure-vegetarian dining alongside global flavors',
        'Swift airport arrival support & instant human reservation care',
      ],
    },
    {
      number: '03',
      eyebrow: 'Goals',
      title: 'Setting Nepal’s Benchmark for Boutique Stays',
      subtitle: 'Enduring Trust & Regional Leadership',
      icon: TrendingUp,
      image: '/images/rooftop-kathmandu.jpg',
      imageAlt: 'Evening terrace horizon overlooking sacred Kathmandu',
      description:
        `Guided by ${HOTEL_BRAND.investmentGroup}, we are building ${HOTEL_BRAND.name} into Kathmandu’s most recommended boutique address — known for unhurried Nepali grace, spotless craftsmanship, and lasting guest loyalty.`,
      highlights: [
        'Sustaining a top-rated guest reputation rooted in genuine care',
        'Elevating local hospitality leadership & pride across Nepal',
      ],
    },
  ];

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-5 sm:px-8 lg:px-10">
        <div className="max-w-[1160px] mx-auto space-y-16">
        {/* Story & Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
              Hospitality Built with{' '}
              <span className="text-[#9C7228]">Nepali Pride &amp; Care</span>
            </h1>
            <div className="space-y-4 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
              <p>
                As the flagship hospitality property of{' '}
                <strong>{HOTEL_BRAND.investmentGroup}</strong>,{' '}
                <strong className="text-[#5E1622]">{HOTEL_BRAND.legalName}</strong>{' '}
                was established by a collective of young Nepali entrepreneurs committed to building world-class hospitality within Nepal, creating local employment, and elevating service standards in Kathmandu.
              </p>
              <p>
                Situated in Pingalasthan, Gaushala, our hotel welcomes Nepali and international guests, families, business travelers, and solo visitors with equal warmth — offering a calm, well-kept retreat just minutes from Pashupatinath Temple and Tribhuvan International Airport.
              </p>
              <p>
                Every stay is guided by dependability and respect: clean modern rooms, nourishing pure vegetarian Sattvic and multi-cuisine dining, and a dedicated local team committed to making your time in Kathmandu effortless and memorable.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden glass-ivory p-2.5">
              <div className="relative">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden">
                  <img
                    src="/images/lobby-sanctuary.jpg"
                    alt="Aishwarya Boutique Hotel lobby sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <a
                  href={gbpData.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Aishwarya Boutique Hotel Google Business Profile and Reviews"
                  className="mt-2.5 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 glass-maroon text-white rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 hover:border-[#DFBA6E] transition group cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1 text-[#DFBA6E]">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${idx < Math.round(gbpData.rating)
                            ? 'fill-[#DFBA6E] text-[#DFBA6E]'
                            : 'text-[#DFBA6E]/40'
                            }`}
                        />
                      ))}
                      <span className="ml-1.5 text-sm font-bold text-white">
                        {gbpData.rating.toFixed(1)} / 5.0
                      </span>
                      <span className="ml-1 text-xs text-[#F2DFB0] font-semibold">
                        ({gbpData.reviewCount} Google {gbpData.reviewCount === 1 ? 'Review' : 'Reviews'})
                      </span>
                    </div>
                    <p className="text-xs text-[#EADBC8]/90 mt-1">
                      {gbpData.isLiveApi
                        ? 'Live Verified Rating'
                        : 'Verified Guest Rating'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2DFB0] bg-[#DFBA6E]/15 border border-[#DFBA6E]/45 group-hover:bg-[#DFBA6E] group-hover:text-[#24090F] px-3 py-1.5 rounded-full transition">
                    View on Google
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Business Perspective, Objectives & Strategic Goals — Alternating Editorial Layout */}
        <div className="rounded-3xl glass-ivory p-6 sm:p-10 border-2 border-[#C89B45]/40 space-y-10">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#9C7228]">
              Vision, Service & Direction
            </span>
            <h2 className="text-3xl font-editorial font-bold text-[#5E1622] mt-1">
              What Drives Aishwarya Boutique Hotel
            </h2>
            <p className="text-sm text-[#2B1317]/80 mt-2 leading-relaxed">
              Rooted in authentic Nepali hospitality, uncompromising comfort, and transparent service excellence in Kathmandu.
            </p>
          </div>

          <div className="space-y-8">
            {businessPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              const isImageLeft = idx % 2 === 1;

              return (
                <div
                  key={pillar.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl bg-[#FAF5EE]/95 border border-[#C89B45]/35 p-5 sm:p-7"
                >
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      isImageLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#5E1622]/10 border border-[#5E1622]/15 text-[#5E1622] inline-flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </span>
                      <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#9C7228]">
                        {pillar.eyebrow}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#5E1622] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#9C7228] mt-1">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#2B1317]/85 leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-[#C89B45]/25">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[#5E1622]/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9C7228] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isImageLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#C89B45]/40 shadow-md">
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Words from Our Leadership */}
        <section className="rounded-3xl glass-ivory p-6 sm:p-10 border-2 border-[#C89B45]/40 space-y-8">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#9C7228]">
              Leadership Voices
            </span>
            <h2 className="text-3xl font-editorial font-bold text-[#5E1622] mt-1">
              Words from Our Leadership
            </h2>
            <p className="text-sm text-[#2B1317]/80 mt-2 leading-relaxed">
              The vision, values, and commitment behind Aishwarya Boutique Hotel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOTEL_BRAND.leadership.map((leader, idx) => {
              const imgFailed = !!failedLeaderImgs[leader.name];
              const isFeatured = idx === 0;
              return (
                <article
                  key={leader.name}
                  className={`rounded-2xl bg-[#FAF5EE]/95 border border-[#C89B45]/35 overflow-hidden shadow-sm ${
                    isFeatured
                      ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12'
                      : 'flex flex-col justify-between'
                  }`}
                >
                  <div
                    className={`relative bg-gradient-to-br from-[#3A0D16] via-[#5E1622] to-[#24090F] overflow-hidden ${
                      isFeatured
                        ? 'md:col-span-4 h-60 md:h-full md:min-h-[260px] border-b md:border-b-0 md:border-r border-[#C89B45]/30'
                        : 'h-56 border-b border-[#C89B45]/30'
                    }`}
                  >
                    {!imgFailed ? (
                      <img
                        src={leader.image}
                        alt={leader.name}
                        onError={() =>
                          setFailedLeaderImgs((prev) => ({ ...prev, [leader.name]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-center px-4">
                        <div className="w-20 h-20 rounded-full bg-[#DFBA6E]/15 border-2 border-[#DFBA6E]/60 flex items-center justify-center text-[#F2DFB0] font-editorial text-2xl font-bold mb-2.5">
                          {leader.initials}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#EADBC8]/75 font-semibold">
                          <User className="w-3 h-3 text-[#DFBA6E]" />
                          Leadership Portrait
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`p-5 sm:p-6 space-y-3 ${
                      isFeatured ? 'md:col-span-8 sm:p-8 flex flex-col justify-center' : ''
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-editorial font-bold text-[#5E1622] leading-snug ${
                          isFeatured ? 'text-2xl' : 'text-xl'
                        }`}
                      >
                        {leader.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#9C7228] mt-0.5">
                        {leader.role}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#C89B45]/20 flex items-start gap-2.5">
                      <Quote className="w-4 h-4 text-[#9C7228] shrink-0 mt-1" />
                      <p
                        className={`text-[#2B1317]/85 leading-relaxed italic ${
                          isFeatured ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
                        }`}
                      >
                        “{leader.voice}”
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Press Coverage */}
        <div>
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Newspaper className="w-5 h-5 text-[#5E1622]" />
              <h2 className="text-3xl font-editorial font-bold text-[#5E1622]">
                Featured in National Press
              </h2>
            </div>
            <a
              href={HOTEL_BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#5E1622] hover:text-[#9C7228] inline-flex items-center gap-1.5"
            >
              Official Facebook Page
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRESS_COVERAGE.map((press) => (
              <a
                key={press.publication}
                href={press.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl glass-ivory p-5 flex flex-col justify-between hover:-translate-y-1 transition group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5E1622]">
                      {press.publication}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5E1622]/10 text-[#5E1622] font-semibold">
                      {press.language}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#5E1622] group-hover:text-[#9C7228] leading-snug mb-2">
                    {press.headline}
                  </h3>
                  <p className="text-xs text-[#2B1317]/75 leading-relaxed">{press.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#C89B45]/25 text-xs font-bold text-[#5E1622] inline-flex items-center gap-1">
                  Read Source <ExternalLink className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#9C7228] font-bold">
                {faqLang === 'ne' ? 'अतिथि नीति र सहयोग' : 'Guest Policies & Help'}
              </span>
              <h2 className="text-3xl font-editorial font-bold text-[#5E1622] mt-2">
                {faqLang === 'ne'
                  ? 'प्रायः सोधिने प्रश्नहरू'
                  : faqLang === 'both'
                    ? 'Frequently Asked Questions / प्रायः सोधिने प्रश्नहरू'
                    : 'Frequently Asked Questions'}
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              {isTranslatingFaqs && (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9C7228] font-semibold">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Translating...
                </span>
              )}
              <div
                className="inline-flex items-center p-1 rounded-full bg-white/80 border border-[#C89B45]/40 shadow-sm"
                role="group"
                aria-label="FAQ Language Switcher"
              >
                {(
                  [
                    { id: 'both', label: 'EN + नेपाली' },
                    { id: 'en', label: 'English' },
                    { id: 'ne', label: 'नेपाली' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setFaqLang(mode.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${faqLang === mode.id
                      ? 'bg-[#5E1622] text-[#F2DFB0]'
                      : 'text-[#5E1622] hover:bg-[#5E1622]/10'
                      }`}
                  >
                    {mode.id === 'both' && <Languages className="w-3.5 h-3.5" />}
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {FAQS.map((faqEn, idx) => {
              const isOpen = openFaq === idx;
              const faqNe = translatedFaqs?.[idx];
              const showEn = faqLang === 'en' || faqLang === 'both';
              const showNe = faqLang === 'ne' || faqLang === 'both';

              return (
                <div key={faqEn.q} className="rounded-2xl glass-ivory overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      {showEn && (
                        <div className="font-editorial text-sm sm:text-base font-bold text-[#5E1622]">
                          {faqEn.q}
                        </div>
                      )}
                      {showNe && (
                        <div
                          className={`font-nepali font-semibold ${faqLang === 'ne'
                            ? 'text-sm sm:text-base font-bold text-[#5E1622]'
                            : 'text-xs sm:text-sm text-[#8C6422]'
                            }`}
                        >
                          {faqNe ? faqNe.q : isTranslatingFaqs ? 'नेपाली अनुवाद लोड हुँदैछ...' : faqEn.q}
                        </div>
                      )}
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5E1622] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#2B1317]/80 leading-relaxed border-t border-[#C89B45]/20 pt-3 space-y-3">
                      {showEn && <p>{faqEn.a}</p>}
                      {showNe && (
                        <p
                          className={`font-nepali text-[#5E1622]/90 leading-relaxed ${faqLang === 'both' && showEn
                            ? 'pt-3 border-t border-dashed border-[#C89B45]/30 text-xs sm:text-sm'
                            : 'text-xs sm:text-sm'
                            }`}
                        >
                          {faqNe ? faqNe.a : isTranslatingFaqs ? 'नेपाली अनुवाद लोड हुँदैछ...' : faqEn.a}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </div>

      <PageCtaBanner
        eyebrow="Experience Our Hospitality Firsthand"
        title="Stay with Comfort, Experience the Difference"
        description="Join Nepali and international guests, families, and corporate travelers who trust Aishwarya Boutique Hotel for clean rooms, honest pricing, and warm 24/7 care."
        primaryLabel="Book Your Stay"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="Experiences"
        secondaryTo="/experiences"
      />
    </div>
  );
};
