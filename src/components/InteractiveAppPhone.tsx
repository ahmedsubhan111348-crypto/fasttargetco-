import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  Send,
  ShieldCheck,
  Ship,
  Wallet,
  Wifi,
} from 'lucide-react';
import { SquircleIcon } from './SquircleIcon';

type PhoneTab = 'overview' | 'trading' | 'metrics' | 'wallet';

export const InteractiveAppPhone: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PhoneTab>('overview');
  const [balanceHidden, setBalanceHidden] = useState(false);

  return (
    <div className="relative mx-auto w-[300px] sm:w-[320px] select-none">
      {/* Ambient soft backdrop glow */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-blue-500/20 via-sky-400/15 to-transparent blur-2xl rounded-full pointer-events-none" />

      {/* iPhone 16 Pro Titanium Frame */}
      <div className="relative rounded-[48px] bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-[10px] shadow-[0_32px_70px_-18px_rgba(15,23,42,0.45)] border border-slate-700/80">
        {/* Screen */}
        <div className="relative rounded-[38px] bg-[#F8FAFC] overflow-hidden border border-slate-950/80 flex flex-col h-[600px]">
          {/* Dynamic Island + 5G Status Bar */}
          <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-900 bg-white">
            <span className="tabular-nums">9:41</span>
            <div className="w-[88px] h-[24px] rounded-full bg-slate-950 flex items-center justify-end px-2.5">
              <span className="w-2 h-2 rounded-full bg-sky-400/80" />
            </div>
            <div className="flex items-center gap-1.5 text-slate-800">
              <span className="text-[10px] font-bold">5G</span>
              <Wifi className="w-3 h-3" />
              <div className="w-5 h-2.5 rounded-[3px] border border-slate-800 p-[1.5px] flex items-center">
                <div className="w-full h-full bg-slate-900 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Body */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5 bg-[#F8FAFC]">
            {activeTab === 'overview' && (
              <>
                <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-sky-500 p-4 text-white shadow-lg">
                  <div className="flex items-center justify-between text-xs text-sky-100 mb-1">
                    <span>Global Trade Balance</span>
                    <button
                      type="button"
                      onClick={() => setBalanceHidden((v) => !v)}
                      className="p-1 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                      aria-label={balanceHidden ? 'Show balance' : 'Hide balance'}
                    >
                      {balanceHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="font-display text-2xl font-extrabold tracking-tight tabular-nums">
                    {balanceHidden ? '••••••••••' : '$1,480,250.00'}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-sky-100">
                    <span>AED / USD Multi-Desk</span>
                    <span className="font-semibold text-white tabular-nums">+18.4% QoQ</span>
                  </div>
                </div>

                {/* 4 Squircle Quick Actions */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {[
                    { label: 'Dispatch', icon: <Send className="w-4 h-4" />, tab: 'trading' as PhoneTab },
                    { label: 'Analytics', icon: <BarChart3 className="w-4 h-4" />, tab: 'metrics' as PhoneTab },
                    { label: 'Pay Desk', icon: <CreditCard className="w-4 h-4" />, tab: 'wallet' as PhoneTab },
                    { label: 'Escrow', icon: <ShieldCheck className="w-4 h-4" />, tab: 'wallet' as PhoneTab },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveTab(item.tab)}
                      className="flex flex-col items-center gap-1.5 py-1.5 rounded-xl hover:bg-white transition-colors cursor-pointer"
                    >
                      <SquircleIcon size="sm" variant="white">
                        {item.icon}
                      </SquircleIcon>
                      <span className="text-[10px] font-semibold text-slate-700">{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Digital Sprint Progress */}
                <div className="rounded-2xl bg-white p-3.5 border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-slate-900">Digital Sprint Milestone</span>
                    <span className="font-semibold text-blue-600 tabular-nums">92% Ready</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-blue-600 to-sky-400" />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span>iOS + Cloud Release Candidate</span>
                    <span className="text-emerald-600 font-semibold">QA Verified</span>
                  </div>
                </div>

                {/* Live Telemetry Feed */}
                <div className="rounded-2xl bg-white p-3.5 border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">Live Telemetry</span>
                    <Activity className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-t border-slate-100 pt-2">
                    <span className="text-slate-600">Jebel Ali → Karachi Manifest</span>
                    <span className="font-semibold text-slate-900 tabular-nums">12.4t Cleared</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-t border-slate-100 pt-2">
                    <span className="text-slate-600">Checkout API P95 Latency</span>
                    <span className="font-semibold text-emerald-600 tabular-nums">42 ms</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'trading' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-white p-4 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-900 mb-1">
                    Middle East–Asia Transit Lanes
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Active commercial corridors coordinated via Dubai &amp; Pakistan desks.
                  </p>
                  <div className="space-y-2.5">
                    {[
                      { lane: 'Dubai → Islamabad', cargo: 'Enterprise Hardware', eta: '2 Days Air', state: 'In Transit' },
                      { lane: 'Shanghai → Jebel Ali', cargo: 'Commercial Bulk', eta: '14 Days Sea', state: 'Customs Cleared' },
                      { lane: 'Karachi → Rotterdam', cargo: 'Textile & Agro', eta: '16 Days Sea', state: 'Scheduled' },
                    ].map((row) => (
                      <div
                        key={row.lane}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-900">
                          <span>{row.lane}</span>
                          <span className="text-[10px] text-blue-600">{row.state}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                          <span>{row.cargo}</span>
                          <span className="tabular-nums">{row.eta}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'metrics' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-white p-4 border border-slate-200/80">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900">Traffic &amp; Trades</span>
                    <span className="text-xs font-extrabold text-emerald-600 inline-flex items-center gap-0.5 tabular-nums">
                      +320% <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-4">
                    Combined web conversion &amp; B2B trade volume index
                  </p>
                  <div className="h-36 flex items-end gap-2 pt-2">
                    {[34, 48, 42, 66, 74, 88, 100].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                        <div className="w-full bg-slate-100 rounded-t-lg h-28 flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300"
                            style={{ height: `${val}%` }}
                          />
                        </div>
                        <span className="text-[9px] font-medium text-slate-500 tabular-nums">
                          M{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-white p-3 border border-slate-200/80">
                    <div className="text-[10px] text-slate-500">App Crash-Free</div>
                    <div className="font-display text-lg font-bold text-slate-900 tabular-nums">
                      99.94%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-3 border border-slate-200/80">
                    <div className="text-[10px] text-slate-500">Frame Rate</div>
                    <div className="font-display text-lg font-bold text-blue-600 tabular-nums">
                      120 Hz
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wallet' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4 text-white shadow-lg">
                  <div className="flex items-center justify-between text-[11px] text-sky-300 mb-6">
                    <span>FAST TARGET Business Card</span>
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="font-mono text-sm tracking-widest mb-4 tabular-nums">
                    •••• •••• •••• 8824
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <div>
                      <div className="text-slate-400 text-[9px]">ACCOUNT HOLDER</div>
                      <div className="font-semibold">FAST TARGET CO</div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-400 text-[9px]">SETTLEMENT</div>
                      <div className="font-semibold text-emerald-400">Multi-Currency</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-3.5 border border-slate-200/80 space-y-2">
                  <div className="text-xs font-bold text-slate-900">Recent Settlements</div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-600">LC Escrow #FT-904</span>
                    <span className="font-semibold text-emerald-600 tabular-nums">+$84,000</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-600">SaaS Retainer UAE</span>
                    <span className="font-semibold text-emerald-600 tabular-nums">+$18,500</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tab Bar */}
          <div className="bg-white border-t border-slate-200 px-3 py-2 grid grid-cols-4 gap-1">
            {[
              { id: 'overview' as PhoneTab, label: 'Overview', icon: <Globe className="w-4 h-4" /> },
              { id: 'trading' as PhoneTab, label: 'Trading', icon: <Ship className="w-4 h-4" /> },
              { id: 'metrics' as PhoneTab, label: 'Metrics', icon: <BarChart3 className="w-4 h-4" /> },
              { id: 'wallet' as PhoneTab, label: 'Wallet', icon: <Wallet className="w-4 h-4" /> },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-0.5 py-1.5 rounded-xl text-[10px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
