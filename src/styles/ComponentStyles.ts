import styled from 'styled-components';
import { Button } from './CommonStyles.ts';

export const StyledDayTile = styled.div<{ $isCurrentMonth: boolean; $isToday: boolean }>`
  background-color: ${(props) => (props.$isCurrentMonth ? '#f4f5f7' : '#ebecf0')};
  min-height: 120px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: background-color 0.2s;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => (props.$isCurrentMonth ? '#dfe1e6' : '#ebecf0')};
  }
`;

export const DayNumber = styled.div<{ $isToday: boolean }>`
  font-weight: bold;
  font-size: 14px;
  color: ${(props) => (props.$isToday ? '#0079bf' : '#5e6c84')};
  align-self: flex-start;
  background-color: ${(props) => (props.$isToday ? '#deebff' : 'transparent')};
  padding: 2px 6px;
  border-radius: 50%;
`;

export const HolidayLabel = styled.div`
  background-color: #fffae6;
  color: #b38600;
  font-size: 11px;
  padding: 2px 4px;
  border-radius: 3px;
  border: 1px solid #fff0b3;
  margin-top: 4px;
`;

export const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 4px;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 60px;
  height: 100%;
`;

export const StyledTaskItem = styled.div`
  background-color: #fff;
  padding: 8px;
  border-radius: 3px;
  box-shadow: 0 1px 0 rgba(9, 30, 66, 0.25);
  cursor: pointer;
  font-size: 13px;
  color: #172b4d;
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:hover {
    background-color: #f4f5f7;
  }
`;

export const TaskLabel = styled.div<{ $color?: string }>`
  height: 4px;
  width: 40px;
  border-radius: 2px;
  background-color: ${(props) => props.$color || '#61bd4f'};
`;

export const TaskTitle = styled.div`
  word-break: break-word;
`;

export const AddTaskButton = styled.button`
  background: transparent;
  border: none;
  color: #5e6c84;
  padding: 4px 8px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 13px;
  text-align: left;

  &:hover {
    background-color: rgba(9, 30, 66, 0.08);
    color: #172b4d;
  }
`;

export const ColorPicker = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
  flex-wrap: wrap;
`;

export const ColorOption = styled.div<{ $color: string; $isSelected: boolean }>`
  width: 20px;
  height: 20px;
  border-radius: 3px;
  background-color: ${(props) => props.$color};
  cursor: pointer;
  border: 2px solid ${(props) => (props.$isSelected ? '#0079bf' : 'transparent')};

  &:hover {
    opacity: 0.8;
  }

  &:focus {
    outline: 2px solid #0079bf;
    outline-offset: 2px;
  }
`;

export const PopoverContainer = styled.div<{ $top: number; $left: number }>`
  position: fixed;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
  width: 300px;
  background: white;
  border-radius: 8px;
  box-shadow:
    0 12px 24px -6px rgba(9, 30, 66, 0.25),
    0 0 0 1px rgba(9, 30, 66, 0.08);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const PopoverHeader = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 8px;
`;

export const PopoverContent = styled.div`
  padding: 0 16px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const PopoverActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
`;

export const IconButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #42526e;

  &:hover {
    background: rgba(9, 30, 66, 0.08);
    color: #172b4d;
  }
`;

export const DayHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CardCount = styled.span`
  font-size: 11px;
  color: #5e6c84;
`;

export const TaskTextArea = styled.textarea`
  width: 100%;
  border: none;
  border-bottom: 1px solid #dfe1e6;
  padding: 8px 0;
  font-size: 14px;
  outline: none;
  resize: none;
  font-family: inherit;
  min-height: 60px;
`;

export const LabelText = styled.label`
  display: block;
  font-size: 11px;
  color: #5e6c84;
  margin-bottom: 4px;
  font-weight: bold;
  text-transform: uppercase;
`;

export const DeleteButton = styled(Button)`
  color: #eb5a46;
  margin-right: auto;
  padding: 4px 0;
  background: transparent;
  &:hover {
    background: transparent;
    text-decoration: underline;
  }
`;

export const PrimaryButton = styled(Button)`
  background-color: #0079bf;
  color: white;
  padding: 4px 12px;
  &:hover {
    background-color: #026aa7;
  }
`;

export const ToastCloseIcon = styled.span`
  cursor: pointer;
  margin-left: 10px;
`;

export const ToastContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 2000;
`;

export const StyledToast = styled.div<{ $type: 'success' | 'error' | 'info' }>`
  background-color: ${(props) => {
    switch (props.$type) {
      case 'success':
        return '#61bd4f';
      case 'error':
        return '#eb5a46';
      default:
        return '#0079bf';
    }
  }};
  color: white;
  padding: 12px 20px;
  border-radius: 3px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 200px;
  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
