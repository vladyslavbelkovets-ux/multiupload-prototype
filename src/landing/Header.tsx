import { useEffect, useRef, useState } from 'react';
import { Logo } from '../assets/Logo';
import { Icon } from '../components/Icon';
import { showToast } from '../components/Toast';

const navItems = [
  { label: 'Solutions', icon: 'grid_view', chevron: true, active: true },
  { label: 'PDF Converter', icon: 'sync_alt' },
  { label: 'PDF Editor', icon: 'stylus' },
  { label: 'Legal Forms', icon: 'contract_edit' },
];

// Full nav fits above ~1100px; below that it collapses into a hamburger menu.
export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const login = () => showToast('Log in is out of scope for this prototype.', 'info');

  return (
    <header className="flex h-[72px] w-full items-center justify-between gap-3 px-4 md:h-[88px]">
      <a href="#" onClick={(e) => e.preventDefault()} className="flex shrink-0 items-center">
        <Logo className="h-6 w-auto min-[1100px]:h-[30px]" />
      </a>

      {/* desktop nav */}
      <nav className="hidden items-center gap-8 min-[1100px]:flex">
        {navItems.map((item, i) => (
          <div key={item.label} className="flex items-center gap-8">
            <button
              onClick={(e) => e.preventDefault()}
              className={`flex items-center gap-2.5 text-[18px] font-semibold transition-colors ${
                item.active ? 'text-[#3758f9]' : 'text-[#212e45] hover:text-[#3758f9]'
              }`}
            >
              <Icon name={item.icon} size={24} />
              <span className="uppercase tracking-[0.02em]">{item.label}</span>
              {item.chevron && <Icon name="expand_more" size={20} />}
            </button>
            {i === 0 && <span className="h-[26px] w-px bg-black/[0.12]" />}
          </div>
        ))}
      </nav>

      {/* desktop login */}
      <button
        onClick={login}
        className="hidden h-12 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#3758f9]/50 px-5 text-[14px] font-semibold text-[#3758f9] transition-colors hover:bg-[#3758f9]/[0.06] cursor-pointer min-[1100px]:flex"
      >
        <Icon name="login" size={20} />
        Log in
      </button>

      {/* mobile hamburger + menu */}
      <div ref={menuRef} className="relative shrink-0 min-[1100px]:hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-[8px] text-[#212e45] transition-colors hover:bg-black/[0.05] cursor-pointer"
        >
          <Icon name={open ? 'close' : 'menu'} size={28} />
        </button>

        {open && (
          <div className="anim-in absolute right-0 top-[calc(100%+8px)] z-40 w-[262px] rounded-[12px] border border-black/5 bg-white p-2 shadow-[0_16px_40px_rgba(33,46,69,0.18)]">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-[15px] font-semibold uppercase tracking-[0.02em] transition-colors hover:bg-black/[0.04] cursor-pointer ${
                  item.active ? 'text-[#3758f9]' : 'text-[#212e45]'
                }`}
              >
                <Icon name={item.icon} size={22} />
                {item.label}
              </button>
            ))}

            <div className="my-2 h-px bg-black/[0.08]" />

            <button
              onClick={() => {
                setOpen(false);
                login();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-[8px] border border-[#3758f9]/50 px-5 py-2.5 text-[14px] font-semibold text-[#3758f9] transition-colors hover:bg-[#3758f9]/[0.06] cursor-pointer"
            >
              <Icon name="login" size={20} />
              Log in
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
