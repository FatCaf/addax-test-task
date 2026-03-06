import styled from 'styled-components';

export const CalendarContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f4f5f7;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
`;

export const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background-color: #ebecf0;
  border-bottom: 1px solid #dfe1e6;
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  flex: 1;
  overflow: auto;
  gap: 1px;
  background-color: #dfe1e6;
  border: 1px solid #dfe1e6;
`;

export const WeekdayHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background-color: #ebecf0;
  border-bottom: 1px solid #dfe1e6;
`;

export const WeekdayName = styled.div`
  padding: 10px;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  color: #5e6c84;
`;

export const Button = styled.button`
  background-color: #ebecf0;
  border: none;
  padding: 6px 12px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
  color: #172b4d;
  &:hover {
    background-color: #dfe1e6;
  }
  &:active {
    background-color: #c1c7d0;
  }
`;

export const MonthTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  color: #172b4d;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 3px;

  &:hover {
    background-color: #dfe1e6;
  }
`;

export const StyledDialog = styled.dialog`
  border: none;
  border-radius: 8px;
  box-shadow:
    0 8px 16px -4px rgba(9, 30, 66, 0.25),
    0 0 0 1px rgba(9, 30, 66, 0.08);
  padding: 20px;
  width: 300px;

  &::backdrop {
    background: rgba(0, 0, 0, 0.5);
  }
`;

export const DialogForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const DialogField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const Select = styled.select`
  padding: 8px;
  border-radius: 3px;
  border: 1px solid #dfe1e6;
`;

export const Input = styled.input`
  padding: 8px;
  border-radius: 3px;
  border: 1px solid #dfe1e6;
`;

export const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
`;

export const DayDetailDialog = styled.dialog`
  border: none;
  border-radius: 8px;
  box-shadow:
    0 8px 16px -4px rgba(9, 30, 66, 0.25),
    0 0 0 1px rgba(9, 30, 66, 0.08);
  padding: 24px;
  width: 400px;
  max-width: 90vw;
  max-height: 80vh;
  overflow-y: auto;

  &::backdrop {
    background: rgba(0, 0, 0, 0.6);
  }
`;

export const DialogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
`;

export const DialogTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  color: #172b4d;
`;

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 24px;
  color: #5e6c84;
  cursor: pointer;
  padding: 0 4px;
  border-radius: 3px;
  line-height: 1;

  &:hover {
    background-color: rgba(9, 30, 66, 0.08);
    color: #172b4d;
  }
`;

export const SearchInput = styled.input`
  padding: 6px 12px;
  border-radius: 3px;
  border: 1px solid #dfe1e6;
  font-size: 14px;
  width: 200px;
  &:focus {
    outline: none;
    border-color: #4c9aff;
    box-shadow: 0 0 0 1px #4c9aff;
  }
`;

export const FlexContainer = styled.div<{ $gap?: string; $align?: string; $justify?: string }>`
  display: flex;
  align-items: ${(props) => props.$align || 'center'};
  justify-content: ${(props) => props.$justify || 'flex-start'};
  gap: ${(props) => props.$gap || '10px'};
`;

export const DialogSubTitle = styled.div`
  color: #b38600;
  font-size: 14px;
  margin-top: 4px;
`;
