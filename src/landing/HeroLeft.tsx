// Ported from tbp-fe-main's PDF-to-Word service hero
// (heroServicePageNew/views/default + servicePageFeaturesSection) — exact
// copy, typography, and checkbox icon.
function CheckboxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <path
        d="M16.5918 20H3.408C1.52576 20 0 18.4742 0 16.592V3.408C0 1.52576 1.52576 0 3.408 0H16.592C18.4742 0 20 1.52576 20 3.408V16.592C19.9998 18.4742 18.4741 20 16.5918 20Z"
        fill="#3758F9"
      />
      <path
        d="M15.9678 5.26521L9.12741 14.8491C8.98949 15.0424 8.66854 15.0516 8.51595 14.8669L5.0387 10.6546C4.91353 10.503 5.11618 10.311 5.30193 10.4053L8.59503 12.0768L15.6474 5.06127C15.8085 4.90121 16.0966 5.08473 15.9678 5.26521Z"
        fill="white"
        stroke="white"
      />
    </svg>
  );
}

const features = [
  { lead: 'Multi-format support:', text: ' Convert PDFs to and from various file types.' },
  { lead: 'High-quality output:', text: ' Preserve the original layout and quality in every conversion.' },
  { lead: 'Fast conversion:', text: ' Transform your files with just a few clicks.' },
];

export function HeroLeft() {
  return (
    <div className="flex w-full max-w-[630px] flex-col min-[1180px]:flex-1">
      <h1 className="mb-[15px] text-[28px] font-extrabold leading-[120%] text-[#212e45] min-[1180px]:text-[44px]">
        Online PDF to Word Converter
      </h1>
      <p className="mb-5 text-[19px] leading-normal text-[#4c5e7f] min-[1180px]:mb-[50px] min-[1180px]:text-[23px]">
        Change file formats in seconds.
      </p>

      <div className="flex flex-col gap-5">
        {features.map((f) => (
          <div key={f.lead} className="flex items-center gap-[5px]">
            <CheckboxIcon />
            <span className="text-[18px] leading-[130%] text-[#212e45]">
              <strong className="font-bold">{f.lead}</strong>
              {f.text}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[14px] leading-[130%] text-[#4c5e7f]">
        By uploading a file, you agree to our{' '}
        <a className="underline hover:text-[#3758f9]" href="#" onClick={(e) => e.preventDefault()}>
          Terms of Use
        </a>{' '}
        and acknowledge our{' '}
        <a className="underline hover:text-[#3758f9]" href="#" onClick={(e) => e.preventDefault()}>
          Privacy Policy
        </a>
      </p>
    </div>
  );
}
