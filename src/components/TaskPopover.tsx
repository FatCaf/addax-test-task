import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Task } from '../types';
import {
  PopoverContainer,
  PopoverHeader,
  PopoverContent,
  IconButton,
} from '../styles/ComponentStyles';
import { TaskForm } from './TaskForm';
import { useClickOutside } from '../hooks/useClickOutside.ts';
import { useTaskMutations } from '../hooks/useTaskMutations.ts';

interface TaskPopoverProps {
  task: Task;
  position: { top: number; left: number };
  onClose: () => void;
  hasDelete?: boolean;
  portalContainer?: HTMLElement | null;
}

export const TaskPopover: React.FC<TaskPopoverProps> = ({
  task,
  position,
  onClose,
  hasDelete = true,
  portalContainer = document.body,
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);
  const { updateTask, deleteTask } = useTaskMutations();
  useClickOutside<HTMLDivElement>(popoverRef, onClose);

  const handleUpdate = async (updatedTask: { title: string; labelColor: string }) => {
    onClose();
    await updateTask({ ...task, ...updatedTask });
  };

  const handleDelete = async () => {
    await deleteTask(task._id);
    onClose();
  };

  const adjustedPosition = {
    top: Math.min(position.top, window.innerHeight - 300),
    left: Math.min(position.left, window.innerWidth - 320),
  };

  return createPortal(
    <PopoverContainer ref={popoverRef} $top={adjustedPosition.top} $left={adjustedPosition.left}>
      <PopoverHeader>
        <IconButton onClick={onClose} aria-label="Close">
          &times;
        </IconButton>
      </PopoverHeader>
      <PopoverContent>
        <TaskForm
          task={task}
          onSave={handleUpdate}
          onCancel={onClose}
          onDelete={handleDelete}
          showDelete={hasDelete}
        />
      </PopoverContent>
    </PopoverContainer>,
    portalContainer || document.body
  );
};
