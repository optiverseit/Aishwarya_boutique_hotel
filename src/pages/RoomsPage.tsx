import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BedDouble, Compass, Loader2, Users } from 'lucide-react';
import { Currency, RoomCategory, SearchQuery } from '../types/hotel';
import { HOTEL_BRAND } from '../data/hotelData';
import {
  fetchAvailableRooms,
  fetchRoomCategories,
  fetchRoomsList,
  RoomCategoryOption,
} from '../api/roomsIntegration';
import { buildQuickRequestWhatsAppUrl, validateDateRange } from '../utils/security';
import { formatPriceFromNpr } from '../utils/currency';
import { RoomAmenitiesList } from '../components/AmenityBadge';
import { PageCtaBanner } from '../components/PageCtaBanner';
import { StaySearchBar } from '../components/StaySearchBar';
import { stripHtmlTags } from '../components/RichTextContent';

interface RoomsPageProps {
  currency: Currency;
  nprToUsdRate: number;
  searchQuery: SearchQuery;
  onSearchChange: (updated: SearchQuery) => void;
  onOpenInquiry?: () => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({
  currency,
  nprToUsdRate,
  searchQuery,
  onSearchChange,
  onOpenInquiry,
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [roomsList, setRoomsList] = useState<RoomCategory[]>([]);
  const [categories, setCategories] = useState<RoomCategoryOption[]>([]);
  const [loadingRooms, setLoadingRooms] = useState<boolean>(true);
  const [availableOverride, setAvailableOverride] = useState<RoomCategory[] | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingRooms(true);
    Promise.all([fetchRoomsList(), fetchRoomCategories()]).then(([{ rooms }, cats]) => {
      if (!active) return;
      setRoomsList(rooms);
      setCategories(cats);
      setLoadingRooms(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync URL query params into state when navigating to /rooms or using browser history
  useEffect(() => {
    const qCheckIn = searchParams.get('checkIn');
    const qCheckOut = searchParams.get('checkOut');
    const qAdults = Number(searchParams.get('adults'));
    const qChildren = Number(searchParams.get('children'));
    const qRooms = Number(searchParams.get('rooms'));
    const qPurpose = searchParams.get('purpose');

    if (qCheckIn && qCheckOut) {
      const check = validateDateRange(qCheckIn, qCheckOut);
      if (check.valid) {
        const nextQuery: SearchQuery = {
          checkIn: qCheckIn,
          checkOut: qCheckOut,
          adults: Number.isFinite(qAdults) && qAdults >= 1 && qAdults <= 12 ? qAdults : searchQuery.adults,
          children: Number.isFinite(qChildren) && qChildren >= 0 && qChildren <= 6 ? qChildren : searchQuery.children,
          rooms: Number.isFinite(qRooms) && qRooms >= 1 && qRooms <= 8 ? qRooms : searchQuery.rooms,
          purpose: qPurpose ? qPurpose : searchQuery.purpose,
        };
        if (
          nextQuery.checkIn !== searchQuery.checkIn ||
          nextQuery.checkOut !== searchQuery.checkOut ||
          nextQuery.adults !== searchQuery.adults ||
          nextQuery.children !== searchQuery.children ||
          nextQuery.rooms !== searchQuery.rooms ||
          nextQuery.purpose !== searchQuery.purpose
        ) {
          onSearchChange(nextQuery);
        }
        setHasSearched(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const syncUrlParams = (q: SearchQuery) => {
    setSearchParams({
      checkIn: q.checkIn,
      checkOut: q.checkOut,
      adults: String(q.adults),
      children: String(q.children),
      rooms: String(q.rooms),
      purpose: q.purpose,
    });
  };

  const handleSearchUpdate = (updated: SearchQuery) => {
    setAvailableOverride(null);
    onSearchChange(updated);
    syncUrlParams(updated);
  };

  const dateInfo = validateDateRange(searchQuery.checkIn, searchQuery.checkOut);
  const nights = dateInfo.valid ? dateInfo.nights : 1;

  const filteredRooms = useMemo(() => {
    if (availableOverride !== null) {
      return availableOverride;
    }
    const totalGuests = searchQuery.adults + searchQuery.children;
    return roomsList.filter((room) => {
      const matchesCategory =
        searchQuery.purpose === 'all'
          ? true
          : room.categorySlug === searchQuery.purpose ||
            room.categoryId === searchQuery.purpose ||
            room.bestFor.includes(searchQuery.purpose);
      const hasInventory = room.roomCount >= searchQuery.rooms;
      const fitsAdults = room.maxAdults * searchQuery.rooms >= searchQuery.adults;
      const fitsTotalGuests =
        (room.maxAdults + room.maxChildren) * searchQuery.rooms >= totalGuests;
      return matchesCategory && hasInventory && fitsAdults && fitsTotalGuests;
    });
  }, [availableOverride, roomsList, searchQuery.purpose, searchQuery.adults, searchQuery.children, searchQuery.rooms]);

  const handleExecuteSearch = async () => {
    syncUrlParams(searchQuery);
    setHasSearched(true);
    document.getElementById('rooms-results')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    const apiAvailable = await fetchAvailableRooms(searchQuery);
    if (apiAvailable !== null) {
      setAvailableOverride(apiAvailable);
    }
  };

  const minRoomsNeeded = Math.min(
    8,
    Math.max(
      2,
      Math.ceil(searchQuery.adults / 4),
      Math.ceil((searchQuery.adults + searchQuery.children) / 6)
    )
  );

  const formatRate = (npr: number) =>
    formatPriceFromNpr(npr, currency, nprToUsdRate);

  return (
    <div className="bg-[#FAF5EE] text-[#2B1317]">
      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1360px] mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#5E1622]">
            Rooms & <span className="text-[#9C7228]">Comfort Suites</span>
          </h1>
          <p className="text-sm sm:text-base text-[#2B1317]/80 max-w-2xl">
            Filter by travel purpose, dates, and guest count, then click any room card to open its dedicated detail & reservation page.
          </p>
        </div>

        {/* Light Glass Search Bar */}
        <StaySearchBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchUpdate}
          onExecuteSearch={handleExecuteSearch}
          variant="light"
          ctaLabel="Search Available"
        />

        {/* Purpose Filter Pills + Live Match Indicator */}
        <div id="rooms-results" className="scroll-mt-28 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="w-full lg:flex-1 lg:min-w-0 flex items-center gap-2 overflow-x-auto pb-1.5">
              {[
                { id: 'all', label: 'All Rooms' },
                ...categories.map((cat) => ({ id: cat.slug, label: cat.name })),
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleSearchUpdate({ ...searchQuery, purpose: pill.id })}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition cursor-pointer ${searchQuery.purpose === pill.id
                    ? 'maroon-gold-btn'
                    : 'bg-white border border-[#C89B45]/35 text-[#5E1622] hover:border-[#5E1622]'
                    }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-[#5E1622]">
              {filteredRooms.length} of {roomsList.length} Categories Match for {nights}{' '}
              {nights === 1 ? 'Night' : 'Nights'}, {searchQuery.rooms}{' '}
              {searchQuery.rooms === 1 ? 'Room' : 'Rooms'}
            </div>
          </div>

          {hasSearched && (
            <div className="px-4 py-2.5 rounded-xl bg-[#5E1622]/6 border border-[#C89B45]/35 text-xs font-semibold text-[#5E1622]">
              Showing {filteredRooms.length} matching room{' '}
              {filteredRooms.length === 1 ? 'category' : 'categories'} for {nights}{' '}
              {nights === 1 ? 'night' : 'nights'} ({searchQuery.checkIn} to {searchQuery.checkOut}),{' '}
              {searchQuery.adults} {searchQuery.adults === 1 ? 'Adult' : 'Adults'}
              {searchQuery.children > 0
                ? `, ${searchQuery.children} ${searchQuery.children === 1 ? 'Child' : 'Children'}`
                : ''}{' '}
              across {searchQuery.rooms} {searchQuery.rooms === 1 ? 'room' : 'rooms'}
            </div>
          )}
        </div>

        {/* Room Cards Grid */}
        {loadingRooms ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="w-10 h-10 text-[#5E1622] animate-spin" />
            <p className="font-editorial text-lg sm:text-xl font-bold text-[#5E1622]">
              Loading...
            </p>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="rounded-3xl glass-ivory p-8 text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-editorial font-bold text-[#5E1622]">
              No rooms found
            </h2>
            {roomsList.length > 0 && (
              <>
                <p className="text-sm sm:text-base text-[#2B1317]/80 max-w-lg mx-auto">
                  No single category has {searchQuery.rooms} {searchQuery.rooms === 1 ? 'room' : 'rooms'} fitting{' '}
                  {searchQuery.adults} Adults
                  {searchQuery.children > 0 ? ` and ${searchQuery.children} Children` : ''}. Increase your room count or reset filters.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {minRoomsNeeded > searchQuery.rooms && (
                    <button
                      type="button"
                      onClick={() =>
                        handleSearchUpdate({
                          ...searchQuery,
                          rooms: minRoomsNeeded,
                        })
                      }
                      className="gold-gradient-btn px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Search with {minRoomsNeeded} Rooms
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      handleSearchUpdate({
                        ...searchQuery,
                        purpose: 'all',
                        adults: 2,
                        children: 0,
                        rooms: 1,
                      })
                    }
                    className="maroon-gold-btn px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Reset Search Filters
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRooms.map((room) => {
              return (
                <article
                  key={room.id}
                  onClick={() => navigate(`/rooms/${room.slug}`)}
                  className="group rounded-3xl glass-ivory overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24090F]">
                      {room.images[0]?.url && (
                        <img
                          src={room.images[0].url}
                          alt={room.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#24090F]/80 via-transparent to-black/20" />
                      <div className="absolute top-3 inset-x-3 flex flex-wrap items-start justify-between gap-1.5">
                        <span className="px-2.5 sm:px-3 py-1.5 rounded-2xl bg-[#5E1622]/90 text-[#F2DFB0] text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold inline-flex flex-col items-start leading-tight gap-0.5">
                          <span>{room.category}</span>
                          {room.roomCount > 0 && <span>{room.roomCount} Rooms</span>}
                        </span>
                        {room.orientation && (
                          <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/95 text-[#5E1622] text-[10px] sm:text-[11px] font-semibold inline-flex items-center gap-1">
                            <Compass className="w-3 h-3 text-[#9C7228]" />
                            {room.orientation}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          {room.nepaliSubtitle && (
                            <p
                              className="text-xs text-[#9C7228] font-medium"
                              style={{ fontFamily: 'var(--font-devanagari)' }}
                            >
                              {room.nepaliSubtitle}
                            </p>
                          )}
                          <h2 className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] group-hover:text-[#7A1E2B] leading-snug">
                            {room.name}
                          </h2>
                        </div>
                        {room.rateNpr > 0 && (
                          <div className="text-right shrink-0">
                            <div className="px-3 py-1 rounded-full bg-[#5E1622]/10 text-[#5E1622] text-sm font-extrabold">
                              {formatRate(room.rateNpr)}
                            </div>
                            <div className="text-[11px] uppercase text-[#5E1622]/65 mt-1">per night</div>
                          </div>
                        )}
                      </div>

                      {room.description && (
                        <p className="text-sm sm:text-base text-[#2B1317]/85 leading-relaxed line-clamp-3">
                          {stripHtmlTags(room.description)}
                        </p>
                      )}

                      {(room.sizeSqM > 0 ||
                        room.maxAdults + room.maxChildren > 0 ||
                        Boolean(room.bedConfig)) && (
                        <div className="flex flex-wrap gap-2.5 text-xs text-[#5E1622] font-medium">
                          {room.sizeSqM > 0 && (
                            <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15">
                              {room.sizeSqM} m²
                            </span>
                          )}
                          {room.maxAdults + room.maxChildren > 0 && (
                            <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15 inline-flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              Up to {room.maxAdults + room.maxChildren} Guests
                              {searchQuery.rooms > 1 ? ' / room' : ''}
                            </span>
                          )}
                          {room.bedConfig && (
                            <span className="px-3 py-1.5 rounded-lg bg-[#5E1622]/6 border border-[#5E1622]/15 inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5" />
                              {room.bedConfig}
                            </span>
                          )}
                        </div>
                      )}

                      {room.keyAmenities.length > 0 && (
                        <RoomAmenitiesList amenities={room.keyAmenities} />
                      )}
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#C89B45]/25 flex items-center justify-between gap-3">
                    <Link
                      to={`/rooms/${room.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="maroon-gold-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
                    >
                      Open Room Page →
                    </Link>
                    <a
                      href={buildQuickRequestWhatsAppUrl(HOTEL_BRAND.phoneDigits, {
                        type: 'Room',
                        title: room.name,
                        subtitle: `${room.sizeSqM} m² • ${room.bedConfig.split('+')[0].trim()} • ${room.orientation}`,
                        rateLabel: `${formatRate(room.rateNpr)}/night`,
                        checkIn: searchQuery.checkIn,
                        checkOut: searchQuery.checkOut,
                        adults: searchQuery.adults,
                        children: searchQuery.children,
                        rooms: searchQuery.rooms,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="gold-gradient-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center"
                    >
                      Quick Request
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Side-by-Side Comparison Matrix */}
        {roomsList.length > 0 && (
          <div className="rounded-3xl glass-ivory p-5 sm:p-8 border-2 border-[#C89B45]/35">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#5E1622] mb-5">
              Compare All Rooms
            </h2>

            {/* Mobile Card View */}
            <div className="sm:hidden space-y-3">
              {roomsList.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl bg-white/85 border border-[#C89B45]/30 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-[#5E1622] text-sm">{r.name}</h3>
                    {r.rateNpr > 0 && (
                      <span className="font-bold text-[#5E1622] text-sm shrink-0">
                        {formatRate(r.rateNpr)}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#2B1317]/75 space-y-0.5">
                    <p>
                      {r.sizeSqM > 0 ? `${r.sizeSqM} m²` : ''}
                      {r.sizeSqM > 0 && r.orientation ? ', ' : ''}
                      {r.orientation}
                    </p>
                    {r.bedConfig && <p>{r.bedConfig.split('+')[0]}</p>}
                  </div>
                  <Link
                    to={`/rooms/${r.slug}`}
                    className="inline-block pt-1 text-xs font-bold uppercase tracking-wider text-[#9C7228] hover:underline"
                  >
                    View Page →
                  </Link>
                </div>
              ))}
            </div>

            {/* Tablet & Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b-2 border-[#5E1622]/20 text-xs uppercase tracking-wider text-[#5E1622]">
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 px-4">Space</th>
                    <th className="py-3 px-4">Beds</th>
                    <th className="py-3 px-4">Orientation</th>
                    <th className="py-3 px-4">Direct Rate</th>
                    <th className="py-3 pl-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C89B45]/25">
                  {roomsList.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3.5 pr-4 font-bold text-[#5E1622]">{r.name}</td>
                      <td className="py-3.5 px-4">{r.sizeSqM > 0 ? `${r.sizeSqM} m²` : '—'}</td>
                      <td className="py-3.5 px-4">{r.bedConfig ? r.bedConfig.split('+')[0] : '—'}</td>
                      <td className="py-3.5 px-4">{r.orientation || '—'}</td>
                      <td className="py-3.5 px-4 font-semibold text-[#5E1622]">
                        {r.rateNpr > 0 ? formatRate(r.rateNpr) : '—'}
                      </td>
                      <td className="py-3.5 pl-4">
                        <Link
                          to={`/rooms/${r.slug}`}
                          className="text-xs font-bold uppercase tracking-wider text-[#9C7228] hover:underline"
                        >
                          View Page →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      </div>

      <PageCtaBanner
        eyebrow="Need Help Choosing a Room?"
        title="Find the Right Room for Your Group or Family"
        description="Whether you need quiet courtyard rooms for early temple visits, twin executive desks, or adjacent family suites, our 24/7 desk can help you reserve the best fit."
        primaryLabel="Book a Room"
        onPrimaryClick={onOpenInquiry}
        secondaryLabel="View Special Offers"
        secondaryTo="/offers"
      />
    </div>
  );
};
