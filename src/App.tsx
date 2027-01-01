import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Currency, RoomCategory, SearchQuery, StayPurpose } from './types/hotel';
import { NEARBY_LANDMARKS, ROOM_CATEGORIES } from './data/hotelData';
import { addDaysIsoDate, getTodayIsoDate } from './utils/security';
import {
  DEFAULT_NPR_TO_USD,
  fetchLiveNprToUsdRate,
  getCurrencySessionCookie,
  setCurrencySessionCookie,
} from './utils/currency';
import { Navbar } from './components/Navbar';
import { FooterAndFloatingConcierge } from './components/FooterAndFloatingConcierge';
import { SeoRouteSync } from './components/SeoRouteSync';
import { ReservationInquiryDrawer } from './components/ReservationInquiryDrawer';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { DiningPage } from './pages/DiningPage';
import { DiningDetailPage } from './pages/DiningDetailPage';
import { OffersPage } from './pages/OffersPage';
import { OfferDetailPage } from './pages/OfferDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { KathmanduPage } from './pages/KathmanduPage';
import { ExperienceDetailPage } from './pages/ExperienceDetailPage';
import { CuratedExperienceDetailPage } from './pages/CuratedExperienceDetailPage';
import { GalleryVideoPage } from './pages/GalleryVideoPage';
import { AboutPressPage } from './pages/AboutPressPage';
import { ContactInquiryPage } from './pages/ContactInquiryPage';

const scrollPositions = new Map<string, number>();

const ScrollToTop: React.FC = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { key, pathname } = location;

  useEffect(() => {
    const saveScroll = () => {
      const y = window.scrollY;
      scrollPositions.set(key, y);
      scrollPositions.set(pathname, y);
    };
    window.addEventListener('scroll', saveScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', saveScroll);
    };
  }, [key, pathname]);

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const savedY = scrollPositions.get(key) ?? scrollPositions.get(pathname) ?? 0;
    if (savedY <= 0) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    let cancelled = false;
    const cancelOnUserScroll = () => {
      cancelled = true;
    };
    window.addEventListener('wheel', cancelOnUserScroll, { passive: true, once: true });
    window.addEventListener('touchstart', cancelOnUserScroll, { passive: true, once: true });
    window.addEventListener('keydown', cancelOnUserScroll, { passive: true, once: true });

    const applyScroll = () => {
      if (cancelled) return;
      window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
    };

    requestAnimationFrame(applyScroll);
    const observer = new ResizeObserver(() => {
      if (cancelled) return;
      applyScroll();
      if (Math.abs(window.scrollY - savedY) <= 2) {
        observer.disconnect();
      }
    });
    observer.observe(document.body);

    const timer = window.setTimeout(() => {
      observer.disconnect();
    }, 1000);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
      window.removeEventListener('keydown', cancelOnUserScroll);
    };
  }, [key, pathname, navigationType]);

  return null;
};

const ExperienceOrLandmarkRouter: React.FC<{
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
}> = ({ currency, nprToUsdRate, searchQuery }) => {
  const { slug } = useParams<{ slug: string }>();
  const isLandmark = NEARBY_LANDMARKS.some((l) => l.slug === slug);
  if (isLandmark) {
    return (
      <ExperienceDetailPage
        currency={currency}
        nprToUsdRate={nprToUsdRate}
        searchQuery={searchQuery}
      />
    );
  }
  return <CuratedExperienceDetailPage />;
};

