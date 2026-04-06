import React from 'react';
import { DragOverlay, defaultDropAnimationSideEffects } from '@dnd-kit/core';
import type { Task } from '../types';
import { StyledTaskItem, TaskLabel, TaskTitle } from '../styles/ComponentStyles';

interface TaskDragOverlayProps {
  activeTask: Task | null;
}

export const TaskDragOverlay: React.FC<TaskDragOverlayProps> = ({ activeTask }) => {
  return (
    <DragOverlay
      dropAnimation={{
        sideEffects: defaultDropAnimationSideEffects({
          styles: {
            active: {
              opacity: '0.5',
            },
          },
        }),
      }}
    >
      {activeTask ? (
        <StyledTaskItem style={{ boxShadow: '0 10px 20px rgba(0,0,0,0.15)', cursor: 'grabbing' }}>
          {activeTask.labelColor && <TaskLabel $color={activeTask.labelColor} />}
          <TaskTitle>{activeTask.title}</TaskTitle>
        </StyledTaskItem>
      ) : null}
    </DragOverlay>
  );
};
