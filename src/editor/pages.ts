import type { UploadFile } from '../upload/types';

export interface EditorPage {
  fileId: string;
  fileName: string;
  color: string;
  pageInFile: number; // 1-based within the file
  globalIndex: number; // 0-based across the whole document
}

export interface FileGroup {
  fileId: string;
  fileName: string;
  color: string;
  pageIndexes: number[]; // global indexes belonging to this file
}

// Distinct accent per file so it's obvious which pages belong to which file.
const ACCENTS = ['#3758f9', '#13c296', '#7c5cff', '#f2994a', '#eb5757', '#2f9cf4', '#e0459b', '#f2c94c'];

export function buildPages(files: UploadFile[]): { pages: EditorPage[]; groups: FileGroup[] } {
  const pages: EditorPage[] = [];
  const groups: FileGroup[] = [];
  let g = 0;

  files.forEach((file, fi) => {
    const color = ACCENTS[fi % ACCENTS.length];
    const pageIndexes: number[] = [];
    for (let p = 0; p < file.pages; p++) {
      pages.push({ fileId: file.id, fileName: file.name, color, pageInFile: p + 1, globalIndex: g });
      pageIndexes.push(g);
      g++;
    }
    groups.push({ fileId: file.id, fileName: file.name, color, pageIndexes });
  });

  return { pages, groups };
}
