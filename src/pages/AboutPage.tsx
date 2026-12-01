import React from 'react';
import { Building2, Compass, Globe2, MapPin, Phone, ShieldCheck, Target } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';
import { SquircleIcon } from '../components/SquircleIcon';
import { LuxuryButton } from '../components/LuxuryButton';
import { BRAND, STATS } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();

  return (
    <div className="pt-28 sm:pt-32 pb-24 space-y-20">
      {/* Corporate Overview */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_18px_48px_-16px_rgba(15,23,42,0.08)] p-8 sm:p-12 lg:p-14">
            <div className="max-w-3xl space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                About FAST TARGET CO (General Trading)
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.08]">
                A DUAL-ENGINE AGENCY FOR GLOBAL TRADE &amp; DIGITAL EXCELLENCE
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {BRAND.legalName} was founded on a singular conviction: modern enterprises should
                not have to choose between commercial supply chain reliability and world-class
                digital engineering. We bridge physical general trading across the Middle East and
                Asia with custom web platforms, mobile apps, UI/UX design systems, and measurable
                growth marketing.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-100">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-black text-blue-600 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Dual Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard className="p-8 sm:p-10">
              <SquircleIcon size="lg" variant="blue">
                <Target className="w-7 h-7" />
              </SquircleIcon>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mt-6">
                Our Mission
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                ENGINEER MOMENTUM FOR AMBITIOUS BUSINESSES
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                To equip commercial brands, logistics operators, and digital ventures with resilient
                software, authoritative brand design, and transparent cross-border trading
                corridors—turning complex operational goals into measurable revenue.
              </p>
            </TiltCard>

            <TiltCard className="p-8 sm:p-10">
              <SquircleIcon size="lg" variant="dark">
                <Compass className="w-7 h-7" />
              </SquircleIcon>
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mt-6">
                Our Vision
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                THE PREMIER MENA–SOUTH ASIA TECH &amp; TRADE PARTNER
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                To set the regional benchmark where international general trading and next-generation
                digital products operate seamlessly together—anchored in Dubai’s commercial hub and
                powered by elite engineering talent in Pakistan.
              </p>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Strategic Footprint */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
                Strategic Footprint
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                TWO REGIONAL DESKS. ONE UNIFIED STANDARD.
              </h2>
            </div>
            <LuxuryButton onClick={() => onNavigate('contact')}>Connect With Our Team</LuxuryButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TiltCard className="p-8">
              <div className="flex items-start justify-between gap-4">
                <SquircleIcon size="lg" variant="blue">
                  <Building2 className="w-6 h-6" />
                </SquircleIcon>
                <span className="text-xs font-bold text-blue-600">UAE Operations Hub</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-5">
                Dubai, United Arab Emirates
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Regional Operations &amp; Trade Hub overseeing GCC enterprise client accounts,
                general trading procurement, Jebel Ali logistics coordination, and commercial
                escrow compliance.
              </p>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Dubai, United Arab Emirates · {BRAND.uaeEmail}</span>
                </div>
                <LuxuryButton
                  size="sm"
                  onClick={() =>
                    void requestAuthBeforeCall({
                      desk: 'UAE Desk',
                      phoneNumber: BRAND.uaePhone,
                      href: BRAND.uaePhoneHref,
                    })
                  }
                  squircleIcon={<Phone className="w-3.5 h-3.5" />}
                >
                  {BRAND.uaePhone}
                </LuxuryButton>
              </div>
            </TiltCard>

            <TiltCard className="p-8">
              <div className="flex items-start justify-between gap-4">
                <SquircleIcon size="lg" variant="emerald">
                  <Globe2 className="w-6 h-6" />
                </SquircleIcon>
                <span className="text-xs font-bold text-emerald-700">Engineering &amp; South Asia Desk</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-5">
                Islamabad / Lahore, Pakistan
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Digital Engineering &amp; Tech Studio housing our senior full-stack web engineers,
                iOS/Android mobile architects, UI/UX product designers, and Karachi port export
                coordinators.
              </p>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Islamabad / Lahore · {BRAND.pakistanEmail}</span>
                </div>
                <LuxuryButton
                  size="sm"
                  variant="emerald"
                  onClick={() =>
                    void requestAuthBeforeCall({
                      desk: 'Pakistan Desk',
                      phoneNumber: BRAND.pakistanPhone,
                      href: BRAND.pakistanPhoneHref,
                    })
                  }
                  squircleIcon={<Phone className="w-3.5 h-3.5" />}
                >
                  {BRAND.pakistanPhone}
                </LuxuryButton>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>
    </div>
  );
};
