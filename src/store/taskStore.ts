import { create } from 'zustand';
import type { Task } from '../types';
import { useDialogStore } from './dialogStore.ts';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;

  setTasks: (tasks: Task[]) => void;
  syncAddTask: (task: Task) => void;
  syncUpdateTask: (task: Task) => void;
  syncDeleteTask: (id: string) => void;
  syncReorderTasks: (date: string, newOrder: Task[]) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loading: false,
  error: null,

  setTasks: (tasks) => set({ tasks }),

  syncAddTask: (newTask) => {
    set((state) => {
      const updatedTasks = [...state.tasks, newTask];
      useDialogStore.getState().updateSelectedDay({
        tasks: updatedTasks.filter((t) => t.date === newTask.date),
      });
      return { tasks: updatedTasks };
    });
  },

  syncUpdateTask: (result) => {
    set((state) => {
      const updatedTasks = state.tasks.map((t) => (t._id === result._id ? result : t));
      useDialogStore.getState().updateSelectedDay({
        tasks: updatedTasks.filter((t) => t.date === result.date),
      });
      return { tasks: updatedTasks };
    });
  },

  syncDeleteTask: (id) => {
    set((state) => {
      const deletedTask = state.tasks.find((t) => t._id === id);
      const updatedTasks = state.tasks.filter((t) => t._id !== id);
      if (deletedTask) {
        useDialogStore.getState().updateSelectedDay({
          tasks: updatedTasks.filter((t) => t.date === deletedTask.date),
        });
      }
      return { tasks: updatedTasks };
    });
  },

  syncReorderTasks: (date, newOrder) => {
    set((state) => {
      const taskIdsInNewOrder = new Set(newOrder.map((t) => t._id));
      const remainingTasks = state.tasks.filter((t) => !taskIdsInNewOrder.has(t._id));
      const otherTasks = remainingTasks.filter((t) => t.date !== date);
      const updatedDayTasks = newOrder.map((t, i) => ({ ...t, order: i, date }));
      const updatedTasks = [...otherTasks, ...updatedDayTasks];

      const selectedDay = useDialogStore.getState().selectedDay;
      if (selectedDay?.date === date) {
        useDialogStore.getState().updateSelectedDay({ tasks: updatedDayTasks });
      }

      return { tasks: updatedTasks };
    });
  },
}));