export const App: React.FC = () => {
  const today = getTodayIsoDate();
  const [currency, setCurrency] = useState<Currency>(() => getCurrencySessionCookie());
  const [nprToUsdRate, setNprToUsdRate] = useState<number>(DEFAULT_NPR_TO_USD);
  const [isLiveRate, setIsLiveRate] = useState<boolean>(false);

  const handleCurrencyChange = (nextCurrency: Currency) => {
    setCurrency(nextCurrency);
    setCurrencySessionCookie(nextCurrency);
  };

  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    checkIn: today,
    checkOut: addDaysIsoDate(today, 1),
    adults: 2,
    children: 0,
    rooms: 1,
    purpose: 'all',
  });

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const savedScrollYRef = useRef(0);
  const [selectedRoomForInquiry, setSelectedRoomForInquiry] = useState<RoomCategory>(
    ROOM_CATEGORIES[0]
  );
  const [inquiryNote, setInquiryNote] = useState('');

  useEffect(() => {
    let active = true;
    fetchLiveNprToUsdRate().then((fx) => {
      if (!active) return;
      setNprToUsdRate(fx.rate);
      setIsLiveRate(fx.isLive);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenInquiry = (note = '', room?: RoomCategory, purpose?: StayPurpose) => {
    if (!inquiryOpen) {
      savedScrollYRef.current = window.scrollY;
    }
    if (purpose) {
      setSearchQuery((prev) => ({ ...prev, purpose }));
    }
    if (room) {
      setSelectedRoomForInquiry(room);
    }
    setInquiryNote(note);
    setInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setInquiryOpen(false);
    const y = savedScrollYRef.current;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <SeoRouteSync />
        <div className="min-h-screen bg-[#FAF5EE] text-[#2B1317] flex flex-col overflow-x-clip">
          <Navbar
            currency={currency}
            onCurrencyChange={handleCurrencyChange}
            nprToUsdRate={nprToUsdRate}
            isLiveRate={isLiveRate}
            onOpenInquiry={() => handleOpenInquiry()}
            onCloseInquiry={handleCloseInquiry}
          />

          <main className={inquiryOpen ? 'hidden' : 'flex-1'}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onOpenInquiry={(note, room) => handleOpenInquiry(note, room)}
                  />
                }
              />
              <Route
                path="/rooms"
                element={
                  <RoomsPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onOpenInquiry={() => handleOpenInquiry()}
                  />
                }
              />
              <Route
                path="/rooms/:slug"
                element={
                  <RoomDetailPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route
                path="/dining"
                element={<DiningPage onOpenInquiry={() => handleOpenInquiry()} />}
              />
              <Route
                path="/dining/:slug"
                element={
                  <DiningDetailPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                  />
                }
              />
              <Route
                path="/offers"
                element={
                  <OffersPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    onOpenInquiry={() => handleOpenInquiry()}
                  />
                }
              />
              <Route
                path="/offers/:slug"
                element={
                  <OfferDetailPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route
                path="/experiences"
                element={<ExperiencesPage onOpenInquiry={() => handleOpenInquiry()} />}
              />
              <Route
                path="/kathmandu"
                element={<KathmanduPage onOpenInquiry={() => handleOpenInquiry()} />}
              />
              <Route
                path="/kathmandu/:slug"
                element={
                  <ExperienceDetailPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route
                path="/experiences/:slug"
                element={
                  <ExperienceOrLandmarkRouter
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route
                path="/gallery"
                element={
                  <GalleryVideoPage
                    onOpenInquiry={(note) => handleOpenInquiry(note)}
                  />
                }
              />
              <Route
                path="/about"
                element={<AboutPressPage onOpenInquiry={() => handleOpenInquiry()} />}
              />
              <Route
                path="/contact"
                element={
                  <ContactInquiryPage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <HomePage
                    currency={currency}
                    nprToUsdRate={nprToUsdRate}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onOpenInquiry={(note, room) => handleOpenInquiry(note, room)}
                  />
                }
              />
            </Routes>
          </main>

          {!inquiryOpen && (
            <FooterAndFloatingConcierge onOpenInquiry={() => handleOpenInquiry()} />
          )}

          <ReservationInquiryDrawer
            isOpen={inquiryOpen}
            onClose={handleCloseInquiry}
            searchQuery={searchQuery}
            selectedRoom={selectedRoomForInquiry}
            initialNote={inquiryNote}
            currency={currency}
            nprToUsdRate={nprToUsdRate}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
