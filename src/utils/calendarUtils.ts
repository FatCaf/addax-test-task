import type { DayData } from '../types';
import React from 'react';

export const getSelectedDay = (e: React.MouseEvent<HTMLElement>, grid: DayData[]) => {
  const dayElement = (e.target as HTMLElement).closest('[data-day]');
  if (!dayElement || (e.target as HTMLElement).closest('[data-task]')) return;

  const data = dayElement.getAttribute('data-day');
  return grid.find((d) => d.date === data);
};
