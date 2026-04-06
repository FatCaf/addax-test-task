import React, { useState } from 'react';

export const usePopover = () => {
  const [popoverAnchor, setPopoverAnchor] = useState<{
    top: number;
    left: number;
    taskId: string;
  } | null>(null);

  const handleItemClick = (
    e: React.MouseEvent<HTMLElement>,
    fn: (e: React.MouseEvent<HTMLElement>) => Element | null
  ) => {
    const element = fn(e);

    if (element) {
      const rect = element.getBoundingClientRect();
      const taskId = element.getAttribute('data-task') || '';

      setPopoverAnchor({
        top: rect.bottom,
        left: rect.left,
        taskId,
      });
    }
  };

  const handleClose = () => {
    setPopoverAnchor(null);
  };

  return { popoverAnchor, handleItemClick, handleClose };
};
