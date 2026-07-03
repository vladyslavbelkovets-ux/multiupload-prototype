import { Header } from './landing/Header';
import { HeroLeft } from './landing/HeroLeft';
import { Backdrop } from './landing/Backdrop';
import { UploadCard } from './upload/UploadCard';
import { ProgressModal } from './upload/ProgressModal';
import { FakeFinder } from './upload/FakeFinder';
import { AddUrlModal } from './upload/AddUrlModal';
import { DownloadModal } from './upload/DownloadModal';
import { EditorScreen } from './editor/EditorScreen';
import { Toaster } from './components/Toast';
import { useUpload } from './upload/useUpload';
import { fileNameFromUrl } from './upload/types';

export default function App() {
  const upload = useUpload();

  if (upload.flow === 'editor') {
    const first = upload.files[0]?.name ?? 'converted_files';
    const archiveName = first.replace(/\.[a-z0-9]+$/i, '');
    return (
      <>
        <Toaster />
        <EditorScreen files={upload.files} mode={upload.mode} onDone={upload.backToList} onDownload={upload.openDownload} />
        <DownloadModal open={upload.downloadOpen} defaultName={archiveName} onClose={upload.closeDownload} />
      </>
    );
  }

  const uploadingLabel =
    upload.files.length > 1 ? 'Your files are uploading' : 'Your file is uploading';

  return (
    <div className="min-h-screen bg-white">
      <Toaster />

      {/* Hero section */}
      <section className="hero-bg pb-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="px-4">
            <Header />
          </div>
          <div className="flex flex-col items-center gap-10 px-5 pt-8 min-[1180px]:flex-row min-[1180px]:items-start min-[1180px]:gap-12 min-[1180px]:px-6 min-[1180px]:pt-9 min-[1440px]:gap-16 min-[1440px]:px-[88px]">
            <HeroLeft />
            <div className="flex w-full justify-center min-[1180px]:w-[620px] min-[1180px]:shrink-0 min-[1180px]:justify-end">
              <UploadCard upload={upload} />
            </div>
          </div>
        </div>
      </section>

      <Backdrop />

      {upload.flow === 'processing' && (
        <ProgressModal label={uploadingLabel} onComplete={upload.openEditor} />
      )}

      <FakeFinder
        open={upload.finderOpen}
        onClose={upload.closeFinder}
        onConfirm={(files) => {
          upload.addFiles(files);
          upload.closeFinder();
        }}
      />

      <AddUrlModal
        open={upload.urlModalOpen}
        onClose={upload.closeUrlModal}
        onConfirm={(url) => {
          upload.addFiles([{ name: fileNameFromUrl(url), size: 480 * 1024 }]);
          upload.closeUrlModal();
        }}
      />
    </div>
  );
}
