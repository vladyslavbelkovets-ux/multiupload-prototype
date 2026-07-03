import { useEffect, useRef, useState } from 'react';

function FileDownloadIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M15 8.5h17.5L44 20v27.5A2.5 2.5 0 0 1 41.5 50h-26.5A2.5 2.5 0 0 1 12.5 47.5v-36.5A2.5 2.5 0 0 1 15 8.5Z"
        stroke="#3758f9"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="white"
      />
      <path d="M32 8.5V20h11.5" stroke="#3758f9" strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 25v13" stroke="#3758f9" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M22.5 33 28 38.5 33.5 33" stroke="#3758f9" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProgressModal({ label, onComplete }: { label: string; onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 3 + Math.round(Math.random() * 6));
        if (next >= 100 && !doneRef.current) {
          doneRef.current = true;
          setTimeout(onComplete, 320);
        }
        return next;
      });
    }, 90);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#212e45]/25 backdrop-blur-[1px]">
      <div className="anim-in flex w-[560px] max-w-[90vw] flex-col items-center gap-8 rounded-[24px] bg-white px-16 py-14 shadow-[0_24px_60px_rgba(33,46,69,0.22)]">
        <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-white shadow-[0_8px_30px_rgba(55,88,249,0.16)]">
          <FileDownloadIcon />
        </div>

        <p className="text-[22px] font-bold text-[#212e45]">
          {label} <span className="text-[#3758f9]">{progress}%</span>
        </p>

        <div className="h-3 w-full overflow-hidden rounded-full bg-[#eceef3]">
          <div
            className="h-full rounded-full bg-[#3758f9] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
