import React from 'react';
import {AlertTriangle, CheckCircle2, Info, X, XCircle} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export const ToastHost: React.FC = () => {
  const {toasts, dismissToast} = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 right-4 z-[60] flex flex-col gap-2 w-[min(360px,calc(100vw-32px))]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
          ) : toast.tone === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
          ) : toast.tone === 'danger' ? (
            <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-[#0A4D92] shrink-0 mt-0.5" />
          );

        return (
          <div
            key={toast.id}
            className="animate-fade-slide-up royl-card flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm"
          >
            {icon}
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[#1A2332] leading-snug">{toast.title}</p>
              {toast.message && (
                <p className="text-xs text-[#475569] mt-0.5 leading-snug">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="royl-btn-press text-[#64748B] hover:text-[#1A2332] p-1.5 -mr-1 rounded-full hover:bg-[#F8F9FA]"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
