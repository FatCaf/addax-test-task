import React from 'react';
import type { Task } from '../types';
import { StyledTaskItem, TaskLabel, TaskTitle } from '../styles/ComponentStyles';
import { TaskPopover } from './TaskPopover';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';

interface TaskItemProps {
  task: Task;
  popoverAnchor: { top: number; left: number } | null;
  handleClose: () => void;
  portalContainer?: HTMLElement | null;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  popoverAnchor,
  handleClose,
  portalContainer,
}) => {
  const { setNodeRef, listeners, attributes, transition, transform, isDragging } = useSortable({
    id: task._id,
    data: { type: 'task', task },
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : undefined,
    position: 'relative' as const,
  };

  return (
    <>
      <StyledTaskItem
        data-task={task._id}
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
      >
        {task.labelColor && <TaskLabel $color={task.labelColor} />}
        <TaskTitle>{task.title}</TaskTitle>
      </StyledTaskItem>

      {popoverAnchor && (
        <TaskPopover
          task={task}
          position={popoverAnchor}
          onClose={handleClose}
          portalContainer={portalContainer}
        />
      )}
    </>
  );
};
