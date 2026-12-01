import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LogIn, LogOut, Menu, ShieldCheck, UserCheck, X } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';
import { SquircleIcon } from './SquircleIcon';
import { LuxuryButton } from './LuxuryButton';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'app-dev', label: 'App Dev' },
  { id: 'web-dev', label: 'Web Dev' },
  { id: 'ui-ux', label: 'UI/UX' },
  { id: 'social-media', label: 'Social Media' },
  { id: 'trading', label: 'Trading' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { user, profile, openAuthModal, signOutUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const displayName =
    profile?.fullName || user?.displayName || user?.email?.split('@')[0] || 'Client';

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2.5 pointer-events-auto">
        {/* Left: CompanyLogo pill button */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="px-3 py-1.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)] hover:border-blue-300 transition-colors cursor-pointer shrink-0"
        >
          <CompanyLogo variant="nav" />
        </button>

        {/* Center: Nav pill with animated activeNavIndicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-0.5 p-1.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Inquiries admin button, Auth button, START PROJECT button, mobile drawer toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('admin')}
            title="Executive Inquiries Vault"
            className={`hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-2xl border backdrop-blur-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'admin'
                ? 'bg-slate-900 text-white border-slate-800 shadow-md'
                : 'bg-white/85 text-slate-700 border-slate-200/80 hover:border-blue-300 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.1)]'
            }`}
          >
            <SquircleIcon size="xs" variant={currentPage === 'admin' ? 'glow' : 'dark'}>
              <ShieldCheck className="w-3.5 h-3.5" />
            </SquircleIcon>
            <span className="text-xs font-semibold">Inquiries</span>
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.1)] shrink-0">
              <SquircleIcon size="xs" variant="emerald">
                <UserCheck className="w-3.5 h-3.5" />
              </SquircleIcon>
              <span className="text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                {displayName}
              </span>
              <button
                type="button"
                onClick={() => void signOutUser()}
                title="Sign Out"
                className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/80 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.1)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-blue-600" />
              <span>Sign In / Sign Up</span>
            </button>
          )}

          <div className="hidden md:block">
            <LuxuryButton size="sm" onClick={() => handleNav('contact')}>
              START PROJECT
            </LuxuryButton>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 text-slate-800 shadow-sm cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="xl:hidden mt-2.5 max-w-[1400px] mx-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl p-4 pointer-events-auto"
          >
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 mb-4">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNav('admin')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  Inquiries
                </button>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      void signOutUser();
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out ({displayName})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('signin');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Sign In / Sign Up
                  </button>
                )}
              </div>
              <LuxuryButton size="sm" onClick={() => handleNav('contact')}>
                START PROJECT
              </LuxuryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
