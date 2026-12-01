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
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Hero + Simulated Instagram/Reels Feed + Growth Impact Calculator */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Hero + Growth Impact Calculator */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Social Media Management &amp; Performance Ads
                </div>
                <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.06]">
                  CONTENT AUTHORITY MEETS MEASURABLE LEAD GENERATION
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  We pair thumb-stopping Reels and executive brand storytelling with precision
                  Meta, Google, and LinkedIn paid funnels that convert attention into commercial
                  inquiries.
                </p>
              </div>

              {/* Interactive Growth Impact Calculator */}
              <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_18px_48px_-16px_rgba(15,23,42,0.08)] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-600">
                      Interactive Growth Impact Calculator
                    </div>
                    <h2 className="font-display text-2xl font-black text-slate-900 mt-0.5">
                      Monthly Campaign Budget Simulator
                    </h2>
                  </div>
                  <div className="font-display text-2xl font-black text-blue-600 tabular-nums">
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
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-medium text-slate-500 mt-1.5 tabular-nums">
                    <span>$500</span>
                    <span>$5,000</span>
                    <span>$10,000</span>
                    <span>$15,000+</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
                    <div className="text-xs text-slate-500">Est. Impressions</div>
                    <div className="font-display text-2xl font-black text-slate-900 mt-1 tabular-nums">
                      {estImpressions.toLocaleString()}+
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
                    <div className="text-xs text-slate-500">Targeted Clicks</div>
                    <div className="font-display text-2xl font-black text-blue-600 mt-1 tabular-nums">
                      {estClicks.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                    <div className="text-xs text-emerald-800 font-semibold">Qualified Leads</div>
                    <div className="font-display text-2xl font-black text-emerald-700 mt-1 tabular-nums">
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

            {/* Right: Interactive Simulated Instagram/Reels Vertical Feed Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[340px] rounded-3xl bg-white border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center text-white text-xs font-extrabold">
                      FT
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">fasttarget.co</div>
                      <div className="text-[10px] text-slate-500">Dubai · Islamabad</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600">Following</span>
                </div>

                {/* Vertical Reels Visual Stage */}
                <div className="relative h-[360px] bg-gradient-to-br from-slate-900 via-blue-950 to-sky-900 p-6 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between text-[11px] text-sky-300">
                    <span className="font-semibold">REELS · SPONSORED FUNNEL</span>
                    <span className="tabular-nums">4.8x ROAS</span>
                  </div>
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 text-xs font-semibold">
                      <Share2 className="w-3.5 h-3.5 text-sky-300" />
                      <span>UAE &amp; Global Reach</span>
                    </div>
                    <h3 className="font-display text-2xl font-black leading-tight">
                      SCALING B2B BRANDS ACROSS MENA IN 90 DAYS
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Short-form creative hooks + CAPI attribution engineered by FAST TARGET CO.
                    </p>
                  </div>
                  <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-sky-400 rounded-full" />
                  </div>
                </div>

                {/* Interactive Engagement Footer */}
                <div className="p-4 space-y-2.5">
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
                            liked ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                          }`}
                        />
                      </button>
                      <MessageCircle className="w-5 h-5 text-slate-700" />
                      <Send className="w-5 h-5 text-slate-700" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSaved((v) => !v)}
                      aria-label="Toggle bookmark"
                      className="cursor-pointer"
                    >
                      <Bookmark
                        className={`w-5 h-5 ${
                          saved ? 'fill-blue-600 text-blue-600' : 'text-slate-700'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="text-xs font-bold text-slate-900 tabular-nums">
                    {likeCount.toLocaleString()} likes
                  </div>
                  <p className="text-xs text-slate-600">
                    <span className="font-bold text-slate-900">fasttarget.co</span> Turning creative
                    storytelling into qualified commercial pipeline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Social Media Capabilities Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
              Full-Funnel Capabilities
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
              ORGANIC AUTHORITY &amp; PAID PERFORMANCE
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOCIAL_CAPABILITIES.map((cap, idx) => (
              <TiltCard key={cap.title} className="p-6">
                <SquircleIcon size="md" variant={idx % 2 === 0 ? 'blue' : 'emerald'}>
                  <CheckCircle2 className="w-5 h-5" />
                </SquircleIcon>
                <h3 className="font-display text-lg font-extrabold text-slate-900 mt-4">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{cap.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
