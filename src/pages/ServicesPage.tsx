import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock, Layers, X } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';
import { SquircleIcon } from '../components/SquircleIcon';
import { LuxuryButton } from '../components/LuxuryButton';
import { ServiceIcon } from '../components/ServiceIcon';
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
    <div className="pt-28 sm:pt-32 pb-24 space-y-14">
      {/* Header + Filter Bar */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              End-to-End Service Portfolio
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
              SOLUTIONS BUILT FOR COMMERCIAL VELOCITY
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Select a service category below or click any capability card to inspect our full
              technical scope, client deliverables, and timelines.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs w-fit">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 Service TiltCards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((svc) => (
              <TiltCard
                key={svc.id}
                onClick={() => setActiveService(svc)}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <SquircleIcon size="md" variant={svc.variant}>
                      <ServiceIcon name={svc.iconName} />
                    </SquircleIcon>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {svc.timeline}
                    </span>
                  </div>
                  <div className="mt-5 text-[11px] font-bold text-sky-600">{svc.category}</div>
                  <h2 className="font-display text-xl font-extrabold text-slate-900 mt-1">
                    {svc.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Inspect Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 sm:p-7 bg-gradient-to-br from-blue-50 via-sky-50/60 to-white border-b border-slate-100 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <SquircleIcon size="lg" variant={activeService.variant}>
                    <ServiceIcon name={activeService.iconName} className="w-6 h-6" />
                  </SquircleIcon>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-sky-700">
                      <span>{activeService.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {activeService.timeline}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-black text-slate-900 mt-1">
                      {activeService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  aria-label="Close service details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeService.fullDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                      <Layers className="w-4 h-4 text-blue-600" />
                      <span>Core Technical Scope</span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeService.technicalScope.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Client Deliverables</span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
