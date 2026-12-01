import React from 'react';
import { Award, CheckCircle2, Quote, ShieldCheck, XCircle } from 'lucide-react';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { COMPARISON_ROWS, TESTIMONIALS, WHY_US_PILLARS } from '../data/siteData';
import type { PageId } from '../types';

interface WhyUsPageProps {
  onNavigate: (page: PageId) => void;
}

export const WhyUsPage: React.FC<WhyUsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Why Partner With FAST TARGET CO
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
              ENGINEERED ACCOUNTABILITY ACROSS CODE &amp; COMMERCE
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Businesses choose FAST TARGET CO because we replace fragmented freelancers and slow
              traditional agencies with senior engineering, transparent milestones, and dual-hub
              execution.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Pillars TiltCards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US_PILLARS.map((pillar, idx) => (
              <TiltCard key={pillar.title} className="p-6">
                <SquircleIcon size="md" variant={idx % 2 === 0 ? 'blue' : 'dark'}>
                  <Award className="w-5 h-5" />
                </SquircleIcon>
                <h2 className="font-display text-xl font-extrabold text-slate-900 mt-4">
                  {pillar.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pillar.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Comparison Matrix Table */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
              Agency Comparison Matrix
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
              FAST TARGET CO VS TRADITIONAL ALTERNATIVES
            </h2>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_18px_48px_-16px_rgba(15,23,42,0.08)] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-4 px-6 font-display text-sm font-extrabold text-slate-900">
                    Evaluation Criteria
                  </th>
                  <th className="py-4 px-6 font-display text-sm font-extrabold text-blue-700 bg-blue-50/60">
                    FAST TARGET CO
                  </th>
                  <th className="py-4 px-6 font-display text-sm font-bold text-slate-500">
                    Traditional Agency / Freelancers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-6 font-semibold text-slate-900">{row.feature}</td>
                    <td className="py-4 px-6 bg-blue-50/30 font-semibold text-blue-900">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{row.ftc}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3 Client Testimonials */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
                Verified Client Outcomes
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
                TRUSTED BY COMMERCIAL &amp; DIGITAL LEADERS
              </h2>
            </div>
            <LuxuryButton
              onClick={() => onNavigate('contact')}
              squircleIcon={<ShieldCheck className="w-3.5 h-3.5" />}
            >
              Start Your Engagement
            </LuxuryButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <TiltCard key={t.name} className="p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <SquircleIcon size="sm" variant="blue">
                      <Quote className="w-4 h-4" />
                    </SquircleIcon>
                    <span className="text-xs font-bold text-emerald-700 tabular-nums">
                      {t.metric}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{t.role}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
