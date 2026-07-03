import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { formatSize, type VirtualFile } from './types';

// Sample files offered during usability testing. Edit freely to change the set.
interface Sample extends VirtualFile {
  date: string;
}
const SAMPLES: Sample[] = [
  { name: 'report1.pdf', size: 342 * 1024, pages: 3, date: 'Today, 09:14' },
  { name: 'report2.pdf', size: Math.round(1.4 * 1024 * 1024), pages: 4, date: '12 Jun 2026' },
  { name: 'report3.pdf', size: 786 * 1024, pages: 2, date: '3 Jun 2026' },
];

const FAVORITES = [
  { label: 'Recents', icon: 'schedule' },
  { label: 'Documents', icon: 'folder', active: true },
  { label: 'Downloads', icon: 'download' },
  { label: 'Desktop', icon: 'desktop_mac' },
];

function PdfIcon() {
  return (
    <span className="relative flex h-6 w-[19px] shrink-0 items-center justify-center rounded-[2px] border border-black/10 bg-white">
      <span className="absolute inset-x-0 bottom-0 rounded-b-[1px] bg-[#F23030] py-[1px] text-center text-[6px] font-bold leading-none text-white">
        PDF
      </span>
    </span>
  );
}

export function FakeFinder({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: (files: VirtualFile[]) => void;
}) {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (open) setSelected(new Set());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggle = (i: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  const confirm = (indexes: number[]) => {
    if (indexes.length === 0) return;
    onConfirm(indexes.map((i) => ({ name: SAMPLES[i].name, size: SAMPLES[i].size, pages: SAMPLES[i].pages })));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-[1px]" onMouseDown={onClose}>
      <div
        className="anim-in w-[700px] max-w-[92vw] overflow-hidden rounded-[12px] bg-[#ececec] shadow-[0_30px_80px_rgba(0,0,0,0.4)] ring-1 ring-black/15"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* title bar */}
        <div className="relative flex h-11 items-center justify-center border-b border-black/10 bg-gradient-to-b from-[#f7f7f7] to-[#e6e6e6]">
          <div className="absolute left-3.5 flex gap-2">
            <button aria-label="Close" onClick={onClose} className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10 cursor-pointer" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
            <span className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
          </div>
          <span className="text-[13px] font-semibold text-[#4a4a4a]">Documents</span>
        </div>

        {/* body */}
        <div className="flex h-[364px]">
          {/* sidebar */}
          <div className="w-[176px] shrink-0 border-r border-black/10 bg-[#f1f1f3] px-2 py-3">
            <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-[#9a9a9e]">Favorites</p>
            {FAVORITES.map((f) => (
              <div
                key={f.label}
                className={`flex items-center gap-2 rounded-[6px] px-2 py-1 text-[13px] ${
                  f.active ? 'bg-[#3758f9] text-white' : 'text-[#3a3a3c]'
                }`}
              >
                <Icon name={f.icon} size={16} style={{ color: f.active ? '#fff' : '#7f8ea3' }} />
                {f.label}
              </div>
            ))}
          </div>

          {/* file list */}
          <div className="flex flex-1 flex-col bg-white">
            {/* column header */}
            <div className="flex shrink-0 border-b border-black/10 bg-[#fafafa] text-[11px] font-medium text-[#8a8a8e]">
              <span className="flex-1 px-3 py-1.5">Name</span>
              <span className="w-[128px] py-1.5">Date Modified</span>
              <span className="w-[76px] py-1.5 pr-3 text-right">Size</span>
            </div>

            <div className="flex-1 overflow-y-auto">
              {SAMPLES.map((f, i) => {
                const isSel = selected.has(i);
                return (
                  <button
                    key={f.name}
                    onClick={() => toggle(i)}
                    onDoubleClick={() => confirm([i])}
                    className={`flex w-full items-center text-left text-[13px] ${
                      isSel ? 'bg-[#3758f9] text-white' : 'text-[#1f2733] hover:bg-black/[0.04]'
                    }`}
                  >
                    <span className="flex flex-1 items-center gap-2.5 px-3 py-2">
                      <PdfIcon />
                      <span className="truncate">{f.name}</span>
                    </span>
                    <span className={`w-[128px] py-2 ${isSel ? 'text-white/80' : 'text-[#8a8a8e]'}`}>{f.date}</span>
                    <span className={`w-[76px] py-2 pr-3 text-right ${isSel ? 'text-white/80' : 'text-[#8a8a8e]'}`}>
                      {formatSize(f.size)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-between border-t border-black/10 bg-[#ececec] px-4 py-3">
          <span className="text-[12px] text-[#6a6a6e]">
            {selected.size > 0 ? `${selected.size} selected` : 'Select one or more PDF files'}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="h-8 rounded-[6px] border border-black/15 bg-white px-4 text-[13px] font-medium text-[#3a3a3c] hover:bg-black/[0.03] cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => confirm([...selected])}
              disabled={selected.size === 0}
              className="h-8 rounded-[6px] bg-[#3758f9] px-5 text-[13px] font-semibold text-white hover:bg-[#2b46c7] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              Open
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
