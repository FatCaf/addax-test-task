import { create } from 'zustand';
import type { DayData } from '../types';

interface DialogState {
  isDateSelectionOpen: boolean;
  isDayDetailOpen: boolean;
  isAddingTask: boolean;
  selectedDay: DayData | null;

  openDateSelection: () => void;
  closeDateSelection: () => void;
  openDayDetail: (day: DayData) => void;
  closeDayDetail: () => void;
  setIsAddingTask: (isAdding: boolean) => void;
  updateSelectedDay: (data: Partial<DayData>) => void;
}

export const useDialogStore = create<DialogState>((set) => ({
  isDateSelectionOpen: false,
  isDayDetailOpen: false,
  isAddingTask: false,
  selectedDay: null,

  openDateSelection: () => set({ isDateSelectionOpen: true }),
  closeDateSelection: () => set({ isDateSelectionOpen: false }),
  openDayDetail: (day: DayData) =>
    set({ isDayDetailOpen: true, selectedDay: day, isAddingTask: false }),
  closeDayDetail: () => set({ isDayDetailOpen: false, selectedDay: null, isAddingTask: false }),
  setIsAddingTask: (isAdding: boolean) => set({ isAddingTask: isAdding }),
  updateSelectedDay: (data: Partial<DayData>) =>
    set((state) => ({
      selectedDay: state.selectedDay
        ? {
            ...state.selectedDay,
            ...data,
          }
        : null,
    })),
}));
