import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { randomId } from '../../lib/text';

type ToastKind = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: string;
  kind: ToastKind;
  message: string;
}

interface ToastContextValue {
  notify: (message: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const notify = useCallback((message: string, kind: ToastKind = 'info') => {
    const id = randomId('toast');
    setItems((prev) => [...prev.slice(-3), { id, kind, message }]);
    window.setTimeout(() => dismiss(id), 3600);
  }, [dismiss]);

  const icons: Record<ToastKind, React.ReactNode> = {
    success: <CheckCircle2 className="w-4 h-4 text-success shrink-0" />,
    error: <XCircle className="w-4 h-4 text-danger shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-warning shrink-0" />,
    info: <Info className="w-4 h-4 text-info shrink-0" />,
  };

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        className="fixed z-[60] top-16 sm:top-auto sm:bottom-4 left-3 right-3 sm:left-auto sm:right-4 flex flex-col gap-2 pointer-events-none sm:w-80"
        aria-live="polite"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="pointer-events-auto flex items-start gap-2.5 px-3.5 py-2.5 bg-surface border border-border rounded-md shadow-lg text-sm text-text sv-slide-up"
          >
            <span className="mt-0.5">{icons[item.kind]}</span>
            <span className="flex-1 leading-snug">{item.message}</span>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              className="text-muted hover:text-text cursor-pointer"
              aria-label="Đóng thông báo"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useNotify(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useNotify must be used inside ToastProvider');
  return ctx;
}
