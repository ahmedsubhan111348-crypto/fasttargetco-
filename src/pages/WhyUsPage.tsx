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
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">Why Partner With FAST TARGET CO</div>
            <h1 className="zg-hd-page">
              Engineered accountability across code &amp; commerce
            </h1>
            <p className="zg-hd-intro text-base sm:text-lg">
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
              <TiltCard key={pillar.title} float floatDelay={(idx % 3) * -1.8} className="p-7">
                <SquircleIcon
                  size="md"
                  variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'amber'}
                >
                  <Award className="w-5 h-5" />
                </SquircleIcon>
                <h2 className="font-display text-xl font-extrabold text-[var(--ink)] mt-4 leading-snug">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                  {pillar.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Comparison Matrix Table */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Agency Comparison Matrix</div>
            <h2 className="zg-hd">Fast Target Co vs traditional alternatives</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              A straightforward look at how our integrated dual-hub model compares to fragmented
              vendors.
            </p>
          </div>

          <div className="zg-glass-strong overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--card2)]">
                  <th className="py-4 px-6 font-display text-sm font-extrabold text-[var(--ink)]">
                    Evaluation Criteria
                  </th>
                  <th className="py-4 px-6 font-display text-sm font-extrabold text-[var(--plat2)] bg-[var(--plat-soft)]">
                    FAST TARGET CO
                  </th>
                  <th className="py-4 px-6 font-display text-sm font-bold text-[var(--mute)]">
                    Traditional Agency / Freelancers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[var(--plat-soft)] transition-colors">
                    <td className="py-4 px-6 font-bold text-[var(--ink)]">{row.feature}</td>
                    <td className="py-4 px-6 bg-[var(--plat-soft)] font-semibold text-[var(--ink)]">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--em2)] shrink-0" />
                        <span>{row.ftc}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-[var(--mute)] font-medium">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-[var(--mute)]/70 shrink-0" />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Verified Client Outcomes</div>
            <h2 className="zg-hd">Trusted by commercial &amp; digital leaders</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Hear directly from managing directors and procurement leads operating across Dubai and
              Pakistan.
            </p>
            <div className="mt-6 flex justify-center">
              <LuxuryButton
                onClick={() => onNavigate('contact')}
                squircleIcon={<ShieldCheck className="w-3.5 h-3.5" />}
              >
                Start Your Engagement
              </LuxuryButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <TiltCard
                key={t.name}
                float
                floatDelay={idx * -2.0}
                className="p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <SquircleIcon
                      size="sm"
                      variant={idx === 0 ? 'blue' : idx === 1 ? 'emerald' : 'amber'}
                    >
                      <Quote className="w-4 h-4" />
                    </SquircleIcon>
                    <span className="px-3 py-1 rounded-full bg-[var(--card2)] border border-[var(--line)] text-xs font-extrabold zg-text-grad tabular-nums">
                      {t.metric}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-medium">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--line)]">
                  <div className="font-display text-base font-extrabold text-[var(--ink)]">
                    {t.name}
                  </div>
                  <div className="text-xs font-semibold text-[var(--mute)] mt-0.5">{t.role}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
