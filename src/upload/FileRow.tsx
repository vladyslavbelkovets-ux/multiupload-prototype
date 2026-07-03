import { Icon } from '../components/Icon';
import { formatSize, type UploadFile } from './types';

const badgeColor: Record<string, string> = {
  pdf: '#F23030',
  jpg: '#13C296',
  jpeg: '#13C296',
  png: '#3758F9',
};

function Thumb({ file }: { file: UploadFile }) {
  if (file.previewUrl) {
    return (
      <div className="h-[54px] w-10 shrink-0 overflow-hidden rounded-[3px] border border-black/10 bg-[#f4f6fb]">
        <img src={file.previewUrl} alt="" className="h-full w-full object-cover" />
      </div>
    );
  }
  const color = badgeColor[file.ext] ?? '#94a3b8';
  return (
    <div className="relative h-[54px] w-10 shrink-0 overflow-hidden rounded-[3px] border border-black/10 bg-white">
      <div className="flex h-full w-full flex-col gap-[3px] px-[5px] pt-[7px]">
        {[10, 8, 9, 7, 6].map((w, i) => (
          <span key={i} className="block h-[2px] rounded-full bg-black/10" style={{ width: `${w * 2.6}px` }} />
        ))}
      </div>
      <span
        className="absolute bottom-0 left-0 right-0 py-[2px] text-center text-[7px] font-bold uppercase leading-none text-white"
        style={{ background: color }}
      >
        {file.ext}
      </span>
    </div>
  );
}

export function FileRow({
  file,
  index,
  sortable,
  onRemove,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
  isDragOver,
}: {
  file: UploadFile;
  index: number;
  sortable: boolean;
  onRemove: (id: string) => void;
  onDragStart: (i: number) => void;
  onDragOver: (i: number) => void;
  onDrop: (i: number) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  isDragOver: boolean;
}) {
  return (
    <div
      draggable={sortable}
      onDragStart={() => sortable && onDragStart(index)}
      onDragOver={(e) => {
        if (!sortable) return;
        e.preventDefault();
        onDragOver(index);
      }}
      onDrop={(e) => {
        if (!sortable) return;
        e.preventDefault();
        onDrop(index);
      }}
      onDragEnd={onDragEnd}
      className={`flex h-[78px] items-center gap-1 px-2 transition-[background,opacity] ${
        isDragging ? 'opacity-40' : ''
      } ${isDragOver ? 'bg-[#3758f9]/[0.06]' : 'bg-white'}`}
    >
      {/* left: handle + thumb + name + size */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {sortable && (
          <button
            className="flex h-8 w-8 shrink-0 cursor-grab items-center justify-center rounded-[2px] text-[#4c5e7f] hover:bg-black/[0.04] active:cursor-grabbing"
            aria-label="Reorder"
            tabIndex={-1}
          >
            <Icon name="drag_indicator" size={20} />
          </button>
        )}

        <Thumb file={file} />

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
          <p className="truncate text-[15px] leading-5 text-[#212e45]" title={file.name}>
            {file.name}
          </p>
          {file.status === 'uploading' ? (
            <div className="h-1 w-full max-w-[400px] overflow-hidden rounded-full bg-[#3758f9]/[0.15]">
              <div
                className="h-full rounded-full bg-[#3758f9] transition-[width] duration-100 ease-linear"
                style={{ width: `${file.progress}%` }}
              />
            </div>
          ) : (
            <span className="text-[14px] leading-[18px] text-[#4c5e7f]">{formatSize(file.size)}</span>
          )}
        </div>
      </div>

      {/* right: delete only */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          title="Delete"
          aria-label="Delete"
          onClick={() => onRemove(file.id)}
          className="flex h-10 w-10 items-center justify-center rounded-[4px] text-[#4c5e7f] transition-colors hover:bg-black/[0.05] hover:text-[#212e45] cursor-pointer"
        >
          <Icon name="delete" size={22} />
        </button>
      </div>
    </div>
  );
}
