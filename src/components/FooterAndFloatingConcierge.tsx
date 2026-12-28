import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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

  return (
    <>
      <footer className="bg-[#24090F] text-[#FAF5EE] border-t-2 border-[#C89B45]/45 pt-14 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DFBA6E]/15">
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Aishwarya Boutique Hotel Home"
                className="inline-block"
              >
                <BrandCrest variant="dark" size="footer" showNepali />
              </Link>
              <p className="text-sm text-[#EADBC8]/90 max-w-sm leading-relaxed">
                Warm Nepali hospitality, spotless rooms, fresh Sattvic &amp; international dining, and 24/7 personal service for Nepali &amp; international guests, families, and individual travelers, minutes from Pashupatinath Temple and Kathmandu Airport.
              </p>
              <div className="pt-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFBA6E]/80 mb-2.5">
                  Connect & Inquire
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {socialIconLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="w-10 h-10 rounded-xl bg-white/8 border border-[#DFBA6E]/30 text-[#F2DFB0] hover:border-[#DFBA6E] hover:bg-[#DFBA6E]/15 inline-flex items-center justify-center transition"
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
                    className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25 hover:border-emerald-300 inline-flex items-center justify-center transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    aria-label="Direct Inquiry"
                    title="Direct Inquiry"
                    className="w-10 h-10 rounded-xl bg-[#DFBA6E]/15 border border-[#DFBA6E]/45 text-[#F2DFB0] hover:bg-[#DFBA6E] hover:text-[#24090F] inline-flex items-center justify-center transition cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#DFBA6E]">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-[#EADBC8]/85">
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
                      className="inline-block py-0.5 text-[#EADBC8]/85 hover:text-[#DFBA6E] hover:translate-x-1 transition-all duration-200 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[#DFBA6E] after:transition-all after:duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#DFBA6E]">
                Direct Reservations Desk
              </h3>
              <div className="space-y-2.5 text-sm text-[#EADBC8]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#DFBA6E] shrink-0 mt-1" />
                  <span>{HOTEL_BRAND.fullAddress}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#DFBA6E] shrink-0 mt-1" />
                  <span>
                    <a href={`tel:+${HOTEL_BRAND.phoneDigits}`} className="hover:text-[#F2DFB0]">
                      {HOTEL_BRAND.phoneDisplay}
                    </a>{' '}
                    /{' '}
                    <a href={`tel:+${HOTEL_BRAND.secondaryPhoneDigits}`} className="hover:text-[#F2DFB0]">
                      {HOTEL_BRAND.secondaryPhoneDisplay}
                    </a>
                    <span className="block text-xs text-[#EADBC8]/70 mt-0.5">
                      Landline: {HOTEL_BRAND.landlines.join(' / ')}
                    </span>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#DFBA6E] shrink-0" />
                  <a href={`mailto:${HOTEL_BRAND.email}`} className="hover:text-[#F2DFB0] break-all">
                    {HOTEL_BRAND.email}
                  </a>
                </p>
                <p className="text-xs text-[#EADBC8]/70">
                  {HOTEL_BRAND.openingHours} &nbsp;|&nbsp; Check-In: {HOTEL_BRAND.checkInTime} &nbsp;|&nbsp; Check-Out: {HOTEL_BRAND.checkOutTime}
                </p>
                <p className="text-xs text-[#DFBA6E]/85">
                  Registered VAT No.: {HOTEL_BRAND.vatNo}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="mt-2 gold-gradient-btn px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                Submit Direct Stay Request
              </button>
            </div>
          </div>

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
                className="text-[#DFBA6E] hover:underline font-medium"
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
          className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full glass-maroon text-[11px] sm:text-xs font-medium text-[#F2DFB0] hover:border-[#DFBA6E] inline-flex items-center gap-1.5 sm:gap-2 shadow-2xl transition"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp Desk</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onOpenInquiry}
          className="gold-gradient-btn px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-[11px] sm:text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shadow-2xl"
        >
          Inquire Stay
        </button>
      </div>
    </>
  );
};
