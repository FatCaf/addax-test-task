import { useMemo } from 'react';
import dayjs, { type Dayjs } from 'dayjs';
import type { DayData, Holiday, Task } from '../types';

export const useMonthGrid = (currentDate: Dayjs, filteredTasks: Task[], holidays: Holiday[]) => {
  return useMemo(() => {
    const startOfMonth = currentDate.startOf('month');
    const endOfMonth = currentDate.endOf('month');

    const startOfGrid = startOfMonth.startOf('week');
    const endOfGrid = endOfMonth.endOf('week');

    const grid: DayData[] = [];
    let currentDay = startOfGrid;
    const today = dayjs().format('YYYY-MM-DD');

    while (currentDay.isBefore(endOfGrid) || currentDay.isSame(endOfGrid, 'day')) {
      const dateStr = currentDay.format('YYYY-MM-DD');
      const dayTasks = filteredTasks
        .filter((t) => t.date === dateStr)
        .sort((a, b) => a.order - b.order);

      const dayHoliday = holidays.find((h) => h.date === dateStr);

      grid.push({
        date: dateStr,
        dayOfMonth: currentDay.date(),
        isCurrentMonth: currentDay.month() === currentDay.month(),
        isToday: dateStr === today,
        tasks: dayTasks,
        holiday: dayHoliday,
      });

      currentDay = currentDay.add(1, 'day');
    }

    return grid;
  }, [currentDate, filteredTasks, holidays]);
};
