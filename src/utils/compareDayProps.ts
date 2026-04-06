import type { DayData, Holiday, Task } from '../types';

function compareHoliday(prev: Holiday | undefined, next: Holiday | undefined): boolean {
  if (!prev && !next) return true;

  if (!prev || !next) return false;

  return (
    prev.date === next.date &&
    prev.localName === next.localName &&
    prev.name === next.name &&
    prev.countryCode === next.countryCode
  );
}

function compareTask(prev: Task, next: Task): boolean {
  return (
    prev._id === next._id &&
    prev.title === next.title &&
    prev.description === next.description &&
    prev.date === next.date &&
    prev.order === next.order &&
    prev.labelColor === next.labelColor
  );
}

function compareTasks(prev: Task[], next: Task[]): boolean {
  if (prev.length !== next.length) return false;

  for (let i = 0; i < prev.length; i++) {
    if (!compareTask(prev[i], next[i])) {
      return false;
    }
  }

  return true;
}

export function compareDayProps(prevDay: DayData, nextDay: DayData): boolean {
  if (prevDay === nextDay) return true;

  if (
    prevDay.date !== nextDay.date ||
    prevDay.dayOfMonth !== nextDay.dayOfMonth ||
    prevDay.isCurrentMonth !== nextDay.isCurrentMonth ||
    prevDay.isToday !== nextDay.isToday
  ) {
    return false;
  }

  if (!compareHoliday(prevDay.holiday, nextDay.holiday)) {
    return false;
  }

  if (!compareTasks(prevDay.tasks, nextDay.tasks)) {
    return false;
  }

  return true;
}
