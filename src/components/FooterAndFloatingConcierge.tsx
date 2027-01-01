import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarCheck2,
  ChevronRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { HOTEL_BRAND } from '../data/hotelData';
import { buildSafeWhatsAppUrl } from '../utils/security';
import { BrandCrest } from './BrandCrest';

interface FooterAndFloatingConciergeProps {
  onOpenInquiry: () => void;
}

export const FooterAndFloatingConcierge: React.FC<FooterAndFloatingConciergeProps> = ({
  onOpenInquiry,
}) => {
  const quickWhatsAppUrl = buildSafeWhatsAppUrl(
    HOTEL_BRAND.phoneDigits,
    'Namaste Aishwarya Boutique Hotel, I would like to inquire about room availability in Kathmandu.'
  );

  const socialIconLinks = [
    {
      label: 'Facebook',
      href: HOTEL_BRAND.facebookUrl,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.7v8h3.1z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: HOTEL_BRAND.instagramUrl,
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      label: 'TikTok',
      href: HOTEL_BRAND.tiktokUrl,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.27 6.27 0 0 0-.96-.08A6.33 6.33 0 0 0 3.16 15.26 6.33 6.33 0 0 0 9.49 21.6a6.34 6.34 0 0 0 6.33-6.34V8.72a8.2 8.2 0 0 0 4.77 1.52V6.79c-.34 0-.67-.04-1-.1z" />
        </svg>
      ),
    },
    {
      label: 'Google Business Profile',
      href: HOTEL_BRAND.googleBusinessUrl,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
        </svg>
      ),
    },
  ];

  const officialWebsites = [
    { label: 'Aishwaryaboutiquehotel.com', href: 'https://aishwaryaboutiquehotel.com' },
    { label: 'Aishwaryaboutiquehotel.com.np', href: 'https://aishwaryaboutiquehotel.com.np' },
  ];

  return (
    <>
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#2A0B12] via-[#20070D] to-[#150408] text-[#FAF5EE] border-t border-[#DFBA6E]/35 pt-14 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8">
        {/* Top subtle gold shimmer line & ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DFBA6E]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-56 rounded-full bg-[#C89B45]/10 blur-3xl"
        />

        <div className="relative max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#DFBA6E]/15">
            {/* Brand & Socials */}
            <div className="md:col-span-5 space-y-5">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Aishwarya Boutique Hotel Home"
                className="inline-block transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98]"
              >
                <BrandCrest variant="dark" size="footer" showNepali />
              </Link>
              <p className="text-sm text-[#EADBC8]/85 max-w-md leading-relaxed text-justify">
                Warm Nepali hospitality, spotless rooms, fresh Sattvic &amp; international dining, and 24/7 personal service for Nepali &amp; international guests, families, and individual travelers, minutes from Pashupatinath Temple and Kathmandu Airport.
              </p>

              <div className="pt-2 border-t border-[#DFBA6E]/15 max-w-md space-y-2.5 text-xs text-[#EADBC8]/80">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#DFBA6E]/85 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 leading-relaxed">
                    <p className="text-[#F2DFB0] font-medium">{HOTEL_BRAND.openingHours}</p>
                    <p>Check-In: {HOTEL_BRAND.checkInTime}</p>
                    <p>Check-Out: {HOTEL_BRAND.checkOutTime}</p>
                  </div>
                </div>
                <p className="flex items-center gap-2.5 text-[#DFBA6E]/90 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Registered VAT No.: {HOTEL_BRAND.vatNo}</span>
                </p>
              </div>
            </div>

            {/* Quick Links & Socials */}
            <div className="md:col-span-3 space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFBA6E] font-semibold">
                  Quick Links
                </h3>
                <ul className="space-y-0.5 text-sm">
                  {[
                    { to: '/', label: 'Home' },
                    { to: '/rooms', label: 'Suites & 42 Rooms' },
                    { to: '/dining', label: 'Aishwarya Kitchen' },
                    { to: '/offers', label: 'Stay Packages' },
                    { to: '/experiences', label: 'Guest Experiences' },
                    { to: '/kathmandu', label: 'Pashupatinath & Map' },
                    { to: '/gallery', label: 'Gallery & Videos' },
                    { to: '/about', label: 'About & Press' },
                    { to: '/contact', label: 'Contact & Direct Booking' },
                  ].map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="group inline-flex items-center gap-1.5 px-2.5 py-1 -mx-2.5 rounded-lg border border-transparent text-[#EADBC8]/80 hover:bg-[#DFBA6E]/15 hover:border-[#DFBA6E]/25 hover:text-[#F2DFB0] active:scale-[0.98] transition-all duration-200"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#DFBA6E]/50 -ml-1 opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#DFBA6E] transition-all duration-200" />
                        <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#DFBA6E]/15">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFBA6E]/85 mb-3 font-medium">
                  Connect &amp; Inquire
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {socialIconLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="w-9 h-9 rounded-xl bg-white/[0.06] border border-[#DFBA6E]/25 text-[#F2DFB0] hover:border-[#DFBA6E] hover:bg-[#DFBA6E] hover:text-[#24090F] hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(223,186,110,0.28)] active:translate-y-0 active:scale-95 inline-flex items-center justify-center transition-all duration-200 ease-out"
                    >
                      {item.icon}
                    </a>
                  ))}

                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Concierge"
                    title="WhatsApp Concierge"
                    className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25 hover:border-emerald-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(16,185,129,0.22)] active:translate-y-0 active:scale-95 inline-flex items-center justify-center transition-all duration-200 ease-out"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    aria-label="Direct Inquiry"
                    title="Direct Inquiry"
                    className="w-9 h-9 rounded-xl bg-[#DFBA6E]/15 border border-[#DFBA6E]/45 text-[#F2DFB0] hover:bg-[#DFBA6E] hover:text-[#24090F] hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(223,186,110,0.28)] active:translate-y-0 active:scale-95 inline-flex items-center justify-center transition-all duration-200 ease-out cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Reservations Desk Glass Card */}
            <div className="md:col-span-4">
              <div className="rounded-2xl bg-white/[0.03] border border-[#DFBA6E]/20 p-5 sm:p-6 backdrop-blur-sm shadow-[0_16px_40px_rgba(0,0,0,0.35)] space-y-4">
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFBA6E] font-semibold">
                  Direct Reservations Desk
                </h3>

                <div className="space-y-3 text-sm text-[#EADBC8]/85">
                  <div className="group flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#DFBA6E]/10 border border-[#DFBA6E]/25 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#DFBA6E]/20 group-hover:border-[#DFBA6E]/50 transition-colors">
                      <MapPin className="w-4 h-4 text-[#DFBA6E]" />
                    </span>
                    <span className="leading-snug">{HOTEL_BRAND.fullAddress}</span>
                  </div>

                  <div className="group flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#DFBA6E]/10 border border-[#DFBA6E]/25 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#DFBA6E]/20 group-hover:border-[#DFBA6E]/50 transition-colors">
                      <Phone className="w-4 h-4 text-[#DFBA6E]" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-1.5">
                        <a
                          href={`tel:+${HOTEL_BRAND.phoneDigits}`}
                          className="hover:text-[#F2DFB0] active:scale-[0.98] transition-colors inline-block"
                        >
                          {HOTEL_BRAND.phoneDisplay}
                        </a>
                        <span className="text-[#DFBA6E]/50">/</span>
                        <a
                          href={`tel:+${HOTEL_BRAND.secondaryPhoneDigits}`}
                          className="hover:text-[#F2DFB0] active:scale-[0.98] transition-colors inline-block"
                        >
                          {HOTEL_BRAND.secondaryPhoneDisplay}
                        </a>
                      </div>
                      <span className="block text-xs text-[#EADBC8]/65 mt-0.5">
                        Landline: {HOTEL_BRAND.landlines.join(' / ')}
                      </span>
                    </div>
                  </div>

                  <div className="group flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#DFBA6E]/10 border border-[#DFBA6E]/25 flex items-center justify-center shrink-0 group-hover:bg-[#DFBA6E]/20 group-hover:border-[#DFBA6E]/50 transition-colors">
                      <Mail className="w-4 h-4 text-[#DFBA6E]" />
                    </span>
                    <a
                      href={`mailto:${HOTEL_BRAND.email}`}
                      className="hover:text-[#F2DFB0] active:scale-[0.98] transition-colors break-all"
                    >
                      {HOTEL_BRAND.email}
                    </a>
                  </div>

                  {/* Official Websites */}
                  <div className="group flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#DFBA6E]/10 border border-[#DFBA6E]/25 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#DFBA6E]/20 group-hover:border-[#DFBA6E]/50 transition-colors">
                      <Globe className="w-4 h-4 text-[#DFBA6E]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-[#EADBC8]/65 mb-1.5">
                        Official Websites
                      </span>
                      <div className="flex flex-col gap-1.5">
                        {officialWebsites.map((site) => (
                          <a
                            key={site.href}
                            href={site.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/site inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#DFBA6E]/20 text-xs text-[#F2DFB0]/90 hover:bg-[#DFBA6E] hover:border-[#DFBA6E] hover:text-[#24090F] hover:font-medium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
                          >
                            <span className="truncate">{site.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#DFBA6E] group-hover/site:text-[#24090F] shrink-0 group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5 transition-all duration-200" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="w-full gold-gradient-btn px-5 py-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_20px_rgba(200,155,69,0.22)] hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(223,186,110,0.32)] active:translate-y-0 active:scale-[0.97] transition-all duration-200"
                >
                  <span>Submit Direct Stay Request</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Credit Row */}
          <div className="pt-6 flex flex-col items-start gap-1.5 text-xs text-[#EADBC8]/60">
            <span>
              © {new Date().getFullYear()} {HOTEL_BRAND.legalName} All rights reserved.
            </span>
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://optiverseits.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#DFBA6E] no-underline font-medium transition-colors"
              >
                Optiverse IT Solution Pvt. Ltd.
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Concierge Stack (All Devices) */}
      <div className="flex fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex-col items-end gap-2">
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full glass-maroon text-[11px] sm:text-xs font-medium text-[#F2DFB0] hover:border-[#DFBA6E] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 inline-flex items-center gap-1.5 sm:gap-2 shadow-2xl transition-all duration-200"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp Desk</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onOpenInquiry}
          className="gold-gradient-btn px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-[11px] sm:text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shadow-2xl hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(223,186,110,0.3)] active:translate-y-0 active:scale-95 transition-all duration-200"
        >
          Inquire Stay
        </button>
      </div>
    </>
  );
};
