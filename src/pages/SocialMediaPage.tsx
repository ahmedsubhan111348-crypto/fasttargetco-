import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Heart,
  MessageCircle,
  Send,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { SOCIAL_CAPABILITIES } from '../data/siteData';
import type { PageId } from '../types';

interface SocialMediaPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const SocialMediaPage: React.FC<SocialMediaPageProps> = ({ onNavigate }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [budget, setBudget] = useState(3500);

  const likeCount = liked ? 14821 : 14820;
  const estImpressions = Math.round(budget * 145);
  const estClicks = Math.round(estImpressions * 0.026);
  const estLeads = Math.round(estClicks * 0.085);

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Centered Hero + Simulated Instagram/Reels Feed + Growth Impact Calculator */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="zg-section-head-tight">
            <div className="zg-kicker">Social Media Management &amp; Performance Ads</div>
            <h1 className="zg-hd-page">
              Content authority meets measurable lead generation
            </h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              We pair thumb-stopping Reels and executive brand storytelling with precision Meta,
              Google, and LinkedIn paid funnels that convert attention into commercial inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Growth Impact Calculator */}
            <div className="lg:col-span-7 space-y-8">
              {/* Interactive Growth Impact Calculator */}
              <div className="zg-glass-strong p-6 sm:p-8 space-y-6 text-left">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold tracking-wider text-[var(--plat)]">
                      Interactive Growth Impact Calculator
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1 leading-tight">
                      Monthly Campaign Budget Simulator
                    </h3>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold zg-text-grad tabular-nums">
                    {budget >= 15000 ? '$15,000+' : `$${budget.toLocaleString()}`}
                  </div>
                </div>

                <div>
                  <input
                    type="range"
                    min={500}
                    max={15000}
                    step={250}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    aria-label="Monthly advertising budget slider"
                    className="w-full accent-[var(--plat)] cursor-pointer h-2"
                  />
                  <div className="flex justify-between text-xs font-semibold text-[var(--mute)] mt-2 tabular-nums">
                    <span>$500</span>
                    <span>$5,000</span>
                    <span>$10,000</span>
                    <span>$15,000+</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div className="p-4 rounded-[22px] bg-[var(--card2)] border border-[var(--line)]">
                    <div className="text-xs font-semibold text-[var(--mute)]">Est. Impressions</div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold zg-text-grad mt-1.5 tabular-nums">
                      {estImpressions.toLocaleString()}+
                    </div>
                  </div>
                  <div className="p-4 rounded-[22px] bg-[var(--card2)] border border-[var(--line)]">
                    <div className="text-xs font-semibold text-[var(--mute)]">Targeted Clicks</div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold zg-text-grad mt-1.5 tabular-nums">
                      {estClicks.toLocaleString()}
                    </div>
                  </div>
                  <div
                    className="p-4 rounded-[22px] border border-[var(--plat-line)]"
                    style={{ background: 'var(--card-tint)' }}
                  >
                    <div className="text-xs font-bold text-[var(--em2)]">Qualified Leads</div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1.5 tabular-nums">
                      {estLeads.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <LuxuryButton
                    onClick={() => onNavigate('contact', 'Social Media Marketing')}
                    squircleIcon={<TrendingUp className="w-3.5 h-3.5" />}
                  >
                    Launch Growth Campaign
                  </LuxuryButton>
                  <LuxuryButton
                    variant="secondary"
                    onClick={() => onNavigate('contact', 'Social Media Management')}
                  >
                    Book Content Retainer
                  </LuxuryButton>
                </div>
              </div>
            </div>

            {/* Right: Floating Interactive Simulated Instagram/Reels Vertical Feed Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="zg-float-hero w-full max-w-[350px]">
                <div className="zg-glass-strong overflow-hidden">
                  <div className="px-4 py-3.5 flex items-center justify-between border-b border-[var(--line)] bg-[var(--card2)]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full zg-bg-grad flex items-center justify-center text-[var(--ink-dark)] text-xs font-extrabold shadow-[var(--shadow-glow-plat)]">
                        FT
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-[var(--ink)]">fasttarget.co</div>
                        <div className="text-[10px] font-semibold text-[var(--mute)]">
                          Dubai · Islamabad
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[var(--em2)]">Following</span>
                  </div>

                  {/* Obsidian Platinum Vertical Reels Visual Stage */}
                  <div
                    className="relative h-[360px] p-6 flex flex-col justify-between text-[var(--ink)] overflow-hidden"
                    style={{ background: 'var(--reels-stage)' }}
                  >
                    <svg
                      viewBox="0 0 320 360"
                      className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                      aria-hidden="true"
                    >
                      <circle cx="265" cy="70" r="88" fill="none" stroke="var(--plat)" strokeWidth="1.5" />
                      <circle cx="265" cy="70" r="54" fill="none" stroke="var(--plat)" strokeWidth="1" />
                      <path
                        d="M-10 290 C 80 230, 170 330, 330 245"
                        fill="none"
                        stroke="var(--plat)"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M-10 320 C 90 265, 190 350, 330 278"
                        fill="none"
                        stroke="var(--em2)"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between text-[11px] font-bold">
                      <span className="px-2.5 py-1 rounded-full bg-[var(--card2)]/90 border border-[var(--plat-line)] text-[var(--plat2)]">
                        REELS · FUNNEL
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[var(--em-dim)] backdrop-blur-md border border-[var(--em-line)] text-[var(--em2)] tabular-nums">
                        4.8x ROAS
                      </span>
                    </div>

                    <div className="relative z-10 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--plat-dim)] backdrop-blur-md border border-[var(--plat-line)] text-xs font-bold text-[var(--plat2)]">
                        <Share2 className="w-3.5 h-3.5 text-[var(--plat2)]" />
                        <span>UAE &amp; Global Reach</span>
                      </div>
                      <h3 className="font-display text-2xl font-extrabold leading-[1.06] zg-text-grad">
                        SCALING B2B BRANDS ACROSS MENA IN 90 DAYS
                      </h3>
                      <p className="text-xs text-[var(--ink-soft)] leading-relaxed font-medium">
                        Short-form creative hooks + CAPI attribution engineered by FAST TARGET CO.
                      </p>
                    </div>

                    <div className="relative z-10 h-1.5 w-full bg-[var(--line)] rounded-full overflow-hidden">
                      <div
                        className="h-full w-3/4 rounded-full"
                        style={{ background: 'var(--grad)' }}
                      />
                    </div>
                  </div>

                  {/* Interactive Engagement Footer */}
                  <div className="p-4 space-y-2.5 bg-[var(--card2)] border-t border-[var(--line)]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setLiked((v) => !v)}
                          aria-label="Toggle like"
                          className="inline-flex items-center gap-1.5 cursor-pointer group"
                        >
                          <Heart
                            className={`w-5 h-5 transition-transform group-active:scale-125 ${
                              liked ? 'fill-[var(--danger)] text-[var(--danger)]' : 'text-[var(--plat2)]'
                            }`}
                          />
                        </button>
                        <MessageCircle className="w-5 h-5 text-[var(--plat2)]" />
                        <Send className="w-5 h-5 text-[var(--plat2)]" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSaved((v) => !v)}
                        aria-label="Toggle bookmark"
                        className="cursor-pointer"
                      >
                        <Bookmark
                          className={`w-5 h-5 transition-colors ${
                            saved ? 'fill-[var(--plat2)] text-[var(--plat2)]' : 'text-[var(--plat2)]'
                          }`}
                        />
                      </button>
                    </div>
                    <div className="text-xs font-extrabold text-[var(--ink)] tabular-nums">
                      {likeCount.toLocaleString()} likes
                    </div>
                    <p className="text-xs text-[var(--mute)] font-medium leading-relaxed">
                      <span className="font-bold text-[var(--ink)]">fasttarget.co</span> Turning
                      creative storytelling into qualified commercial pipeline.
                    </p>
                  </div>
                </div>
              </div>

              {/* Breathing ellipse shadow under floating Reels card */}
              <div
                aria-hidden="true"
                className="zg-shadow-breathe mt-6 h-6 w-56 rounded-full blur-xl"
                style={{ background: 'var(--ellipse-shadow)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8 Social Media Capabilities Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Full-Funnel Capabilities</div>
            <h2 className="zg-hd">Organic authority &amp; paid performance</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Coordinated creative production, server-side attribution, and clear monthly ROI
              reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOCIAL_CAPABILITIES.map((cap, idx) => (
              <TiltCard key={cap.title} float floatDelay={(idx % 4) * -1.5} className="p-6">
                <SquircleIcon
                  size="md"
                  variant={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'amber'}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </SquircleIcon>
                <h3 className="font-display text-lg font-extrabold text-[var(--ink)] mt-4 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                  {cap.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
