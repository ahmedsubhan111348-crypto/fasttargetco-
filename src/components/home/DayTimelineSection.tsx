import React, { useEffect, useRef, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { PhotoFrame } from '../PhotoFrame';
import { DAY_TIMELINE_STEPS } from '../../data/upgradeData';

/**
 * Stacked glass timeline: the step nearest the viewport centre becomes fully
 * opaque & elevated while steps further away fade softly as you scroll.
 */
export const DayTimelineSection: React.FC = () => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setReducedMotion(true);
      return;
    }

    let rafId = 0;

    const updateClosest = () => {
      const viewportCenter = window.innerHeight * 0.5;
      let bestIdx = 0;
      let bestDist = Infinity;

      itemRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex(bestIdx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateClosest();
      });
    };

    updateClosest();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {DAY_TIMELINE_STEPS.map((step, idx) => {
        const isActive = reducedMotion || idx === activeIndex;
        return (
          <div
            key={step.time}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            onClick={() => setActiveIndex(idx)}
            className={`zg-glass p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center text-left transition-all duration-500 cursor-pointer group ${
              isActive
                ? 'opacity-100 scale-[1.01] border-[var(--plat-line)] shadow-[var(--shadow-hover)]'
                : 'opacity-45 hover:opacity-80 scale-[0.985]'
            }`}
          >
            <div className="md:col-span-5">
              <PhotoFrame
                asset={step.image}
                aspectClass="h-44 sm:h-48"
                caption={step.time}
                secondaryTag={`0${idx + 1} / 0${DAY_TIMELINE_STEPS.length}`}
              />
            </div>
            <div className="md:col-span-7 space-y-2.5 px-1">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[var(--plat2)]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[var(--plat)]" />
                  {step.time}
                </span>
                <span aria-hidden="true" className="text-[var(--mute)]">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--mute)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--em2)]" />
                  {step.hub}
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--ink)] leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--mute)] leading-relaxed font-medium">{step.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
