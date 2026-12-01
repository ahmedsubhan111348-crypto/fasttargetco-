import React, { useState } from 'react';
import { CheckCircle2, Globe, Lock, ShoppingCart, BarChart2, Gauge } from 'lucide-react';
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
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero + Interactive Safari/macOS Mockup */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Web Engineering &amp; E-Commerce Systems
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
              HIGH-SPEED WEB PLATFORMS BUILT TO CONVERT &amp; SCALE
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We engineer authoritative corporate web systems, headless e-commerce storefronts, and
              real-time SaaS portals with sub-second response times and enterprise security.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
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

          {/* Interactive macOS / Safari Browser Mockup */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_28px_70px_-18px_rgba(15,23,42,0.14)] overflow-hidden">
            {/* macOS Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-slate-100/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>

              <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 font-medium min-w-[220px] justify-center">
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>
                  {view === 'corporate'
                    ? 'https://fasttarget.co/enterprise'
                    : view === 'ecommerce'
                      ? 'https://store.fasttarget.co/uae'
                      : 'https://portal.fasttarget.co/analytics'}
                </span>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70">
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
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      view === tab.id
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Browser Viewport */}
            <div className="p-6 sm:p-10 bg-gradient-to-br from-[#F8FAFC] via-white to-sky-50/40 min-h-[340px]">
              {view === 'corporate' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Corporate Architecture Preview
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                      GLOBAL COMMERCE &amp; ENTERPRISE PORTAL
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Multi-region corporate presence with Arabic &amp; English localization,
                      structured SEO schema, and instant quote funnels integrated directly into CRM.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <span className="text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200 tabular-nums">
                        Lighthouse Score: 99/100
                      </span>
                      <span className="text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200 tabular-nums">
                        TTFB: 38ms Edge CDN
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                    {[
                      { label: 'Organic Traffic', val: '+240%' },
                      { label: 'Bounce Reduction', val: '-42%' },
                      { label: 'Core Web Vitals', val: '99/100' },
                      { label: 'Uptime SLA', val: '99.99%' },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                      >
                        <div className="font-display text-xl font-black text-blue-600 tabular-nums">
                          {card.val}
                        </div>
                        <div className="text-xs font-medium text-slate-600 mt-1">{card.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {view === 'ecommerce' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-rose-600">Headless Storefront</div>
                      <h2 className="font-display text-2xl font-black text-slate-900">
                        MULTI-CURRENCY D2C &amp; B2B CHECKOUT
                      </h2>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">
                      <ShoppingCart className="w-4 h-4 text-sky-400" />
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
                        className="p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="text-[11px] font-mono text-slate-400">{prod.sku}</div>
                          <div className="font-display text-base font-bold text-slate-900 mt-1">
                            {prod.item}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="font-display text-base font-black text-blue-600 tabular-nums">
                            {prod.price}
                          </span>
                          <span className="text-xs font-semibold text-emerald-600">In Stock</span>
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
                      <div className="text-xs font-bold text-blue-600">Real-Time SaaS Console</div>
                      <h2 className="font-display text-2xl font-black text-slate-900">
                        INVENTORY, ORDERS &amp; TRADE TELEMETRY
                      </h2>
                    </div>
                    <BarChart2 className="w-6 h-6 text-blue-600" />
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
                        className="p-4 rounded-2xl bg-white border border-slate-200/80"
                      >
                        <div className="text-xs text-slate-500">{kpi.k}</div>
                        <div className="font-display text-2xl font-black text-slate-900 mt-1 tabular-nums">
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

      {/* 9 Specialized Web Capability TiltCards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
              Specialized Capabilities
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
              ENGINEERED FOR SPEED, SECURITY &amp; CONVERSION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WEB_CAPABILITIES.map((cap, idx) => (
              <TiltCard key={cap.title} className="p-6">
                <div className="flex items-start gap-4">
                  <SquircleIcon size="md" variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'dark' : 'emerald'}>
                    <CheckCircle2 className="w-5 h-5" />
                  </SquircleIcon>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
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
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <SquircleIcon size="lg" variant="glow">
                <Gauge className="w-6 h-6" />
              </SquircleIcon>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  100% Performance Guarantee
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-black mt-1">
                  VERIFIED CORE WEB VITALS &amp; CLEAN CODE HANDOVER
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Every web build is benchmarked for mobile speed, accessibility, and zero
                  layout-shift stability before production sign-off.
                </p>
              </div>
            </div>
            <LuxuryButton size="lg" onClick={() => onNavigate('contact', 'Website Development')}>
              Request Web Proposal
            </LuxuryButton>
          </div>
        </div>
      </section>
    </div>
  );
};
