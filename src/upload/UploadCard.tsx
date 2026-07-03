import { Dropzone } from './Dropzone';
import { FileList } from './FileList';
import type { useUpload } from './useUpload';

export function UploadCard({ upload }: { upload: ReturnType<typeof useUpload> }) {
  const { flow, files, mode, addFiles, removeFile, reorder, setMode, submit, openFinder, openUrlModal } = upload;

  // 'processing' keeps the list visible behind the progress modal.
  const showList = flow === 'list' || flow === 'processing';

  return (
    <div key={flow === 'processing' ? 'list' : flow} className="anim-in flex w-full justify-center">
      {flow === 'idle' && <Dropzone onFiles={addFiles} onOpenFinder={openFinder} onOpenUrlModal={openUrlModal} />}
      {showList && (
        <FileList
          files={files}
          mode={mode}
          onModeChange={setMode}
          onOpenFinder={openFinder}
          onOpenUrlModal={openUrlModal}
          onRemove={removeFile}
          onReorder={reorder}
          onSubmit={submit}
        />
      )}
    </div>
  );
}
