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
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero + Floating InteractiveAppPhone Below */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">iOS &amp; Android Mobile Engineering</div>
            <h1 className="zg-hd-page">Native fluidity. Enterprise reliability.</h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              We design and engineer flagship mobile applications for commerce, fintech, supply
              chain operations, and consumer brands—delivering 120Hz responsiveness and rock-solid
              backend telemetry.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate('contact', 'Mobile App Development')}
                squircleIcon={<Smartphone className="w-3.5 h-3.5" />}
              >
                Scope Your Mobile App
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('ui-ux')}
              >
                Inspect UI/UX Process
              </LuxuryButton>
            </div>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { value: '120Hz', label: 'Frame Fluidity' },
              { value: '99.9%', label: 'Crash-Free SLA' },
              { value: 'Native', label: 'iOS & Android' },
            ].map((m, idx) => (
              <TiltCard key={m.label} float floatDelay={idx * -1.4} className="p-5 text-center">
                <div className="font-display text-3xl font-extrabold zg-text-grad tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs font-bold text-[var(--mute)] mt-1">{m.label}</div>
              </TiltCard>
            ))}
          </div>

          <div className="flex justify-center">
            <InteractiveAppPhone />
          </div>
        </div>
      </section>

      {/* Interactive 5-Stage Pipeline */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">5-Stage Delivery Pipeline</div>
            <h2 className="zg-hd">From concept to App Store launch</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Select any stage below to review the concrete deliverables shipped before moving on.
            </p>
          </div>

          <div className="zg-glass p-6 sm:p-10 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {APP_STAGES.map((stage, idx) => {
                const active = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`p-3.5 rounded-[22px] text-left transition-all cursor-pointer ${
                      active
                        ? 'zg-bg-grad text-[var(--ink-dark)] shadow-[var(--shadow-btn)] border border-[var(--plat-line-strong)] -translate-y-0.5'
                        : 'bg-[var(--card2)] text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--plat-dim)] hover:text-[var(--plat2)]'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs font-bold tabular-nums ${
                        active ? 'text-[var(--ink-dark)]/80' : 'text-[var(--plat)]'
                      }`}
                    >
                      Stage {stage.step}
                    </div>
                    <div className="font-display text-sm font-extrabold mt-0.5">{stage.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="zg-glass-tint p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-left">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-xs font-mono font-bold text-[var(--plat)]">
                  Stage {currentStage.step} · {currentStage.title}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                  {currentStage.headline}
                </h3>
                <p className="text-sm text-[var(--mute)] leading-relaxed font-medium">
                  {currentStage.desc}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-2.5">
                <div className="text-xs font-bold tracking-wider text-[var(--plat)] mb-2">
                  Key Stage Deliverables
                </div>
                {currentStage.deliverables.map((del) => (
                  <div
                    key={del}
                    className="flex items-center gap-2.5 text-xs font-bold text-[var(--ink)] bg-[var(--card2)] border border-[var(--line)] px-4 py-3 rounded-full"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--em2)] shrink-0" />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Production Stack</div>
            <h2 className="zg-hd">Modern mobile &amp; cloud architecture</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Battle-tested native and cross-platform frameworks engineered for long-term speed and
              maintainability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOBILE_TECH_STACK.map((tech, idx) => (
              <TiltCard
                key={tech.name}
                float
                floatDelay={(idx % 3) * -1.7}
                className="p-6 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <SquircleIcon
                    size="md"
                    variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'amber'}
                  >
                    <Cpu className="w-5 h-5" />
                  </SquircleIcon>
                  <span className="text-xs font-mono font-bold text-[var(--plat)]">{tech.badge}</span>
                </div>
                <div className="text-xs font-bold text-[var(--mute)] mt-5">{tech.role}</div>
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)] mt-0.5">
                  {tech.name}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                  {tech.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
