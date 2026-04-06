import React, { useState } from 'react';
import type { Task } from '../types';
import {
  ColorPicker,
  ColorOption,
  PopoverContent,
  PopoverActions,
  TaskTextArea,
  LabelText,
  DeleteButton,
  PrimaryButton,
} from '../styles/ComponentStyles';
import { Button } from '../styles/CommonStyles';
import { LABEL_COLORS } from '../constants/constants.ts';

interface TaskFormProps {
  task?: Partial<Task>;
  onSave: (task: { title: string; labelColor: string }) => void;
  onCancel: () => void;
  onDelete?: () => void;
  submitButtonText?: string;
  showDelete?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSave,
  onCancel,
  onDelete,
  submitButtonText = 'Save',
  showDelete = false,
}) => {
  const [title, setTitle] = useState(task?.title || '');
  const [labelColor, setLabelColor] = useState(task?.labelColor || LABEL_COLORS[0]);

  const handleSave = () => {
    if (title.trim()) {
      onSave({ title, labelColor });
    } else {
      onCancel();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <PopoverContent style={{ padding: 0 }}>
      <TaskTextArea
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Task title"
      />

      <div style={{ marginTop: '8px' }}>
        <LabelText>COLOR</LabelText>
        <ColorPicker>
          {LABEL_COLORS.map((color) => (
            <ColorOption
              key={color}
              $color={color}
              $isSelected={labelColor === color}
              onClick={() => setLabelColor(color)}
              aria-label={`Select color ${color}`}
            />
          ))}
        </ColorPicker>
      </div>

      <PopoverActions>
        {showDelete && onDelete && <DeleteButton onClick={onDelete}>Delete</DeleteButton>}
        <Button onClick={onCancel}>Cancel</Button>
        <PrimaryButton onClick={handleSave}>{submitButtonText}</PrimaryButton>
      </PopoverActions>
    </PopoverContent>
  );
};
