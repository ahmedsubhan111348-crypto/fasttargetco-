import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Layers, X } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';
import { SquircleIcon } from '../components/SquircleIcon';
import { LuxuryButton } from '../components/LuxuryButton';
import { ServiceIcon } from '../components/ServiceIcon';
import { ServiceArtwork } from '../components/ServiceArtwork';
import { CORE_SERVICES } from '../data/siteData';
import type { PageId, ServiceCategory, ServiceItem } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All Services',
  'Digital & Software',
  'UI/UX & Branding',
  'Social & Marketing',
  'General Trading',
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All Services');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const filteredServices =
    selectedCategory === 'All Services'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-14">
      {/* Centered Header + Glass Filter Chips */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">End-to-End Service Portfolio</div>
            <h1 className="zg-hd-page">Solutions built for commercial velocity</h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              Filter by discipline or click any floating card to inspect our full technical scope,
              client deliverables, and turnaround timelines.
            </p>
          </div>

          {/* Centered Glass Pill Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 text-xs whitespace-nowrap shrink-0 cursor-pointer zg-chip ${
                    active ? 'zg-chip-active' : ''
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Floating Glass Cards Grid (auto-fill, min 290px) */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(290px,1fr))]">
            {filteredServices.map((svc, idx) => (
              <TiltCard
                key={svc.id}
                float
                floatDelay={(idx % 4) * -1.5}
                className="p-4 flex flex-col justify-between text-left"
              >
                <button
                  type="button"
                  onClick={() => setActiveService(svc)}
                  className="text-left w-full block cursor-pointer group"
                >
                  <ServiceArtwork service={svc} />
                  <div className="px-1.5 pt-4">
                    <h3 className="font-display text-xl font-extrabold text-[var(--ink)] leading-snug group-hover:text-[var(--plat2)] transition-colors">
                      {svc.title}
                    </h3>
                    <div className="text-xs font-semibold text-[var(--mute)] mt-1">
                      Dubai &amp; Pakistan Desks · {svc.timeline}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--mute)] mt-2.5 leading-relaxed font-medium">
                      {svc.shortDesc}
                    </p>
                  </div>
                </button>

                <div className="mt-5 px-1.5 pt-4 border-t border-[var(--line)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveService(svc)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--plat2)] hover:underline cursor-pointer"
                  >
                    <span>Inspect Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', svc.title)}
                    className="zg-btn-primary px-4 py-1.5 text-xs cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Detail Modal */}
      {activeService && (
        <div
          onClick={() => setActiveService(null)}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 zg-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="zg-glass-strong w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col text-left"
          >
            <div
              className="p-6 sm:p-7 border-b border-[var(--line)] flex items-start justify-between gap-4"
              style={{ background: 'var(--modal-head-bg)' }}
            >
              <div className="flex items-start gap-4">
                <SquircleIcon size="lg" variant={activeService.variant}>
                  <ServiceIcon name={activeService.iconName} className="w-6 h-6" />
                </SquircleIcon>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--plat)]">
                    <span>{activeService.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {activeService.timeline}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1">
                    {activeService.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="w-9 h-9 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                aria-label="Close service details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
              <p className="text-sm sm:text-base text-[var(--mute)] leading-relaxed font-medium">
                {activeService.fullDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)] mb-3">
                    <Layers className="w-4 h-4 text-[var(--plat)]" />
                    <span>Core Technical Scope</span>
                  </div>
                  <ul className="space-y-2.5">
                    {activeService.technicalScope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--mute)] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--plat)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)] mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[var(--em2)]" />
                    <span>Client Deliverables</span>
                  </div>
                  <ul className="space-y-2.5">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--mute)] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--em2)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[var(--card2)] border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
              {activeService.deepDivePage ? (
                <LuxuryButton
                  variant="secondary"
                  onClick={() => {
                    const target = activeService.deepDivePage!;
                    setActiveService(null);
                    onNavigate(target);
                  }}
                >
                  Deep Dive Page
                </LuxuryButton>
              ) : (
                <div />
              )}
              <LuxuryButton
                onClick={() => {
                  const title = activeService.title;
                  setActiveService(null);
                  onNavigate('contact', title);
                }}
                squircleIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Request Quote
              </LuxuryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
