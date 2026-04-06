import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { holidayService } from '../services/holidayService';
import { useCalendarHeaderStore } from '../store/calendarHeaderStore';

export const useUserCountry = () => {
  const { initializeCountry } = useCalendarHeaderStore();

  const query = useQuery({
    queryKey: ['userCountry'],
    queryFn: () => holidayService.fetchUserCountry(),
    staleTime: Infinity,
  });

  useEffect(() => {
    if (query.data) {
      initializeCountry(query.data);
    }
  }, [query.data, initializeCountry]);

  return query.data;
};
