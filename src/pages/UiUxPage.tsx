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
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              UI/UX Design &amp; Brand Systems
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
              DESIGN SYSTEMS THAT TURN COMPLEX WORKFLOWS INTO CLARITY
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We craft human-centered interfaces, tactile squircle component libraries, and cohesive
              brand identities that build immediate executive trust and lift conversion rates.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600">
                6-Stage Product Design Framework
              </div>
              <h2 className="font-display text-3xl font-black text-slate-900">
                PRECISION FROM RESEARCH TO FINAL PRODUCT
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {UIUX_STAGES.map((item, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white border-blue-500 shadow-lg'
                          : 'bg-white text-slate-800 border-slate-200/80 hover:border-blue-300'
                      }`}
                    >
                      <div
                        className={`font-mono text-xs font-bold tabular-nums ${
                          active ? 'text-sky-100' : 'text-blue-600'
                        }`}
                      >
                        {item.step}
                      </div>
                      <div className="font-display text-lg font-extrabold mt-0.5">{item.name}</div>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          active ? 'text-sky-50' : 'text-slate-600'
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
            <div className="lg:col-span-5">
              <TiltCard className="p-7 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-sky-600">
                      STAGE {stage.step} TELEMETRY
                    </div>
                    <h3 className="font-display text-xl font-black text-slate-900 mt-0.5">
                      FAST TARGET Design Token Inspector
                    </h3>
                  </div>
                  <SquircleIcon size="sm" variant="blue">
                    <Palette className="w-4 h-4" />
                  </SquircleIcon>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
                    <div className="text-xs font-bold text-slate-500 mb-2">Active Phase</div>
                    <div className="font-display text-lg font-extrabold text-blue-600">
                      {stage.step}. {stage.name}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{stage.summary}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-[10px] text-slate-500">Radius Token</div>
                      <div className="font-mono text-xs font-bold text-slate-900 mt-0.5 tabular-nums">
                        {stage.tokens.radius}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-[10px] text-slate-500">Contrast</div>
                      <div className="font-mono text-xs font-bold text-emerald-600 mt-0.5 tabular-nums">
                        {stage.tokens.contrast}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-[10px] text-slate-500">Grid Spec</div>
                      <div className="font-mono text-xs font-bold text-blue-600 mt-0.5">
                        {stage.tokens.grid}
                      </div>
                    </div>
                  </div>

                  {/* Color Swatch Strip */}
                  <div className="pt-2">
                    <div className="text-xs font-bold text-slate-700 mb-2">
                      Brand Palette Tokens
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { name: 'Royal', hex: '#2563EB', bg: 'bg-blue-600' },
                        { name: 'Sky', hex: '#0284C7', bg: 'bg-sky-600' },
                        { name: 'Obsidian', hex: '#0F172A', bg: 'bg-slate-900' },
                        { name: 'Canvas', hex: '#F8FAFC', bg: 'bg-slate-100 border border-slate-200' },
                      ].map((c) => (
                        <div key={c.name} className="space-y-1">
                          <div className={`h-8 rounded-xl ${c.bg}`} />
                          <div className="text-[10px] font-bold text-slate-800">{c.name}</div>
                          <div className="text-[10px] font-mono text-slate-500">{c.hex}</div>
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
              <TiltCard key={pillar.title} className="p-7">
                <SquircleIcon size="md" variant={i === 0 ? 'blue' : i === 1 ? 'dark' : 'emerald'}>
                  {pillar.icon}
                </SquircleIcon>
                <h3 className="font-display text-xl font-extrabold text-slate-900 mt-5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pillar.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
