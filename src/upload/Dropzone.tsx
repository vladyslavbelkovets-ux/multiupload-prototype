import { useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { DropIllustration } from '../assets/DropIllustration';
import { SourceMenu } from './SourceMenu';

export function Dropzone({
  onFiles,
  onOpenFinder,
  onOpenUrlModal,
}: {
  onFiles: (files: FileList | File[]) => void;
  onOpenFinder: () => void;
  onOpenUrlModal: () => void;
}) {
  const [dragging, setDragging] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dragDepth = useRef(0);
  const menuAnchorRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex w-full max-w-[620px] flex-col items-center gap-4">
      {/* white card — same fixed height as the file-list card so the widget
          doesn't resize/jump when a file is uploaded */}
      <div
        className="h-[460px] w-full rounded-[24px] bg-white p-3 shadow-[0_4px_10px_rgba(91,91,91,0.16)] sm:p-5"
        onDragEnter={(e) => {
          e.preventDefault();
          dragDepth.current++;
          setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          e.preventDefault();
          dragDepth.current--;
          if (dragDepth.current <= 0) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          dragDepth.current = 0;
          setDragging(false);
          if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files);
        }}
      >
        {/* dashed inner dropzone */}
        <div
          className={`flex h-full flex-col items-center justify-center gap-2.5 rounded-[16px] border-2 border-dashed px-4 text-center transition-colors duration-150 sm:px-10 ${
            dragging ? 'border-[#3758f9] bg-[#3758f9]/[0.05]' : 'border-[#3758f9]'
          }`}
          style={{ borderStyle: 'dashed' }}
        >
          <DropIllustration className="pointer-events-none" />

          <div className="flex flex-col items-center gap-2 pb-2">
            <p className="text-[20px] font-medium leading-6 text-[#212e45]">
              {dragging ? 'Drop to upload' : 'Drop files here to start'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[14px] leading-[18px] text-[#4c5e7f]">
              <span>Up to 20 files</span>
              <span className="font-bold opacity-50">·</span>
              <span>Up to 100mb each</span>
              <span className="font-bold opacity-50">·</span>
              <span>PDF, JPG, PNG</span>
            </div>
          </div>

          {/* split "Upload files" button */}
          <div ref={menuAnchorRef} className="relative flex h-14 select-none overflow-visible rounded-[4px]">
            <div className="flex overflow-hidden rounded-[4px]">
              <button
                onClick={onOpenFinder}
                className="flex h-14 items-center gap-2 bg-[#3758f9] pl-6 pr-6 text-white transition-colors hover:bg-[#2b46c7] active:bg-[#223a9e] cursor-pointer"
              >
                <Icon name="upload" size={24} />
                <span className="text-[16px] font-bold leading-[22px]">Upload files</span>
              </button>
              <span className="my-4 w-px bg-white/40" />
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Choose upload source"
                className="flex h-14 w-14 items-center justify-center bg-[#3758f9] text-white transition-colors hover:bg-[#2b46c7] active:bg-[#223a9e] cursor-pointer"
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
      </div>
    </div>
  );
}
