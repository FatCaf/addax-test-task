import React, { useRef, useEffect } from 'react';
import {
  DayDetailDialog as StyledDialog,
  DialogHeader,
  DialogTitle,
  CloseButton,
  DialogSubTitle,
} from '../styles/CommonStyles';
import { AddTaskButton, StyledTaskItem } from '../styles/ComponentStyles';
import { LABEL_COLORS } from '../constants/constants';
import { TaskForm } from './TaskForm';
import dayjs from 'dayjs';
import { usePopover } from '../hooks/usePopover.ts';
import { useDialogStore } from '../store/dialogStore';
import { SortableTaskList } from './SortableTaskList';
import { useTaskMutations } from '../hooks/useTaskMutations';

export const DayDetailDialog: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { isDayDetailOpen, selectedDay, closeDayDetail, isAddingTask, setIsAddingTask } =
    useDialogStore();
  const { popoverAnchor, handleItemClick, handleClose } = usePopover();
  const { addTask } = useTaskMutations();

  useEffect(() => {
    if (isDayDetailOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isDayDetailOpen]);

  if (!selectedDay) return null;

  const onClick = (e: React.MouseEvent<HTMLElement>) => {
    handleItemClick(e, () => (e.target as HTMLElement).closest('[data-task]'));
  };

  const handleCreateTask = (tempTask: { title: string; labelColor: string }) => {
    addTask({ date: selectedDay.date, title: tempTask.title, labelColor: tempTask.labelColor });
    setIsAddingTask(false);
  };

  const handleOpenTaskForm = () => {
    setIsAddingTask(true);
  };

  const handleCloseTaskForm = () => {
    setIsAddingTask(false);
  };

  return (
    <StyledDialog ref={dialogRef} onClose={closeDayDetail}>
      <DialogHeader>
        <div>
          <DialogTitle>{dayjs(selectedDay.date).format('MMMM D, YYYY')}</DialogTitle>
          {selectedDay.holiday && (
            <DialogSubTitle>Holiday: {selectedDay.holiday.name}</DialogSubTitle>
          )}
        </div>
        <CloseButton onClick={closeDayDetail}>&times;</CloseButton>
      </DialogHeader>

      <SortableTaskList
        tasks={selectedDay.tasks}
        date={selectedDay.date}
        onClick={onClick}
        popoverAnchor={popoverAnchor}
        handleClose={handleClose}
        portalContainer={dialogRef.current}
      >
        {isAddingTask ? (
          <StyledTaskItem style={{ cursor: 'default' }}>
            <TaskForm
              task={{ title: '', labelColor: LABEL_COLORS[0] }}
              onSave={handleCreateTask}
              onCancel={handleCloseTaskForm}
              submitButtonText="Add card"
            />
          </StyledTaskItem>
        ) : (
          <AddTaskButton onClick={handleOpenTaskForm}>+ Add a card</AddTaskButton>
        )}
      </SortableTaskList>
    </StyledDialog>
  );
};
