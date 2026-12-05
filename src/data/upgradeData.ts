import type { PageId } from '../types';
import { IMAGE_CONFIG, type ImageAsset } from './imageConfig';

export const WHATSAPP_LINKS = {
  uae: 'https://wa.me/971585621253?text=Hello%20FAST%20TARGET%20CO%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20trade%20inquiry.',
  pakistan:
    'https://wa.me/923095639434?text=Hello%20FAST%20TARGET%20CO%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20trade%20inquiry.',
};

export interface MarqueeItem {
  label: string;
  page: PageId;
  service?: string;
}

export const MARQUEE_SERVICES: MarqueeItem[] = [
  { label: 'Website Development', page: 'web-dev', service: 'Website Development' },
  { label: 'Mobile App Engineering', page: 'app-dev', service: 'Mobile App Development' },
  { label: 'General Trading & Sourcing', page: 'trading', service: 'General Trading' },
  { label: 'UI/UX Design Systems', page: 'ui-ux', service: 'UI/UX Design' },
  { label: 'E-Commerce Storefronts', page: 'web-dev', service: 'E-Commerce Development' },
  { label: 'Social Media Management', page: 'social-media', service: 'Social Media Management' },
  { label: 'Performance Paid Ads', page: 'social-media', service: 'Social Media Marketing' },
  { label: 'Branding & Packaging', page: 'ui-ux', service: 'Branding & Graphic Design' },
  { label: 'Dubai ↔ Karachi Freight', page: 'trading', service: 'General Trading' },
  { label: 'SaaS & CRM Portals', page: 'web-dev', service: 'Website Development' },
];

export interface WorkflowStep {
  id: string;
  label: string;
  summary: string;
  owner: string;
  duration: string;
}

export const LIVE_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'lead',
    label: 'Lead',
    summary: 'Client brief or bulk RFQ lands inside the Dubai & Pakistan executive vault.',
    owner: 'Intake Desk',
    duration: '< 15 min',
  },
  {
    id: 'quote',
    label: 'Quote',
    summary: 'Fixed-scope engineering proposal or verified supplier proforma invoice issued.',
    owner: 'Solutions Lead',
    duration: '< 24 hrs',
  },
  {
    id: 'order',
    label: 'Order',
    summary: 'Signed scope locks weekly build sprints or factory inspection schedules.',
    owner: 'Delivery Hub',
    duration: 'Day 1',
  },
  {
    id: 'invoice',
    label: 'Invoice',
    summary: 'Milestone verification gate passes with transparent AED, USD, or PKR billing.',
    owner: 'Finance Desk',
    duration: 'Per Gate',
  },
  {
    id: 'paid',
    label: 'Paid',
    summary: 'Escrow or LC settlement confirmed; live code deployed or shipment released.',
    owner: 'Trade Assurance',
    duration: 'Cleared',
  },
];

export interface DeliveryStep {
  step: string;
  title: string;
  summary: string;
  outcome: string;
  image: ImageAsset;
}

export const HOW_WE_DELIVER_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: 'Clear Discovery & Scope',
    summary:
      'We listen to your goals, map every requirement in plain English, and confirm whether you need software, marketing, physical sourcing, or all three.',
    outcome: 'Fixed timeline & transparent estimate within 24 hours',
    image: IMAGE_CONFIG.process[0],
  },
  {
    step: '02',
    title: 'Design & Sourcing Blueprint',
    summary:
      'Our designers build clickable Figma prototypes while our trade desk shortlists vetted factories and checks compliance standards upfront.',
    outcome: 'Clickable approval prototype or verified supplier quote',
    image: IMAGE_CONFIG.process[1],
  },
  {
    step: '03',
    title: 'Weekly Build & Inspection',
    summary:
      'Senior engineers ship real staging links every Friday so you can test progress live—no guesswork, no black-box surprises.',
    outcome: 'Weekly demo links & pre-shipment inspection reports',
    image: IMAGE_CONFIG.process[2],
  },
  {
    step: '04',
    title: 'Launch, Freight & Support',
    summary:
      'We deploy to production, clear customs documentation, train your team, and stay on call 24/7 across UAE and Pakistan time zones.',
    outcome: 'Clean handover, 99.9% uptime SLA & ongoing care',
    image: IMAGE_CONFIG.process[3],
  },
];

export interface DayTimelineStep {
  time: string;
  hub: string;
  title: string;
  desc: string;
  image: ImageAsset;
}

