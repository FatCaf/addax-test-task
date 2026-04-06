import React, { type ChangeEvent } from 'react';
import {
  CalendarHeader as StyledCalendarHeader,
  Button,
  MonthTitle,
  SearchInput,
  Select,
  FlexContainer,
} from '../styles/CommonStyles';
import { COUNTRIES } from '../constants/constants';
import { useCalendarHeaderStore } from '../store/calendarHeaderStore';
import { useDialogStore } from '../store/dialogStore';
import { useSearchQuery } from '../hooks/useSearchQuery.ts';

export const CalendarHeader: React.FC = () => {
  const { openDateSelection } = useDialogStore();
  const { currentDate, countryCode, setPrevMonth, setNextMonth, setCountryCode } =
    useCalendarHeaderStore();
  const [searchQuery, setSearchQuery] = useSearchQuery('search');

  const onCountryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const code = e.target.value;
    setCountryCode(code);
  };

  const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  return (
    <StyledCalendarHeader>
      <FlexContainer>
        <Button onClick={setPrevMonth}>&lt;</Button>
        <Button onClick={setNextMonth}>&gt;</Button>
        <MonthTitle onClick={openDateSelection}>{currentDate.format('MMMM YYYY')}</MonthTitle>
      </FlexContainer>
      <FlexContainer>
        <Select value={countryCode} onChange={onCountryChange}>
          {COUNTRIES.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </Select>
        <SearchInput placeholder="Search cards..." value={searchQuery} onChange={onSearchChange} />
      </FlexContainer>
    </StyledCalendarHeader>
  );
};
