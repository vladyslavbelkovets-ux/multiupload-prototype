import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'filled' | 'outlined';
type Size = 'sm' | 'md' | 'lg';

const sizeStyles: Record<Size, string> = {
  sm: 'h-10 px-4 text-[14px] leading-[18px] gap-1.5',
  md: 'h-12 px-5 text-[14px] leading-[18px] gap-1.5',
  lg: 'h-14 px-6 text-[16px] leading-[22px] gap-2',
};

// Mirrors the ui-pes Button: filled=primary blue, outlined=blue border.
export function Button({
  variant = 'filled',
  size = 'lg',
  leftIcon,
  rightIcon,
  children,
  className = '',
  ...rest
}: {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    'inline-flex items-center justify-center rounded-[4px] font-bold whitespace-nowrap transition-colors duration-150 select-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';
  const variants: Record<Variant, string> = {
    filled: 'bg-[#3758f9] text-white hover:bg-[#2b46c7] active:bg-[#223a9e]',
    outlined:
      'bg-white text-[#3758f9] border border-[#3758f9]/50 hover:bg-[#3758f9]/[0.06] active:bg-[#3758f9]/10 font-semibold',
  };
  return (
    <button className={`${base} ${sizeStyles[size]} ${variants[variant]} ${className}`} {...rest}>
      {leftIcon}
      {children != null && <span>{children}</span>}
      {rightIcon}
    </button>
  );
}
