import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { showToast } from '../components/Toast';
import pdfIcon from '../assets/formats/file-type-pdf.svg';
import excelIcon from '../assets/formats/file-type-exel.svg';
import imgIcon from '../assets/formats/file-type-img.svg';
import wordIcon from '../assets/formats/file-type-word.svg';
import pptxIcon from '../assets/formats/file-type-pptx.svg';

// Ported from tbp-fe-main `components/modals/chooseFormatModal` — same layout
// (485px card, responsive to full-width ≤760px, format items shrink ≤390px).
type Format = 'pdf' | 'excel' | 'png' | 'jpg' | 'word' | 'pptx';

const FORMATS: { key: Format; label: string; icon: string }[] = [
  { key: 'pdf', label: 'PDF', icon: pdfIcon },
  { key: 'excel', label: 'Excel', icon: excelIcon },
  { key: 'png', label: 'PNG', icon: imgIcon },
  { key: 'jpg', label: 'JPG', icon: imgIcon },
  { key: 'word', label: 'Word', icon: wordIcon },
  { key: 'pptx', label: 'PPTX', icon: pptxIcon },
];

export function DownloadModal({
  open,
  defaultName,
  onClose,
}: {
  open: boolean;
  defaultName: string;
  onClose: () => void;
}) {
  const [format, setFormat] = useState<Format>('word'); // Word preselected
  const [name, setName] = useState(defaultName);

  useEffect(() => {
    if (open) {
      setFormat('word');
      setName(defaultName);
    }
  }, [open, defaultName]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const proceed = () => {
    if (!name) return;
    showToast(`Proceeding to checkout — ${name}…`, 'success');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center overflow-y-auto bg-[#212e45]/25 p-4 backdrop-blur-[1px]"
      onMouseDown={onClose}
    >
      <div
        className="anim-in relative my-auto flex max-h-[calc(100dvh-2rem)] w-[485px] max-w-full flex-col items-center overflow-y-auto rounded-[20px] bg-white px-5 pb-5 pt-11 shadow-[0_5px_12px_rgba(0,0,0,0.1)] sm:min-h-[544px]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#4c5e7f] transition-colors hover:bg-black/[0.05] cursor-pointer"
        >
          <Icon name="close" size={24} />
        </button>

        <h2 className="mb-[15px] text-center text-[26px] font-bold leading-8 text-[#111928]">Great job!</h2>
        <p className="text-center text-[18px] leading-[1.3] text-[#616161]">Choose a file format to download your file.</p>

        {/* format grid — 2 columns, items shrink to fit narrow screens */}
        <div className="my-[25px] grid w-full grid-cols-2 gap-[15px]">
          {FORMATS.map((f) => {
            const selected = format === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setFormat(f.key)}
                aria-pressed={selected}
                className={`flex w-full items-center justify-between rounded-[5px] border px-4 py-2.5 text-left transition-colors cursor-pointer max-[390px]:px-2.5 ${
                  selected ? 'border-[#3758f9] bg-[#ebeeff]' : 'border-[#ebeeff] bg-white hover:border-[#3758f9]/40'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                    selected ? 'bg-[#3758f9]' : 'border-2 border-[#cbd7e6] bg-white'
                  }`}
                >
                  {selected && <Icon name="check" size={14} weight={600} style={{ color: '#fff' }} />}
                </span>
                <span className="text-[18px] font-bold text-[#212e45] max-[390px]:text-[16px]">{f.label}</span>
                <img src={f.icon} alt="" className="h-9 w-9 shrink-0 max-[390px]:h-7 max-[390px]:w-7" />
              </button>
            );
          })}
        </div>

        {/* file name */}
        <div className="w-full px-2.5">
          <label htmlFor="file-name" className="mb-1.5 block text-[14px] font-medium text-[#616161]">
            File name
          </label>
          <input
            id="file-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 w-full rounded-[8px] border border-[#e2e7f1] px-3.5 text-[16px] font-medium text-[#212e45] outline-none transition-colors focus:border-[#3758f9]"
          />
        </div>

        {/* buttons */}
        <div className="mt-[25px] flex w-full justify-between gap-[15px]">
          <button
            onClick={onClose}
            className="h-12 w-[40%] rounded-[6px] border border-[#e2e7f1] text-[16px] font-bold text-[#4c5e7f] transition-colors hover:bg-black/[0.03] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={proceed}
            disabled={!name}
            className="flex h-12 w-[60%] items-center justify-center rounded-[6px] bg-[#3758f9] px-2 text-center text-[16px] font-bold leading-tight text-white transition-colors hover:bg-[#2b46c7] active:bg-[#223a9e] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}
