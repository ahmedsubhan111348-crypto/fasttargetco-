import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { HeroVisual } from '../components/HeroVisual';
import { InteractiveAppPhone } from '../components/InteractiveAppPhone';
import { InteractiveTradeMap } from '../components/InteractiveTradeMap';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { ServiceIcon } from '../components/ServiceIcon';
import {
  APP_STAGES,
  BRAND,
  CORE_SERVICES,
  STATS,
  WHY_US_PILLARS,
} from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Hero + HeroVisual */}
      <section className="pt-28 sm:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="text-xs font-bold tracking-widest uppercase text-sky-600">
                FAST TARGET CO (General Trading) · Dubai &amp; Pakistan
              </div>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-black tracking-tight text-slate-900 leading-[1.05] text-balance">
                {BRAND.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {BRAND.subtagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LuxuryButton
                  size="lg"
                  onClick={() => onNavigate('contact')}
                  squircleIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Start Your Project
                </LuxuryButton>
                <LuxuryButton
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigate('services')}
                >
                  Explore Services
                </LuxuryButton>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() =>
                    void requestAuthBeforeCall({
                      desk: 'UAE Desk',
                      phoneNumber: BRAND.uaePhone,
                      href: BRAND.uaePhoneHref,
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span className="tabular-nums">UAE: {BRAND.uaePhone}</span>
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() =>
                    void requestAuthBeforeCall({
                      desk: 'Pakistan Desk',
                      phoneNumber: BRAND.pakistanPhone,
                      href: BRAND.pakistanPhoneHref,
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="tabular-nums">PK: {BRAND.pakistanPhone}</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <HeroVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Company Intro + 4 STATS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_16px_48px_-16px_rgba(15,23,42,0.08)] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-7">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
                  Corporate Identity
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                  BUILT FOR BUSINESS. DESIGNED FOR THE FUTURE.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Operating from our UAE trade headquarters and Pakistan engineering studio, we
                  unite reliable global sourcing with high-velocity web, mobile, UI/UX, and growth
                  systems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-slate-100">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/70"
                >
                  <div className="font-display text-3xl sm:text-4xl font-black text-blue-600 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="font-display text-base font-bold text-slate-900 mt-1">
                    {stat.label}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 8 Core Services Cards Grid */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
                Core Capabilities
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                EIGHT PILLARS OF DIGITAL &amp; TRADE EXECUTION
              </h2>
            </div>
            <LuxuryButton variant="secondary" onClick={() => onNavigate('services')}>
              View Full Capabilities
            </LuxuryButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_SERVICES.map((svc) => (
              <TiltCard
                key={svc.id}
                onClick={() => onNavigate(svc.deepDivePage || 'services')}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <SquircleIcon size="md" variant={svc.variant}>
                    <ServiceIcon name={svc.iconName} />
                  </SquircleIcon>
                  <div className="mt-5 text-[11px] font-semibold text-sky-700">
                    {svc.category} · {svc.timeline}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900 mt-1">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Explore Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. App Development Spotlight */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="text-xs font-bold uppercase tracking-widest text-sky-400">
                  Mobile Engineering Spotlight
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight leading-tight text-balance">
                  TURN YOUR IDEA INTO AN AWARD-WINNING APP
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  From enterprise fintech and B2B trade telemetry to consumer commerce, we engineer
                  120Hz mobile applications across iOS and Android with strict security and real-time
                  cloud synchronization.
                </p>

                <div className="space-y-3 pt-2">
                  {APP_STAGES.map((stage) => (
                    <div
                      key={stage.id}
                      className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/5 border border-white/10"
                    >
                      <span className="font-mono text-xs font-bold text-sky-400 pt-0.5 tabular-nums">
                        {stage.step}
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-white">
                          {stage.title} — {stage.headline}
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">{stage.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <LuxuryButton variant="glass" onClick={() => onNavigate('app-dev')}>
                    Explore App Engineering
                  </LuxuryButton>
                  <LuxuryButton
                    variant="primary"
                    onClick={() => onNavigate('contact', 'Mobile App Development')}
                  >
                    Build Your App
                  </LuxuryButton>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center">
                <InteractiveAppPhone />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. General Trading Section with InteractiveTradeMap */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
                Cross-Border General Trading
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                DUBAI-ANCHORED SUPPLY &amp; PROCUREMENT CORRIDORS
              </h2>
            </div>
            <LuxuryButton variant="secondary" onClick={() => onNavigate('trading')}>
              Inspect Trading Desk
            </LuxuryButton>
          </div>
          <InteractiveTradeMap />
        </div>
      </section>

      {/* 6. Why Fast Target Co 6 Pillars */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
              The Fast Target Advantage
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              WHY LEADING ENTERPRISES PARTNER WITH US
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_US_PILLARS.map((pillar, index) => (
              <TiltCard key={pillar.title} className="p-6">
                <div className="flex items-start gap-4">
                  <SquircleIcon size="md" variant={index % 2 === 0 ? 'blue' : 'dark'}>
                    <CheckCircle2 className="w-5 h-5" />
                  </SquircleIcon>
                  <div>
                    <div className="text-xs font-mono font-bold text-sky-600 tabular-nums">
                      0{index + 1}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900 mt-0.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Blue Gradient CTA Banner */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white p-8 sm:p-12 lg:p-14 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.45)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-100">
                <ShieldCheck className="w-4 h-4" />
                <span>Ready for Launch or Bulk Trade Procurement</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight">
                READY TO MOVE YOUR BUSINESS FORWARD?
              </h2>
              <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
                Speak directly with our UAE or Pakistan operations desk, or submit your scope to
                receive a structured engineering &amp; commercial proposal within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <LuxuryButton variant="secondary" size="lg" onClick={() => onNavigate('contact')}>
                Start Project Proposal
              </LuxuryButton>
              <LuxuryButton
                variant="glass"
                size="lg"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'UAE Desk',
                    phoneNumber: BRAND.uaePhone,
                    href: BRAND.uaePhoneHref,
                  })
                }
              >
                Call UAE Desk
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
