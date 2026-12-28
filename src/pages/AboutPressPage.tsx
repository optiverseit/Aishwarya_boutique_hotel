import React, { useEffect, useState } from 'react';
import { hotelImages } from '../assets/images';
import {
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Languages,
  Loader2,
  Newspaper,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  FAQS,
  HOTEL_BRAND,
  PRESS_COVERAGE,
} from '../data/hotelData';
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

  const businessPillars = [
    {
      number: '01',
      eyebrow: 'Business Perspective',
      title: 'Nepali Hospitality with Modern Comfort',
      subtitle: 'Comfortable Stay in Kathmandu',
      icon: Compass,
      image: hotelImages.bedroomDirect,
      imageAlt: 'Clean modern bedroom inside Aishwarya Boutique Hotel',
      description:
        'Located in Pingalasthan, Gaushala, we bring together warm Nepali hospitality and modern comfort. Whether you are visiting Pashupatinath Temple or flying through Tribhuvan International Airport, you can count on a quiet rest, clean rooms, and clear direct-booking rates.',
      highlights: [
        'Clear room rates with no extra agent fees',
        'Quiet courtyard rooms made for a peaceful sleep',
      ],
    },
    {
      number: '02',
      eyebrow: 'Service',
      title: 'Helpful Care for Every Guest',
      subtitle: '24/7 Front Desk & Kitchen Support',
      icon: Target,
      image: hotelImages.helpfulCare,
      imageAlt: 'Helpful 24/7 front desk and dining care for every guest at Aishwarya Boutique Hotel',
      description:
        'Whether you are staying with family for an early temple visit, traveling for business, or arriving on a late-night flight, our front desk and Aishwarya Kitchen are ready to help around your schedule.',
      highlights: [
        'Fresh Nepali, pure vegetarian Sattvic, and non-veg meals',
        'Easy airport arrival help & fast human booking support',
      ],
    },
    {
      number: '03',
      eyebrow: 'Goals',
      title: 'A Trusted Boutique Hotel in Kathmandu',
      subtitle: 'Honest Service & Guest Trust',
      icon: TrendingUp,
      image: hotelImages.trustedHotel,
      imageAlt: 'Aishwarya Boutique Hotel Pvt. Ltd. — A Trusted Boutique Hotel in Kathmandu',
      description:
        `Guided by ${HOTEL_BRAND.investmentGroup}, we are growing ${HOTEL_BRAND.name} into one of Kathmandu’s most trusted hotels, known for friendly Nepali service, spotless rooms, and happy returning guests.`,
      highlights: [
        'Keeping high guest satisfaction through genuine care',
        'Growing dependable local hospitality across Nepal',
      ],
    },
  ];

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1360px] mx-auto space-y-16">
          {/* Story & Leadership */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
                Hospitality Built with{' '}
                <span className="text-[#9C7228]">Nepali Pride &amp; Care</span>
              </h1>
              <div className="space-y-4 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed text-justify">
                <p>
                  <strong className="text-[#5E1622]">{HOTEL_BRAND.legalName}</strong>{' '}
                  has been established by a collective of young Nepali entrepreneurs committed to building world-class hospitality within Nepal, creating local employment, and elevating service standards in Kathmandu.
                </p>
                <p>
                  Situated in Pingalasthan, Gaushala, our hotel welcomes Nepali and international guests, families, business travelers, and solo visitors with equal warmth, offering a calm, well-kept retreat just minutes from Pashupatinath Temple and Tribhuvan International Airport.
                </p>
                <p>
                  Every stay is guided by dependability and respect: clean modern rooms, nourishing pure vegetarian Sattvic and multi-cuisine dining, and a dedicated local team committed to making your time in Kathmandu effortless and memorable.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-[300px] sm:h-[400px] lg:h-[450px] rounded-3xl overflow-hidden bg-[#EBDCC8]/60">
                <img
                  src={hotelImages.aboutHero}
                  alt="Aishwarya Boutique Hotel Pvt. Ltd. in Pingalasthan, Gaushala, Kathmandu"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Business Perspective, Objectives & Strategic Goals: Alternating Editorial Layout */}
          <div className="rounded-3xl glass-ivory p-6 sm:p-10 border-2 border-[#C89B45]/40 space-y-10">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#9C7228]">
                Vision, Service & Direction
              </span>
              <h2 className="text-3xl font-editorial font-bold text-[#5E1622] mt-1">
                What Drives Aishwarya Boutique Hotel
              </h2>
              <p className="text-sm sm:text-base text-[#2B1317]/85 mt-2 leading-relaxed">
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
                      className={`lg:col-span-7 space-y-4 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'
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

                      <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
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

                      {pillar.eyebrow === 'Goals' && (
                        <div className="pt-4 mt-1 border-t border-[#C89B45]/25 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FDFBF7] to-[#F7F1E5] border border-[#C89B45]/45 px-3 py-1.5 shadow-xs">
                              <div
                                className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FEF3C7]/90 to-[#FDE68A]/60 border border-[#F59E0B]/40 px-2.5 py-1 shadow-inner"
                                aria-label="5 out of 5 stars"
                              >
                                {[0, 1, 2, 3, 4].map((s) => (
                                  <svg
                                    key={s}
                                    viewBox="0 0 24 24"
                                    className="w-[18px] h-[18px] drop-shadow-[0_1px_3px_rgba(217,119,6,0.45)]"
                                    aria-hidden="true"
                                  >
                                    <defs>
                                      <linearGradient
                                        id={`star-gold-${s}`}
                                        x1="0%"
                                        y1="0%"
                                        x2="100%"
                                        y2="100%"
                                      >
                                        <stop offset="0%" stopColor="#FDE047" />
                                        <stop offset="50%" stopColor="#F59E0B" />
                                        <stop offset="100%" stopColor="#D97706" />
                                      </linearGradient>
                                    </defs>
                                    <path
                                      fill={`url(#star-gold-${s})`}
                                      stroke="#B45309"
                                      strokeWidth="0.8"
                                      strokeLinejoin="round"
                                      d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.51L12 17.3l-5.84 3.08 1.11-6.51-4.72-4.6 6.53-.95L12 2.4z"
                                    />
                                  </svg>
                                ))}
                              </div>
                              <div className="flex items-baseline gap-1">
                                <span className="text-sm font-extrabold text-[#5E1622]">
                                  5.0
                                </span>
                                <span className="text-xs font-medium text-[#2B1317]/60">
                                  / 5
                                </span>
                              </div>
                              <span className="text-xs font-semibold tracking-wide text-[#5E1622]/90 pr-1">
                                Guest Experience
                              </span>
                            </div>

                            <a
                              href={HOTEL_BRAND.googleBusinessUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-2 rounded-full border border-[#5E1622]/20 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#5E1622] shadow-xs transition-all duration-200 hover:bg-[#5E1622] hover:text-white hover:border-[#5E1622] hover:shadow-sm"
                            >
                              <span>View Google Business Profile</span>
                              <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </a>
                          </div>

                          <p className="text-sm sm:text-[15px] text-[#2B1317]/80 leading-relaxed">
                            Loved by families, temple visitors &amp; airport travelers for spotless rooms and warm care
                          </p>
                        </div>
                      )}
                    </div>

                    <div
                      className={`lg:col-span-5 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'
                        }`}
                    >
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#C89B45]/40 shadow-md bg-[#EBDCC8]/60">
                        <img
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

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
          <div className="w-full max-w-[1360px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#9C7228] font-bold">
                  {faqLang === 'ne' ? 'अतिथि नीति र सहयोग' : 'Policies & Help'}
                </span>
                <h2 className="text-3xl font-editorial font-bold text-[#5E1622] mt-2">
                  {faqLang === 'ne'
                    ? 'प्रायः सोधिने प्रश्नहरू'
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
                      <div className="px-5 pb-4 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed border-t border-[#C89B45]/20 pt-3 space-y-3">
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
      </div >

      <PageCtaBanner
        eyebrow="Experience Our Hospitality Firsthand"
        title="Stay with Comfort, Experience the Difference"
        description="Join Nepali and international guests, families, and corporate travelers who trust Aishwarya Boutique Hotel for clean rooms, honest pricing, and warm 24/7 care."
        primaryLabel="Book Your Stay"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="Experiences"
        secondaryTo="/experiences"
      />
    </div >
  );
};
