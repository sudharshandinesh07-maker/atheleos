import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'alert' | 'info';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map(toast => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'alert'
            ? AlertCircle
            : Info;

        const colorClasses =
          toast.type === 'success'
            ? 'border-[#27D69A]/40 text-[#27D69A]'
            : toast.type === 'alert'
            ? 'border-[#FF5C67]/40 text-[#FF5C67]'
            : 'border-[#42D9FF]/40 text-[#42D9FF]';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 bg-[#0D1422] border rounded-xl shadow-2xl animate-in slide-in-from-bottom-3 duration-200 ${colorClasses}`}
          >
            <Icon className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1 pr-2">
              <h5 className="text-xs font-semibold text-[#F4F7FB]">{toast.title}</h5>
              {toast.description && (
                <p className="text-[11px] text-[#8D99AB] mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-[#5D697B] hover:text-[#F4F7FB] p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
