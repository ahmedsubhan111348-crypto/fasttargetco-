import React, { useState } from 'react';
import { CheckCircle2, Cpu, Smartphone } from 'lucide-react';
import { InteractiveAppPhone } from '../components/InteractiveAppPhone';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { APP_STAGES, MOBILE_TECH_STACK } from '../data/siteData';
import type { PageId } from '../types';

interface AppDevPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const AppDevPage: React.FC<AppDevPageProps> = ({ onNavigate }) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = APP_STAGES[activeStageIdx];

  return (
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero + InteractiveAppPhone + Metrics */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                iOS &amp; Android Mobile Engineering
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
                NATIVE FLUIDITY. ENTERPRISE RELIABILITY.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We design and engineer flagship mobile applications for commerce, fintech, supply
                chain operations, and consumer brands—delivering 120Hz responsiveness and rock-solid
                backend telemetry.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { value: '120Hz', label: 'Frame Fluidity' },
                  { value: '99.9%', label: 'Crash-Free SLA' },
                  { value: 'Native', label: 'iOS & Android' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                  >
                    <div className="font-display text-2xl font-black text-blue-600 tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <LuxuryButton
                  size="lg"
                  onClick={() => onNavigate('contact', 'Mobile App Development')}
                  squircleIcon={<Smartphone className="w-3.5 h-3.5" />}
                >
                  Scope Your Mobile App
                </LuxuryButton>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <InteractiveAppPhone />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Stage Pipeline */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_18px_48px_-16px_rgba(15,23,42,0.08)] p-6 sm:p-10 space-y-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
                5-Stage Delivery Pipeline
              </div>
              <h2 className="font-display text-3xl font-black text-slate-900">
                FROM CONCEPT TO APP STORE LAUNCH
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {APP_STAGES.map((stage, idx) => {
                const active = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white border-blue-500 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200/70 hover:bg-slate-100'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs font-bold tabular-nums ${
                        active ? 'text-sky-100' : 'text-blue-600'
                      }`}
                    >
                      Stage {stage.step}
                    </div>
                    <div className="font-display text-sm font-extrabold mt-0.5">{stage.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="text-xs font-mono text-sky-300">
                  Stage {currentStage.step} · {currentStage.title}
                </div>
                <h3 className="font-display text-2xl font-extrabold">{currentStage.headline}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{currentStage.desc}</p>
              </div>
              <div className="lg:col-span-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-2">
                  Key Stage Deliverables
                </div>
                {currentStage.deliverables.map((del) => (
                  <div
                    key={del}
                    className="flex items-center gap-2.5 text-xs font-medium bg-white/10 px-3.5 py-2.5 rounded-xl"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Mobile Tech Stack Grid */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Production Stack
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
              MODERN MOBILE &amp; CLOUD ARCHITECTURE
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOBILE_TECH_STACK.map((tech, idx) => (
              <TiltCard key={tech.name} className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <SquircleIcon size="md" variant={idx % 2 === 0 ? 'blue' : 'dark'}>
                    <Cpu className="w-5 h-5" />
                  </SquircleIcon>
                  <span className="text-xs font-mono font-semibold text-sky-700">{tech.badge}</span>
                </div>
                <div className="text-xs font-semibold text-slate-500 mt-5">{tech.role}</div>
                <h3 className="font-display text-xl font-extrabold text-slate-900 mt-0.5">
                  {tech.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{tech.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
