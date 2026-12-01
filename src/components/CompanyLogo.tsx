import React from 'react';

interface CompanyLogoProps {
  variant?: 'nav' | 'full' | 'icon-only' | 'stacked' | 'footer';
  className?: string;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  const isFooter = variant === 'footer';
  const isNav = variant === 'nav';
  const isStacked = variant === 'stacked';

  const markSize =
    variant === 'icon-only'
      ? 'w-11 h-11 rounded-2xl'
      : isNav
        ? 'w-9 h-9 rounded-xl'
        : isStacked
          ? 'w-14 h-14 rounded-2xl'
          : 'w-11 h-11 rounded-2xl';

  const mark = (
    <div
      className={`${markSize} bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(37,99,235,0.45)] border border-white/25 shrink-0 relative overflow-hidden`}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-white/30 pointer-events-none" />
      <svg viewBox="0 0 200 200" className="w-[74%] h-[74%] relative z-10" aria-hidden="true">
        <polygon points="46,56 154,56 140,80 38,80" fill="#FFFFFF" />
        <polygon points="42,92 126,92 112,116 34,116" fill="#FFFFFF" fillOpacity="0.92" />
        <polygon points="38,128 84,128 70,152 30,152" fill="#FFFFFF" fillOpacity="0.85" />
        <polygon points="116,92 158,92 128,152 96,152" fill="#FFFFFF" />
        <polygon points="146,128 170,128 158,152 134,152" fill="#BAE6FD" />
      </svg>
    </div>
  );

  if (variant === 'icon-only') {
    return <div className={`inline-flex items-center ${className}`}>{mark}</div>;
  }

  return (
    <div
      className={`inline-flex ${
        isStacked ? 'flex-col text-center gap-2.5' : 'items-center gap-3'
      } ${className}`}
    >
      {mark}
      <div className={isStacked ? 'items-center' : 'text-left'}>
        <div
          className={`font-display font-extrabold tracking-tight leading-none whitespace-nowrap ${
            isFooter
              ? 'text-slate-900 text-lg'
              : isNav
                ? 'text-slate-900 text-sm sm:text-[15px]'
                : 'text-slate-900 text-lg'
          }`}
        >
          FAST TARGET CO
        </div>
        <div
          className={`font-medium tracking-wide whitespace-nowrap ${
            isNav ? 'text-[10px] text-sky-600 mt-0.5' : 'text-[11px] text-sky-600 mt-1'
          }`}
        >
          (General Trading)
        </div>
      </div>
    </div>
  );
};
