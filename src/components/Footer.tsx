import React from 'react';
import { ArrowUp, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';
import { SquircleIcon } from './SquircleIcon';
import { BRAND } from '../data/siteData';
import { WHATSAPP_LINKS } from '../data/upgradeData';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative px-4 sm:px-6 lg:px-8 pb-10 pt-6">
      <div className="max-w-7xl mx-auto zg-glass p-8 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-[var(--line)]">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1 space-y-4">
            <CompanyLogo variant="footer" />
            <p className="text-xs text-[var(--mute)] leading-relaxed font-medium">
              {BRAND.legalName}. Bridging global general trading with next-generation digital
              engineering across Dubai UAE &amp; Pakistan.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={WHATSAPP_LINKS.uae}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--em-dim)] border border-[var(--em-line)] text-[var(--em2)] text-[11px] font-bold hover:bg-[var(--em-dim-hover)] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp UAE</span>
              </a>
              <a
                href={WHATSAPP_LINKS.pakistan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--em-dim)] border border-[var(--em-line)] text-[var(--em2)] text-[11px] font-bold hover:bg-[var(--em-dim-hover)] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp PK</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-display text-sm font-extrabold text-[var(--plat2)] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--mute)]">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'services' as PageId, label: 'All Services' },
                { id: 'why-us' as PageId, label: 'Why Fast Target Co' },
                { id: 'contact' as PageId, label: 'Start a Project' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] px-1.5 py-0.5 -mx-1.5 rounded-md transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-display text-sm font-extrabold text-[var(--plat2)] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--mute)]">
              {[
                { id: 'app-dev' as PageId, label: 'Mobile App Development' },
                { id: 'web-dev' as PageId, label: 'Website & E-Commerce' },
                { id: 'ui-ux' as PageId, label: 'UI/UX & Branding' },
                { id: 'social-media' as PageId, label: 'Social Media & Ads' },
                { id: 'trading' as PageId, label: 'General Trading Hub' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] px-1.5 py-0.5 -mx-1.5 rounded-md transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4-5: Direct Contact Cards */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-extrabold text-[var(--plat2)] mb-4">
              Direct Contact Desks
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'UAE Desk',
                    phoneNumber: BRAND.uaePhone,
                    href: BRAND.uaePhoneHref,
                  })
                }
                className="text-left p-3.5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] hover:border-[var(--plat-line)] hover:shadow-[var(--shadow-glow-plat)] hover:-translate-y-1 transition-all flex items-start gap-3 cursor-pointer"
              >
                <SquircleIcon size="sm" variant="blue">
                  <Phone className="w-4 h-4" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-[var(--ink)]">UAE Desk</div>
                  <div className="text-xs font-bold text-[var(--plat2)] tabular-nums mt-0.5">
                    {BRAND.uaePhone}
                  </div>
                  <div className="text-[11px] text-[var(--mute)] mt-0.5">Dubai Operations</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'Pakistan Desk',
                    phoneNumber: BRAND.pakistanPhone,
                    href: BRAND.pakistanPhoneHref,
                  })
                }
                className="text-left p-3.5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] hover:border-[var(--plat-line)] hover:shadow-[var(--shadow-glow-plat)] hover:-translate-y-1 transition-all flex items-start gap-3 cursor-pointer"
              >
                <SquircleIcon size="sm" variant="emerald">
                  <Phone className="w-4 h-4" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-[var(--ink)]">Pakistan Desk</div>
                  <div className="text-xs font-bold text-[var(--em2)] tabular-nums mt-0.5">
                    {BRAND.pakistanPhone}
                  </div>
                  <div className="text-[11px] text-[var(--mute)] mt-0.5">Islamabad / Lahore</div>
                </div>
              </button>
            </div>

            <a
              href={`mailto:${BRAND.primaryEmail}`}
              className="p-3.5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] hover:border-[var(--plat-line)] hover:shadow-[var(--shadow-glow-plat)] hover:-translate-y-1 transition-all flex items-center gap-3"
            >
              <SquircleIcon size="sm" variant="amber">
                <Mail className="w-4 h-4" />
              </SquircleIcon>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--ink)]">Email Desk</div>
                <div className="text-xs font-bold text-[var(--plat2)] truncate">
                  {BRAND.primaryEmail} · {BRAND.uaeEmail}
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--mute)] font-medium">
          <div>© 2026 FAST TARGET CO (General Trading). All Rights Reserved.</div>
          <div className="flex items-center gap-3">
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="inline-flex items-center gap-1.5 font-bold text-[var(--mute)] hover:text-[var(--plat2)] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--plat)]" />
              <span>Inquiries Desk</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="zg-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
