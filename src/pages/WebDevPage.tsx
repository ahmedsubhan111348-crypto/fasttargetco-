import React, { useState } from 'react';
import { BarChart2, CheckCircle2, Gauge, Globe, Lock, ShoppingCart } from 'lucide-react';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { WEB_CAPABILITIES } from '../data/siteData';
import type { PageId } from '../types';

interface WebDevPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

type BrowserView = 'corporate' | 'ecommerce' | 'dashboard';

export const WebDevPage: React.FC<WebDevPageProps> = ({ onNavigate }) => {
  const [view, setView] = useState<BrowserView>('corporate');

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero + Interactive Safari/macOS Glass Mockup */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">Web Engineering &amp; E-Commerce Systems</div>
            <h1 className="zg-hd-page">High-speed web platforms built to convert &amp; scale</h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              We engineer authoritative corporate web systems, headless e-commerce storefronts, and
              real-time SaaS portals with sub-second response times and enterprise security.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate('contact', 'Website Development')}
                squircleIcon={<Globe className="w-3.5 h-3.5" />}
              >
                Launch Your Web Platform
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('contact', 'E-Commerce Development')}
              >
                Scope E-Commerce Store
              </LuxuryButton>
            </div>
          </div>

          {/* Interactive macOS / Safari Glass Browser Mockup */}
          <div className="zg-glass-strong overflow-hidden text-left">
            <div className="px-4 sm:px-6 py-3.5 bg-[var(--card2)] border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[var(--plat)]/45" />
                <span className="w-3 h-3 rounded-full bg-[var(--plat2)]/65" />
                <span className="w-3 h-3 rounded-full bg-[var(--em2)]/80" />
              </div>

              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg)] border border-[var(--line)] text-xs text-[var(--mute)] font-semibold min-w-[220px] justify-center">
                <Lock className="w-3 h-3 text-[var(--em2)]" />
                <span>
                  {view === 'corporate'
                    ? 'https://fasttarget.co/enterprise'
                    : view === 'ecommerce'
                      ? 'https://store.fasttarget.co/uae'
                      : 'https://portal.fasttarget.co/analytics'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'corporate', label: 'Corporate' },
                    { id: 'ecommerce', label: 'E-Commerce' },
                    { id: 'dashboard', label: 'Dashboard' },
                  ] as { id: BrowserView; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    className={`px-3.5 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer zg-chip ${
                      view === tab.id ? 'zg-chip-active' : ''
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-10 min-h-[340px]" style={{ background: 'var(--card-tint)' }}>
              {view === 'corporate' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="text-xs font-bold tracking-wider text-[var(--plat)]">
                      Corporate Architecture Preview
                    </div>
                    <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--ink)]">
                      GLOBAL COMMERCE &amp; ENTERPRISE PORTAL
                    </h3>
                    <p className="text-sm text-[var(--mute)] leading-relaxed font-medium">
                      Multi-region corporate presence with Arabic &amp; English localization,
                      structured SEO schema, and instant quote funnels integrated directly into CRM.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold text-[var(--plat2)] tabular-nums">
                      <span>Lighthouse Score: 99/100</span>
                      <span aria-hidden="true" className="text-[var(--mute)]">·</span>
                      <span>TTFB: 38ms Edge CDN</span>
                    </div>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                    {[
                      { label: 'Organic Traffic', val: '+240%' },
                      { label: 'Bounce Reduction', val: '-42%' },
                      { label: 'Core Web Vitals', val: '99/100' },
                      { label: 'Uptime SLA', val: '99.99%' },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="p-4 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] shadow-xs"
                      >
                        <div className="font-display text-2xl font-extrabold zg-text-grad tabular-nums">
                          {card.val}
                        </div>
                        <div className="text-xs font-semibold text-[var(--mute)] mt-1">
                          {card.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {view === 'ecommerce' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-[var(--plat)]">Headless Storefront</div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                        MULTI-CURRENCY D2C &amp; B2B CHECKOUT
                      </h3>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full zg-bg-grad text-[var(--ink-dark)] text-xs font-extrabold">
                      <ShoppingCart className="w-4 h-4" />
                      <span>AED · USD · PKR · Apple Pay</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { item: 'Commercial Logistics Kit', sku: 'SKU-401', price: '$1,240.00' },
                      { item: 'Smart POS Terminal Pack', sku: 'SKU-882', price: '$680.00' },
                      { item: 'Enterprise Bulk Crate', sku: 'SKU-915', price: '$4,950.00' },
                    ].map((prod) => (
                      <div
                        key={prod.sku}
                        className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="text-[11px] font-mono text-[var(--mute)]">{prod.sku}</div>
                          <div className="font-display text-base font-extrabold text-[var(--ink)] mt-1">
                            {prod.item}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-[var(--line)]">
                          <span className="font-display text-lg font-extrabold zg-text-grad tabular-nums">
                            {prod.price}
                          </span>
                          <span className="text-xs font-bold text-[var(--em2)]">In Stock</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {view === 'dashboard' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[var(--plat)]">Real-Time SaaS Console</div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                        INVENTORY, ORDERS &amp; TRADE TELEMETRY
                      </h3>
                    </div>
                    <BarChart2 className="w-6 h-6 text-[var(--plat)]" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    {[
                      { k: 'Active Orders', v: '1,284' },
                      { k: 'Fulfillment Rate', v: '99.2%' },
                      { k: 'API Throughput', v: '14.8k/s' },
                      { k: 'Monthly GMV', v: '$842,000' },
                    ].map((kpi) => (
                      <div
                        key={kpi.k}
                        className="p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)]"
                      >
                        <div className="text-xs font-semibold text-[var(--mute)]">{kpi.k}</div>
                        <div className="font-display text-2xl font-extrabold zg-text-grad mt-1 tabular-nums">
                          {kpi.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9 Specialized Web Capability Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Specialized Capabilities</div>
            <h2 className="zg-hd">Engineered for speed &amp; conversion</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Everything required to launch, localize, integrate, and scale a dependable web
              business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_CAPABILITIES.map((cap, idx) => (
              <TiltCard
                key={cap.title}
                float
                floatDelay={(idx % 3) * -1.8}
                className="p-6 text-left"
              >
                <div className="flex items-start gap-4">
                  <SquircleIcon
                    size="md"
                    variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'amber'}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </SquircleIcon>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)] leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 100% Performance Guarantee Banner */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-glass-tint p-8 sm:p-12 text-center space-y-5">
            <div className="flex justify-center">
              <SquircleIcon size="lg" variant="blue">
                <Gauge className="w-6 h-6" />
              </SquircleIcon>
            </div>
            <div className="zg-kicker">100% Performance Guarantee</div>
            <h2 className="zg-hd zg-hd-sm">Verified Core Web Vitals &amp; clean code handover</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Every web build is benchmarked for mobile speed, accessibility, and zero layout-shift
              stability before production sign-off.
            </p>
            <div className="pt-2 flex justify-center">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate('contact', 'Website Development')}
              >
                Request Web Proposal
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
