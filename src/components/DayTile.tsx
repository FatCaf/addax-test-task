import React, { memo } from 'react';
import type { DayData } from '../types';
import {
  StyledDayTile,
  DayNumber,
  HolidayLabel,
  DayHeader,
  CardCount,
} from '../styles/ComponentStyles';
import { SortableTaskList } from './SortableTaskList';
import { compareDayProps } from '../utils/compareDayProps.ts';
import { usePopover } from '../hooks/usePopover.ts';

interface DayTileProps {
  day: DayData;
}

export const DayTile: React.FC<DayTileProps> = memo(
  ({ day }) => {
    const { handleItemClick, handleClose, popoverAnchor } = usePopover();

    const onClick = (e: React.MouseEvent<HTMLElement>) => {
      handleItemClick(e, () => (e.target as HTMLElement).closest('[data-task]'));
    };

    return (
      <StyledDayTile
        $isCurrentMonth={day.isCurrentMonth}
        $isToday={day.isToday}
        data-day={day.date}
      >
        <DayHeader data-day={day.date}>
          <DayNumber $isToday={day.isToday}>{day.dayOfMonth}</DayNumber>
          {day.tasks.length > 0 && (
            <CardCount>
              {day.tasks.length} {day.tasks.length === 1 ? 'card' : 'cards'}
            </CardCount>
          )}
        </DayHeader>

        {day.holiday && (
          <HolidayLabel title={day.holiday.name} data-day={day.date}>
            {day.holiday.localName}
          </HolidayLabel>
        )}

        <SortableTaskList
          tasks={day.tasks}
          date={day.date}
          onClick={onClick}
          popoverAnchor={popoverAnchor}
          handleClose={handleClose}
        />
      </StyledDayTile>
    );
  },
  (prevProps, nextProps) => compareDayProps(prevProps.day, nextProps.day)
);
