import React from 'react';
import { ArrowUp, Mail, Phone, ShieldCheck } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';
import { SquircleIcon } from './SquircleIcon';
import { BRAND } from '../data/siteData';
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
    <footer className="relative bg-white border-t border-slate-200/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/80">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1 space-y-4">
            <CompanyLogo variant="footer" />
            <p className="text-xs text-slate-600 leading-relaxed">
              {BRAND.legalName}. Bridging global general trading with next-generation digital
              engineering across UAE &amp; Pakistan.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'services' as PageId, label: 'All Services' },
                { id: 'why-us' as PageId, label: 'Why Fast Target Co' },
                { id: 'contact' as PageId, label: 'Start a Project' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'app-dev' as PageId, label: 'Mobile App Development' },
                { id: 'web-dev' as PageId, label: 'Website & E-Commerce' },
                { id: 'ui-ux' as PageId, label: 'UI/UX & Branding' },
                { id: 'social-media' as PageId, label: 'Social Media & Ads' },
                { id: 'trading' as PageId, label: 'General Trading Hub' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4-5: Direct Contact Cards */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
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
                className="text-left p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/40 transition-all flex items-start gap-3 cursor-pointer"
              >
                <SquircleIcon size="sm" variant="blue">
                  <Phone className="w-4 h-4" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-slate-900">UAE Desk</div>
                  <div className="text-xs font-semibold text-blue-600 tabular-nums mt-0.5">
                    {BRAND.uaePhone}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Dubai Operations</div>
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
                className="text-left p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all flex items-start gap-3 cursor-pointer"
              >
                <SquircleIcon size="sm" variant="emerald">
                  <Phone className="w-4 h-4" />
                </SquircleIcon>
                <div>
                  <div className="text-xs font-bold text-slate-900">Pakistan Desk</div>
                  <div className="text-xs font-semibold text-emerald-700 tabular-nums mt-0.5">
                    {BRAND.pakistanPhone}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Islamabad / Lahore</div>
                </div>
              </button>
            </div>

            <a
              href={`mailto:${BRAND.primaryEmail}`}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/40 transition-all flex items-center gap-3"
            >
              <SquircleIcon size="sm" variant="dark">
                <Mail className="w-4 h-4" />
              </SquircleIcon>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900">Email Desk</div>
                <div className="text-xs font-semibold text-sky-700 truncate">
                  {BRAND.primaryEmail}
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© 2026 FAST TARGET CO. All Rights Reserved.</div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Inquiries Desk</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-semibold transition-colors cursor-pointer"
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
