import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/upgradeData';

/**
 * Glass FAQ accordion — strictly one item open at a time.
 */
export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-3.5 text-left">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const btnId = `faq-btn-${idx}`;

        return (
          <div
            key={item.q}
            className={`zg-glass overflow-hidden transition-all duration-300 ${
              isOpen ? 'border-[var(--plat-line)] !bg-[var(--card2)]' : 'hover:border-[var(--line-strong)]'
            }`}
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-extrabold text-[var(--ink)] leading-snug">
                {item.q}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'zg-bg-grad text-[var(--ink-dark)] rotate-180'
                    : 'bg-[var(--card2)] border border-[var(--line)] text-[var(--plat)]'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="px-6 pb-5 pt-0.5 text-sm text-[var(--mute)] leading-relaxed font-medium border-t border-[var(--line)]"
              >
                <p className="pt-3">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
