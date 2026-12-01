import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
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
import type { PageId } from './types';

const AppShell: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const { callNotice, clearCallNotice, firestorePermissionError, dismissFirestorePermissionError } =
    useAuth();

  const handleNavigate = (page: PageId, serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-hidden flex flex-col">
      {/* Global fixed 32px sky-blue dot grid + ambient flares */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none global-dot-grid opacity-[0.035] z-0"
      />
      <div
        aria-hidden="true"
        className="fixed -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-sky-300/25 blur-3xl pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="fixed -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-blue-400/20 blur-3xl pointer-events-none z-0"
      />

      <Navbar currentPage={currentPage} onNavigate={(p) => handleNavigate(p)} />

      {/* Firestore Rules Setup Notice when fast-target-co blocks access */}
      {firestorePermissionError && (
        <div className="fixed bottom-5 left-5 z-[70] max-w-md rounded-2xl bg-amber-50 text-amber-950 p-4 shadow-2xl border border-amber-300 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0 text-xs leading-relaxed">
            <div className="font-bold text-amber-950">
              Publish Firestore Rules in fast-target-co
            </div>
            <p className="text-amber-900 mt-0.5">
              Cloud Firestore denied access. Open Firebase Console → <strong>fast-target-co</strong>{' '}
              → Firestore Database → Rules and publish the rules from <code>firestore.rules</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={dismissFirestorePermissionError}
            className="p-1 text-amber-700 hover:text-amber-950 cursor-pointer"
            aria-label="Dismiss Firestore notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Direct Call Confirmation Banner */}
      {callNotice && (
        <div className="fixed bottom-5 right-5 z-[70] max-w-sm rounded-2xl bg-slate-900 text-white p-4 shadow-2xl border border-sky-500/30 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-sky-300">Connecting {callNotice.desk}</div>
            <div className="text-sm font-bold tabular-nums mt-0.5">{callNotice.phoneNumber}</div>
            <a
              href={callNotice.href}
              className="text-xs text-emerald-400 underline mt-1 inline-block"
            >
              Tap to dial if prompt did not open
            </a>
          </div>
          <button
            type="button"
            onClick={clearCallNotice}
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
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
