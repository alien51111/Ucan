import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  dir?: 'ltr' | 'rtl';
  ariaLabelledBy?: string;
  maxWidth?: string;
  /** Bottom sheet on mobile, centered dialog on md+ */
  mobileSheet?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  dir = 'ltr',
  ariaLabelledBy,
  maxWidth = 'md:max-w-3xl',
  mobileSheet = true,
}) => {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleEscape);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  const alignClass = mobileSheet
    ? 'items-end md:items-center'
    : 'items-center';

  const radiusClass = mobileSheet
    ? 'rounded-t-3xl md:rounded-3xl'
    : 'rounded-3xl';

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex ${alignClass} justify-center bg-black/50 backdrop-blur-sm p-0 md:p-4`}
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative w-full ${maxWidth} bg-white dark:bg-slate-950 ${radiusClass} border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[92vh] overflow-y-auto animate-fade-in`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};
