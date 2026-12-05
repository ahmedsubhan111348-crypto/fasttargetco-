import React from 'react';
import { MARQUEE_SERVICES } from '../../data/upgradeData';
import type { PageId } from '../../types';

interface ServiceMarqueeProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const ServiceMarquee: React.FC<ServiceMarqueeProps> = ({ onNavigate }) => {
  const repeated = [...MARQUEE_SERVICES, ...MARQUEE_SERVICES];

  return (
    <div className="zg-marquee py-3 select-none" aria-label="Services showcase strip">
      <div className="zg-marquee-track">
        {repeated.map((item, idx) => (
          <button
            key={`${item.label}-${idx}`}
            type="button"
            onClick={() => onNavigate(item.page, item.service)}
            className="zg-chip px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--grad)' }}
            />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
