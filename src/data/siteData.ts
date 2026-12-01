import type { ServiceItem, TradeHub } from '../types';

export const BRAND = {
  shortName: 'Fast Target Co',
  upperName: 'FAST TARGET CO',
  subtitle: '(General Trading)',
  legalName: 'FAST TARGET CO — General Trading & Digital Solutions',
  heroHeadline: 'WE BUILD DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD.',
  subtagline:
    'FAST TARGET CO combines general trading with next-generation digital solutions, helping businesses build stronger brands, smarter technology and unforgettable digital experiences.',
  uaePhone: '+971 58 562 1253',
  uaePhoneHref: 'tel:+971585621253',
  uaeEmail: 'info@fasttarget.co',
  pakistanPhone: '+92 309 5639434',
  pakistanPhoneHref: 'tel:+923095639434',
  pakistanEmail: 'support@fasttarget.co',
  primaryEmail: 'ahmedsubhan111348@gmail.com',
};

export const STATS = [
  { value: '50+', label: 'Projects & Solutions', detail: 'Delivered across MENA, South Asia & Europe' },
  { value: '20+', label: 'Business Services', detail: 'Spanning engineering, creative & global trade' },
  { value: '24/7', label: 'Digital Support', detail: 'Dual-timezone Dubai & Islamabad operations' },
  { value: '100%', label: 'Commitment', detail: 'Transparent milestones & guaranteed execution' },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    shortDesc:
      'High-converting corporate websites, custom SaaS portals, and sub-second web platforms engineered for global scale.',
    fullDesc:
      'We architect bespoke web experiences powered by React, Next.js, TypeScript, and headless cloud infrastructure—delivering instant load speeds, enterprise security, and conversion-focused UX.',
    category: 'Digital & Software',
    iconName: 'Globe',
    variant: 'blue',
    deepDivePage: 'web-dev',
    timeline: '3–6 Weeks',
    technicalScope: [
      'React, Next.js & TypeScript SSR/SSG Architecture',
      'Core Web Vitals 98+ Speed Optimization',
      'Headless CMS & Multi-Language RTL/LTR Support',
      'Enterprise Security Headers & Edge CDN Caching',
    ],
    deliverables: [
      'Custom Responsive Frontend & Design System',
      'Technical SEO Schema & Analytics Instrumentation',
      'Cloud Deployment & Automated CI/CD Pipeline',
      'Post-Launch Performance Audit & Documentation',
    ],
  },
  {
    id: 'app-dev',
    title: 'Mobile App Development',
    shortDesc:
      'Native iOS, Android, and cross-platform Flutter / React Native apps engineered for 120Hz fluidity and 99.9% uptime.',
    fullDesc:
      'From initial architecture to App Store and Google Play launch, we build mission-critical mobile applications for fintech, logistics, commerce, and enterprise operations.',
    category: 'Digital & Software',
    iconName: 'Smartphone',
    variant: 'dark',
    deepDivePage: 'app-dev',
    timeline: '6–12 Weeks',
    technicalScope: [
      'SwiftUI, Kotlin Jetpack Compose, Flutter & React Native',
      'Offline-First Sync & Real-Time WebSockets',
      'Biometric Security, Apple Pay & Stripe Checkout',
      'Scalable Node.js, Go, PostgreSQL & Redis Backends',
    ],
    deliverables: [
      'Production iOS & Android App Binaries',
      'Interactive Prototype & Design Token Library',
      'REST / GraphQL API & Admin Telemetry Dashboard',
      'App Store & Google Play Store Submission Support',
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    shortDesc:
      'Research-backed product interfaces, interactive Figma prototypes, and scalable multi-brand design token systems.',
    fullDesc:
      'We design intuitive digital products grounded in behavioral usability research, crisp typographic hierarchy, and tactile interaction systems that eliminate user friction.',
    category: 'UI/UX & Branding',
    iconName: 'Layers',
    variant: 'blue',
    deepDivePage: 'ui-ux',
    timeline: '2–5 Weeks',
    technicalScope: [
      'User Journey Mapping & Behavioral Wireframing',
      'High-Fidelity Interactive Figma Prototypes',
      'WCAG AA Contrast & Accessibility Compliance',
      'Tokenized Component Libraries Ready for Engineering',
    ],
    deliverables: [
      'Complete Figma Source & Design Token Spec',
      'Clickable Stakeholder & Usability Test Prototypes',
      'Responsive Desktop, Tablet & Mobile Breakpoints',
      'Developer Handoff Specs & Motion Guidelines',
    ],
  },
  {
    id: 'social-management',
    title: 'Social Media Management',
    shortDesc:
      'Full-cycle editorial calendars, Reels & short-form production, and daily brand community orchestration.',
    fullDesc:
      'Build unmistakable authority across Instagram, LinkedIn, TikTok, and X with consistent visual storytelling, executive thought leadership, and active audience engagement.',
    category: 'Social & Marketing',
    iconName: 'Share2',
    variant: 'emerald',
    deepDivePage: 'social-media',
    timeline: 'Monthly Retainer',
    technicalScope: [
      'Monthly Editorial Content Calendar & Hook Strategy',
      'Short-Form Reels, Motion Graphics & Carousels',
      'Executive LinkedIn & B2B Authority Positioning',
      'Community Moderation & Monthly KPI Reporting',
    ],
    deliverables: [
      '20–30 Custom Designed & Edited Assets / Month',
      'Copywriting Tailored to UAE & Global Audiences',
      'Competitor Benchmarking & Engagement Audits',
      'Dedicated Account Strategist & Publishing',
    ],
  },
  {
    id: 'social-marketing',
    title: 'Social Media Marketing',
    shortDesc:
      'Data-driven Meta, Google, LinkedIn, and TikTok paid acquisition funnels engineered for measurable ROAS.',
    fullDesc:
      'We turn ad spend into predictable qualified pipeline through precision audience segmentation, multi-variant creative testing, and conversion pixel attribution.',
    category: 'Social & Marketing',
    iconName: 'TrendingUp',
    variant: 'amber',
    deepDivePage: 'social-media',
    timeline: 'Ongoing / Sprint',
    technicalScope: [
      'Meta Ads, Google Search/PMax & LinkedIn ABM',
      'Server-Side Conversion API & Pixel Attribution',
      'A/B Creative Split Testing & Funnel Landing Pages',
      'Daily Bid Pacing & Cost-Per-Lead Optimization',
    ],
    deliverables: [
      'Full Paid Funnel Architecture & Audience Matrices',
      'High-Converting Ad Creatives & Video Hooks',
      'Real-Time ROAS, CPL & Pipeline Reporting',
      'Retargeting & CRM Lead Sync Integration',
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Development',
    shortDesc:
      'Custom online storefronts, Shopify Plus, headless commerce, and multi-currency MENA payment gateways.',
    fullDesc:
      'Launch high-velocity D2C and B2B wholesale storefronts engineered for rapid checkout, localized AED/USD/PKR currencies, and automated inventory fulfillment.',
    category: 'Digital & Software',
    iconName: 'ShoppingBag',
    variant: 'rose',
    deepDivePage: 'web-dev',
    timeline: '4–8 Weeks',
    technicalScope: [
      'Custom Headless Storefronts & Shopify Plus Builds',
      'Telr, PayTabs, Stripe, Tabby & Tamara Integrations',
      'ERP / Inventory & Automated Courier Webhooks',
      'One-Page Checkout & Cart Recovery Automation',
    ],
    deliverables: [
      'Conversion-Optimized Storefront & Product Catalog',
      'Multi-Currency & Tax Configuration',
      'Order Tracking & Customer Portal Setup',
      'Merchant Training & Analytics Playbook',
    ],
  },
  {
    id: 'branding',
    title: 'Branding & Graphic Design',
    shortDesc:
      'Distinctive visual identities, corporate brand books, packaging systems, and executive pitch collateral.',
    fullDesc:
      'Command immediate market credibility with timeless geometric logos, coherent color and type systems, corporate stationery, and trade-ready packaging.',
    category: 'UI/UX & Branding',
    iconName: 'Palette',
    variant: 'slate',
    deepDivePage: 'ui-ux',
    timeline: '2–4 Weeks',
    technicalScope: [
      'Brand Positioning & Strategic Identity Architecture',
      'Custom Vector Logomarks & Typography Pairing',
      'Corporate Guidelines, Pitch Decks & Collateral',
      'Trade Packaging & Exhibition Print Specifications',
    ],
    deliverables: [
      'Comprehensive Brand Identity Guidelines PDF',
      'Vector Logo Suite (SVG, EPS, PNG, Print CMYK)',
      'Executive Pitch Deck & Corporate Profile Templates',
      'Social & Stationery Asset Kits',
    ],
  },
  {
    id: 'general-trading',
    title: 'General Trading',
    shortDesc:
      'Cross-border B2B procurement, vetted supplier sourcing, freight logistics, and wholesale trade facilitation.',
    fullDesc:
      'Backed by our Dubai trade hub and South Asian operations network, FAST TARGET CO executes compliant bulk procurement, quality inspection, and port-to-port delivery.',
    category: 'General Trading',
    iconName: 'Ship',
    variant: 'blue',
    deepDivePage: 'trading',
    timeline: 'Per Contract / LC',
    technicalScope: [
      'Direct Factory & Tier-1 Commodity Sourcing',
      'Pre-Shipment Quality Inspection & Lab Verification',
      'Sea/Air Freight Forwarding & Customs Clearance',
      'Escrow, Letter of Credit & Trade Compliance Docs',
    ],
    deliverables: [
      'Verified Supplier Quotes & Proforma Invoices',
      'Inspection Reports & Certificates of Origin',
      'End-to-End Bill of Lading & Transit Tracking',
      'Dedicated UAE & Pakistan Trade Desk Coordination',
    ],
  },
];

export const TRADE_HUBS: TradeHub[] = [
  {
    id: 'dubai',
    name: 'Dubai Hub',
    region: 'United Arab Emirates',
    role: 'MENA Headquarters & Re-Export Corridor',
    x: 590,
    y: 196,
    transitTime: '1–3 Days Regional Air / Sea',
    specialization: 'B2B General Trading, Consumer Electronics & Commercial Supply',
    volumeShare: '38% Network Volume',
  },
  {
    id: 'pakistan',
    name: 'Islamabad / Karachi',
    region: 'Pakistan',
    role: 'Digital Engineering Studio & South Asia Port Hub',
    x: 655,
    y: 185,
    transitTime: '3–5 Days GCC Corridor',
    specialization: 'Software Engineering, Textiles, Agro & Industrial Sourcing',
    volumeShare: '24% Network Volume',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    region: 'Southeast Asia',
    role: 'ASEAN Maritime & Transshipment Hub',
    x: 750,
    y: 255,
    transitTime: '7–10 Days to Jebel Ali',
    specialization: 'Precision Hardware, Tech Components & Maritime Freight',
    volumeShare: '14% Network Volume',
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    region: 'East Asia',
    role: 'OEM Manufacturing & Bulk Procurement',
    x: 785,
    y: 175,
    transitTime: '14–18 Days Sea Freight',
    specialization: 'OEM Electronics, Machinery & Commercial Bulk Orders',
    volumeShare: '12% Network Volume',
  },
  {
    id: 'rotterdam',
    name: 'Rotterdam',
    region: 'European Union',
    role: 'European Distribution Gateway',
    x: 472,
    y: 118,
    transitTime: '12–16 Days Mediterranean',
    specialization: 'Industrial Equipment, EU Compliance & Wholesale Imports',
    volumeShare: '7% Network Volume',
  },
  {
    id: 'new-york',
    name: 'New York',
    region: 'North America',
    role: 'Transatlantic Enterprise & Digital Client Hub',
    x: 245,
    y: 145,
    transitTime: '14–20 Days Atlantic',
    specialization: 'Enterprise SaaS Clients & North American Trade Partners',
    volumeShare: '5% Network Volume',
  },
];

export const APP_STAGES = [
  {
    id: 'concept',
    step: '01',
    title: 'Concept',
    headline: 'Product Strategy & Technical Blueprint',
    desc: 'We validate your business model, map user retention loops, and lock a clean technical architecture before writing a single line of code.',
    deliverables: ['Product Requirements Spec', 'Monetization & Funnel Model', 'Cloud Infrastructure Blueprint'],
  },
  {
    id: 'uiux',
    step: '02',
    title: 'UI/UX',
    headline: 'Tactile Interfaces & Design Tokens',
    desc: 'High-contrast, thumb-friendly screens crafted in Figma with interactive gesture flows and tokenized typography for iOS & Android.',
    deliverables: ['Interactive Figma Prototype', 'Apple & Material Guidelines', 'Micro-Interaction Motion Spec'],
  },
  {
    id: 'development',
    step: '03',
    title: 'Development',
    headline: '120Hz Native & Cross-Platform Builds',
    desc: 'Clean, modular codebases with real-time cloud sync, encrypted authentication, and zero-jank animations built in rapid weekly sprints.',
    deliverables: ['iOS & Android Builds', 'Scalable API & Database', 'CI/CD Automated Testing'],
  },
  {
    id: 'testing',
    step: '04',
    title: 'Testing',
    headline: 'Device Matrix QA & Security Hardening',
    desc: 'Rigorous stress testing across physical iOS and Android devices, network throttling benchmarks, and penetration audits.',
    deliverables: ['Automated Regression Suite', 'OWASP Mobile Security Audit', 'Beta TestFlight & Play Track'],
  },
  {
    id: 'launch',
    step: '05',
    title: 'Launch',
    headline: 'Store Deployment & Growth Telemetry',
    desc: 'Zero-downtime production rollout, App Store / Play Store approval handling, crashlytics monitoring, and post-launch feature iteration.',
    deliverables: ['App Store & Play Publishing', 'Live Analytics & Crash Alerts', '24/7 SLA Support & Scaling'],
  },
];

export const MOBILE_TECH_STACK = [
  {
    name: 'Swift / SwiftUI',
    role: 'Native iOS Engineering',
    desc: 'Metal-accelerated animations, FaceID security, Apple Pay, and native Dynamic Island Live Activities.',
    badge: 'iOS 18+',
  },
  {
    name: 'Kotlin / Jetpack',
    role: 'Native Android Engineering',
    desc: 'Jetpack Compose declarative UI, biometric keystore encryption, and flagship hardware optimization.',
    badge: 'Android 15',
  },
  {
    name: 'Flutter',
    role: 'Single-Codebase Performance',
    desc: 'Impeller rendering engine delivering 120fps custom brand interfaces across iOS and Android simultaneously.',
    badge: '120Hz UI',
  },
  {
    name: 'React Native',
    role: 'Enterprise Cross-Platform',
    desc: 'New Architecture Fabric & TurboModules sharing business logic seamlessly with web dashboards.',
    badge: 'New Arch',
  },
  {
    name: 'Node.js & Go',
    role: 'High-Concurrency APIs',
    desc: 'Low-latency REST & WebSocket microservices capable of handling real-time trade & order updates.',
    badge: 'Microservices',
  },
  {
    name: 'PostgreSQL & Redis',
    role: 'ACID Data & Edge Caching',
    desc: 'Enterprise relational storage paired with sub-millisecond Redis caching and real-time Firestore sync.',
    badge: '99.99% SLA',
  },
];

export const WEB_CAPABILITIES = [
  { title: 'Corporate & Enterprise Portals', desc: 'Authoritative multi-page web experiences tailored for MENA and international enterprises.' },
  { title: 'Custom SaaS Dashboards', desc: 'Data-dense, responsive control panels with role-based access and real-time analytics.' },
  { title: 'Headless E-Commerce', desc: 'Sub-second storefronts engineered for high AOV, regional currencies, and frictionless checkout.' },
  { title: 'B2B Trade & Wholesale Platforms', desc: 'Bulk RFQ portals, tiered pricing matrices, and automated proforma invoice generation.' },
  { title: 'Technical SEO & Schema', desc: 'Semantic HTML, structured JSON-LD, and Core Web Vitals optimization built from day one.' },
  { title: 'Multi-Language (EN / AR / UR)', desc: 'True bi-directional RTL/LTR layout architecture without visual breakage.' },
  { title: 'Payment & ERP Integrations', desc: 'Verified integrations with Stripe, Telr, PayTabs, SAP, Zoho, and custom webhooks.' },
  { title: 'Cloudflare & Edge Security', desc: 'WAF hardening, DDoS mitigation, strict CSP headers, and global CDN distribution.' },
  { title: 'Zero-Downtime CI/CD', desc: 'Automated staging previews, rollback safety, and continuous uptime monitoring.' },
];

export const UIUX_STAGES = [
  {
    step: '01',
    name: 'Research',
    summary: 'Stakeholder workshops, user interviews, and competitive teardown.',
    tokens: { radius: '16px', contrast: '7.4:1 AAA', grid: '8px Base' },
  },
  {
    step: '02',
    name: 'Wireframe',
    summary: 'Information architecture, user flows, and low-fidelity structural layouts.',
    tokens: { radius: '12px', contrast: '5.8:1 AA', grid: '12-Col Fluid' },
  },
  {
    step: '03',
    name: 'Prototype',
    summary: 'Clickable interactive flows tested with real users prior to visual polish.',
    tokens: { radius: '20px', contrast: '6.2:1 AA', grid: 'Interactive' },
  },
  {
    step: '04',
    name: 'Visual Design',
    summary: 'Typography pairing, color systems, squircle geometry, and responsive UI.',
    tokens: { radius: '24px', contrast: '8.1:1 AAA', grid: 'Tokenized' },
  },
  {
    step: '05',
    name: 'Testing',
    summary: 'Usability validation, accessibility checks, and micro-interaction timing.',
    tokens: { radius: '16px', contrast: '9.2:1 AAA', grid: 'WCAG 2.2' },
  },
  {
    step: '06',
    name: 'Final Product',
    summary: 'Clean Figma component library, design tokens JSON, and dev handoff.',
    tokens: { radius: '28px', contrast: '10.4:1 AAA', grid: 'Production' },
  },
];

export const SOCIAL_CAPABILITIES = [
  { title: 'Short-Form Reels & TikTok', desc: 'High-retention vertical video editing engineered for organic reach and shares.' },
  { title: 'Executive LinkedIn Growth', desc: 'Founder and corporate positioning that attracts B2B trade and enterprise contracts.' },
  { title: 'Meta & Instagram Ads', desc: 'Precision retargeting and conversion campaigns across UAE, GCC, and global markets.' },
  { title: 'Google Search & PMax', desc: 'High-intent search capture for commercial services and wholesale sourcing keywords.' },
  { title: 'Creative Split Testing', desc: 'Weekly hook, visual, and headline variations to keep cost-per-lead decreasing.' },
  { title: 'Conversion Pixel & CAPI', desc: 'Server-side event tracking ensuring accurate ROAS attribution after iOS privacy updates.' },
  { title: 'Brand Grid Architecture', desc: 'Cohesive editorial feed aesthetics aligned with your corporate design system.' },
  { title: 'Monthly ROI Reporting', desc: 'Clear executive dashboards mapping spend directly to qualified leads and closed revenue.' },
];

export const TRADING_PILLARS = [
  {
    title: 'Verified Supplier Sourcing',
    desc: 'Direct partnerships with vetted factories and tier-1 wholesalers across Asia, Europe, and MENA.',
  },
  {
    title: 'Quality & Compliance Audits',
    desc: 'Pre-shipment physical inspections, SGS verification, and strict adherence to UAE & international standards.',
  },
  {
    title: 'Multi-Modal Freight & Customs',
    desc: 'Coordinated sea, air, and land logistics with seamless customs documentation at Jebel Ali and Karachi ports.',
  },
  {
    title: 'Bulk Commercial Procurement',
    desc: 'Scalable volume fulfillment for electronics, industrial supplies, packaging, and retail commodities.',
  },
  {
    title: 'Trade Finance & Escrow Assurance',
    desc: 'Structured payment milestones, Letters of Credit (LC), and transparent proforma invoicing.',
  },
  {
    title: 'Digital Supply Visibility',
    desc: 'Real-time milestone updates, digitized shipping packets, and dedicated desk coordination.',
  },
];

export const WHY_US_PILLARS = [
  {
    title: 'Dual Trade & Tech Mastery',
    desc: 'Unlike pure software shops or traditional traders, we bridge physical supply chains with enterprise digital systems.',
  },
  {
    title: 'Dual-Hub Presence (UAE & Pakistan)',
    desc: 'Commercial leadership in Dubai paired with dedicated engineering velocity in Islamabad & Lahore.',
  },
  {
    title: 'Senior-Only Execution',
    desc: 'Every engagement is led directly by experienced architects, product designers, and trade directors.',
  },
  {
    title: 'Transparent Milestone Delivery',
    desc: 'Weekly staging builds, clear scope documentation, and zero hidden retainers or surprise fees.',
  },
  {
    title: 'Conversion & Revenue Obsessed',
    desc: 'We measure success by qualified pipeline, transaction speed, and commercial ROI—not vanity aesthetics.',
  },
  {
    title: '24/7 Responsive Support Desk',
    desc: 'Direct phone, WhatsApp, and portal access across overlapping Gulf and South Asia business hours.',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Combined Digital + General Trading Capability',
    ftc: 'Fully Integrated Under One Roof',
    traditional: 'Fragmented Separate Vendors',
  },
  {
    feature: 'Architecture & Performance Standards',
    ftc: 'TypeScript, 120Hz Mobile & 98+ Speed',
    traditional: 'Bloated Templates & Slow Builds',
  },
  {
    feature: 'Regional Coverage & Support',
    ftc: 'Dubai UAE & Pakistan Dual Desks (24/7)',
    traditional: 'Single Timezone / Slow Ticket Queues',
  },
  {
    feature: 'Pricing & Milestone Transparency',
    ftc: 'Fixed Scopes & Weekly Demos',
    traditional: 'Opaque Hourly Billing & Delays',
  },
  {
    feature: 'Post-Launch Accountability',
    ftc: 'Dedicated SLA & Growth Optimization',
    traditional: 'Disappears After Handover',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director, Al-Mansoor Logistics LLC (Dubai)',
    quote:
      'Before partnering with FAST TARGET CO, our B2B wholesale portal and freight quoting were fragmented across spreadsheets. Their team rebuilt our entire digital procurement platform in 6 weeks and cut quote turnaround time by 64%.',
    metric: '64% Faster Quote Turnaround',
  },
  {
    name: 'Zainab Qureshi',
    role: 'Head of Digital Growth, Crescent Retail Group',
    quote:
      'FAST TARGET CO unified our brand identity, mobile commerce app, and Meta acquisition campaigns. Within 90 days of launch, mobile checkout conversion doubled and our qualified wholesale inquiries climbed steadily every week.',
    metric: '2.1x Mobile Checkout Conversion',
  },
  {
    name: 'Khurram Farooq',
    role: 'Director of Procurement, Horizon Industrial Traders',
    quote:
      'Having one trusted partner who handles both Dubai-Karachi commodity sourcing and our internal inventory dashboard is a rare advantage. Their communication and milestone discipline are unmatched.',
    metric: '100% On-Time Shipment Delivery',
  },
];

export const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+ Enterprise',
  'General Trading Bulk Order',
];
