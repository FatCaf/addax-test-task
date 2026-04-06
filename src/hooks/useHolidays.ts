import { useQueries } from '@tanstack/react-query';
import { holidayService } from '../services/holidayService';
import type { Dayjs } from 'dayjs';
import { DEFAULT_COUNTRY_CODE } from '../constants/constants';

export const useHolidays = (currentDate: Dayjs, countryCode = DEFAULT_COUNTRY_CODE) => {
  // A month grid can span across two years (e.g., Dec 31 to Jan 1)
  const startYear = currentDate.startOf('month').startOf('week').year();
  const endYear = currentDate.endOf('month').endOf('week').year();

  // Create a unique list of years to fetch
  const years = Array.from(new Set([startYear, endYear]));

  const results = useQueries({
    queries: years.map((year) => ({
      queryKey: ['holidays', year, countryCode],
      queryFn: () => holidayService.getHolidays(year, countryCode),
      enabled: !!countryCode,
      staleTime: 1000 * 60 * 60 * 24, // Holidays don't change often, cache for 24h
    })),
  });

  // Combine all fetched holidays into a single array
  return results.flatMap((result) => result.data || []);
};
