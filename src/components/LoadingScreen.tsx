import React from 'react';
import { BRAND } from '../data/siteData';

interface LoadingScreenProps {
  visible: boolean;
  fading: boolean;
  cycleKey: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  visible,
  fading,
  cycleKey,
}) => {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center select-none bg-[var(--loader-overlay)] backdrop-blur-[26px] transition-opacity duration-[450ms] ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* 70px Glowing Platinum / Emerald Orb */}
        <div className="h-[104px] flex items-center justify-center">
          <div className="zg-loader-orb" />
        </div>

        {/* Breathing soft shadow below orb */}
        <div
          aria-hidden="true"
          className="zg-loader-shadow w-14 h-3 rounded-full -mt-1 mb-6 blur-[5px]"
          style={{ background: 'var(--ellipse-shadow)' }}
        />

        {/* Brand Name */}
        <div className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[var(--ink)]">
          {BRAND.upperName}
        </div>
        <div className="text-xs font-semibold text-[var(--mute)] mt-1 tracking-wide">
          {BRAND.subtitle}
        </div>

        {/* Thin 160px Gradient Progress Bar */}
        <div className="mt-6 w-[160px] h-[4px] rounded-full bg-[var(--card2)] border border-[var(--line)] overflow-hidden">
          <div key={cycleKey} className="w-full h-full rounded-full zg-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
};
