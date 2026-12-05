import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Compass, Layers, Search, Sparkles, X } from 'lucide-react';
import { PAGE_SEO, VALID_PAGE_IDS } from '../data/seoConfig';
import { CORE_SERVICES } from '../data/siteData';
import type { PageId } from '../types';

interface SearchPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, preselectService?: string) => void;
}

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  page: PageId;
  service?: string;
  keywords: string;
  kind: 'page' | 'service' | 'section';
}

const HOME_SECTIONS: SearchEntry[] = [
  {
    id: 'sec-pricing',
    title: 'Pricing Plans (Monthly & Annual -15%)',
    subtitle: 'Transparent retainers for Launch, Growth Studio, Enterprise & Trade Desk',
    category: 'Home Section',
    page: 'home',
    keywords: 'pricing plans cost retainer monthly annual discount save 15',
    kind: 'section',
  },
  {
    id: 'sec-dashboard',
    title: 'Live Operations Dashboard Preview',
    subtitle: 'Lead → Quote → Order → Invoice → Paid workflow & live desk numbers',
    category: 'Home Section',
    page: 'home',
    keywords: 'live dashboard workflow lead quote order invoice paid metrics',
    kind: 'section',
  },
  {
    id: 'sec-faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Timelines, trading safeguards, multi-language support & billing',
    category: 'Home Section',
    page: 'home',
    keywords: 'faq questions answers help timeline nda escrow support',
    kind: 'section',
  },
];

export const SearchPalette: React.FC<SearchPaletteProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = VALID_PAGE_IDS.map((id) => {
      const meta = PAGE_SEO[id];
      return {
        id: `page-${id}`,
        title: meta.label,
        subtitle: meta.description,
        category: meta.category,
        page: id,
        keywords: `${meta.label} ${meta.title} ${meta.category} ${meta.keywords.join(' ')}`.toLowerCase(),
        kind: 'page',
      };
    });

    const services: SearchEntry[] = CORE_SERVICES.map((svc) => ({
      id: `svc-${svc.id}`,
      title: svc.title,
      subtitle: `${svc.category} · ${svc.timeline} — ${svc.shortDesc}`,
      category: 'Service',
      page: svc.deepDivePage || 'services',
      service: svc.title,
      keywords: `${svc.title} ${svc.category} ${svc.shortDesc} ${svc.timeline}`.toLowerCase(),
      kind: 'service',
    }));

    return [...pages, ...services, ...HOME_SECTIONS];
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return allEntries.slice(0, 11);
    return allEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.subtitle.toLowerCase().includes(term) ||
        item.keywords.includes(term)
    );
  }, [allEntries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        const chosen = results[activeIdx];
        onClose();
        onNavigate(chosen.page, chosen.service);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, activeIdx, onClose, onNavigate]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search pages and services"
      onClick={onClose}
      className="fixed inset-0 z-[95] flex items-start justify-center pt-[10vh] px-4 zg-modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl zg-glass-strong overflow-hidden border-[var(--line-strong)]"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--line)] bg-[var(--card2)]">
          <Search className="w-5 h-5 text-[var(--plat)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services, pricing, or trading hubs..."
            aria-label="Search pages and services"
            className="flex-1 bg-transparent text-sm sm:text-base font-semibold text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-lg bg-[var(--card)] border border-[var(--line)] text-[11px] font-mono font-bold text-[var(--plat)]">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full bg-[var(--glass)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Filtered Results */}
        <div className="max-h-[56vh] overflow-y-auto p-3 space-y-1">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-1.5">
              <div className="font-display text-lg font-extrabold text-[var(--ink)]">
                No matches for “{query}”
              </div>
              <p className="text-xs font-medium text-[var(--mute)]">
                Try searching for Web Dev, Mobile App, General Trading, Pricing, or Contact.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onClose();
                    onNavigate(item.page, item.service);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-[20px] flex items-center justify-between gap-4 transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[var(--plat-dim)] text-[var(--plat2)] border-[var(--plat-line)] shadow-[var(--shadow-sm)]'
                      : 'border-transparent hover:bg-[var(--plat-soft)] text-[var(--ink)]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                        selected
                          ? 'zg-bg-grad text-[var(--ink-dark)] border-[var(--plat-line-strong)]'
                          : 'bg-[var(--card2)] text-[var(--plat)] border-[var(--line)]'
                      }`}
                    >
                      {item.kind === 'page' ? (
                        <Compass className="w-4 h-4" />
                      ) : item.kind === 'service' ? (
                        <Layers className="w-4 h-4" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-sm font-extrabold truncate">
                        <span className="truncate">{item.title}</span>
                        <span
                          className={`text-[10px] font-bold shrink-0 ${
                            selected ? 'text-[var(--em2)]' : 'text-[var(--plat)]'
                          }`}
                        >
                          · {item.category}
                        </span>
                      </div>
                      <p className="text-xs truncate mt-0.5 font-medium text-[var(--mute)]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      selected ? 'text-[var(--plat2)]' : 'text-[var(--mute)]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-5 py-2.5 bg-[var(--card2)] border-t border-[var(--line)] flex items-center justify-between text-[11px] font-semibold text-[var(--mute)]">
          <span>Use ↑ ↓ arrows and Enter to jump directly</span>
          <span className="font-mono tabular-nums text-[var(--plat)]">{results.length} results</span>
        </div>
      </div>
    </div>
  );
};
