import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, PhoneCall, X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { LoadingScreen } from './components/LoadingScreen';
import { SearchPalette } from './components/SearchPalette';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { AppDevPage } from './pages/AppDevPage';
import { WebDevPage } from './pages/WebDevPage';
import { UiUxPage } from './pages/UiUxPage';
import { SocialMediaPage } from './pages/SocialMediaPage';
import { TradingPage } from './pages/TradingPage';
import { WhyUsPage } from './pages/WhyUsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { applyPageSeo, PAGE_SEO, parsePageFromHash } from './data/seoConfig';
import type { PageId } from './types';

const AppShell: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home'
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  const { callNotice, clearCallNotice, firestorePermissionError, dismissFirestorePermissionError } =
    useAuth();

  // Loading screen state (on first open AND every page/route change)
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);
  const [loaderCycle, setLoaderCycle] = useState(1);
  const isNavigatingRef = useRef(true);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Sync page SEO title, meta description, canonical URL & OpenGraph tags
  useEffect(() => {
    applyPageSeo(currentPage);
  }, [currentPage]);

  // Global Cmd/Ctrl+K shortcut to open the glass search palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Initial page load transition (~0.8s progress bar + 0.45s fade out)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fillMs = reduced ? 120 : 800;
    const fadeMs = reduced ? 80 : 450;

    const t1 = window.setTimeout(() => {
      setLoaderFading(true);
    }, fillMs);

    const t2 = window.setTimeout(() => {
      setLoaderVisible(false);
      setLoaderFading(false);
      isNavigatingRef.current = false;
    }, fillMs + fadeMs);

    timersRef.current.push(t1, t2);
    return () => clearTimers();
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, serviceTitle?: string) => {
      // Block double clicks while loading screen is active
      if (isNavigatingRef.current) return;

      const targetHash = PAGE_SEO[page]?.hash || '#home';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (page === currentPage && !serviceTitle) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      isNavigatingRef.current = true;
      clearTimers();

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const swapMs = reduced ? 60 : 420;
      const fillMs = reduced ? 120 : 800;
      const fadeMs = reduced ? 80 : 450;

      setLoaderFading(false);
      setLoaderCycle((c) => c + 1);
      setLoaderVisible(true);

      const tSwap = window.setTimeout(() => {
        if (serviceTitle) {
          setPreselectedService(serviceTitle);
        }
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }, swapMs);

      const tFade = window.setTimeout(() => {
        setLoaderFading(true);
      }, fillMs);

      const tDone = window.setTimeout(() => {
        setLoaderVisible(false);
        setLoaderFading(false);
        isNavigatingRef.current = false;
      }, fillMs + fadeMs);

      timersRef.current.push(tSwap, tFade, tDone);
    },
    [currentPage]
  );

  // Listen for browser hash changes (back/forward or bookmarked links)
  useEffect(() => {
    const onHashChange = () => {
      const next = parsePageFromHash(window.location.hash);
      if (next !== currentPage) {
        handleNavigate(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [currentPage, handleNavigate]);

  return (
    <div className="relative min-h-screen text-[var(--ink)] overflow-x-clip flex flex-col">
      {/* 3 Fixed Glowing Drifting Orbs (Platinum, Emerald, Light Emerald at 90px blur, opacity .25) */}
      <div aria-hidden="true" className="zg-orb zg-orb-plat" />
      <div aria-hidden="true" className="zg-orb zg-orb-em" />
      <div aria-hidden="true" className="zg-orb zg-orb-em2" />

      {/* Full-Screen Frosted Loading Screen */}
      <LoadingScreen visible={loaderVisible} fading={loaderFading} cycleKey={loaderCycle} />

      <Navbar
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
        onOpenSearch={() => setSearchOpen(true)}
        disabled={loaderVisible && !loaderFading}
      />

      {/* Cmd/Ctrl+K Glass Search Palette */}
      <SearchPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Firestore Rules Setup Notice when fast-target-co blocks access */}
      {firestorePermissionError && (
        <div className="fixed bottom-5 left-5 z-[70] max-w-md zg-glass-strong p-4 flex items-start gap-3 border-[var(--danger-line)]">
          <div className="w-9 h-9 rounded-full bg-[var(--danger-bg)] border border-[var(--danger-line)] text-[var(--danger)] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0 text-xs leading-relaxed">
            <div className="font-bold text-[var(--ink)]">
              Publish Firestore Rules in fast-target-co
            </div>
            <p className="text-[var(--mute)] mt-0.5">
              Cloud Firestore denied access. Open Firebase Console → <strong className="text-[var(--plat2)]">fast-target-co</strong>{' '}
              → Firestore Database → Rules and publish the rules from <code className="text-[var(--plat2)]">firestore.rules</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={dismissFirestorePermissionError}
            className="p-1 text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer rounded-full transition-colors"
            aria-label="Dismiss Firestore notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Direct Call Confirmation Banner */}
      {callNotice && (
        <div className="fixed bottom-5 right-5 z-[70] max-w-sm zg-glass-strong p-4 flex items-start gap-3 border-[var(--plat-line)]">
          <div className="w-9 h-9 rounded-full zg-bg-grad text-[var(--ink-dark)] flex items-center justify-center shrink-0 shadow-[var(--shadow-sm)]">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-[var(--plat)]">Connecting {callNotice.desk}</div>
            <div className="text-sm font-extrabold text-[var(--ink)] tabular-nums mt-0.5">
              {callNotice.phoneNumber}
            </div>
            <a
              href={callNotice.href}
              className="text-xs font-bold text-[var(--em2)] underline mt-1 inline-block"
            >
              Tap to dial if prompt did not open
            </a>
          </div>
          <button
            type="button"
            onClick={clearCallNotice}
            className="p-1 text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer rounded-full transition-colors"
            aria-label="Dismiss call notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <main className="relative z-10 flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'app-dev' && <AppDevPage onNavigate={handleNavigate} />}
        {currentPage === 'web-dev' && <WebDevPage onNavigate={handleNavigate} />}
        {currentPage === 'ui-ux' && <UiUxPage onNavigate={handleNavigate} />}
        {currentPage === 'social-media' && <SocialMediaPage onNavigate={handleNavigate} />}
        {currentPage === 'trading' && <TradingPage onNavigate={handleNavigate} />}
        {currentPage === 'why-us' && <WhyUsPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'contact' && <ContactPage preselectedService={preselectedService} />}
        {currentPage === 'admin' && <AdminPage />}
      </main>

      <div className="relative z-10">
        <Footer onNavigate={(p) => handleNavigate(p)} />
      </div>

      <AuthModal />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
