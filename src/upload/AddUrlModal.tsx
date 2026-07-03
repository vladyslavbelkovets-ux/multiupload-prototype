import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';

export function AddUrlModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: (url: string) => void;
}) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (open) setUrl('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const canSubmit = url.trim().length > 0;
  const submit = () => {
    if (!canSubmit) return;
    onConfirm(url.trim());
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#212e45]/25 p-4 backdrop-blur-[1px]"
      onMouseDown={onClose}
    >
      <div
        className="anim-in relative w-[480px] max-w-full rounded-[16px] bg-white px-10 pb-8 pt-9 shadow-[0_20px_32px_rgba(0,0,0,0.16),0_0_12px_rgba(0,0,0,0.08)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full text-[#212e45] transition-colors hover:bg-black/[0.05] cursor-pointer"
        >
          <Icon name="close" size={24} />
        </button>

        <h2 className="pr-8 text-[19px] font-bold leading-6 text-[#212e45]">Add file from URL</h2>

        <div className="mt-6">
          <label htmlFor="file-url" className="text-[16px] text-[#212e45]">
            File URL
          </label>
          <input
            id="file-url"
            type="url"
            inputMode="url"
            autoFocus
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="https://example.com/document.pdf"
            className="mt-2 h-14 w-full rounded-[6px] border border-[#dfe4ea] px-3 text-[16px] text-[#212e45] outline-none transition-colors placeholder:text-[#8a97ab] focus:border-[#3758f9]"
          />
          <p className="mt-2 text-[14px] leading-4 text-[#4c5e7f]">Paste a direct link to a PDF, JPG, or PNG</p>
        </div>

        <button
          onClick={submit}
          disabled={!canSubmit}
          className="mt-8 flex h-12 w-full items-center justify-center rounded-[4px] bg-[#3758f9] text-[14px] font-semibold text-white transition-colors hover:bg-[#2b46c7] active:bg-[#223a9e] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          Add file
        </button>
      </div>
    </div>
  );
}
