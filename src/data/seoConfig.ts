import type { PageId } from '../types';

export interface PageSeoMeta {
  id: PageId;
  hash: string;
  label: string;
  category: string;
  title: string;
  description: string;
  keywords: string[];
}

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    id: 'home',
    hash: '#home',
    label: 'Home',
    category: 'Main',
    title: 'Fast Target Co – General Trading & Digital Solutions',
    description:
      'FAST TARGET CO unites Dubai–Pakistan general trading with web platforms, mobile apps, UI/UX design, and paid growth marketing.',
    keywords: ['home', 'overview', 'dubai', 'pakistan', 'trading', 'agency', 'pricing', 'faq'],
  },
  about: {
    id: 'about',
    hash: '#about',
    label: 'About Us',
    category: 'Company',
    title: 'About Fast Target Co – UAE & Pakistan Dual-Hub Team',
    description:
      'Discover our mission, vision, and dual regional operations across Dubai UAE and Islamabad/Lahore serving global enterprise clients.',
    keywords: ['about', 'company', 'mission', 'vision', 'dubai', 'islamabad', 'lahore', 'team'],
  },
  services: {
    id: 'services',
    hash: '#services',
    label: 'All Services',
    category: 'Solutions',
    title: 'Services – Web, Apps, Branding & Trade | Fast Target Co',
    description:
      'Explore eight core digital and commercial services from custom software and e-commerce to verified cross-border general trading.',
    keywords: ['services', 'portfolio', 'catalog', 'ecommerce', 'branding', 'software', 'scope'],
  },
  'app-dev': {
    id: 'app-dev',
    hash: '#app-dev',
    label: 'Mobile App Development',
    category: 'Studio',
    title: 'Mobile App Development – iOS & Android | Fast Target Co',
    description:
      'Build 120Hz native and Flutter mobile applications with SwiftUI, Kotlin, offline sync, and 99.9% crash-free reliability.',
    keywords: ['mobile', 'app', 'ios', 'android', 'flutter', 'react native', 'swift', 'kotlin'],
  },
  'web-dev': {
    id: 'web-dev',
    hash: '#web-dev',
    label: 'Website & E-Commerce',
    category: 'Studio',
    title: 'Website & E-Commerce Development | Fast Target Co',
    description:
      'High-speed corporate portals, custom SaaS dashboards, and multi-currency MENA e-commerce stores engineered for 99/100 web vitals.',
    keywords: ['website', 'web', 'saas', 'ecommerce', 'shopify', 'next.js', 'react', 'dashboard'],
  },
  'ui-ux': {
    id: 'ui-ux',
    hash: '#ui-ux',
    label: 'UI/UX Design & Branding',
    category: 'Studio',
    title: 'UI/UX Design & Brand Systems | Fast Target Co',
    description:
      'Human-centered Figma prototypes, accessible design token libraries, and cohesive brand identity systems built to lift conversion.',
    keywords: ['ui', 'ux', 'design', 'figma', 'branding', 'logo', 'tokens', 'packaging'],
  },
  'social-media': {
    id: 'social-media',
    hash: '#social-media',
    label: 'Social Media & Ads',
    category: 'Studio',
    title: 'Social Media Management & Paid Ads | Fast Target Co',
    description:
      'Combine short-form Reels storytelling with Meta, Google, and LinkedIn acquisition funnels. Simulate your monthly campaign ROI live.',
    keywords: ['social', 'marketing', 'instagram', 'reels', 'meta ads', 'google ads', 'roas'],
  },
  trading: {
    id: 'trading',
    hash: '#trading',
    label: 'General Trading Hub',
    category: 'Commerce',
    title: 'General Trading & B2B Sourcing | Fast Target Co',
    description:
      'Dubai-anchored cross-border sourcing, factory inspections, Jebel Ali & Karachi freight forwarding, and milestone escrow assurance.',
    keywords: ['trading', 'b2b', 'sourcing', 'import', 'export', 'jebel ali', 'freight', 'escrow'],
  },
  'why-us': {
    id: 'why-us',
    hash: '#why-us',
    label: 'Why Fast Target Co',
    category: 'Company',
    title: 'Why Choose Fast Target Co – Compare & Reviews',
    description:
      'See how FAST TARGET CO compares to traditional agencies with senior-only execution, fixed milestones, and verified client outcomes.',
    keywords: ['why us', 'compare', 'testimonials', 'reviews', 'sla', 'matrix', 'clients'],
  },
  contact: {
    id: 'contact',
    hash: '#contact',
    label: 'Contact & Proposals',
    category: 'Action',
    title: 'Start a Project & Request Proposal | Fast Target Co',
    description:
      'Submit your project brief or general trading RFQ directly to our Dubai UAE and Pakistan executive desks for a response within 24 hours.',
    keywords: ['contact', 'quote', 'proposal', 'rfq', 'phone', 'whatsapp', 'email', 'inquiry'],
  },
  admin: {
    id: 'admin',
    hash: '#admin',
    label: 'Inquiries Vault (Admin)',
    category: 'Executive',
    title: 'Executive Inquiries Vault | Fast Target Co',
    description:
      'Protected real-time CRM and pipeline workspace for authorized FAST TARGET CO administrators.',
    keywords: ['admin', 'vault', 'crm', 'inquiries', 'leads', 'pipeline'],
  },
};

export const VALID_PAGE_IDS = Object.keys(PAGE_SEO) as PageId[];

export function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if ((VALID_PAGE_IDS as string[]).includes(cleaned)) {
    return cleaned as PageId;
  }
  return 'home';
}

export function applyPageSeo(page: PageId): void {
  const meta = PAGE_SEO[page] || PAGE_SEO.home;
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  };

  const canonicalUrl = `${window.location.origin}${window.location.pathname}${meta.hash === '#home' ? '' : meta.hash}`;

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}
