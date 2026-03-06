import React from 'react';
import { useToastStore } from '../store/toastStore';
import { ToastContainer, StyledToast, ToastCloseIcon } from '../styles/ComponentStyles';

export const Toasts: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  return (
    <ToastContainer>
      {toasts.map((toast) => (
        <StyledToast key={toast.id} $type={toast.type} onClick={() => removeToast(toast.id)}>
          {toast.message}
          <ToastCloseIcon>&times;</ToastCloseIcon>
        </StyledToast>
      ))}
    </ToastContainer>
  );
};
