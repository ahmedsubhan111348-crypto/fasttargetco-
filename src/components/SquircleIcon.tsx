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
    from: '#2563EB',
    to: '#0284C7',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 8px 16px rgba(37,99,235,0.28))',
  },
  white: {
    from: '#FFFFFF',
    to: '#F1F5F9',
    textClass: 'text-blue-600',
    shadow: 'drop-shadow(0 6px 14px rgba(15,23,42,0.08))',
    stroke: '#E2E8F0',
  },
  glow: {
    from: '#38BDF8',
    to: '#2563EB',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 10px 22px rgba(56,189,248,0.4))',
  },
  emerald: {
    from: '#10B981',
    to: '#059669',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 8px 16px rgba(16,185,129,0.28))',
  },
  dark: {
    from: '#1E293B',
    to: '#0F172A',
    textClass: 'text-sky-300',
    shadow: 'drop-shadow(0 8px 18px rgba(15,23,42,0.28))',
  },
  amber: {
    from: '#F59E0B',
    to: '#D97706',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 8px 16px rgba(245,158,11,0.28))',
  },
  rose: {
    from: '#F43F5E',
    to: '#E11D48',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 8px 16px rgba(244,63,94,0.28))',
  },
  slate: {
    from: '#64748B',
    to: '#334155',
    textClass: 'text-white',
    shadow: 'drop-shadow(0 8px 16px rgba(51,65,85,0.24))',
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
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 50,0 C 78,0 100,22 100,50 C 100,78 78,100 50,100 C 22,100 0,78 0,50 C 0,22 22,0 50,0 Z"
          fill={`url(#sq-grad-${uid})`}
          stroke={style.stroke || 'rgba(255,255,255,0.22)'}
          strokeWidth={style.stroke ? '2' : '1.5'}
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
