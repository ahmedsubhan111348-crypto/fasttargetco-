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
        ? 'w-9 h-9 rounded-full'
        : isStacked
          ? 'w-14 h-14 rounded-2xl'
          : 'w-11 h-11 rounded-2xl';

  const mark = (
    <div
      style={{
        background: 'linear-gradient(145deg, var(--card2) 0%, var(--bg) 100%)',
        boxShadow: 'var(--shadow-glow-plat)',
      }}
      className={`${markSize} flex items-center justify-center border border-[var(--plat-line)] shrink-0 relative overflow-hidden`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(238,242,250,0.14) 0%, transparent 55%, rgba(52,211,153,0.10) 100%)',
        }}
      />
      <svg viewBox="0 0 200 200" className="w-[70%] h-[70%] relative z-10" aria-hidden="true">
        <polygon points="46,56 154,56 140,80 38,80" fill="var(--plat2)" />
        <polygon points="42,92 126,92 112,116 34,116" fill="var(--plat2)" fillOpacity="0.92" />
        <polygon points="38,128 84,128 70,152 30,152" fill="var(--plat)" fillOpacity="0.88" />
        <polygon points="116,92 158,92 128,152 96,152" fill="var(--plat2)" />
        <polygon points="146,128 170,128 158,152 134,152" fill="var(--em2)" />
      </svg>
    </div>
  );

  if (variant === 'icon-only') {
    return <div className={`inline-flex items-center ${className}`}>{mark}</div>;
  }

  return (
    <div
      className={`inline-flex ${
        isStacked ? 'flex-col text-center gap-2.5' : 'items-center gap-2.5'
      } ${className}`}
    >
      {mark}
      <div className={isStacked ? 'items-center' : 'text-left'}>
        <div
          className={`font-display font-extrabold tracking-tight leading-none whitespace-nowrap text-[var(--ink)] ${
            isFooter ? 'text-lg' : isNav ? 'text-[14px]' : 'text-lg'
          }`}
        >
          FAST TARGET CO
        </div>
        <div
          className={`font-semibold tracking-wide whitespace-nowrap text-[var(--plat)] ${
            isNav ? 'text-[9.5px] mt-0.5' : 'text-[11px] mt-1'
          }`}
        >
          (General Trading)
        </div>
      </div>
    </div>
  );
};
