import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { Currency, SearchQuery } from '../types/hotel';
import { HOTEL_BRAND, ROOM_CATEGORIES } from '../data/hotelData';
import { buildSafeWhatsAppUrl } from '../utils/security';
import { InlineReservationForm } from '../components/InlineReservationForm';

interface ContactInquiryPageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
}

export const ContactInquiryPage: React.FC<ContactInquiryPageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
}) => {
  const quickWhatsAppUrl = buildSafeWhatsAppUrl(
    HOTEL_BRAND.phoneDigits,
    'Namaste Aishwarya Boutique Hotel, I would like to confirm availability and tariff.'
  );

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#FAF5EE] text-[#2B1317]">
      <div className="max-w-[1360px] mx-auto">
        <div className="max-w-2xl mb-10 space-y-3">
          <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
            Reservations &{' '}
            <span className="text-[#9C7228]">Contact</span>
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80">
            Plan your room, family suite, or airport transit stay directly with our 24/7 Pingalasthan reservations team, with instant booking reference and personal care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl glass-maroon text-[#FAF5EE] p-7 space-y-5">
              <h2 className="text-2xl font-editorial font-semibold text-[#F2DFB0]">
                {HOTEL_BRAND.legalName}
              </h2>
              <div className="space-y-4 text-sm text-[#EADBC8]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#DFBA6E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Location</div>
                    <p>{HOTEL_BRAND.fullAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#DFBA6E] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-semibold text-white">24/7 Reservations &amp; Desk Phones</div>
                    <div>
                      <span className="text-[#DFBA6E]/90">Mobile: </span>
                      <a href={`tel:+${HOTEL_BRAND.phoneDigits}`} className="hover:text-[#F2DFB0]">
                        {HOTEL_BRAND.phoneDisplay}
                      </a>
                    </div>
                    <div>
                      <span className="text-[#DFBA6E]/90">Additional: </span>
                      <a href={`tel:+${HOTEL_BRAND.secondaryPhoneDigits}`} className="hover:text-[#F2DFB0]">
                        {HOTEL_BRAND.secondaryPhoneDisplay}
                      </a>
                    </div>
                    <div>
                      <span className="text-[#DFBA6E]/90">Landline: </span>
                      <a href="tel:+97715928359" className="hover:text-[#F2DFB0]">
                        01-5928359
                      </a>{' '}
                      /{' '}
                      <a href="tel:+97715928339" className="hover:text-[#F2DFB0]">
                        01-5928339
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#DFBA6E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Official Email</div>
                    <a
                      href={`mailto:${HOTEL_BRAND.email}`}
                      className="hover:text-[#F2DFB0] break-all"
                    >
                      {HOTEL_BRAND.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#DFBA6E] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-semibold text-white">Opening Hours &amp; Check-In / Out</div>
                    <p>{HOTEL_BRAND.openingHours}</p>
                    <p>
                      Check-In: {HOTEL_BRAND.checkInTime} / Check-Out: {HOTEL_BRAND.checkOutTime} (Flexible transit arrival support available)
                    </p>
                    <p className="text-xs text-[#DFBA6E]/90">
                      Registered VAT No.: {HOTEL_BRAND.vatNo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-gradient-btn px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Desk
                </a>
                <a
                  href={HOTEL_BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl border border-[#DFBA6E]/40 text-xs text-[#F2DFB0] inline-flex items-center gap-1.5"
                >
                  Facebook Page <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl glass-ivory p-6 space-y-4">
              <h3 className="font-editorial text-2xl font-bold text-[#5E1622]">
                Directions from Airport & Temple
              </h3>
              <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
                From Tribhuvan International Airport, head north 1.5 km along Airport–Gaushala Ring Road toward Pingalasthan Chowk. From Pashupatinath Temple West Gate, it is a 4-minute walk south toward Pingalasthan.
              </p>
              <div className="rounded-2xl overflow-hidden border border-[#C89B45]/35 h-52 bg-[#F3E8D8]">
                <iframe
                  title="Aishwarya Boutique Hotel Location Map"
                  src="https://maps.google.com/maps?q=27.7048928,85.3485483+(Aishwarya+Boutique+Hotel+Pvt.+Ltd.)&z=16&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=27.7048928,85.3485483"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maroon-gold-btn px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href="https://maps.app.goo.gl/z73PCqgYZHxJHwj67"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl border border-[#5E1622]/30 text-xs font-semibold text-[#5E1622] hover:bg-[#5E1622] hover:text-white transition inline-flex items-center gap-1.5"
                >
                  View on Map
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl glass-ivory p-6 sm:p-8 border-2 border-[#C89B45]/45">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-5">
              Direct Stay & Reservation Inquiry
            </h2>
            <InlineReservationForm
              searchQuery={searchQuery}
              selectedRoom={ROOM_CATEGORIES[0]}
              currency={currency}
              nprToUsdRate={nprToUsdRate}
              surface="light"
              layout="full"
              variant="contact"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
