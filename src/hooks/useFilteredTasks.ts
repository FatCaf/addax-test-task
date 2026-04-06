import { useMemo } from 'react';
import { useTaskStore } from '../store/taskStore';
import { useSearchQuery } from './useSearchQuery';
import type { Task } from '../types';

export const useFilteredTasks = (): Task[] => {
  const { tasks } = useTaskStore();

  const [searchQuery] = useSearchQuery('search');

  return useMemo(() => {
    if (!searchQuery.trim()) return tasks;

    const query = searchQuery.toLowerCase();
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(query) || task.description?.toLowerCase().includes(query)
    );
  }, [tasks, searchQuery]);
};
