// Lightweight static continuation of the landing page so the interactive hero
// sits in real context. Not part of the interactive flow (see project scope).
export function Backdrop() {
  return (
    <section className="bg-white px-5 py-16 sm:px-10 min-[1180px]:px-[88px] min-[1180px]:py-24">
      <div className="mx-auto flex max-w-[1264px] flex-col items-center gap-4 text-center">
        <h2 className="text-[28px] font-bold leading-9 text-[#212e45] sm:text-[36px] min-[1180px]:text-[40px] min-[1180px]:leading-[48px]">
          TheBestPDF at a glance
        </h2>
        <p className="max-w-[560px] text-[16px] leading-7 text-[#4c5e7f] sm:text-[18px]">
          Everything you need to know about our platform — convert, edit, sign and compress documents without leaving
          your browser.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1264px] grid-cols-1 gap-6 sm:grid-cols-2 min-[1180px]:mt-14 min-[1180px]:grid-cols-3">
        {[
          { t: 'Convert anything', d: 'Turn PDFs into Word, Excel, images and back — with layout kept intact.' },
          { t: 'Edit in the browser', d: 'Add text, annotate, reorder and merge pages instantly, no install needed.' },
          { t: 'Sign & protect', d: 'Fill forms, e-sign and lock documents with a password in a few clicks.' },
        ].map((f) => (
          <div key={f.t} className="flex flex-col gap-3 rounded-[16px] border border-black/[0.06] bg-[#f7f8fe] p-8">
            <div className="h-11 w-11 rounded-[12px] bg-[#3758f9]/10" />
            <h3 className="text-[20px] font-bold leading-7 text-[#212e45]">{f.t}</h3>
            <p className="text-[15px] leading-6 text-[#4c5e7f]">{f.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
