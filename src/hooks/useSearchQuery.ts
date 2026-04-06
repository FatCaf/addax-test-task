import { useEffect, useCallback } from 'react';
import { useCalendarHeaderStore } from '../store/calendarHeaderStore';

export const useSearchQuery = (paramName: string = 'search') => {
  const { searchQuery: query, setSearchQuery: setQuery } = useCalendarHeaderStore();

  const updateQuery = useCallback(
    (newQuery: string) => {
      setQuery(newQuery);
      const params = new URLSearchParams(window.location.search);
      if (newQuery) {
        params.set(paramName, newQuery);
      } else {
        params.delete(paramName);
      }

      const paramsString = params.toString();
      const newRelativePathQuery =
        window.location.pathname + (paramsString ? '?' + paramsString : '');
      window.history.replaceState(null, '', newRelativePathQuery);
    },
    [paramName, setQuery]
  );

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get(paramName) || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [paramName, setQuery]);

  return [query, updateQuery] as const;
};
