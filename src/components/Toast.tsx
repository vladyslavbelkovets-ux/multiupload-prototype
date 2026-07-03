import { useEffect, useState } from 'react';
import { Icon } from './Icon';

export type ToastType = 'error' | 'success' | 'info';
interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

// Tiny module-level pub/sub so any module can raise a toast.
let counter = 0;
const listeners = new Set<(t: ToastItem) => void>();
export function showToast(message: string, type: ToastType = 'info') {
  const t = { id: ++counter, message, type };
  listeners.forEach((l) => l(t));
}

const meta: Record<ToastType, { icon: string; color: string }> = {
  error: { icon: 'error', color: '#f04438' },
  success: { icon: 'check_circle', color: '#13c296' },
  info: { icon: 'info', color: '#3758f9' },
};

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const onToast = (t: ToastItem) => {
      setItems((prev) => [...prev, t]);
      setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== t.id)), 3200);
    };
    listeners.add(onToast);
    return () => {
      listeners.delete(onToast);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        alignItems: 'center',
        pointerEvents: 'none',
      }}
    >
      {items.map((t) => (
        <div
          key={t.id}
          style={{
            animation: 'toastIn 0.22s cubic-bezier(0.22,0.61,0.36,1) both',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: '#212e45',
            color: '#fff',
            padding: '12px 16px',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            maxWidth: 520,
          }}
        >
          <Icon name={meta[t.type].icon} size={20} fill={1} style={{ color: meta[t.type].color }} />
          {t.message}
        </div>
      ))}
    </div>
  );
}