export const DAY_TIMELINE_STEPS: DayTimelineStep[] = [
  {
    time: '08:30 AM GST',
    hub: 'Dubai Operations Hub',
    title: 'Morning Inquiry Triage & Trade Review',
    desc: 'Our Dubai directors review overnight proposals, assign priority SLAs in the Inquiries Vault, and confirm Jebel Ali customs slots.',
    image: IMAGE_CONFIG.timeline.dubaiOpen,
  },
  {
    time: '10:15 AM PKT',
    hub: 'Islamabad / Lahore Studio',
    title: 'Engineering Standup & Live Sprint Work',
    desc: 'Web, mobile, and backend engineers sync on the day’s staging builds, run automated checks, and push smooth updates directly to preview links.',
    image: IMAGE_CONFIG.timeline.studioSprint,
  },
  {
    time: '01:00 PM GST',
    hub: 'Regional Supply Corridor',
    title: 'Warehouse Quality Check & Dispatch',
    desc: 'Bulk general trading shipments undergo pallet count verification, packaging photography, and Bill of Lading digitization for client tracking.',
    image: IMAGE_CONFIG.timeline.warehouseCheck,
  },
  {
    time: '04:20 PM GST',
    hub: 'Shared Client Workspace',
    title: 'Design Walkthrough & Ad Performance Check',
    desc: 'Clients review interactive UI screens and live Meta/Google campaign metrics with our strategists, making quick decisions in one call.',
    image: IMAGE_CONFIG.timeline.designReview,
  },
  {
    time: '07:00 PM GST',
    hub: 'Executive Trade Assurance',
    title: 'Milestone Sign-Off & Clear Handover',
    desc: 'Completed deliverables are marked ready, invoices settle cleanly through agreed escrow or LC terms, and next day priorities are queued.',
    image: IMAGE_CONFIG.timeline.settlement,
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  image: ImageAsset;
  targetPage: PageId;
}

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: 'logistics',
    name: 'Warehousing & Logistics',
    summary: 'Freight tracking dashboards, supplier RFQs, and Jebel Ali / Karachi port execution.',
    image: IMAGE_CONFIG.industries.logistics,
    targetPage: 'trading',
  },
  {
    id: 'property',
    name: 'Commercial Property',
    summary: 'High-speed listing portals, virtual tour sites, and qualified lead capture funnels.',
    image: IMAGE_CONFIG.industries.property,
    targetPage: 'web-dev',
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    summary: 'Multi-currency AED/USD/PKR online stores, checkout optimization, and inventory sync.',
    image: IMAGE_CONFIG.industries.retail,
    targetPage: 'web-dev',
  },
  {
    id: 'enterprise',
    name: 'Wholesale & B2B Trade',
    summary: 'Verified commodity procurement, wholesale order portals, and LC/escrow documentation.',
    image: IMAGE_CONFIG.industries.enterprise,
    targetPage: 'trading',
  },
  {
    id: 'creative',
    name: 'Hospitality & Lifestyle',
    summary: 'Distinctive visual identities, packaging design, and short-form Reels marketing.',
    image: IMAGE_CONFIG.industries.creative,
    targetPage: 'social-media',
  },
  {
    id: 'tech',
    name: 'Clinics & Service Teams',
    summary: 'Booking apps, patient or client portals, and automated WhatsApp follow-up workflows.',
    image: IMAGE_CONFIG.industries.tech,
    targetPage: 'app-dev',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  unitLabel: string;
  popular?: boolean;
  servicePreselect: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Launch Essentials',
    tagline: 'Ideal for growing local brands stepping online with polish.',
    monthlyPrice: 1200,
    unitLabel: 'per month',
    servicePreselect: 'Website Development',
    features: [
      'Responsive custom website (up to 6 pages)',
      'Core Web Vitals speed & SEO setup',
      '12 branded social posts each month',
      'Contact form synced to your inquiry inbox',
      'Email & WhatsApp support desk',
    ],
    ctaLabel: 'Choose Launch',
  },
  {
    id: 'growth',
    name: 'Growth Studio',
    tagline: 'Our most popular full-stack digital & paid growth retainer.',
    monthlyPrice: 2800,
    unitLabel: 'per month',
    popular: true,
    servicePreselect: 'Social Media Marketing',
    features: [
      'Custom web app or e-commerce store management',
      'UI/UX Figma design system & ongoing tweaks',
      '25 custom assets + short-form Reels monthly',
      'Meta & Google Ads funnel optimization',
      'Dedicated Dubai & Pakistan account lead',
      'Weekly live progress & ROI calls',
    ],
    ctaLabel: 'Start Growth Studio',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Platform',
    tagline: 'Dedicated senior engineers for custom apps & SaaS builds.',
    monthlyPrice: 5400,
    unitLabel: 'per month',
    servicePreselect: 'Mobile App Development',
    features: [
      'iOS, Android (Flutter/Native) & Web squad',
      'Real-time cloud API, auth & CRM integration',
      'Multi-language EN / AR / UR support',
      'Automated QA, CI/CD & security audits',
      'Priority 24/7 SLA with under-2h response',
    ],
    ctaLabel: 'Scope Enterprise',
  },
  {
    id: 'trade-desk',
    name: 'Trade Desk Retainer',
    tagline: 'Ongoing B2B sourcing, inspection & GCC freight coordination.',
    monthlyPrice: 1950,
    unitLabel: 'per month',
    servicePreselect: 'General Trading',
    features: [
      'Direct vetted factory & wholesaler quotes',
      'Pre-shipment quality & compliance checks',
      'Jebel Ali & Karachi customs coordination',
      'Escrow & Letter of Credit documentation',
      'Digitized shipment & invoice tracking',
    ],
    ctaLabel: 'Book Trade Desk',
  },
];

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: ImageAsset;
  body: string[];
  relatedService: string;
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'dubai-pakistan-trade-2026',
    category: 'General Trading',
    date: 'April 2026',
    readTime: '4 min read',
    title: 'How Smart B2B Buyers Cut Jebel Ali to Karachi Delays in Half',
    excerpt:
      'Simple pre-shipment checks, clean HS code packets, and milestone escrow prevent the most expensive port hold-ups.',
    image: IMAGE_CONFIG.blog.tradeGuide,
    relatedService: 'General Trading',
    body: [
      'Most cross-border delays do not happen at sea—they happen on paper before a container ever leaves the warehouse. Mismatched packing lists, vague product specs, and unverified supplier certificates regularly stall shipments for days.',
      'At FAST TARGET CO, our Dubai and Pakistan desks run a standardized three-step packet check 72 hours before dispatch: physical pallet photography, HS code alignment, and digital Bill of Lading drafts shared with the buyer for sign-off.',
      'Combining clear documentation with structured milestone or Letter of Credit payments gives both factories and buyers confidence, keeping repeat orders flowing smoothly month after month.',
    ],
  },
  {
    id: 'fast-websites-convert-better',
    category: 'Web Engineering',
    date: 'March 2026',
    readTime: '3 min read',
    title: 'Why Sub-Second Mobile Websites Double Commercial Inquiries',
    excerpt:
      'Decision-makers in the UAE and South Asia browse on their phones first. Here is what actually makes a service site convert.',
    image: IMAGE_CONFIG.blog.speedGuide,
    relatedService: 'Website Development',
    body: [
      'When a potential client taps your ad or LinkedIn profile on mobile data, every extra second of loading costs real pipeline. Heavy uncompressed hero banners and bloated third-party scripts quietly push visitors away before they ever see your offer.',
      'Clean TypeScript architecture, properly sized responsive images with explicit dimensions, and focused above-the-fold messaging keep bounce rates low and make your brand feel authoritative immediately.',
      'Pair that speed with a frictionless inquiry form and instant WhatsApp or direct desk call buttons, and you turn casual visitors into booked consultations.',
    ],
  },
  {
    id: 'unified-brand-and-ads',
    category: 'Brand & Growth',
    date: 'February 2026',
    readTime: '5 min read',
    title: 'Pairing Cohesive Brand Design With Paid Ads for Steady ROAS',
    excerpt:
      'Running ads without a consistent visual identity forces you to pay more per click. A shared design system fixes the leak.',
    image: IMAGE_CONFIG.blog.growthGuide,
    relatedService: 'Social Media Marketing',
    body: [
      'Too many companies hire one freelancer for their logo, another for their website, and a third agency to run Meta or Google Ads. When the ad looks nothing like the landing page, trust drops on the spot.',
      'Building a simple shared token system—consistent typography, colors, photography lighting, and honest plain-English copy—makes every touchpoint feel unmistakable from the first Reel view to the final proposal PDF.',
      'Across our regional accounts, aligning creative hooks with the landing page experience consistently lowers cost-per-lead while raising average deal quality.',
    ],
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How fast can FAST TARGET CO start my website, app, or trading order?',
    a: 'Once you share your brief through the Contact form or WhatsApp, our Dubai or Pakistan desk responds within 24 hours (average under 4 business hours). Approved projects kick off their discovery sprint within 3 to 5 business days.',
  },
  {
    q: 'Do you handle both digital projects and physical general trading?',
    a: 'Yes. FAST TARGET CO (General Trading) operates as a dual-engine partner—many clients start with a website, mobile app, or paid ad campaign and later use our Dubai hub for verified B2B procurement and logistics, or vice versa.',
  },
  {
    q: 'How does pricing work—fixed scope or monthly retainer?',
    a: 'Both options are available. You can book one of our transparent Monthly or Annual retainers (annual plans save 15%), or request a fixed-milestone proposal tailored to a one-time web build, mobile app, or bulk trade contract.',
  },
  {
    q: 'Do I need an account to submit an inquiry or call your desks?',
    a: 'Quick client sign-in (with Google or email/password) verifies your contact details automatically so your inquiries stay safely linked to your private account record and you can track their live status anytime.',
  },
  {
    q: 'Can you build multi-language websites and apps (English, Arabic, Urdu)?',
    a: 'Yes. We engineer proper bi-directional RTL and LTR layouts for English, Arabic, and Urdu, along with multi-currency checkout integrations supporting AED, USD, and PKR.',
  },
  {
    q: 'How do you protect bulk general trading payments and confidentiality?',
    a: 'All commercial briefs are handled with mutual NDA readiness. Bulk trade orders follow documented pre-shipment quality inspections, verified Bills of Lading, and structured milestone escrow or Letter of Credit safeguards.',
  },
];
