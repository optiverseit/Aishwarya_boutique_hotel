import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Currency } from '../types/hotel';
import { HOTEL_BRAND } from '../data/hotelData';
import { BrandCrest } from './BrandCrest';

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  nprToUsdRate: number;
  isLiveRate: boolean;
  onOpenInquiry: () => void;
  onCloseInquiry?: () => void;
}

const LEFT_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Rooms & Suites', to: '/rooms' },
];

const RIGHT_NAV_ITEMS = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const CurrencyFlag: React.FC<{ currency: Currency }> = ({ currency }) =>
  currency === 'NPR' ? (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 2h12l-6.5 8.5H17L5 22V2z"
        fill="#DC143C"
        stroke="#003893"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="8.2" r="1.4" fill="#FFFFFF" />
      <circle cx="9.5" cy="15.8" r="1.8" fill="#FFFFFF" />
    </svg>
  ) : (
    <svg className="w-4 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 24 18" aria-hidden="true">
      <rect width="24" height="18" fill="#FFFFFF" />
      <path d="M0 0h24v2.6H0zm0 5.1h24v2.6H0zm0 5.2h24v2.6H0zm0 5.1h24V18H0z" fill="#B22234" />
      <rect width="10.5" height="9.8" fill="#3C3B6E" />
      <circle cx="3" cy="2.6" r="0.7" fill="#FFFFFF" />
      <circle cx="5.5" cy="2.6" r="0.7" fill="#FFFFFF" />
      <circle cx="8" cy="2.6" r="0.7" fill="#FFFFFF" />
      <circle cx="4.2" cy="5" r="0.7" fill="#FFFFFF" />
      <circle cx="6.8" cy="5" r="0.7" fill="#FFFFFF" />
      <circle cx="3" cy="7.4" r="0.7" fill="#FFFFFF" />
      <circle cx="5.5" cy="7.4" r="0.7" fill="#FFFFFF" />
      <circle cx="8" cy="7.4" r="0.7" fill="#FFFFFF" />
    </svg>
  );

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  nprToUsdRate,
  isLiveRate,
  onOpenInquiry,
  onCloseInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const currencyDropdownRef = useRef<HTMLDivElement>(null);

  const nprPerUsd = Math.round((1 / nprToUsdRate) * 100) / 100;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (serviceDropdownRef.current && !serviceDropdownRef.current.contains(target)) {
        setServiceMenuOpen(false);
      }
      if (currencyDropdownRef.current && !currencyDropdownRef.current.contains(target)) {
        setCurrencyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const serviceCategories = [
    {
      label: 'Offers',
      description: 'Seasonal stay packages & direct-booking savings.',
      to: '/offers',
    },
    {
      label: 'Dining',
      description: 'Sattvic, Nepali & international cuisine at Aishwarya Kitchen.',
      to: '/dining',
    },
    {
      label: 'Experiences',
      description: 'Temple walks, airport transfers & curated local tours.',
      to: '/experiences',
    },
    {
      label: 'Kathmandu',
      description: 'Pashupatinath Temple & sacred heritage steps away.',
      to: '/kathmandu',
    },
  ];

  const renderDesktopLink = (item: { label: string; to: string }) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.to === '/'}
      className={({ isActive }) =>
        `group text-[13px] tracking-[0.11em] uppercase font-extrabold py-1.5 transition-colors duration-200 relative whitespace-nowrap ${
          isActive ? 'text-[#7A1E2B]' : 'text-[#2B1317]/90 hover:text-[#7A1E2B]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {item.label}
          <span
            className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#5E1622] to-[#DFBA6E] transition-all duration-300 ${
              isActive ? 'w-full' : 'w-0 group-hover:w-full'
            }`}
          />
        </>
      )}
    </NavLink>
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 w-full bg-white border-b border-[#5E1622]/15 transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_4px_14px_rgba(0,0,0,0.1)] lg:shadow-[0_14px_38px_rgba(0,0,0,0.5),0_6px_16px_rgba(0,0,0,0.32)]'
            : 'shadow-[0_2px_10px_rgba(0,0,0,0.06)] lg:shadow-[0_10px_30px_rgba(0,0,0,0.42),0_4px_12px_rgba(0,0,0,0.28)]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2">
          <Link
            to="/"
            onClick={() => {
              onCloseInquiry?.();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Aishwarya Boutique Hotel Home"
            className="shrink-0"
          >
            <BrandCrest variant="light" size="nav" />
          </Link>

          {/* Desktop Multi-Page Nav */}
          <nav
            className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-6 px-2 xl:px-4 lg:pl-10 xl:pl-16"
            aria-label="Primary Navigation"
          >
            {LEFT_NAV_ITEMS.map(renderDesktopLink)}

            {/* Services Dropdown */}
            <div ref={serviceDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServiceMenuOpen((prev) => !prev)}
                aria-expanded={serviceMenuOpen}
                aria-haspopup="true"
                className="group relative text-[13px] tracking-[0.11em] uppercase font-extrabold py-1.5 text-[#2B1317]/90 hover:text-[#7A1E2B] transition-colors duration-200 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    serviceMenuOpen ? 'rotate-180 text-[#7A1E2B]' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#5E1622] to-[#DFBA6E] transition-all duration-300 ${
                    serviceMenuOpen ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>

              {serviceMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-2xl bg-[#FAF5EE] border-2 border-[#C89B45]/45 shadow-2xl p-2 space-y-1 z-50">
                  {serviceCategories.map((cat) => (
                    <Link
                      key={cat.label}
                      to={cat.to}
                      onClick={() => setServiceMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 hover:bg-white border border-transparent hover:border-[#C89B45]/30 transition group"
                    >
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] font-extrabold text-[#5E1622] group-hover:text-[#9C7228]">
                        <span>{cat.label}</span>
                        <span>→</span>
                      </div>
                      <p className="text-xs text-[#2B1317]/75 mt-0.5 leading-snug">
                        {cat.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {RIGHT_NAV_ITEMS.map(renderDesktopLink)}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Currency Flag Dropdown */}
            <div
              ref={currencyDropdownRef}
              className="hidden sm:block relative"
              title={`${isLiveRate ? 'Realtime FX' : 'Baseline FX'}: 1 USD ≈ NPR ${nprPerUsd} (saved for browser session)`}
            >
              <button
                type="button"
                onClick={() => setCurrencyOpen((prev) => !prev)}
                aria-expanded={currencyOpen}
                aria-label="Select Currency"
                className="px-2 py-1.5 text-[13px] font-extrabold text-[#2B1317] hover:text-[#5E1622] inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                <CurrencyFlag currency={currency} />
                <span>{currency}</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${currencyOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {currencyOpen && (
                <div className="absolute right-0 top-full mt-2 w-28 rounded-xl bg-[#FAF5EE] border border-[#C89B45]/45 shadow-xl p-1 z-50">
                  {(['NPR', 'USD'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => {
                        onCurrencyChange(curr);
                        setCurrencyOpen(false);
                      }}
                      className={`w-full px-2.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
                        currency === curr
                          ? 'bg-[#5E1622] text-[#F2DFB0]'
                          : 'text-[#5E1622] hover:bg-[#5E1622]/10'
                      }`}
                    >
                      <CurrencyFlag currency={curr} />
                      <span>{curr}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href={`tel:+${HOTEL_BRAND.phoneDigits}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-[#5E1622]/10 border border-[#5E1622]/25 px-3 sm:px-5 py-2.5 text-xs sm:text-[15px] font-extrabold text-[#5E1622] hover:bg-gradient-to-r hover:from-[#DFBA6E] hover:to-[#C89B3C] hover:text-[#28090F] hover:border-[#C89B3C] hover:scale-110 transition-all duration-200 whitespace-nowrap"
              title={`Call ${HOTEL_BRAND.phoneDisplay}`}
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="maroon-gold-btn px-3.5 sm:px-5 py-2.5 rounded-xl text-xs sm:text-[15px] font-semibold tracking-wide inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Book Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#5E1622]/25 text-[#5E1622] hover:bg-[#5E1622]/5 transition cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/65 backdrop-blur-sm">
          <div className="w-full max-w-xs h-[100dvh] bg-[#FAF5EE] text-[#2B1317] p-5 sm:p-6 flex flex-col justify-between border-l border-[#C89B45]/45 shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-7">
                <Link
                  to="/"
                  onClick={() => {
                    onCloseInquiry?.();
                    setMobileOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-label="Aishwarya Boutique Hotel Home"
                >
                  <BrandCrest variant="light" compact showNepali />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl border border-[#5E1622]/20 text-[#5E1622] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-5 rounded-2xl bg-white/90 border border-[#C89B45]/40 p-3 shadow-sm space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9C7228] font-bold">
                    Currency
                  </span>
                  <span className="text-[11px] font-semibold text-[#5E1622]/75">
                    {currency === 'NPR' ? 'Nepalese Rupee' : 'US Dollar'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF5EE] p-1 border border-[#C89B45]/30">
                  {(['NPR', 'USD'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => onCurrencyChange(curr)}
                      className={`py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                        currency === curr
                          ? 'bg-gradient-to-r from-[#5E1622] to-[#7A1E2B] text-[#F2DFB0] shadow-sm'
                          : 'text-[#5E1622] hover:bg-white/70'
                      }`}
                    >
                      <CurrencyFlag currency={curr} />
                      <span>{curr}</span>
                    </button>
                  ))}
                </div>
              </div>

              <nav className="flex flex-col gap-1.5">
                {LEFT_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-2.5 px-3.5 rounded-xl text-sm tracking-wider uppercase font-bold transition ${
                        isActive
                          ? 'bg-[#5E1622] text-[#FAF5EE]'
                          : 'text-[#2B1317]/85 hover:bg-[#5E1622]/8'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}

                <div className="rounded-xl bg-[#5E1622]/5 border border-[#C89B45]/25 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileServiceOpen((p) => !p)}
                    className="w-full py-2.5 px-3.5 text-left text-sm tracking-wider uppercase font-bold text-[#5E1622] flex items-center justify-between cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileServiceOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileServiceOpen && (
                    <div className="px-3 pb-3 space-y-1.5 border-t border-[#C89B45]/20 pt-2">
                      {serviceCategories.map((cat) => (
                        <Link
                          key={cat.label}
                          to={cat.to}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-2.5 py-2 hover:bg-white/70 transition"
                        >
                          <div className="text-xs uppercase tracking-wider font-bold text-[#7A1E2B]">
                            {cat.label} →
                          </div>
                          <p className="text-[11px] text-[#2B1317]/75 mt-0.5 leading-snug">
                            {cat.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {RIGHT_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-2.5 px-3.5 rounded-xl text-sm tracking-wider uppercase font-bold transition ${
                        isActive
                          ? 'bg-[#5E1622] text-[#FAF5EE]'
                          : 'text-[#2B1317]/85 hover:bg-[#5E1622]/8'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#C89B45]/30 mt-6">
              <a
                href={`tel:+${HOTEL_BRAND.phoneDigits}`}
                className="w-full py-3 rounded-xl border border-[#5E1622]/30 text-center text-sm font-semibold text-[#5E1622] flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {HOTEL_BRAND.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full maroon-gold-btn py-3.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
