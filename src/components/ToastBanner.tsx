import React from 'react';

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
}

interface ToastBannerProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-md bg-[#0e121c]/95 backdrop-blur-xl text-on-surface rounded-2xl shadow-2xl px-4 py-3 flex items-center justify-between gap-3 border border-[var(--accent-ring)] theme-smooth"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
          check_circle
        </span>
        <div className="min-w-0">
          <p className="font-display font-semibold text-sm leading-tight truncate text-on-surface">
            {toast.title}
          </p>
          {toast.subtitle && (
            <p className="text-xs text-on-surface-variant truncate mt-0.5">{toast.subtitle}</p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-1 rounded-full hover:bg-white/10 text-on-surface-variant hover:text-on-surface shrink-0 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
};
