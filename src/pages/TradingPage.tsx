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
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">General Trading &amp; Global Procurement</div>
            <h1 className="zg-hd-page">
              Trusted B2B sourcing &amp; cross-border trade execution
            </h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              Anchored in Dubai and connected across Asia and Europe, FAST TARGET CO (General
              Trading) executes end-to-end commercial procurement, factory inspection, customs
              clearance, and port-to-port fulfillment.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Operational Framework</div>
            <h2 className="zg-hd">Six pillars of general trading excellence</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Documented inspection gates, customs readiness, and milestone protection on every
              commercial order.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRADING_PILLARS.map((pillar, idx) => (
              <TiltCard key={pillar.title} float floatDelay={(idx % 3) * -1.8} className="p-7">
                <SquircleIcon
                  size="md"
                  variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'amber'}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </SquircleIcon>
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)] mt-4 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                  {pillar.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Global Hub Operations + Light Glass Trade Assurance & Escrow Card */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <TiltCard className="lg:col-span-7 p-8">
              <div className="flex items-center gap-3.5 mb-6">
                <SquircleIcon size="md" variant="blue">
                  <Building2 className="w-5 h-5" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-[var(--plat)]">Dual-Hub Coordination</div>
                  <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-0.5 leading-tight">
                    Global Hub Operations (Dubai &amp; Pakistan)
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] space-y-2.5">
                  <div className="text-xs font-bold text-[var(--plat)]">Dubai Operations Hub</div>
                  <p className="text-xs text-[var(--mute)] leading-relaxed font-medium">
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
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--ink)] hover:text-[var(--plat2)] cursor-pointer tabular-nums pt-1 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--plat)]" />
                    {BRAND.uaePhone}
                  </button>
                </div>

                <div className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] space-y-2.5">
                  <div className="text-xs font-bold text-[var(--em2)]">Pakistan Operations Hub</div>
                  <p className="text-xs text-[var(--mute)] leading-relaxed font-medium">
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
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--ink)] hover:text-[var(--em2)] cursor-pointer tabular-nums pt-1 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--em2)]" />
                    {BRAND.pakistanPhone}
                  </button>
                </div>
              </div>
            </TiltCard>

            <div className="lg:col-span-5 zg-glass-tint p-8 flex flex-col justify-between gap-6">
              <div>
                <SquircleIcon size="md" variant="emerald">
                  <ShieldCheck className="w-5 h-5" />
                </SquircleIcon>
                <div className="text-xs font-bold tracking-wider text-[var(--plat)] mt-5">
                  Trade Assurance &amp; Escrow
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1.5 leading-tight">
                  PROTECTED MILESTONE <span className="zg-text-grad">SETTLEMENTS</span>
                </h3>
                <p className="text-sm text-[var(--mute)] mt-3 leading-relaxed font-medium">
                  Every bulk trade order is governed by documented inspection gates, verified Bills
                  of Lading, and structured Letter of Credit or milestone escrow safeguards.
                </p>
              </div>
              <LuxuryButton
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
