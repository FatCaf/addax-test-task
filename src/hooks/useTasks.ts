import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { taskService } from '../services/taskService';
import { useTaskStore } from '../store/taskStore';

export const useTasks = (date?: string) => {
  const { setTasks } = useTaskStore();

  const query = useQuery({
    queryKey: ['tasks', date],
    queryFn: () => taskService.getAllTasks(date),
  });

  useEffect(() => {
    if (query.data) {
      setTasks(query.data);
    }
  }, [query.data, setTasks]);

  return query;
};
