import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { TiltCard } from '../TiltCard';
import { PhotoFrame } from '../PhotoFrame';
import { LuxuryButton } from '../LuxuryButton';
import { INSIGHTS_ARTICLES, type InsightArticle } from '../../data/upgradeData';
import type { PageId } from '../../types';

interface InsightsSectionProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onNavigate }) => {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INSIGHTS_ARTICLES.map((article, idx) => (
          <TiltCard
            key={article.id}
            float
            floatDelay={idx * -1.9}
            className="p-4 flex flex-col justify-between text-left"
          >
            <button
              type="button"
              onClick={() => setActiveArticle(article)}
              className="w-full text-left block cursor-pointer group"
            >
              <PhotoFrame
                asset={article.image}
                aspectClass="h-44 sm:h-48"
                caption={article.category}
                secondaryTag={article.readTime}
              />
              <div className="px-2 pt-4 space-y-2">
                <div className="text-xs font-semibold text-[var(--mute)]">
                  <span>{article.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.date}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug group-hover:text-[var(--plat2)] transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mute)] leading-relaxed font-medium">
                  {article.excerpt}
                </p>
              </div>
            </button>

            <div className="mt-5 px-2 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--plat2)] hover:underline cursor-pointer"
              >
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 zg-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="zg-glass-strong w-full max-w-2xl max-h-[88vh] overflow-hidden flex flex-col text-left"
          >
            <div
              className="p-5 sm:p-6 border-b border-[var(--line)] flex items-start justify-between gap-4"
              style={{ background: 'var(--modal-head-bg)' }}
            >
              <div>
                <div className="text-xs font-bold text-[var(--plat)]">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--ink)] mt-1 leading-tight">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-2 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              <PhotoFrame asset={activeArticle.image} aspectClass="h-52 sm:h-60" hideCaption />
              <div className="space-y-4 text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed font-medium">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[var(--line)] bg-[var(--card2)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--mute)]">
                Published by FAST TARGET CO Editorial Desk
              </span>
              <LuxuryButton
                size="sm"
                onClick={() => {
                  const svc = activeArticle.relatedService;
                  setActiveArticle(null);
                  onNavigate('contact', svc);
                }}
              >
                Discuss {activeArticle.relatedService}
              </LuxuryButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
