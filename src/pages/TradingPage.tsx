import React from 'react';
import { Building2, CheckCircle2, Phone, ShieldCheck, Ship } from 'lucide-react';
import { InteractiveTradeMap } from '../components/InteractiveTradeMap';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { BRAND, TRADING_PILLARS } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface TradingPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const TradingPage: React.FC<TradingPageProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();

  return (
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              General Trading &amp; Global Procurement
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
              TRUSTED B2B SOURCING &amp; CROSS-BORDER TRADE EXECUTION
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Anchored in Dubai and connected across Asia and Europe, FAST TARGET CO (General
              Trading) executes end-to-end commercial procurement, factory inspection, customs
              clearance, and port-to-port fulfillment.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate('contact', 'General Trading')}
                squircleIcon={<Ship className="w-3.5 h-3.5" />}
              >
                Submit Bulk Trade RFQ
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'UAE Desk',
                    phoneNumber: BRAND.uaePhone,
                    href: BRAND.uaePhoneHref,
                  })
                }
              >
                Call Dubai Trade Desk
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>

      {/* InteractiveTradeMap */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveTradeMap />
        </div>
      </section>

      {/* 6 General Trading Pillars TiltCards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
              Operational Framework
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
              SIX PILLARS OF GENERAL TRADING EXCELLENCE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRADING_PILLARS.map((pillar, idx) => (
              <TiltCard key={pillar.title} className="p-6">
                <SquircleIcon size="md" variant={idx % 2 === 0 ? 'blue' : 'dark'}>
                  <CheckCircle2 className="w-5 h-5" />
                </SquircleIcon>
                <h3 className="font-display text-xl font-extrabold text-slate-900 mt-4">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pillar.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Global Hub Operations + Trade Assurance & Escrow Card */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <TiltCard className="lg:col-span-7 p-8">
              <div className="flex items-center gap-3 mb-5">
                <SquircleIcon size="md" variant="blue">
                  <Building2 className="w-5 h-5" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-blue-600">Dual-Hub Coordination</div>
                  <h3 className="font-display text-2xl font-black text-slate-900">
                    Global Hub Operations (Dubai &amp; Pakistan)
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 space-y-2">
                  <div className="text-xs font-bold text-blue-600">Dubai Operations Hub</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Jebel Ali import/re-export management, GCC distribution, supplier contracts, and
                    commercial invoicing.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      void requestAuthBeforeCall({
                        desk: 'UAE Desk',
                        phoneNumber: BRAND.uaePhone,
                        href: BRAND.uaePhoneHref,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    {BRAND.uaePhone}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 space-y-2">
                  <div className="text-xs font-bold text-emerald-700">Pakistan Operations Hub</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Islamabad &amp; Karachi export sourcing, quality verification, and digital
                    logistics tracking systems.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      void requestAuthBeforeCall({
                        desk: 'Pakistan Desk',
                        phoneNumber: BRAND.pakistanPhone,
                        href: BRAND.pakistanPhoneHref,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-700 cursor-pointer tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    {BRAND.pakistanPhone}
                  </button>
                </div>
              </div>
            </TiltCard>

            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 flex flex-col justify-between gap-6">
              <div>
                <SquircleIcon size="md" variant="emerald">
                  <ShieldCheck className="w-5 h-5" />
                </SquircleIcon>
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mt-5">
                  Trade Assurance &amp; Escrow
                </div>
                <h3 className="font-display text-2xl font-black mt-1">
                  PROTECTED MILESTONE SETTLEMENTS
                </h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Every bulk trade order is governed by documented inspection gates, verified Bills
                  of Lading, and structured Letter of Credit or milestone escrow safeguards.
                </p>
              </div>
              <LuxuryButton
                variant="glass"
                fullWidth
                onClick={() => onNavigate('contact', 'General Trading')}
              >
                Request Trade Consultation
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
