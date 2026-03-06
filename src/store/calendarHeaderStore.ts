import { create } from 'zustand';
import dayjs, { Dayjs } from 'dayjs';
import { DEFAULT_COUNTRY_CODE } from '../constants/constants';

interface CalendarHeaderState {
  currentDate: Dayjs;
  countryCode: string;
  searchQuery: string;

  setNextMonth: () => void;
  setPrevMonth: () => void;
  setCurrentDate: (date: Dayjs) => void;
  setCountryCode: (code: string) => void;
  initializeCountry: (detectedCode: string) => void;
  setSearchQuery: (query: string) => void;
}

export const useCalendarHeaderStore = create<CalendarHeaderState>((set) => ({
  currentDate: dayjs(),
  countryCode: DEFAULT_COUNTRY_CODE,
  searchQuery: new URLSearchParams(window.location.search).get('search') || '',

  setNextMonth: () => set((state) => ({ currentDate: state.currentDate.add(1, 'month') })),

  setPrevMonth: () => set((state) => ({ currentDate: state.currentDate.subtract(1, 'month') })),

  setCurrentDate: (date: Dayjs) => set({ currentDate: date }),

  setCountryCode: (code: string) => set({ countryCode: code }),

  initializeCountry: (detectedCode: string) =>
    set((state) => {
      if (state.countryCode === DEFAULT_COUNTRY_CODE) {
        return { countryCode: detectedCode };
      }
      return {};
    }),

  setSearchQuery: (query: string) => set({ searchQuery: query }),
}));
