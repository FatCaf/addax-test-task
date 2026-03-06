import { useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService } from '../services/taskService';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';
import type { Task } from '../types';

export const useTaskMutations = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToastStore.getState();
  const taskStore = useTaskStore.getState();

  const addTaskMutation = useMutation({
    mutationFn: (variables: { date: string; title: string; labelColor: string }) =>
      taskService.addTask({
        title: variables.title,
        date: variables.date,
        labelColor: variables.labelColor,
        order: taskStore.tasks.filter((t) => t.date === variables.date).length,
      }),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = taskStore.tasks;

      const optimisticTask: Task = {
        _id: `temp-${Date.now()}`,
        title: variables.title,
        date: variables.date,
        labelColor: variables.labelColor,
        order: taskStore.tasks.filter((t) => t.date === variables.date).length,
      };

      taskStore.syncAddTask(optimisticTask);

      return { previousTasks };
    },
    onSuccess: (newTask, __) => {
      const currentTasks = useTaskStore.getState().tasks;
      const filtered = currentTasks.filter((t) => !t._id.startsWith('temp-'));
      taskStore.setTasks([...filtered, newTask]);

      addToast('Task added successfully', 'success');
    },
    onError: (error, __, context) => {
      if (context?.previousTasks) {
        taskStore.setTasks(context.previousTasks);
      }
      addToast(`Failed to add task: ${(error as Error).message}`, 'error');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: (updatedTask: Task) => taskService.updateTask(updatedTask._id, updatedTask),
    onMutate: async (updatedTask) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = taskStore.tasks;

      taskStore.syncUpdateTask(updatedTask);

      return { previousTasks };
    },
    onSuccess: () => {
      addToast('Task updated', 'success');
    },
    onError: (error, __, context) => {
      if (context?.previousTasks) {
        taskStore.setTasks(context.previousTasks);
      }
      addToast(`Failed to update task: ${(error as Error).message}`, 'error');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = taskStore.tasks;

      taskStore.syncDeleteTask(id);

      return { previousTasks };
    },
    onSuccess: () => {
      addToast('Task deleted', 'success');
    },
    onError: (error, __, context) => {
      if (context?.previousTasks) {
        taskStore.setTasks(context.previousTasks);
      }
      addToast(`Failed to delete task: ${(error as Error).message}`, 'error');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const reorderTasksMutation = useMutation({
    mutationFn: (variables: { date: string; newOrder: Task[] }) => {
      const taskIds = variables.newOrder.map((t) => t._id);
      return taskService.reorderTasks(variables.date, taskIds);
    },
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = taskStore.tasks;

      taskStore.syncReorderTasks(variables.date, variables.newOrder);

      return { previousTasks };
    },
    onError: (error, __, context) => {
      if (context?.previousTasks) {
        taskStore.setTasks(context.previousTasks);
      }
      addToast(`Failed to reorder: ${(error as Error).message}`, 'error');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    addTask: addTaskMutation.mutateAsync,
    updateTask: updateTaskMutation.mutateAsync,
    deleteTask: deleteTaskMutation.mutateAsync,
    reorderTasks: reorderTasksMutation.mutateAsync,
  };
};
