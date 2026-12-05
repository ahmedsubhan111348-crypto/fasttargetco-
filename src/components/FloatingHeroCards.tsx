import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PhotoFrame } from './PhotoFrame';
import { IMAGE_CONFIG } from '../data/imageConfig';
import type { PageId } from '../types';

interface FloatingHeroCardsProps {
  mouseOffset: { x: number; y: number };
  onNavigate: (page: PageId, preselectService?: string) => void;
}

/**
 * 3 Floating Glass Photograph Cards sitting below the centered Hero headline:
 * 1. Office team around a laptop (Web & Digital Studio)
 * 2. Business executive checking mobile dashboard (Apps & Analytics)
 * 3. Client handshake in glass lounge (General Trading & B2B Partnerships)
 */
export const FloatingHeroCards: React.FC<FloatingHeroCardsProps> = ({
  mouseOffset,
  onNavigate,
}) => {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const shift = (depth: number) =>
    reducedMotion
      ? undefined
      : {
          transform: `translate3d(${(mouseOffset.x * depth).toFixed(1)}px, ${(
            mouseOffset.y * depth
          ).toFixed(1)}px, 0)`,
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        };

  const cards = [
    {
      id: 'team',
      asset: IMAGE_CONFIG.hero.team,
      caption: 'Web & Software Studio',
      tag: '99/100 Speed',
      title: 'Senior Product Teams',
      subtitle: 'Custom websites, SaaS portals & headless stores',
      metric: '50+ Shipped',
      page: 'web-dev' as PageId,
      depth: 22,
      delay: '0s',
      offsetClass: 'md:mt-6',
    },
    {
      id: 'dashboard',
      asset: IMAGE_CONFIG.hero.dashboard,
      caption: 'Live Mobile Telemetry',
      tag: '120Hz Native',
      title: 'Apps & Growth Dashboards',
      subtitle: 'iOS, Android & real-time ROI tracking in your pocket',
      metric: '99.9% SLA',
      page: 'app-dev' as PageId,
      depth: -18,
      delay: '-2.1s',
      offsetClass: 'md:-mt-2',
    },
    {
      id: 'handshake',
      asset: IMAGE_CONFIG.hero.handshake,
      caption: 'General Trading Hub',
      tag: 'Dubai ↔ PK',
      title: 'Trusted B2B Partnerships',
      subtitle: 'Verified sourcing, freight forwarding & escrow care',
      metric: '$1.48M+ Flow',
      page: 'trading' as PageId,
      depth: 28,
      delay: '-4.2s',
      offsetClass: 'md:mt-8',
    },
  ];

  return (
    <div className="relative w-full max-w-6xl mx-auto pt-4 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-start">
        {cards.map((card) => (
          <div key={card.id} style={shift(card.depth)} className={card.offsetClass}>
            <button
              type="button"
              onClick={() => onNavigate(card.page)}
              style={{ animationDelay: card.delay }}
              className="zg-float-hero zg-glass-strong w-full p-3.5 sm:p-4 text-left block cursor-pointer group hover:border-[var(--plat-line)] transition-shadow hover:shadow-[var(--shadow-hover)]"
            >
              <PhotoFrame
                asset={card.asset}
                aspectClass="aspect-[4/3]"
                caption={card.caption}
                secondaryTag={card.tag}
                priority
              />
              <div className="pt-3.5 px-1.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold text-[var(--ink)] leading-snug">
                    {card.title}
                  </h3>
                  <span className="w-7 h-7 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--plat2)] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-xs text-[var(--mute)] font-medium leading-relaxed">
                  {card.subtitle}
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[var(--line)]">
                  <span className="font-display text-sm font-extrabold zg-text-grad tabular-nums">
                    {card.metric}
                  </span>
                  <span className="text-[11px] font-bold text-[var(--plat)] group-hover:text-[var(--plat2)] transition-colors">
                    Explore →
                  </span>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Blurred Breathing Ellipse Shadow underneath the floating cluster */}
      <div
        aria-hidden="true"
        className="zg-shadow-breathe pointer-events-none mx-auto mt-3 w-[72%] h-8 rounded-full blur-xl"
        style={{ background: 'var(--ellipse-shadow)' }}
      />
    </div>
  );
};
