import { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { EditorToolbar } from './EditorToolbar';
import { ThumbnailSidebar } from './ThumbnailSidebar';
import { DocPage } from './DocPage';
import { buildPages } from './pages';
import type { OutputMode, UploadFile } from '../upload/types';

export function EditorScreen({
  files,
  mode,
  onDone,
  onDownload,
}: {
  files: UploadFile[];
  mode: OutputMode;
  onDone: () => void;
  onDownload: () => void;
}) {
  const { pages, groups } = useMemo(() => buildPages(files), [files]);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(1);

  const fileName =
    mode === 'merge' ? 'merged_document.pdf' : (files[0]?.name ?? 'document.pdf');
  const activePage = pages[active];

  const go = (delta: number) => setActive((a) => Math.max(0, Math.min(pages.length - 1, a + delta)));

  return (
    <div className="flex h-screen w-full flex-col bg-white">
      <EditorToolbar fileName={fileName} onDone={onDone} onDownload={onDownload} />

      <div className="flex min-h-0 flex-1">
        <ThumbnailSidebar pages={pages} groups={groups} active={active} onSelect={setActive} />

        {/* canvas */}
        <div className="relative min-w-0 flex-1 overflow-auto bg-[#e9edf3]">
          <div className="flex min-h-full justify-center px-8 py-10">
            <div style={{ height: 720 * 1.294 * zoom }}>
              <div className="origin-top" style={{ transform: `scale(${zoom})` }}>
                {activePage && <DocPage width={720} pageInFile={activePage.pageInFile} />}
              </div>
            </div>
          </div>

          {/* floating pager + zoom */}
          <div className="pointer-events-none sticky bottom-6 flex justify-center">
            <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#212e45] px-2 py-1.5 text-white shadow-[0_10px_30px_rgba(33,46,69,0.35)]">
              <button
                onClick={() => go(-1)}
                disabled={active === 0}
                className="flex h-9 items-center gap-1 rounded-full px-3 text-[14px] hover:bg-white/10 disabled:opacity-40 cursor-pointer"
              >
                Page <Icon name="expand_less" size={18} />
              </button>
              <span className="px-1 text-[14px] tabular-nums">
                {active + 1}/{pages.length}
              </span>
              <button
                onClick={() => go(1)}
                disabled={active === pages.length - 1}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 disabled:opacity-40 cursor-pointer"
              >
                <Icon name="expand_more" size={18} />
              </button>
              <span className="mx-1 h-6 w-px bg-white/20" />
              <button
                onClick={() => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)))}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                aria-label="Zoom in"
              >
                <Icon name="zoom_in" size={20} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                aria-label="Zoom out"
              >
                <Icon name="zoom_out" size={20} />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer" aria-label="Pan">
                <Icon name="pan_tool" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
