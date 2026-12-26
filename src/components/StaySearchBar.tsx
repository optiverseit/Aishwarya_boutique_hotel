import React, { useEffect, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { SearchQuery } from '../types/hotel';
import { addDaysIsoDate, getTodayIsoDate, validateDateRange } from '../utils/security';
import { fetchRoomCategories, RoomCategoryOption } from '../api/roomsIntegration';

interface StaySearchBarProps {
  searchQuery: SearchQuery;
  onSearchChange: (updated: SearchQuery) => void;
  onExecuteSearch: () => void;
  variant?: 'dark' | 'light';
  ctaLabel?: string;
}

export const StaySearchBar: React.FC<StaySearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onExecuteSearch,
  variant = 'dark',
  ctaLabel = 'Find Rooms',
}) => {
  const [dateError, setDateError] = useState<string | undefined>();
  const [categories, setCategories] = useState<RoomCategoryOption[]>([]);
  const todayIso = getTodayIsoDate();
  const isDark = variant === 'dark';

  useEffect(() => {
    let active = true;
    fetchRoomCategories().then((cats) => {
      if (active) setCategories(cats);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCheckInChange = (nextCheckIn: string) => {
    setDateError(undefined);
    let nextCheckOut = searchQuery.checkOut;
    if (nextCheckIn && (!nextCheckOut || nextCheckOut <= nextCheckIn)) {
      nextCheckOut = addDaysIsoDate(nextCheckIn, 1);
    }
    onSearchChange({
      ...searchQuery,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    setDateError(undefined);
    onSearchChange({
      ...searchQuery,
      checkOut: nextCheckOut,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateDateRange(searchQuery.checkIn, searchQuery.checkOut);
    if (!check.valid) {
      setDateError(check.error);
      return;
    }
    setDateError(undefined);
    onExecuteSearch();
  };

  const labelCls = `block text-[11px] uppercase tracking-[0.14em] mb-1.5 font-semibold ${
    isDark ? 'text-[#DFBA6E]' : 'text-[#5E1622]'
  }`;

  const inputCls = isDark
    ? 'bg-black/30 border-white/15 text-[#FAF5EE] focus:border-[#DFBA6E] [color-scheme:dark]'
    : 'bg-white border-[#5E1622]/20 text-[#2B1317] focus:border-[#5E1622]';

  const selectCls = isDark
    ? 'bg-[#2A0B12] border-white/15 text-[#FAF5EE] focus:border-[#DFBA6E]'
    : 'bg-white border-[#5E1622]/20 text-[#2B1317] focus:border-[#5E1622]';

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl p-4 sm:p-5 ${isDark ? 'glass-maroon' : 'glass-ivory'}`}
      aria-label="Search rooms and check availability"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* Check-In */}
        <div className="lg:col-span-2 min-w-0">
          <label htmlFor="search-checkin" className={labelCls}>
            Check-In
          </label>
          <input
            id="search-checkin"
            type="date"
            min={todayIso}
            value={searchQuery.checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            className={`w-full min-w-0 max-w-full appearance-none px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
          />
        </div>

        {/* Check-Out */}
        <div className="lg:col-span-2 min-w-0">
          <label htmlFor="search-checkout" className={labelCls}>
            Check-Out
          </label>
          <input
            id="search-checkout"
            type="date"
            min={addDaysIsoDate(searchQuery.checkIn || todayIso, 1)}
            value={searchQuery.checkOut}
            onChange={(e) => handleCheckOutChange(e.target.value)}
            className={`w-full min-w-0 max-w-full appearance-none px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${inputCls}`}
          />
        </div>

        {/* Adults, Child, Rooms */}
        <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-3 gap-2">
          <div className="min-w-0">
            <label htmlFor="search-adults" className={labelCls}>
              Adults
            </label>
            <select
              id="search-adults"
              value={searchQuery.adults}
              onChange={(e) =>
                onSearchChange({ ...searchQuery, adults: Number(e.target.value) })
              }
              className={`w-full px-2.5 py-2.5 rounded-xl border text-sm focus:outline-none ${selectCls}`}
            >
              {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="search-children" className={labelCls}>
              Child
            </label>
            <select
              id="search-children"
              value={searchQuery.children}
              onChange={(e) =>
                onSearchChange({ ...searchQuery, children: Number(e.target.value) })
              }
              className={`w-full px-2.5 py-2.5 rounded-xl border text-sm focus:outline-none ${selectCls}`}
            >
              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="search-rooms" className={labelCls}>
              Rooms
            </label>
            <select
              id="search-rooms"
              value={searchQuery.rooms}
              onChange={(e) =>
                onSearchChange({ ...searchQuery, rooms: Number(e.target.value) })
              }
              className={`w-full px-2.5 py-2.5 rounded-xl border text-sm focus:outline-none ${selectCls}`}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stay Focus */}
        <div className="lg:col-span-3">
          <label htmlFor="search-purpose" className={labelCls}>
            Stay Focus
          </label>
          <div className="relative">
            <Users
              className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDark ? 'text-[#DFBA6E]' : 'text-[#5E1622]'
              }`}
            />
            <select
              id="search-purpose"
              value={searchQuery.purpose}
              onChange={(e) =>
                onSearchChange({
                  ...searchQuery,
                  purpose: e.target.value,
                })
              }
              className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm focus:outline-none ${selectCls}`}
            >
              <option value="all">All Rooms</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="lg:col-span-2">
          <button
            type="submit"
            className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer ${
              isDark ? 'gold-gradient-btn' : 'maroon-gold-btn'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{ctaLabel}</span>
          </button>
        </div>
      </div>

      {dateError && (
        <div
          role="alert"
          className={`mt-3 pt-2.5 border-t text-xs font-semibold ${
            isDark ? 'border-white/10 text-rose-300' : 'border-[#5E1622]/15 text-rose-700'
          }`}
        >
          {dateError}
        </div>
      )}
    </form>
  );
};
