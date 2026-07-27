import React, { useEffect } from 'react';
import { X } from '../../assets/icons';

export const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white dark:bg-[#121f33] rounded-xl shadow-2xl border border-[#c7c4d8]/40 dark:border-[#213145] overflow-hidden z-10 p-6 md:p-8 animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#213145] mb-6">
          <h2 className="text-xl font-bold font-headline text-[#0b1c30] dark:text-white">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-[#777587] hover:text-[#0b1c30] dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
