import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LIVE_WORKFLOW_STEPS } from '../../data/upgradeData';
import type { PageId } from '../../types';

interface LiveDashboardPanelProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const LiveDashboardPanel: React.FC<LiveDashboardPanelProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [metrics, setMetrics] = useState({
    activeBriefs: 18,
    quotesIssued: 42,
    shipmentsTracked: 14,
    avgReplyMins: 28,
  });

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % LIVE_WORKFLOW_STEPS.length);
    }, 2400);

    const metricTimer = window.setInterval(() => {
      setMetrics((prev) => ({
        activeBriefs: Math.max(12, Math.min(27, prev.activeBriefs + (Math.random() > 0.5 ? 1 : -1))),
        quotesIssued: Math.max(36, Math.min(54, prev.quotesIssued + (Math.random() > 0.45 ? 1 : 0))),
        shipmentsTracked: Math.max(
          10,
          Math.min(22, prev.shipmentsTracked + (Math.random() > 0.5 ? 1 : -1))
        ),
        avgReplyMins: Math.max(18, Math.min(39, prev.avgReplyMins + (Math.random() > 0.5 ? -2 : 2))),
      }));
    }, 3400);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(metricTimer);
    };
  }, []);

  const current = LIVE_WORKFLOW_STEPS[activeStep];

  const kpis = [
    { label: 'Active Briefs Today', value: `${metrics.activeBriefs}`, note: 'Dubai & Pakistan intake' },
    { label: 'Quotes Issued (30d)', value: `${metrics.quotesIssued}`, note: 'Digital + Trade RFQs' },
    { label: 'Containers in Transit', value: `${metrics.shipmentsTracked}`, note: 'Verified Bill of Lading' },
    { label: 'Avg. Desk Reply', value: `${metrics.avgReplyMins}m`, note: 'Live business hours' },
  ];

  return (
    <div className="zg-glass-strong p-6 sm:p-10 space-y-8">
      {/* Header row with pulsing live indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--em2)] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--em)]" />
          </span>
          <div className="text-left">
            <div className="text-xs font-extrabold text-[var(--ink)]">
              Live Desk Snapshot · Simulated Sample Metrics
            </div>
            <div className="text-[11px] font-medium text-[var(--mute)]">
              Real-time overview of how inquiries move from first message to paid delivery
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="zg-btn-primary px-4 py-2 text-xs cursor-pointer inline-flex items-center gap-1.5"
        >
          <span>Start a New Brief</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4 Gently Updating Numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((item) => (
          <div
            key={item.label}
            className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] text-left transition-all duration-300"
          >
            <div className="text-xs font-bold text-[var(--mute)]">{item.label}</div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold zg-text-grad mt-2 tabular-nums transition-all">
              {item.value}
            </div>
            <div className="text-[11px] font-medium text-[var(--mute)] mt-1">{item.note}</div>
          </div>
        ))}
      </div>

      {/* 5-Step Flow: Lead -> Quote -> Order -> Invoice -> Paid */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {LIVE_WORKFLOW_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            const isPassed = idx < activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 rounded-[20px] text-left transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'zg-bg-grad text-[var(--ink-dark)] border-[var(--plat-line-strong)] shadow-[var(--shadow-btn)] -translate-y-1'
                    : isPassed
                      ? 'bg-[var(--card2)] text-[var(--ink)] border-[var(--plat-line)]'
                      : 'bg-[var(--card)]/70 text-[var(--mute)] border-[var(--line)] hover:bg-[var(--plat-dim)] hover:text-[var(--plat2)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono text-[10px] font-bold tabular-nums ${
                      isActive ? 'text-[var(--ink-dark)]/80' : 'text-[var(--plat)]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--em2)]" />}
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[var(--ink-dark)] animate-pulse" aria-hidden="true" />
                  )}
                </div>
                <div className="font-display text-base font-extrabold mt-1">{step.label}</div>
                <div
                  className={`text-[10px] font-semibold mt-0.5 tabular-nums ${
                    isActive ? 'text-[var(--ink-dark)]/80' : 'text-[var(--mute)]'
                  }`}
                >
                  {step.duration}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Bar */}
        <div className="zg-glass-tint px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <div>
            <div className="text-xs font-bold text-[var(--plat)]">
              Active Stage: {current.label} · {current.owner}
            </div>
            <p className="text-sm font-semibold text-[var(--ink)] mt-0.5">{current.summary}</p>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--plat2)] bg-[var(--card2)] border border-[var(--plat-line)] px-3.5 py-1.5 rounded-full whitespace-nowrap self-start sm:self-center tabular-nums">
            SLA: {current.duration}
          </span>
        </div>
      </div>
    </div>
  );
};
