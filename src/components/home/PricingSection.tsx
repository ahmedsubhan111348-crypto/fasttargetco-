import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TiltCard } from '../TiltCard';
import { PRICING_PLANS } from '../../data/upgradeData';
import type { PageId } from '../../types';

interface PricingSectionProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onNavigate }) => {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="space-y-10">
      {/* Monthly / Annual Toggle (Annual saves 15%) */}
      <div className="flex flex-col items-center gap-2.5">
        <div
          role="group"
          aria-label="Billing frequency"
          className="inline-flex items-center p-1.5 rounded-full bg-[var(--card2)] backdrop-blur-md border border-[var(--line-strong)] shadow-[var(--shadow-sm)] gap-1"
        >
          <button
            type="button"
            onClick={() => setAnnual(false)}
            aria-pressed={!annual}
            className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              !annual
                ? 'zg-bg-grad text-[var(--ink-dark)] shadow-[var(--shadow-btn)]'
                : 'text-[var(--mute)] hover:text-[var(--plat2)]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            aria-pressed={annual}
            className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
              annual
                ? 'zg-bg-grad text-[var(--ink-dark)] shadow-[var(--shadow-btn)]'
                : 'text-[var(--mute)] hover:text-[var(--plat2)]'
            }`}
          >
            <span>Annual</span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                annual
                  ? 'bg-black/15 text-[var(--ink-dark)]'
                  : 'bg-[var(--plat-dim)] text-[var(--plat2)]'
              }`}
            >
              Save 15%
            </span>
          </button>
        </div>
        <p className="text-xs font-semibold text-[var(--mute)] text-center">
          {annual
            ? 'Annual billing active — 15% discount applied across all retainers. Fixed-scope quotes also available.'
            : 'Switch to annual billing to save 15% on every plan.'}
        </p>
      </div>

      {/* 4 Glass Plan Cards (Most Popular outlined in platinum with emerald conversion CTA) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {PRICING_PLANS.map((plan, idx) => {
          const price = annual
            ? Math.round(plan.monthlyPrice * 0.85)
            : plan.monthlyPrice;
          const yearlySavings = Math.round(plan.monthlyPrice * 12 * 0.15);

          return (
            <TiltCard
              key={plan.id}
              float
              floatDelay={idx * -1.6}
              className={`p-7 flex flex-col justify-between text-left ${
                plan.popular
                  ? '!border-2 !border-[var(--plat)] !bg-[var(--card2)] shadow-[var(--shadow-hover)]'
                  : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[24px]">
                  <span className="text-xs font-bold text-[var(--plat2)]">
                    {plan.popular ? 'Most Popular' : `Plan 0${idx + 1}`}
                  </span>
                  {annual && (
                    <span className="text-[11px] font-bold text-[var(--em2)] tabular-nums">
                      Save ${yearlySavings.toLocaleString()}/yr
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-2 leading-tight">
                  {plan.name}
                </h3>
                <p className="text-xs text-[var(--mute)] mt-1.5 leading-relaxed font-medium">
                  {plan.tagline}
                </p>

                <div className="mt-6 pb-5 border-b border-[var(--line)]">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-extrabold zg-text-grad tabular-nums">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-[var(--mute)]">/ mo</span>
                  </div>
                  {annual ? (
                    <div className="text-[11px] font-medium text-[var(--mute)] mt-1 tabular-nums">
                      Was <span className="line-through">${plan.monthlyPrice.toLocaleString()}</span> · billed annually
                    </div>
                  ) : (
                    <div className="text-[11px] font-medium text-[var(--mute)] mt-1">
                      Flexible month-to-month cancel anytime
                    </div>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[var(--ink-soft)] font-medium leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--plat)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', plan.servicePreselect)}
                  className={`w-full py-3 px-5 inline-flex items-center justify-center gap-2 text-xs font-extrabold cursor-pointer ${
                    plan.popular ? 'zg-btn-hot' : 'zg-btn-glass'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </TiltCard>
          );
        })}
      </div>
    </div>
  );
};
