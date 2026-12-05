import React from 'react';
import { LogIn, LogOut, Search, ShieldCheck, UserCheck } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  disabled?: boolean;
}

const ALL_NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'app-dev', label: 'App Dev' },
  { id: 'web-dev', label: 'Web Dev' },
  { id: 'ui-ux', label: 'UI/UX' },
  { id: 'social-media', label: 'Social' },
  { id: 'trading', label: 'Trading' },
  { id: 'about', label: 'About' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  disabled = false,
}) => {
  const { user, profile, openAuthModal, signOutUser } = useAuth();

  const handleNav = (id: PageId) => {
    if (disabled) return;
    onNavigate(id);
  };

  const displayName =
    profile?.fullName || user?.displayName || user?.email?.split('@')[0] || 'Client';

  return (
    <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
      {/* Floating Glass Pill Bar with logo, horizontally scrollable page links, Search Cmd+K, and Get started CTA */}
      <div className="zg-nav-pill max-w-[1260px] mx-auto px-3 sm:px-4 py-2 flex items-center gap-2.5 sm:gap-3 pointer-events-auto">
        {/* Left: Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          aria-label="Fast Target Co Home"
          className={`flex items-center rounded-full pr-1.5 py-0.5 cursor-pointer shrink-0 ${
            disabled ? 'opacity-70 pointer-events-none' : ''
          }`}
        >
          <CompanyLogo variant="nav" />
        </a>

        {/* Center: All page links — cleanly scrollable horizontally on smaller screens */}
        <nav
          aria-label="Primary Navigation"
          className="flex-1 min-w-0 flex items-center gap-0.5 overflow-x-auto zg-no-scrollbar py-0.5 text-[12.5px] font-bold"
        >
          {ALL_NAV_LINKS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[var(--plat-dim)] text-[var(--plat2)] border-[var(--plat-line)] shadow-[var(--shadow-sm)]'
                    : 'text-[var(--mute)] border-transparent hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Search Cmd+K, Inquiries Vault, Auth, Get started CTA */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search pages and services (Command+K)"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full bg-[var(--glass)] border border-[var(--line)] text-xs font-bold text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] hover:border-[var(--plat-line)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[var(--plat)]" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded-md bg-[var(--card2)] border border-[var(--line)] text-[10px] font-mono font-bold text-[var(--plat2)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => handleNav('admin')}
            title="Executive Inquiries Vault"
            aria-label="Open Inquiries Vault"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all cursor-pointer shrink-0 ${
              currentPage === 'admin'
                ? 'bg-[var(--plat-dim)] text-[var(--plat2)] border-[var(--plat-line)] shadow-[var(--shadow-sm)]'
                : 'bg-[var(--glass)] text-[var(--mute)] border-[var(--line)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] hover:border-[var(--plat-line)]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => void signOutUser()}
              title={`Signed in as ${displayName} — click to Sign Out`}
              aria-label={`Sign out (${displayName})`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[var(--glass)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] hover:border-[var(--danger-line)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-[var(--em2)]" />
              <span className="max-w-[68px] truncate hidden lg:inline">{displayName}</span>
              <LogOut className="w-3 h-3 opacity-80" />
            </button>
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={() => openAuthModal('signin')}
              aria-label="Sign in or sign up"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[var(--glass)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] hover:border-[var(--plat-line)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-[var(--plat)]" />
              <span className="hidden lg:inline">Sign In</span>
            </button>
          )}

          <button
            type="button"
            disabled={disabled}
            onClick={() => handleNav('contact')}
            className="hidden min-[820px]:inline-flex items-center justify-center px-4 sm:px-5 py-2.5 zg-btn-hot text-[13px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
};
