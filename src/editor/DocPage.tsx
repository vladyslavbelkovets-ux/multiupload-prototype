// A neutral placeholder "document" page (represents an uploaded PDF page in the
// editor). Rendered at A4-ish 1:1.294 ratio; scale it via a wrapper.
export function DocPage({ width = 720, pageInFile = 1 }: { width?: number; pageInFile?: number }) {
  const scale = width / 720;
  return (
    <div
      className="relative bg-white text-[#1f2733] shadow-sm"
      style={{ width, height: width * 1.294, padding: 56 * scale }}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 720 - 112 }}>
        <h2 className="text-center text-[26px] font-bold tracking-wide text-black">DOCUMENT {pageInFile}</h2>
        <div className="mt-10 flex flex-col gap-6">
          {['Field one', 'Field two', 'Field three'].map((f) => (
            <div key={f} className="flex items-end gap-3">
              <span className="text-[15px] font-medium">{f}:</span>
              <span className="h-px flex-1 translate-y-[-4px] bg-black/30" />
            </div>
          ))}
        </div>

        <p className="mt-8 text-[14px] font-semibold">Summary</p>
        <div className="mt-3 flex flex-col gap-2">
          {[100, 96, 98, 92, 88, 70].map((w, i) => (
            <span key={i} className="block h-[7px] rounded-full bg-black/[0.08]" style={{ width: `${w}%` }} />
          ))}
        </div>

        <p className="mt-8 text-[14px] font-semibold">Checklist</p>
        <div className="mt-3 flex flex-col gap-3">
          {['Option A', 'Option B', 'Option C', 'Option D'].map((o) => (
            <div key={o} className="flex items-center gap-3 text-[14px]">
              <span className="inline-block h-4 w-4 rounded-[2px] border-2 border-black/40" />
              {o}
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-end gap-3">
          <span className="text-[15px] font-medium">Signature</span>
          <span className="h-px w-[240px] translate-y-[-4px] bg-black/30" />
          <span className="text-[15px] font-medium">Date</span>
          <span className="h-px w-[120px] translate-y-[-4px] bg-black/30" />
        </div>
      </div>
    </div>
  );
}
