import { DocPage } from './DocPage';
import type { EditorPage, FileGroup } from './pages';

const PAGE_SHADOW = '0 2px 6px 2px rgba(0,0,0,0.04), 0 8px 12px rgba(0,0,0,0.08)';

export function ThumbnailSidebar({
  pages,
  groups,
  active,
  onSelect,
}: {
  pages: EditorPage[];
  groups: FileGroup[];
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <aside className="file-scroll w-[200px] shrink-0 overflow-y-auto border-r border-black/[0.08] bg-[#f4f6fb] py-6">
      <div className="flex flex-col gap-7">
        {groups.map((group) => (
          <div key={group.fileId} className="flex flex-col gap-5">
            {/* file label — the only grouping cue (no box, no colour) */}
            <p
              className="truncate px-4 text-center text-[14px] leading-[18px] text-[#4c5e7f]"
              title={group.fileName}
            >
              {group.fileName}
            </p>

            {group.pageIndexes.map((gi) => {
              const page = pages[gi];
              const isActive = gi === active;
              return (
                <button key={gi} onClick={() => onSelect(gi)} className="flex flex-col items-center gap-2" aria-current={isActive}>
                  <span
                    className="block overflow-hidden rounded-[4px] transition-shadow"
                    style={{ boxShadow: isActive ? `0 0 0 4px #3758f9, ${PAGE_SHADOW}` : PAGE_SHADOW }}
                  >
                    <span className="pointer-events-none block h-[162px] w-[120px] overflow-hidden bg-white">
                      <span className="block origin-top-left" style={{ transform: 'scale(0.16667)' }}>
                        <DocPage width={720} pageInFile={page.pageInFile} />
                      </span>
                    </span>
                  </span>
                  <span
                    className="flex h-[26px] min-w-[48px] items-center justify-center rounded-[4px] px-2.5 text-[14px] font-bold tabular-nums text-white transition-colors"
                    style={{ background: isActive ? '#3758f9' : '#6d7580' }}
                  >
                    {gi + 1}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}
