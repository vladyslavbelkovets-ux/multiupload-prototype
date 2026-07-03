import { useState } from 'react';
import { Logo } from '../assets/Logo';
import { Icon } from '../components/Icon';

function ToolButton({ icon, label, chevron }: { icon: string; label: string; chevron?: boolean; group?: 'end' }) {
  return (
    <button className="flex min-w-[52px] flex-col items-center gap-0.5 rounded-[6px] px-2 py-1 text-[#4a5568] hover:bg-black/[0.04] hover:text-[#212e45] cursor-pointer">
      <span className="flex items-center">
        <Icon name={icon} size={22} />
        {chevron && <Icon name="expand_more" size={14} />}
      </span>
      <span className="whitespace-nowrap text-[11px] leading-none">{label}</span>
    </button>
  );
}

const tools: { icon: string; label: string; chevron?: boolean; group?: 'end' }[] = [
  { icon: 'grid_view', label: 'Thumbnails', chevron: true },
  { icon: 'undo', label: 'Undo' },
  { icon: 'redo', label: 'Redo' },
  { icon: 'title', label: 'Add Text' },
  { icon: 'edit_note', label: 'Edit Text' },
  { icon: 'ink_eraser', label: 'Eraser' },
  { icon: 'ink_highlighter', label: 'Highlights', chevron: true },
  { icon: 'stylus', label: 'Pencil' },
  { icon: 'image', label: 'Image', chevron: true },
  { icon: 'shapes', label: 'Shapes', chevron: true },
  { icon: 'close', label: 'Cross' },
  { icon: 'check', label: 'Check' },
  { icon: 'gesture', label: 'Sign' },
  { icon: 'link', label: 'Links' },
  { icon: 'auto_awesome', label: 'More Tools', chevron: true },
  { icon: 'description', label: 'Page Layout', group: 'end' },
  { icon: 'file_copy', label: 'Manage Pages', group: 'end' },
];

export function EditorToolbar({ fileName, onDone, onDownload }: { fileName: string; onDone: () => void; onDownload: () => void }) {
  const [ocr, setOcr] = useState(true);

  return (
    <div className="shrink-0 border-b border-black/[0.08] bg-white">
      {/* top bar */}
      <div className="flex h-[68px] items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Logo className="h-[26px] w-auto" />
          <div className="flex items-center gap-2 text-[16px] font-medium text-[#212e45]">
            <span className="max-w-[240px] truncate">{fileName}</span>
            <Icon name="edit" size={18} style={{ color: '#4c5e7f' }} />
          </div>
        </div>
        <div className="flex items-center gap-6">
          {[
            { icon: 'search', label: 'Search' },
            { icon: 'print', label: 'Print' },
            { icon: 'download', label: 'Download', onClick: onDownload },
          ].map((a) => (
            <button
              key={a.label}
              onClick={a.onClick}
              className="flex flex-col items-center gap-0.5 text-[#212e45] hover:text-[#3758f9] cursor-pointer"
            >
              <Icon name={a.icon} size={22} />
              <span className="text-[11px] leading-none">{a.label}</span>
            </button>
          ))}
          <button
            onClick={onDone}
            className="h-11 rounded-[4px] bg-[#3758f9] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#2b46c7] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>

      {/* tool row */}
      <div className="file-scroll flex items-center gap-1 overflow-x-auto border-t border-black/[0.06] px-4 py-2">
        {tools
          .filter((t) => t.group !== 'end')
          .map((t, i) => (
            <div key={t.label} className="flex items-center">
              {i === 3 && <span className="mx-1 h-8 w-px bg-black/[0.08]" />}
              <ToolButton {...t} />
            </div>
          ))}
        <span className="min-w-6 flex-1" />
        {tools
          .filter((t) => t.group === 'end')
          .map((t) => (
            <ToolButton key={t.label} {...t} />
          ))}
      </div>

      {/* OCR banner */}
      {ocr && (
        <div className="flex items-center gap-3 bg-[#e7f7ef] px-6 py-2.5">
          <Icon name="document_scanner" size={20} style={{ color: '#13a06e' }} />
          <span className="flex-1 text-[14px] text-[#1f3d30]">
            Your document contains unrecognized text. Would you like to apply OCR to make it editable?
          </span>
          <button className="rounded-[4px] bg-[#212e45] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-black cursor-pointer">
            Make editable
          </button>
          <button onClick={() => setOcr(false)} aria-label="Dismiss" className="text-[#4c5e7f] hover:text-[#212e45] cursor-pointer">
            <Icon name="close" size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
