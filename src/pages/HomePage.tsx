import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { FloatingHeroCards } from '../components/FloatingHeroCards';
import { HeroVisual } from '../components/HeroVisual';
import { InteractiveAppPhone } from '../components/InteractiveAppPhone';
import { InteractiveTradeMap } from '../components/InteractiveTradeMap';
import { LuxuryButton } from '../components/LuxuryButton';
import { PhotoFrame } from '../components/PhotoFrame';
import { ServiceArtwork } from '../components/ServiceArtwork';
import { ServiceIcon } from '../components/ServiceIcon';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import { CountUpStats } from '../components/home/CountUpStats';
import { DayTimelineSection } from '../components/home/DayTimelineSection';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { HomeCtaForm } from '../components/home/HomeCtaForm';
import { InsightsSection } from '../components/home/InsightsSection';
import { LiveDashboardPanel } from '../components/home/LiveDashboardPanel';
import { PricingSection } from '../components/home/PricingSection';
import { ServiceMarquee } from '../components/home/ServiceMarquee';
import { APP_STAGES, BRAND, CORE_SERVICES, WHY_US_PILLARS } from '../data/siteData';
import { HOW_WE_DELIVER_STEPS, INDUSTRIES_SERVED } from '../data/upgradeData';
import { useAuth } from '../context/AuthContext';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { requestAuthBeforeCall } = useAuth();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  const handleHeroMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* a) Centered Hero with Backlit Glow Pulse + Floating Glass Photo Cluster Below */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="pt-28 sm:pt-36"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Centered Headline, Intro & Buttons */}
          <div className="relative flex flex-col items-center text-center max-w-5xl mx-auto">
            <div aria-hidden="true" className="zg-hero-glow" />

            <div className="relative z-10 zg-kicker">
              FAST TARGET CO (General Trading) · Dubai UAE &amp; Pakistan
            </div>

            <h1 className="zg-hd-hero">
              We build digital experiences that move businesses{' '}
              <span className="zg-hd-accent-word">forward.</span>
            </h1>

            <p className="relative z-10 zg-hd-intro text-base sm:text-lg">
              {BRAND.subtagline}
            </p>

            <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <LuxuryButton
                variant="hot"
                size="lg"
                onClick={() => onNavigate('contact')}
                squircleIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Get Started
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('services')}
              >
                Explore Services
              </LuxuryButton>
            </div>

            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--mute)]">
              <button
                type="button"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'UAE Desk',
                    phoneNumber: BRAND.uaePhone,
                    href: BRAND.uaePhoneHref,
                  })
                }
                className="inline-flex items-center gap-1.5 font-bold text-[var(--ink)] hover:text-[var(--plat2)] transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--plat)]" />
                <span className="tabular-nums">UAE: {BRAND.uaePhone}</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() =>
                  void requestAuthBeforeCall({
                    desk: 'Pakistan Desk',
                    phoneNumber: BRAND.pakistanPhone,
                    href: BRAND.pakistanPhoneHref,
                  })
                }
                className="inline-flex items-center gap-1.5 font-bold text-[var(--ink)] hover:text-[var(--em2)] transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--em2)]" />
                <span className="tabular-nums">PK: {BRAND.pakistanPhone}</span>
              </button>
            </div>
          </div>

          {/* 3 Floating Glass Photograph Cards sitting below the centered Hero text */}
          <FloatingHeroCards mouseOffset={mouseOffset} onNavigate={onNavigate} />
        </div>
      </section>

      {/* b) Endless Horizontally Scrolling Marquee of Glass Service Chips */}
      <section aria-label="Services marquee">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceMarquee onNavigate={onNavigate} />
        </div>
      </section>

      {/* g) Stats That Count Up From 0 When Scrolled Into View */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Verified Track Record</div>
            <h2 className="zg-hd">Built on numbers that hold up</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Real execution across Gulf and South Asian commerce—combining software velocity with
              dependable physical trade delivery.
            </p>
          </div>
          <CountUpStats />
        </div>
      </section>

      {/* c) Live Operations Dashboard & Looping Step Flow */}
      <section className="zg-section-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">End-to-End Visibility</div>
            <h2 className="zg-hd">Watch every inquiry move to paid</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              One clear workflow handles your digital project or bulk trade order from initial brief
              to signed invoice—no scattered spreadsheets or lost messages.
            </p>
          </div>
          <LiveDashboardPanel onNavigate={onNavigate} />
        </div>
      </section>

      {/* Existing Corporate Identity + 3D Network Sphere */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Corporate Identity</div>
            <h2 className="zg-hd">Built for business. Designed for the future.</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Operating from our Dubai trade headquarters and Pakistan engineering studio, we unite
              reliable global sourcing with fast web, mobile, UI/UX, and growth systems.
            </p>
          </div>

          <div className="zg-glass p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="text-xs font-bold tracking-wider text-[var(--plat)]">
                Dual-Hub Architecture
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] leading-tight">
                One accountable partner for code, brand, and cargo
              </h3>
              <p className="text-sm sm:text-base text-[var(--mute)] leading-relaxed font-medium">
                Instead of juggling separate freelancers, ad agencies, and sourcing agents, our
                teams work together across overlapping UAE and Pakistan hours so every launch and
                shipment stays on schedule.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <LuxuryButton variant="secondary" onClick={() => onNavigate('about')}>
                  About Fast Target Co
                </LuxuryButton>
                <LuxuryButton variant="ghost" onClick={() => onNavigate('why-us')}>
                  Why Partner With Us →
                </LuxuryButton>
              </div>
            </div>
            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* d) 8 Core Services Floating Glass Cards Grid with Realistic Photographs & Icons */}
      <section className="zg-section-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Core Capabilities</div>
            <h2 className="zg-hd">Eight pillars of digital &amp; trade</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Pick a dedicated service or combine multiple divisions under a single roadmap tailored
              to your growth targets.
            </p>
            <div className="mt-6 flex justify-center">
              <LuxuryButton variant="secondary" onClick={() => onNavigate('services')}>
                View All Services
              </LuxuryButton>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((svc, idx) => (
              <TiltCard
                key={svc.id}
                float
                floatDelay={(idx % 4) * -1.6}
                className="p-4 flex flex-col justify-between text-left"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(svc.deepDivePage || 'services')}
                  className="w-full text-left cursor-pointer block group"
                >
                  <ServiceArtwork service={svc} compact />
                  <div className="px-1.5 pt-4">
                    <div className="flex items-center gap-2.5">
                      <SquircleIcon size="xs" variant={svc.variant}>
                        <ServiceIcon name={svc.iconName} className="w-3.5 h-3.5" />
                      </SquircleIcon>
                      <h3 className="font-display text-lg font-extrabold text-[var(--ink)] leading-snug group-hover:text-[var(--plat2)] transition-colors">
                        {svc.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--mute)] mt-2 leading-relaxed font-medium">
                      {svc.shortDesc}
                    </p>
                  </div>
                </button>

                <div className="mt-5 px-1.5 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.deepDivePage || 'services')}
                    className="text-xs font-bold text-[var(--mute)] hover:text-[var(--plat2)] transition-colors cursor-pointer"
                  >
                    Details →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', svc.title)}
                    className="zg-btn-primary px-3.5 py-1.5 text-[11px] cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* e) "How We Deliver" in 4 Clear Steps */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Simple, Predictable Process</div>
            <h2 className="zg-hd">How we deliver in four steps</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              No vague retainers or hidden handoffs. Every software build and general trading order
              follows the same disciplined four-stage track.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_DELIVER_STEPS.map((item, idx) => (
              <TiltCard
                key={item.step}
                float
                floatDelay={idx * -1.7}
                className="p-4 flex flex-col justify-between text-left group"
              >
                <div>
                  <PhotoFrame
                    asset={item.image}
                    aspectClass="h-40"
                    caption={`Step ${item.step}`}
                  />
                  <div className="px-1.5 pt-4 space-y-2">
                    <div className="font-mono text-xs font-extrabold text-[var(--plat)] tabular-nums">
                      {item.step}.
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[var(--ink)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--mute)] leading-relaxed font-medium">
                      {item.summary}
                    </p>
                  </div>
                </div>
                <div className="mt-4 mx-1.5 pt-3 border-t border-[var(--line)] text-[11px] font-bold text-[var(--plat2)]">
                  {item.outcome}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Existing Light Glassmorphic App Development Spotlight */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Mobile Engineering Spotlight</div>
            <h2 className="zg-hd">Turn your idea into an award-winning app</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              From enterprise fintech and B2B trade telemetry to consumer commerce, we engineer
              120Hz mobile apps across iOS and Android with real-time cloud sync.
            </p>
          </div>

          <div className="zg-glass-tint p-7 sm:p-11 lg:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                {APP_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="flex items-start gap-3.5 p-3.5 rounded-[20px] bg-[var(--card2)] border border-[var(--line)] shadow-xs"
                  >
                    <span className="font-mono text-xs font-extrabold zg-text-grad pt-0.5 tabular-nums">
                      {stage.step}
                    </span>
                    <div>
                      <div className="font-display text-sm font-extrabold text-[var(--ink)]">
                        {stage.title} — {stage.headline}
                      </div>
                      <p className="text-xs text-[var(--mute)] mt-0.5 font-medium">{stage.desc}</p>
                    </div>
                  </div>
                ))}

                <div className="pt-3 flex flex-wrap gap-3">
                  <LuxuryButton
                    variant="primary"
                    onClick={() => onNavigate('contact', 'Mobile App Development')}
                  >
                    Build Your App
                  </LuxuryButton>
                  <LuxuryButton variant="secondary" onClick={() => onNavigate('app-dev')}>
                    Explore App Engineering
                  </LuxuryButton>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center">
                <InteractiveAppPhone />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* f) "A Day on the Platform" Scroll-Responsive Glass Timeline */}
      <section className="zg-section-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Dual-Timezone Rhythm</div>
            <h2 className="zg-hd">A day across our desks</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Scroll through a typical working day between our Dubai headquarters and Pakistan
              studio—the active step highlights as it reaches the center of your screen.
            </p>
          </div>
          <DayTimelineSection />
        </div>
      </section>

      {/* Existing General Trading Section with InteractiveTradeMap */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Cross-Border General Trading</div>
            <h2 className="zg-hd">Dubai-anchored supply corridors</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Inspect our active procurement and freight corridors connecting Jebel Ali, Karachi,
              Singapore, Shanghai, Rotterdam, and New York.
            </p>
            <div className="mt-6 flex justify-center">
              <LuxuryButton variant="secondary" onClick={() => onNavigate('trading')}>
                Inspect Trading Desk
              </LuxuryButton>
            </div>
          </div>
          <InteractiveTradeMap />
        </div>
      </section>

      {/* Industries Served — 6 Framed Photo Cards */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Sectors We Serve</div>
            <h2 className="zg-hd">Real-world industries, practical solutions</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Tailored digital tools and procurement support designed for teams operating on the
              ground across MENA and South Asia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <TiltCard
                key={ind.id}
                float
                floatDelay={(idx % 3) * -1.8}
                className="p-4 text-left"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(ind.targetPage)}
                  className="w-full text-left block cursor-pointer group"
                >
                  <PhotoFrame asset={ind.image} aspectClass="h-44" caption={ind.name} />
                  <div className="px-1.5 pt-4 pb-1">
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)] group-hover:text-[var(--plat2)] transition-colors">
                      {ind.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--mute)] mt-1.5 leading-relaxed font-medium">
                      {ind.summary}
                    </p>
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Existing Why Fast Target Co 6 Pillars */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">The Fast Target Advantage</div>
            <h2 className="zg-hd">Why leading enterprises choose us</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Senior-only execution, transparent milestones, and direct accountability across every
              digital sprint and commercial shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US_PILLARS.map((pillar, index) => (
              <TiltCard
                key={pillar.title}
                float
                floatDelay={(index % 3) * -1.8}
                className="p-7 text-left"
              >
                <div className="flex items-start gap-4">
                  <SquircleIcon
                    size="md"
                    variant={index % 3 === 0 ? 'blue' : index % 3 === 1 ? 'emerald' : 'amber'}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </SquircleIcon>
                  <div>
                    <div className="text-xs font-mono font-bold text-[var(--plat)] tabular-nums">
                      0{index + 1}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)] mt-0.5 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--mute)] mt-2 leading-relaxed font-medium">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* h) Pricing: Monthly / Annual Toggle (Save 15%) + 4 Plans */}
      <section id="pricing" className="zg-section-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Transparent Retainers</div>
            <h2 className="zg-hd">Simple plans built to scale</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Start with a flexible monthly retainer or save 15% with annual billing. One-time fixed
              project quotes are always available on request.
            </p>
          </div>
          <PricingSection onNavigate={onNavigate} />
        </div>
      </section>

      {/* i) Insights / Blog — 3 Latest Articles */}
      <section id="insights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Insights &amp; Guides</div>
            <h2 className="zg-hd">Practical notes from our team</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Plain-English playbooks on cross-border logistics, faster web engineering, and brand
              marketing that pays for itself.
            </p>
          </div>
          <InsightsSection onNavigate={onNavigate} />
        </div>
      </section>

      {/* j) FAQ Glass Accordion (one open at a time) */}
      <section id="faq" className="zg-section-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head">
            <div className="zg-kicker">Common Questions</div>
            <h2 className="zg-hd">Answers before you reach out</h2>
            <p className="zg-hd-intro text-sm sm:text-base">
              Straightforward details about timelines, combined digital and trading engagements,
              billing options, and client data privacy.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* k) Final Call to Action with Embedded Firestore Contact Form */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HomeCtaForm />
        </div>
      </section>
    </div>
  );
};
