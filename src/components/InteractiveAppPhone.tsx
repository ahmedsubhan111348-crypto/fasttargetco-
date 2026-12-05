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
    <div className="relative mx-auto w-[296px] sm:w-[320px] select-none pb-8">
      {/* Ambient platinum-emerald glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: 'var(--grad)' }}
      />

      {/* Brushed obsidian-titanium frame */}
      <div
        className="zg-float-hero relative rounded-[48px] p-[10px] border border-[var(--plat-line)]"
        style={{
          background: 'var(--phone-bezel)',
          boxShadow: 'var(--shadow)',
        }}
      >
        {/* Screen */}
        <div className="relative rounded-[38px] bg-[var(--bg)] overflow-hidden border border-[var(--line)] flex flex-col h-[590px]">
          {/* Dynamic Island + 5G Status Bar */}
          <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-bold text-[var(--ink)] bg-[var(--card)]/90 backdrop-blur-md">
            <span className="tabular-nums">9:41</span>
            <div className="w-[86px] h-[23px] rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-end px-2.5">
              <span className="w-2 h-2 rounded-full bg-[var(--em2)]" />
            </div>
            <div className="flex items-center gap-1.5 text-[var(--ink)]">
              <span className="text-[10px] font-extrabold">5G</span>
              <Wifi className="w-3 h-3" />
              <div className="w-5 h-2.5 rounded-[3px] border border-[var(--plat)] p-[1.5px] flex items-center">
                <div className="w-full h-full bg-[var(--plat2)] rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Body */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5 bg-[var(--bg)]">
            {activeTab === 'overview' && (
              <>
                <div
                  className="rounded-3xl p-4 text-[var(--ink-dark)] shadow-[var(--shadow-sm)] border border-[var(--plat-line-strong)]"
                  style={{ background: 'var(--grad)' }}
                >
                  <div className="flex items-center justify-between text-xs text-[var(--ink-dark)]/80 font-semibold mb-1">
                    <span>Global Trade Balance</span>
                    <button
                      type="button"
                      onClick={() => setBalanceHidden((v) => !v)}
                      className="p-1 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
                      aria-label={balanceHidden ? 'Show balance' : 'Hide balance'}
                    >
                      {balanceHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="font-display text-2xl font-extrabold tracking-tight tabular-nums">
                    {balanceHidden ? '••••••••••' : '$1,480,250.00'}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--ink-dark)]/85 font-semibold">
                    <span>AED / USD Multi-Desk</span>
                    <span className="font-extrabold text-[var(--ink-dark)] tabular-nums">+18.4% QoQ</span>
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
                      className="flex flex-col items-center gap-1.5 py-1.5 rounded-2xl hover:bg-[var(--plat-dim)] transition-colors cursor-pointer"
                    >
                      <SquircleIcon size="sm" variant="white">
                        {item.icon}
                      </SquircleIcon>
                      <span className="text-[10px] font-bold text-[var(--ink)]">{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Digital Sprint Progress */}
                <div className="rounded-2xl bg-[var(--card)] backdrop-blur-md p-3.5 border border-[var(--line)] shadow-xs">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-[var(--ink)]">Digital Sprint Milestone</span>
                    <span className="font-extrabold text-[var(--plat2)] tabular-nums">92% Ready</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[var(--card2)] overflow-hidden">
                    <div
                      className="h-full w-[92%] rounded-full"
                      style={{ background: 'var(--grad)' }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--mute)]">
                    <span>iOS + Cloud Release Candidate</span>
                    <span className="text-[var(--em2)] font-bold">QA Verified</span>
                  </div>
                </div>

                {/* Live Telemetry Feed */}
                <div className="rounded-2xl bg-[var(--card)] backdrop-blur-md p-3.5 border border-[var(--line)] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--ink)]">Live Telemetry</span>
                    <Activity className="w-3.5 h-3.5 text-[var(--plat)]" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-t border-[var(--line)] pt-2">
                    <span className="text-[var(--mute)]">Jebel Ali → Karachi Manifest</span>
                    <span className="font-bold text-[var(--ink)] tabular-nums">12.4t Cleared</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-t border-[var(--line)] pt-2">
                    <span className="text-[var(--mute)]">Checkout API P95 Latency</span>
                    <span className="font-bold text-[var(--em2)] tabular-nums">42 ms</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'trading' && (
              <div className="rounded-2xl bg-[var(--card)] backdrop-blur-md p-4 border border-[var(--line)]">
                <div className="text-xs font-bold text-[var(--ink)] mb-1">
                  Middle East–Asia Transit Lanes
                </div>
                <p className="text-[11px] text-[var(--mute)] mb-3">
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
                      className="p-2.5 rounded-xl bg-[var(--card2)] border border-[var(--line)]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[var(--ink)]">
                        <span>{row.lane}</span>
                        <span className="text-[10px] text-[var(--plat2)]">{row.state}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-[var(--mute)]">
                        <span>{row.cargo}</span>
                        <span className="tabular-nums">{row.eta}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'metrics' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-[var(--card)] backdrop-blur-md p-4 border border-[var(--line)]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[var(--ink)]">Traffic &amp; Trades</span>
                    <span className="text-xs font-extrabold text-[var(--em2)] inline-flex items-center gap-0.5 tabular-nums">
                      +320% <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--mute)] mb-4">
                    Combined web conversion &amp; B2B trade volume index
                  </p>
                  <div className="h-36 flex items-end gap-2 pt-2">
                    {[34, 48, 42, 66, 74, 88, 100].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                        <div className="w-full bg-[var(--card2)] rounded-t-lg h-28 flex items-end overflow-hidden border border-[var(--line)]">
                          <div
                            className="w-full rounded-t-lg transition-all duration-300"
                            style={{
                              height: `${val}%`,
                              background: 'linear-gradient(180deg, var(--em2), var(--plat))',
                            }}
                          />
                        </div>
                        <span className="text-[9px] font-bold text-[var(--mute)] tabular-nums">
                          M{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-[var(--card)] p-3 border border-[var(--line)]">
                    <div className="text-[10px] text-[var(--mute)]">App Crash-Free</div>
                    <div className="font-display text-lg font-extrabold text-[var(--ink)] tabular-nums">
                      99.94%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[var(--card)] p-3 border border-[var(--line)]">
                    <div className="text-[10px] text-[var(--mute)]">Frame Rate</div>
                    <div className="font-display text-lg font-extrabold zg-text-grad tabular-nums">
                      120 Hz
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wallet' && (
              <div className="space-y-3">
                <div
                  className="rounded-3xl p-4 text-[var(--ink)] shadow-[var(--shadow-sm)] border border-[var(--plat-line)]"
                  style={{
                    background: 'linear-gradient(135deg, var(--card2) 0%, var(--card) 60%, var(--bg) 100%)',
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] text-[var(--plat2)] mb-6">
                    <span>FAST TARGET Business Card</span>
                    <Globe className="w-4 h-4 text-[var(--em2)]" />
                  </div>
                  <div className="font-mono text-sm tracking-widest mb-4 tabular-nums text-[var(--plat2)]">
                    •••• •••• •••• 8824
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <div>
                      <div className="text-[var(--mute)] text-[9px]">ACCOUNT HOLDER</div>
                      <div className="font-bold text-[var(--ink)]">FAST TARGET CO</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[var(--mute)] text-[9px]">SETTLEMENT</div>
                      <div className="font-bold text-[var(--ink)]">Multi-Currency</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[var(--card)] p-3.5 border border-[var(--line)] space-y-2">
                  <div className="text-xs font-bold text-[var(--ink)]">Recent Settlements</div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[var(--mute)]">LC Escrow #FT-904</span>
                    <span className="font-bold text-[var(--em2)] tabular-nums">+$84,000</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[var(--mute)]">SaaS Retainer UAE</span>
                    <span className="font-bold text-[var(--em2)] tabular-nums">+$18,500</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tab Bar */}
          <div className="bg-[var(--card)]/95 backdrop-blur-md border-t border-[var(--line)] px-3 py-2 grid grid-cols-4 gap-1">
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
                  className={`flex flex-col items-center gap-0.5 py-1.5 rounded-2xl text-[10px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'text-[var(--ink-dark)] zg-bg-grad shadow-sm'
                      : 'text-[var(--mute)] hover:text-[var(--plat2)]'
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

      {/* Breathing Ellipse Shadow under floating phone */}
      <div
        aria-hidden="true"
        className="zg-shadow-breathe pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-7 rounded-full"
        style={{
          background: 'var(--ellipse-shadow)',
          filter: 'blur(12px)',
        }}
      />
    </div>
  );
};
