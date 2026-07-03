import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../components/Icon';
import { showToast } from '../components/Toast';

export interface SourceMenuProps {
  open: boolean;
  onClose: () => void;
  onPickDevice: () => void;
  onPickUrl: () => void;
  // The trigger element the menu anchors to. Rendered via a portal so the
  // menu escapes any ancestor's `overflow: hidden` or stacking context
  // (otherwise sections further down the page can paint over it).
  anchorRef: RefObject<HTMLElement>;
  align?: 'left' | 'right';
}

const cloudItems = [
  { key: 'drive', label: 'Google Drive', icon: 'add_to_drive' },
  { key: 'dropbox', label: 'Dropbox', icon: 'cloud' },
  { key: 'url', label: 'By URL', icon: 'link' },
];

const MENU_WIDTH = 220;

export function SourceMenu({ open, onClose, onPickDevice, onPickUrl, anchorRef, align = 'right' }: SourceMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 8,
      left: align === 'right' ? rect.right - MENU_WIDTH : rect.left,
    });
  }, [open, anchorRef, align]);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    // Close on scroll/resize instead of repositioning — simplest correct
    // behavior for a portal'd menu anchored to a fixed screen position.
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onClose, true);
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onClose, true);
      window.removeEventListener('resize', onClose);
    };
  }, [open, onClose, anchorRef]);

  if (!open || !pos) return null;

  const item =
    'flex items-center gap-3 w-full px-4 h-11 text-[14px] text-[#212e45] hover:bg-[#3758f9]/[0.06] cursor-pointer transition-colors';

  return createPortal(
    <div
      ref={menuRef}
      className="anim-in fixed z-[999] w-[220px] rounded-[8px] bg-white py-1.5 shadow-[0_8px_28px_rgba(33,46,69,0.16)] border border-black/5"
      style={{ top: pos.top, left: pos.left }}
      role="menu"
    >
      <button
        className={item}
        onClick={() => {
          onClose();
          onPickDevice();
        }}
      >
        <Icon name="computer" size={20} style={{ color: '#4c5e7f' }} />
        From device
      </button>
      {cloudItems.map((c) => (
        <button
          key={c.key}
          className={item}
          onClick={() => {
            onClose();
            if (c.key === 'url') onPickUrl();
            else showToast(`${c.label} is not wired up in this prototype.`, 'info');
          }}
        >
          <Icon name={c.icon} size={20} style={{ color: '#4c5e7f' }} />
          {c.label}
        </button>
      ))}
    </div>,
    document.body,
  );
}
