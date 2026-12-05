import React from 'react';
import { Building2, Compass, Globe2, MapPin, Phone, ShieldCheck, Target } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';
import { SquircleIcon } from '../components/SquircleIcon';
import { LuxuryButton } from '../components/LuxuryButton';
import { PhotoFrame } from '../components/PhotoFrame';
import { BRAND, STATS } from '../data/siteData';
import { IMAGE_CONFIG } from '../data/imageConfig';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-20">
      {/* Corporate Overview */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-glass p-7 sm:p-12 lg:p-14 space-y-10">
            <div className="zg-section-head-tight">
              <div className="zg-kicker">About FAST TARGET CO (General Trading)</div>
              <h1 className="zg-hd-page">
                A dual-engine agency for global trade &amp; digital excellence
              </h1>
              <p className="zg-hd-intro text-base sm:text-lg">
                {BRAND.legalName} was founded on a singular conviction: modern enterprises should
                not have to choose between commercial supply chain reliability and world-class
                digital engineering. We bridge physical general trading across the Middle East and
                Asia with custom web platforms, mobile apps, UI/UX design systems, and measurable
                growth marketing.
              </p>
            </div>

            <PhotoFrame
              asset={IMAGE_CONFIG.banner.aboutCorridor}
              aspectClass="h-52 sm:h-72 lg:h-80"
              caption="Dubai HQ · Islamabad & Lahore Engineering"
              priority
            />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-[var(--line)]">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-[22px] bg-[var(--card2)] border border-[var(--line)] text-left"
                >
                  <div className="zg-stat-num tabular-nums">{stat.value}</div>
                  <div className="text-sm font-bold text-[var(--ink)] mt-1.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Dual Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Purpose &amp; Direction</div>
            <h2 className="zg-hd">Guided by clarity and outcomes</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Every line of code and every commercial invoice serves one goal: measurable, durable
              momentum for our partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard float floatDelay={0} className="p-8 sm:p-10 text-left">
              <SquircleIcon size="lg" variant="blue">
                <Target className="w-7 h-7" />
              </SquircleIcon>
              <div className="text-xs font-bold tracking-wider text-[var(--plat)] mt-6">
                Our Mission
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-2 leading-tight">
                Engineer momentum for ambitious businesses
              </h3>
              <p className="text-sm sm:text-base text-[var(--mute)] mt-4 leading-relaxed font-medium">
                To equip commercial brands, logistics operators, and digital ventures with resilient
                software, authoritative brand design, and transparent cross-border trading
                corridors—turning complex operational goals into measurable revenue.
              </p>
            </TiltCard>

            <TiltCard float floatDelay={-2.6} className="p-8 sm:p-10 text-left">
              <SquircleIcon size="lg" variant="amber">
                <Compass className="w-7 h-7" />
              </SquircleIcon>
              <div className="text-xs font-bold tracking-wider text-[var(--plat)] mt-6">
                Our Vision
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-2 leading-tight">
                The premier MENA–South Asia tech &amp; trade partner
              </h3>
              <p className="text-sm sm:text-base text-[var(--mute)] mt-4 leading-relaxed font-medium">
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
          <div className="zg-section-head">
            <div className="zg-kicker">Strategic Footprint</div>
            <h2 className="zg-hd">Two regional desks. One standard.</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Connected daily across Gulf and South Asian business hours for faster quoting, builds,
              and port-to-port oversight.
            </p>
            <div className="mt-6 flex justify-center">
              <LuxuryButton onClick={() => onNavigate('contact')}>
                Connect With Our Team
              </LuxuryButton>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TiltCard float floatDelay={-0.6} className="p-8 text-left">
              <div className="flex items-start justify-between gap-4">
                <SquircleIcon size="lg" variant="blue">
                  <Building2 className="w-6 h-6" />
                </SquircleIcon>
                <span className="text-xs font-bold text-[var(--plat)]">UAE Operations Hub</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-5">
                Dubai, United Arab Emirates
              </h3>
              <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                Regional Operations &amp; Trade Hub overseeing GCC enterprise client accounts,
                general trading procurement, Jebel Ali logistics coordination, and commercial
                escrow compliance.
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[var(--mute)] font-medium">
                  <MapPin className="w-4 h-4 text-[var(--plat)]" />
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

            <TiltCard float floatDelay={-2.4} className="p-8 text-left">
              <div className="flex items-start justify-between gap-4">
                <SquircleIcon size="lg" variant="emerald">
                  <Globe2 className="w-6 h-6" />
                </SquircleIcon>
                <span className="text-xs font-bold text-[var(--em2)]">
                  Engineering &amp; South Asia Desk
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-5">
                Islamabad / Lahore, Pakistan
              </h3>
              <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                Digital Engineering &amp; Tech Studio housing our senior full-stack web engineers,
                iOS/Android mobile architects, UI/UX product designers, and Karachi port export
                coordinators.
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[var(--mute)] font-medium">
                  <ShieldCheck className="w-4 h-4 text-[var(--em2)]" />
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
