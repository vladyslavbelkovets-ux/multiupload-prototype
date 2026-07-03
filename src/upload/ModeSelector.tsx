import { Icon } from '../components/Icon';
import type { OutputMode } from './types';

const options: { key: OutputMode; title: string; desc: string }[] = [
  { key: 'separate', title: 'Convert each file separately', desc: 'You get one ZIP with all files.' },
  { key: 'merge', title: 'Merge into one file', desc: 'Drag files to set the page order.' },
];

export function ModeSelector({ mode, onChange }: { mode: OutputMode; onChange: (m: OutputMode) => void }) {
  return (
    <div className="flex gap-2">
      {options.map((o) => {
        const selected = mode === o.key;
        return (
          <button
            key={o.key}
            type="button"
            onClick={() => onChange(o.key)}
            aria-pressed={selected}
            className={`flex flex-1 flex-col gap-2 rounded-[8px] p-3 text-left transition-colors cursor-pointer ${
              selected ? 'bg-[#ebeeff] ring-2 ring-inset ring-[#3758f9]' : 'bg-white ring-1 ring-inset ring-[#3758f9]/[0.12] hover:ring-[#3758f9]/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                  selected ? 'bg-[#3758f9]' : 'border-2 border-[#cbd7e6] bg-white'
                }`}
              >
                {selected && <Icon name="check" size={14} weight={500} style={{ color: '#fff' }} />}
              </span>
              <span className="text-[16px] font-semibold leading-[22px] text-[#212e45]">{o.title}</span>
            </div>
            <p className="text-[13px] leading-4 text-[#4c5e7f]">{o.desc}</p>
          </button>
        );
      })}
    </div>
  );
}
