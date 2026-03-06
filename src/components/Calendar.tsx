import React from 'react';
import {
  CalendarContainer,
  CalendarGrid,
  WeekdayHeader,
  WeekdayName,
} from '../styles/CommonStyles';
import { DayTile } from './DayTile';
import { CalendarHeader } from './CalendarHeader';
import { DayDetailDialog } from './DayDetailDialog';
import { DateSelectionDialog } from './DateSelectionDialog';
import { WEEKDAYS } from '../constants/constants';
import { useHolidays } from '../hooks/useHolidays.ts';
import { useUserCountry } from '../hooks/useUserCountry.ts';
import { useCalendarHeaderStore } from '../store/calendarHeaderStore.ts';
import { useDialogStore } from '../store/dialogStore.ts';
import { useFilteredTasks } from '../hooks/useFilteredTasks.ts';
import { useMonthGrid } from '../hooks/useMonthGrid.ts';
import { getSelectedDay } from '../utils/calendarUtils.ts';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { TaskDragOverlay } from './TaskDragOverlay';
import { useCalendarDnD } from '../hooks/useCalendarDnD';
import { useTasks } from '../hooks/useTasks';

export const Calendar: React.FC = () => {
  const { currentDate, countryCode } = useCalendarHeaderStore();
  const { openDayDetail } = useDialogStore();

  useTasks();
  useUserCountry();

  const filteredTasks = useFilteredTasks();

  const holidays = useHolidays(currentDate, countryCode);
  const grid = useMonthGrid(currentDate, filteredTasks, holidays);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const {
    activeTask,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
    collisionDetection,
  } = useCalendarDnD();

  const handleOpenDayDetail = (e: React.MouseEvent<HTMLElement>) => {
    const day = getSelectedDay(e, grid);
    if (day) {
      openDayDetail(day);
    }
  };

  return (
    <CalendarContainer>
      <CalendarHeader />

      <WeekdayHeader>
        {WEEKDAYS.map((day) => (
          <WeekdayName key={day}>{day}</WeekdayName>
        ))}
      </WeekdayHeader>

      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <CalendarGrid onClick={handleOpenDayDetail}>
          {grid.map((day) => (
            <DayTile key={day.date} day={day} />
          ))}
        </CalendarGrid>

        <DayDetailDialog />
        <TaskDragOverlay activeTask={activeTask} />
      </DndContext>

      <DateSelectionDialog />
    </CalendarContainer>
  );
};
