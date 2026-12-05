import React, { useEffect, useRef, useState } from 'react';
import { TiltCard } from '../TiltCard';
import { STATS } from '../../data/siteData';

interface ParsedStat {
  target: number;
  suffix: string;
  staticText?: string;
}

function parseStatValue(raw: string): ParsedStat {
  if (raw === '24/7') {
    return { target: 24, suffix: '/7' };
  }
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, suffix: '', staticText: raw };
  return { target: Number(match[1]), suffix: match[2] };
}

export const CountUpStats: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCounts(STATS.map((s) => parseStatValue(s.value).target));
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const targets = STATS.map((s) => parseStatValue(s.value).target);
    if (reduced) {
      setCounts(targets);
      return;
    }

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic for crisp settling
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(targets.map((t) => Math.round(t * eased)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCounts(targets);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasEntered]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
    >
      {STATS.map((stat, idx) => {
        const parsed = parseStatValue(stat.value);
        const display = parsed.staticText
          ? parsed.staticText
          : `${counts[idx]}${parsed.suffix}`;
        return (
          <TiltCard key={stat.label} float floatDelay={idx * -1.4} className="p-6 sm:p-7 text-left">
            <div className="zg-stat-num tabular-nums">{display}</div>
            <div className="font-display text-lg font-extrabold text-[var(--ink)] mt-2.5 leading-snug">
              {stat.label}
            </div>
            <p className="text-xs text-[var(--mute)] mt-1.5 leading-relaxed font-medium">
              {stat.detail}
            </p>
          </TiltCard>
        );
      })}
    </div>
  );
};
