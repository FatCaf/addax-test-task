import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { TaskList } from '../styles/ComponentStyles';
import { TaskItem } from './TaskItem';
import type { Task } from '../types';

interface SortableTaskListProps {
  tasks: Task[];
  date: string;
  onClick: (e: React.MouseEvent<HTMLElement>) => void;
  popoverAnchor: { taskId: string; top: number; left: number } | null;
  handleClose: () => void;
  portalContainer?: HTMLElement | null;
  children?: React.ReactNode;
}

export const SortableTaskList: React.FC<SortableTaskListProps> = ({
  tasks,
  date,
  onClick,
  popoverAnchor,
  handleClose,
  portalContainer,
  children,
}) => {
  const { setNodeRef } = useDroppable({
    id: date,
    data: { type: 'day', date },
  });

  return (
    <TaskList onClick={onClick} ref={setNodeRef}>
      <SortableContext items={tasks.map((t) => t._id)} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            popoverAnchor={popoverAnchor?.taskId === task._id ? popoverAnchor : null}
            handleClose={handleClose}
            portalContainer={portalContainer}
          />
        ))}
      </SortableContext>
      {children}
    </TaskList>
  );
};
