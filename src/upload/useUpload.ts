import { useEffect, useReducer, useState } from 'react';
import { showToast } from '../components/Toast';
import {
  ACCEPTED,
  extOf,
  formatSize,
  MAX_FILES,
  MAX_SIZE,
  pageCountFor,
  type FlowState,
  type OutputMode,
  type UploadFile,
  type VirtualFile,
} from './types';

interface State {
  flow: FlowState;
  files: UploadFile[];
  mode: OutputMode;
}

type Action =
  | { type: 'ADD'; files: UploadFile[] }
  | { type: 'REMOVE'; id: string }
  | { type: 'REORDER'; from: number; to: number }
  | { type: 'SET_MODE'; mode: OutputMode }
  | { type: 'TICK' }
  | { type: 'PROCESS' }
  | { type: 'OPEN_EDITOR' }
  | { type: 'BACK_TO_LIST' }
  | { type: 'RESET' };

const initialState: State = { flow: 'idle', files: [], mode: 'separate' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return { ...state, flow: 'list', files: [...state.files, ...action.files] };
    case 'REMOVE': {
      const files = state.files.filter((f) => f.id !== action.id);
      return { ...state, files, flow: files.length === 0 ? 'idle' : state.flow };
    }
    case 'REORDER': {
      const files = [...state.files];
      const [moved] = files.splice(action.from, 1);
      files.splice(action.to, 0, moved);
      return { ...state, files };
    }
    case 'SET_MODE':
      return { ...state, mode: action.mode };
    case 'TICK': {
      let changed = false;
      const files = state.files.map((f) => {
        if (f.status !== 'uploading') return f;
        changed = true;
        const progress = Math.min(100, f.progress + f.speed);
        return { ...f, progress, status: progress >= 100 ? ('done' as const) : f.status };
      });
      return changed ? { ...state, files } : state;
    }
    case 'PROCESS':
      return { ...state, flow: 'processing' };
    case 'OPEN_EDITOR':
      return { ...state, flow: 'editor' };
    case 'BACK_TO_LIST':
      return { ...state, flow: 'list' };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

let idSeq = 0;

export function useUpload() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [finderOpen, setFinderOpen] = useState(false);
  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  // Advances each row's simulated per-file upload progress.
  useEffect(() => {
    const t = setInterval(() => dispatch({ type: 'TICK' }), 90);
    return () => clearInterval(t);
  }, []);

  // Files appear in the list immediately, each animating its own progress
  // bar for a moment before settling into the "done" row.
  // Accepts real dropped files OR virtual files chosen in the fake finder.
  function addFiles(list: FileList | File[] | VirtualFile[]) {
    const incoming = Array.from(list as ArrayLike<File | VirtualFile>);
    if (incoming.length === 0) return;

    const slotsLeft = MAX_FILES - state.files.length;
    if (slotsLeft <= 0) {
      showToast(`You can upload up to ${MAX_FILES} files.`, 'error');
      return;
    }

    const accepted: UploadFile[] = [];
    let rejectedType = 0;
    let rejectedSize = 0;
    let overflow = 0;

    for (const file of incoming) {
      const isReal = typeof File !== 'undefined' && file instanceof File;
      const ext = extOf(file.name);
      if (!ACCEPTED.includes(ext)) {
        rejectedType++;
        continue;
      }
      if (file.size > MAX_SIZE) {
        rejectedSize++;
        continue;
      }
      if (accepted.length >= slotsLeft) {
        overflow++;
        continue;
      }
      const isImage = ext === 'jpg' || ext === 'jpeg' || ext === 'png';
      const normExt = ext === 'jpeg' ? 'jpg' : ext;
      const virtualPages = !isReal ? (file as VirtualFile).pages : undefined;
      accepted.push({
        id: `f${++idSeq}`,
        name: file.name,
        size: file.size,
        ext: normExt,
        pages: virtualPages ?? pageCountFor(normExt, file.size),
        previewUrl: isReal && isImage ? URL.createObjectURL(file as File) : undefined,
        status: 'uploading',
        progress: 0,
        speed: 6 + Math.floor(Math.random() * 10),
      });
    }

    if (rejectedType) showToast(`${rejectedType} file(s) skipped — only PDF, JPG, PNG.`, 'error');
    if (rejectedSize) showToast(`${rejectedSize} file(s) skipped — over ${formatSize(MAX_SIZE)}.`, 'error');
    if (overflow) showToast(`${overflow} file(s) skipped — limit is ${MAX_FILES} files.`, 'error');

    if (accepted.length) dispatch({ type: 'ADD', files: accepted });
  }

  function removeFile(id: string) {
    const f = state.files.find((x) => x.id === id);
    if (f?.previewUrl) URL.revokeObjectURL(f.previewUrl);
    dispatch({ type: 'REMOVE', id });
  }

  function reorder(from: number, to: number) {
    if (from === to) return;
    dispatch({ type: 'REORDER', from, to });
  }

  function setMode(mode: OutputMode) {
    dispatch({ type: 'SET_MODE', mode });
  }

  const submit = () => dispatch({ type: 'PROCESS' }); // CTA → show progress modal
  // progress done → editor, with the "choose format" download modal auto-opened over it
  const openEditor = () => {
    dispatch({ type: 'OPEN_EDITOR' });
    setDownloadOpen(true);
  };
  const backToList = () => {
    setDownloadOpen(false);
    dispatch({ type: 'BACK_TO_LIST' });
  };

  const openFinder = () => setFinderOpen(true);
  const closeFinder = () => setFinderOpen(false);
  const openUrlModal = () => setUrlModalOpen(true);
  const closeUrlModal = () => setUrlModalOpen(false);
  const openDownload = () => setDownloadOpen(true);
  const closeDownload = () => setDownloadOpen(false);

  function reset() {
    state.files.forEach((f) => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
    setDownloadOpen(false);
    dispatch({ type: 'RESET' });
  }

  return {
    ...state,
    finderOpen,
    urlModalOpen,
    downloadOpen,
    addFiles,
    removeFile,
    reorder,
    setMode,
    submit,
    openEditor,
    backToList,
    reset,
    openFinder,
    closeFinder,
    openUrlModal,
    closeUrlModal,
    openDownload,
    closeDownload,
  };
}
