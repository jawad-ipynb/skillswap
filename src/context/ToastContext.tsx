import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { Toast } from '../types';
import { cn } from '../lib/utils';

type Input = Omit<Toast, 'id' | 'variant'> & { variant?: Toast['variant'] };
const Ctx = createContext<{ toast: (t: Input) => void } | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const toast = useCallback((t: Input) => {
    const id = crypto.randomUUID();
    setItems((p) => [...p, { variant: 'default', ...t, id }]);
    setTimeout(() => setItems((p) => p.filter((x) => x.id !== id)), 3500);
  }, []);
  const colors = {
    default: 'border-slate-300 dark:border-slate-700',
    success: 'border-emerald-500',
    error: 'border-rose-500',
    warning: 'border-amber-500',
  };
  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-72 flex-col gap-2" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={cn('rounded-lg border-l-4 bg-white p-3 shadow-lg dark:bg-slate-900', colors[t.variant])}>
            <p className="font-semibold">{t.title}</p>
            {t.description && <p className="text-sm text-slate-500 dark:text-slate-400">{t.description}</p>}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useToast must be used within ToastProvider');
  return c;
}
