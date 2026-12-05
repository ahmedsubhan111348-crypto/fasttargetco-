import React, { useId } from 'react';

type SquircleSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type SquircleVariant = 'blue' | 'white' | 'glow' | 'emerald' | 'dark' | 'amber' | 'rose' | 'slate';

interface SquircleIconProps {
  children: React.ReactNode;
  size?: SquircleSize;
  variant?: SquircleVariant;
  className?: string;
}

const SIZE_CLASSES: Record<SquircleSize, string> = {
  xs: 'w-7 h-7',
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-14 h-14',
  xl: 'w-16 h-16',
  '2xl': 'w-20 h-20',
};

const VARIANT_FILLS: Record<
  SquircleVariant,
  { from: string; to: string; textClass: string; shadow: string; stroke?: string }
> = {
  blue: {
    from: 'var(--sq-plat-a)',
    to: 'var(--sq-plat-b)',
    textClass: 'text-[var(--ink-dark)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.65))',
    stroke: 'var(--plat-line-strong)',
  },
  white: {
    from: 'var(--sq-obs-a)',
    to: 'var(--sq-obs-b)',
    textClass: 'text-[var(--plat2)]',
    shadow: 'drop-shadow(0 8px 18px rgba(0,0,0,0.6))',
    stroke: 'var(--plat-line)',
  },
  glow: {
    from: 'var(--sq-plat-a)',
    to: 'var(--sq-em-a)',
    textClass: 'text-[var(--ink-dark)]',
    shadow: 'drop-shadow(0 12px 24px rgba(0,0,0,0.68))',
    stroke: 'var(--plat-line-strong)',
  },
  emerald: {
    from: 'var(--sq-em-a)',
    to: 'var(--sq-em-b)',
    textClass: 'text-[var(--ink-em)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.65))',
    stroke: 'var(--em-line)',
  },
  dark: {
    from: 'var(--sq-obs-a)',
    to: 'var(--sq-obs-b)',
    textClass: 'text-[var(--plat2)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.72))',
    stroke: 'var(--plat-line)',
  },
  amber: {
    from: 'var(--sq-steel-a)',
    to: 'var(--sq-steel-b)',
    textClass: 'text-[var(--ink-dark)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.65))',
    stroke: 'var(--plat-line)',
  },
  rose: {
    from: 'var(--sq-slate-a)',
    to: 'var(--sq-slate-b)',
    textClass: 'text-[var(--plat2)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.65))',
    stroke: 'var(--plat-line)',
  },
  slate: {
    from: 'var(--sq-slate-a)',
    to: 'var(--sq-slate-b)',
    textClass: 'text-[var(--plat)]',
    shadow: 'drop-shadow(0 10px 20px rgba(0,0,0,0.65))',
    stroke: 'var(--line-strong)',
  },
};

export const SquircleIcon: React.FC<SquircleIconProps> = ({
  children,
  size = 'md',
  variant = 'blue',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const style = VARIANT_FILLS[variant];

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${SIZE_CLASSES[size]} ${className}`}
      style={{ filter: style.shadow }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sq-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.from} />
            <stop offset="100%" stopColor={style.to} />
          </linearGradient>
          <linearGradient id={`sq-sheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--sq-sheen)" stopOpacity="0.28" />
            <stop offset="50%" stopColor="var(--sq-sheen)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--sq-sheen)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 50,0 C 78,0 100,22 100,50 C 100,78 78,100 50,100 C 22,100 0,78 0,50 C 0,22 22,0 50,0 Z"
          fill={`url(#sq-grad-${uid})`}
          stroke={style.stroke || 'var(--line-strong)'}
          strokeWidth={style.stroke ? '2.2' : '1.6'}
        />
        <path
          d="M 50,2 C 76,2 96,20 98,46 C 72,38 28,38 2,46 C 4,20 24,2 50,2 Z"
          fill={`url(#sq-sheen-${uid})`}
        />
      </svg>
      <span className={`relative z-10 flex items-center justify-center ${style.textClass}`}>
        {children}
      </span>
    </div>
  );
};
