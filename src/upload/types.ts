export type FlowState = 'idle' | 'list' | 'processing' | 'editor';
export type OutputMode = 'merge' | 'separate';

export interface UploadFile {
  id: string;
  name: string;
  size: number; // bytes
  ext: string; // pdf | jpg | png | ...
  pages: number; // pages this file contributes in the editor
  previewUrl?: string; // object URL for images
  status: 'uploading' | 'done';
  progress: number; // 0..100, only meaningful while status === 'uploading'
  speed: number; // % progress added per tick
}

// A file offered by the fake finder (no real bytes) — used for usability testing.
export interface VirtualFile {
  name: string;
  size: number; // bytes
  pages?: number;
}

export const MAX_FILES = 20;
export const MAX_SIZE = 100 * 1024 * 1024; // 100 MB
export const ACCEPTED = ['pdf', 'jpg', 'jpeg', 'png'];
export const ACCEPT_ATTR = '.pdf,.jpg,.jpeg,.png';

export function extOf(name: string): string {
  const m = name.toLowerCase().match(/\.([a-z0-9]+)$/);
  return m ? m[1] : '';
}

export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  const mb = bytes / (1024 * 1024);
  return `${mb >= 10 ? Math.round(mb) : mb.toFixed(1)} MB`;
}

// Fake page count so each file contributes a distinct group in the editor.
export function pageCountFor(ext: string, size: number): number {
  if (ext === 'jpg' || ext === 'jpeg' || ext === 'png') return 1;
  return Math.max(1, Math.min(4, Math.round(size / (14 * 1024))));
}

// Derives a display filename from a pasted URL (falls back if unparsable).
export function fileNameFromUrl(url: string): string {
  const tryParse = (u: string) => {
    try {
      return new URL(u);
    } catch {
      return null;
    }
  };
  const parsed = tryParse(url) ?? tryParse(`https://${url}`);
  const last = parsed?.pathname.split('/').filter(Boolean).pop();
  return last ? decodeURIComponent(last) : 'document.pdf';
}
