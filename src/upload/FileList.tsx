import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { SourceMenu } from './SourceMenu';
import { FileRow } from './FileRow';
import { ModeSelector } from './ModeSelector';
import { MAX_FILES, type OutputMode, type UploadFile } from './types';

export function FileList({
  files,
  mode,
  onModeChange,
  onOpenFinder,
  onOpenUrlModal,
  onRemove,
  onReorder,
  onSubmit,
}: {
  files: UploadFile[];
  mode: OutputMode;
  onModeChange: (m: OutputMode) => void;
  onOpenFinder: () => void;
  onOpenUrlModal: () => void;
  onRemove: (id: string) => void;
  onReorder: (from: number, to: number) => void;
  onSubmit: () => void;
}) {
  const multiple = files.length >= 2;
  const ctaLabel = !multiple ? 'Convert file' : mode === 'merge' ? 'Merge & Convert' : 'Convert files separately';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuAnchorRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevCount = useRef(files.length);
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  // When new files are added, scroll the list down to reveal the latest one.
  useEffect(() => {
    if (files.length > prevCount.current) {
      const el = scrollRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
    prevCount.current = files.length;
  }, [files.length]);

  function commitDrop(to: number) {
    if (dragFrom !== null && dragFrom !== to) onReorder(dragFrom, to);
    setDragFrom(null);
    setDragOver(null);
  }

  return (
    <div className="relative h-[460px] w-full max-w-[620px] overflow-hidden rounded-[24px] bg-white shadow-[0_4px_10px_rgba(91,91,91,0.16)]">
      {/* Everything scrolls together — header, mode selector and the file list.
          Bottom padding clears the fixed Convert button so the last row can
          scroll fully into view (and pass behind the button while scrolling). */}
      <div ref={scrollRef} className="file-scroll h-full overflow-y-auto px-6 pt-6 pb-[104px]">
        {/* header */}
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-semibold leading-[22px] text-[#212e45]">
            Uploaded files: <span className="tabular-nums">{files.length}</span> of {MAX_FILES}
          </p>

          {/* Add files — borderless split button (upload + label | chevron) */}
          <div ref={menuAnchorRef} className="relative flex h-10 select-none items-center">
            <div className="flex items-center rounded-[4px]">
              <button
                onClick={onOpenFinder}
                className="flex h-10 items-center gap-2 rounded-l-[4px] pl-2 pr-2 text-[#212e45] transition-colors hover:bg-black/[0.04] cursor-pointer"
              >
                <Icon name="upload" size={24} />
                <span className="text-[14px] font-semibold leading-[18px]">Add files</span>
              </button>
              <span className="my-2 w-px bg-[#212e45]/20" />
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Choose upload source"
                className="flex h-10 w-10 items-center justify-center rounded-r-[4px] text-[#212e45] transition-colors hover:bg-black/[0.04] cursor-pointer"
              >
                <Icon name="expand_more" size={24} className={menuOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
              </button>
            </div>
            <SourceMenu
              open={menuOpen}
              onClose={() => setMenuOpen(false)}
              onPickDevice={onOpenFinder}
              onPickUrl={onOpenUrlModal}
              anchorRef={menuAnchorRef}
              align="right"
            />
          </div>
        </div>

        {/* output mode selector (only when merging is a choice, i.e. 2+ files) */}
        {multiple && (
          <div className="pt-3.5">
            <ModeSelector mode={mode} onChange={onModeChange} />
          </div>
        )}

        {/* file list — grows with content; overflow-hidden clips row backgrounds
            to the rounded corners so they don't square off the border */}
        <div className="mt-3.5 divide-y divide-black/[0.15] overflow-hidden rounded-[8px] border border-black/[0.15]">
          {files.map((f, i) => (
            <FileRow
              key={f.id}
              file={f}
              index={i}
              sortable={multiple && mode === 'merge'}
              onRemove={onRemove}
              onDragStart={setDragFrom}
              onDragOver={setDragOver}
              onDrop={commitDrop}
              onDragEnd={() => {
                setDragFrom(null);
                setDragOver(null);
              }}
              isDragging={dragFrom === i}
              isDragOver={dragOver === i && dragFrom !== null && dragFrom !== i}
            />
          ))}
        </div>
      </div>

      {/* fixed footer — only the Convert button is pinned, with its own background */}
      <div className="absolute inset-x-0 bottom-0 bg-white px-6 pb-6 pt-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <button
          onClick={onSubmit}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-[4px] bg-[#3758f9] text-[16px] font-bold text-white transition-colors hover:bg-[#2b46c7] active:bg-[#223a9e] cursor-pointer"
        >
          {ctaLabel}
          <Icon name="arrow_forward_ios" size={18} />
        </button>
      </div>
    </div>
  );
}
