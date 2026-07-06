import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  type: 'success' | 'warning' | 'info';
  title: string;
  message: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-24 left-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-2xl border backdrop-blur-md text-white animate-slideUp transition-all ${
            t.type === 'success' ? 'bg-emerald-900/90 border-emerald-500/50 text-emerald-100' :
            t.type === 'warning' ? 'bg-amber-900/90 border-amber-500/50 text-amber-100' :
            'bg-slate-900/90 border-blue-500/50 text-blue-100'
          }`}
        >
          {t.type === 'success' && <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />}
          {t.type === 'warning' && <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0" />}
          {t.type === 'info' && <Info className="w-6 h-6 text-blue-400 flex-shrink-0" />}

          <div className="flex-1">
            <h4 className="font-extrabold text-sm mb-0.5">{t.title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">{t.message}</p>
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
