import { useState } from 'react';
import {
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
  closestCorners,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useTaskMutations } from './useTaskMutations';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types';

export const useCalendarDnD = () => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const { reorderTasks } = useTaskMutations();
  const taskStore = useTaskStore();

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveTask(active.data.current?.task || null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeTaskData = active.data.current?.task;
    if (!activeTaskData) return;

    let targetDate: string;
    let overData = over.data.current as any;

    if (overData?.type === 'task') {
      targetDate = overData.task.date;
    } else {
      targetDate = over.id as string;
    }

    const currentTasks = taskStore.tasks;

    if (activeTaskData.date === targetDate) {
      const dayTasks = currentTasks
        .filter((t) => t.date === targetDate)
        .sort((a, b) => a.order - b.order);
      const activeIndex = dayTasks.findIndex((t) => t._id === activeId);
      const overIndex = dayTasks.findIndex((t) => t._id === overId);

      if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
        const newOrder = arrayMove(dayTasks, activeIndex, overIndex);
        taskStore.syncReorderTasks(targetDate, newOrder);
      }
    } else {
      const sourceDate = activeTaskData.date;
      const sourceTasks = currentTasks
        .filter((t) => t.date === sourceDate)
        .sort((a, b) => a.order - b.order);
      const targetTasks = currentTasks
        .filter((t) => t.date === targetDate)
        .sort((a, b) => a.order - b.order);

      const activeIndex = sourceTasks.findIndex((t) => t._id === activeId);
      let overIndex: number;

      if (overData?.type === 'task') {
        overIndex = targetTasks.findIndex((t) => t._id === overId);
      } else {
        overIndex = targetTasks.length;
      }

      if (activeIndex !== -1) {
        const newSourceOrder = [...sourceTasks];
        newSourceOrder.splice(activeIndex, 1);
        taskStore.syncReorderTasks(sourceDate, newSourceOrder);

        const newTargetOrder = [...targetTasks];
        newTargetOrder.splice(overIndex, 0, { ...activeTaskData, date: targetDate });
        taskStore.syncReorderTasks(targetDate, newTargetOrder);

        activeTaskData.date = targetDate;
      }
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over || !active) return;

    const activeTaskData = active.data.current?.task;
    if (!activeTaskData) return;

    const targetDate = activeTaskData.date;
    const finalDayTasks = useTaskStore
      .getState()
      .tasks.filter((d) => d.date === targetDate)
      .sort((a, b) => a.order - b.order);

    await reorderTasks({ date: targetDate, newOrder: finalDayTasks });
  };

  const handleDragCancel = () => {
    setActiveTask(null);
  };

  return {
    activeTask,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
    collisionDetection: closestCorners,
  };
};
