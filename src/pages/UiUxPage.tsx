import React, { useState } from 'react';
import { Eye, Layers, Palette, Sparkles } from 'lucide-react';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { UIUX_STAGES } from '../data/siteData';
import type { PageId } from '../types';

interface UiUxPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const UiUxPage: React.FC<UiUxPageProps> = ({ onNavigate }) => {
  const [activeStageIdx, setActiveStageIdx] = useState(3);
  const stage = UIUX_STAGES[activeStageIdx];

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">UI/UX Design &amp; Brand Systems</div>
            <h1 className="zg-hd-page">
              Design systems that turn complex workflows into clarity
            </h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              We craft human-centered interfaces, tactile squircle component libraries, and cohesive
              brand identities that build immediate executive trust and lift conversion rates.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate('contact', 'UI/UX Design')}
                squircleIcon={<Layers className="w-3.5 h-3.5" />}
              >
                Start UI/UX Sprint
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('contact', 'Branding & Graphic Design')}
              >
                Request Brand Identity
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Stage Framework + FAST TARGET Design Token Inspector TiltCard */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">6-Stage Product Design Framework</div>
            <h2 className="zg-hd">Precision from research to final product</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Click any stage to inspect live design tokens, contrast targets, and grid rules.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {UIUX_STAGES.map((item, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`p-5 rounded-[24px] text-left cursor-pointer transition-all duration-300 ${
                        active
                          ? 'zg-bg-grad text-[var(--ink-dark)] border border-[var(--plat-line-strong)] shadow-[var(--shadow-btn)] -translate-y-1'
                          : 'zg-glass text-[var(--ink)] hover:-translate-y-1 hover:border-[var(--plat-line)]'
                      }`}
                    >
                      <div
                        className={`font-mono text-xs font-bold tabular-nums ${
                          active ? 'text-[var(--ink-dark)]/80' : 'text-[var(--plat)]'
                        }`}
                      >
                        {item.step}
                      </div>
                      <div className="font-display text-lg font-extrabold mt-1 leading-snug">
                        {item.name}
                      </div>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed font-medium ${
                          active ? 'text-[var(--ink-dark)]/85' : 'text-[var(--mute)]'
                        }`}
                      >
                        {item.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FAST TARGET Design Token Inspector TiltCard */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <TiltCard float floatDelay={-1.4} className="p-7">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 mb-5 gap-3">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-[var(--plat)] tracking-wide">
                      STAGE {stage.step} SPEC
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[var(--ink)] mt-1 leading-tight">
                      FAST TARGET Design Token Inspector
                    </h3>
                  </div>
                  <SquircleIcon size="sm" variant="blue">
                    <Palette className="w-4 h-4" />
                  </SquircleIcon>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-[20px] bg-[var(--card2)] border border-[var(--line)]">
                    <div className="text-xs font-bold text-[var(--mute)] mb-1.5">Active Phase</div>
                    <div className="font-display text-lg font-extrabold zg-text-grad leading-snug">
                      {stage.step}. {stage.name}
                    </div>
                    <p className="text-xs text-[var(--mute)] mt-1.5 leading-relaxed font-medium">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-[18px] bg-[var(--card2)] border border-[var(--line)]">
                      <div className="text-[10px] font-semibold text-[var(--mute)]">Radius Token</div>
                      <div className="font-mono text-xs font-bold text-[var(--ink)] mt-1 tabular-nums">
                        {stage.tokens.radius}
                      </div>
                    </div>
                    <div className="p-3 rounded-[18px] bg-[var(--card2)] border border-[var(--line)]">
                      <div className="text-[10px] font-semibold text-[var(--mute)]">Contrast</div>
                      <div className="font-mono text-xs font-bold text-[var(--em2)] mt-1 tabular-nums">
                        {stage.tokens.contrast}
                      </div>
                    </div>
                    <div className="p-3 rounded-[18px] bg-[var(--card2)] border border-[var(--line)]">
                      <div className="text-[10px] font-semibold text-[var(--mute)]">Grid Spec</div>
                      <div className="font-mono text-xs font-bold text-[var(--plat2)] mt-1">
                        {stage.tokens.grid}
                      </div>
                    </div>
                  </div>

                  {/* Color Swatch Strip */}
                  <div className="pt-2">
                    <div className="text-xs font-bold text-[var(--ink)] mb-2.5">
                      Brand Palette Tokens
                    </div>
                    <div className="grid grid-cols-4 gap-2.5">
                      {[
                        {
                          name: 'Obsidian',
                          token: '--bg',
                          bg: 'bg-[var(--bg)] border border-[var(--line-strong)]',
                        },
                        {
                          name: 'Surface',
                          token: '--card',
                          bg: 'bg-[var(--card)] border border-[var(--line-strong)]',
                        },
                        {
                          name: 'Platinum',
                          token: '--plat',
                          bg: 'bg-[var(--plat)] shadow-[var(--shadow-glow-plat)]',
                        },
                        {
                          name: 'Emerald',
                          token: '--em',
                          bg: 'bg-[var(--em)] shadow-[var(--shadow-hot)]',
                        },
                      ].map((c) => (
                        <div key={c.name} className="space-y-1">
                          <div className={`h-9 rounded-xl ${c.bg}`} />
                          <div className="text-[10px] font-bold text-[var(--ink)]">{c.name}</div>
                          <div className="text-[10px] font-mono text-[var(--mute)]">{c.token}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Design System Pillars Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Eye className="w-5 h-5" />,
                title: 'Clarity & Accessibility First',
                desc: 'WCAG AA/AAA contrast ratios, scannable typographic hierarchy, and zero visual clutter across every viewport.',
              },
              {
                icon: <Layers className="w-5 h-5" />,
                title: 'Tokenized Component Libraries',
                desc: 'Reusable Figma auto-layout components mapped 1:1 to React, Tailwind, SwiftUI, and Flutter engineering tokens.',
              },
              {
                icon: <Sparkles className="w-5 h-5" />,
                title: 'Brand Identity & Packaging',
                desc: 'Cohesive logos, corporate guidelines, and commercial packaging built to command instant trust in MENA & global markets.',
              },
            ].map((pillar, i) => (
              <TiltCard key={pillar.title} float floatDelay={i * -2.1} className="p-7">
                <SquircleIcon size="md" variant={i === 0 ? 'blue' : i === 1 ? 'amber' : 'emerald'}>
                  {pillar.icon}
                </SquircleIcon>
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)] mt-5 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                  {pillar.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
