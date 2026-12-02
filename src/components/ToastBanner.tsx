import { X } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
  onClose: () => void;
}

export function ToastBanner({ message, onClose }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md"
    >
      <div className="flex items-center justify-between gap-3 bg-ink text-cream px-4 py-3 rounded-xl shadow-lg border border-gold/30 text-xs sm:text-sm">
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="p-1 text-cream/75 hover:text-cream transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
