import React, { useState, useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import {
  StyledDialog,
  DialogForm,
  DialogField,
  Select,
  Input,
  DialogActions,
  Button,
} from '../styles/CommonStyles';
import { MONTHS } from '../constants/constants';
import { useCalendarHeaderStore } from '../store/calendarHeaderStore';
import { useDialogStore } from '../store/dialogStore';

export const DateSelectionDialog: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { isDateSelectionOpen, closeDateSelection } = useDialogStore();
  const { currentDate, setCurrentDate } = useCalendarHeaderStore();
  const [tempYear, setTempYear] = useState(currentDate.year());
  const [tempMonth, setTempMonth] = useState(currentDate.month());

  useEffect(() => {
    setTempYear(currentDate.year());
    setTempMonth(currentDate.month());
  }, [currentDate]);

  useEffect(() => {
    if (isDateSelectionOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isDateSelectionOpen]);

  const handleClose = () => {
    closeDateSelection();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDate = dayjs().year(tempYear).month(tempMonth).date(1);
    setCurrentDate(newDate);
    handleClose();
  };

  return (
    <StyledDialog ref={dialogRef} onClose={handleClose}>
      <DialogForm onSubmit={handleSubmit}>
        <h3 style={{ margin: '0 0 10px 0' }}>Go to Date</h3>
        <DialogField>
          <label style={{ fontSize: '13px', color: '#5e6c84' }}>Month</label>
          <Select value={tempMonth} onChange={(e) => setTempMonth(Number(e.target.value))}>
            {MONTHS.map((month, index) => (
              <option key={month} value={index}>
                {month}
              </option>
            ))}
          </Select>
        </DialogField>
        <DialogField>
          <label style={{ fontSize: '13px', color: '#5e6c84' }}>Year</label>
          <Input
            type="number"
            value={tempYear}
            onChange={(e) => setTempYear(Number(e.target.value))}
          />
        </DialogField>
        <DialogActions>
          <Button type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" style={{ backgroundColor: '#0079bf', color: 'white' }}>
            Go
          </Button>
        </DialogActions>
      </DialogForm>
    </StyledDialog>
  );
};
