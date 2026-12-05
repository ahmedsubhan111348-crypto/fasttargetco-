import heroTeamLaptop from '../assets/images/hero_team_laptop_1796462436643.jpg';
import heroPhoneDashboard from '../assets/images/hero_phone_dashboard_1796462437336.jpg';
import heroClientHandshake from '../assets/images/hero_client_handshake_1796462438989.jpg';
import serviceTradingWarehouse from '../assets/images/service_trading_warehouse_1796462439137.jpg';
import serviceMarketingStudio from '../assets/images/service_marketing_studio_1796462440511.jpg';
import bannerDubaiSkyline from '../assets/images/banner_dubai_skyline_1796462440821.jpg';
import webEngineeringDesk from '../assets/images/web_engineering_desk_1796465950900.jpg';
import mobileAppTesting from '../assets/images/mobile_app_testing_1796465953267.jpg';
import reelsProductionStudio from '../assets/images/reels_production_studio_1796465956108.jpg';
import ecommerceLuxuryCommerce from '../assets/images/ecommerce_luxury_commerce_1796465959241.jpg';
import brandIdentityStationery from '../assets/images/brand_identity_stationery_1796465958848.jpg';
import jebelAliPort from '../assets/images/jebel_ali_port_1796465959176.jpg';
import { THEME_VARS } from './themeTokens';

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  objectPosition?: string;
  /** Dark obsidian gradient tint while loading or as fallback */
  fallbackGradient: string;
}

const PLACEHOLDER = THEME_VARS.photoPlaceholder;

/**
 * Centralized Image Configuration for FAST TARGET CO (General Trading).
 * Uses 12 distinct local photographs mapped with zero intra-section duplicates
 * so every service, step, timeline stage, industry, article, and banner matches its field.
 */
export const IMAGE_CONFIG = {
  hero: {
    team: {
      src: heroTeamLaptop,
      alt: 'FAST TARGET CO engineering and strategy team collaborating around a laptop in a glass office',
      width: 1200,
      height: 900,
      caption: 'Dubai & Pakistan Studio',
      objectPosition: 'center 35%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    dashboard: {
      src: heroPhoneDashboard,
      alt: 'Business director checking live mobile analytics dashboard by a Dubai office window',
      width: 1200,
      height: 900,
      caption: 'Live Mobile Telemetry',
      objectPosition: 'center 25%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    handshake: {
      src: heroClientHandshake,
      alt: 'Two business executives shaking hands inside a modern glass office lounge',
      width: 1200,
      height: 900,
      caption: 'Trusted B2B Partner',
      objectPosition: 'center 22%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
  },

  services: {
    'web-dev': {
      src: webEngineeringDesk,
      alt: 'Senior software engineer coding a web platform across dual dark-mode monitors in a twilight glass studio',
      width: 1200,
      height: 900,
      caption: 'Web Engineering',
      objectPosition: 'center 38%',
      fallbackGradient: PLACEHOLDER,
    },
    'app-dev': {
      src: mobileAppTesting,
      alt: 'Product engineer testing a dark-mode iOS and Android analytics app on a brushed-titanium smartphone beside a laptop',
      width: 1200,
      height: 900,
      caption: 'iOS & Android',
      objectPosition: 'center 45%',
      fallbackGradient: PLACEHOLDER,
    },
    'ui-ux': {
      src: serviceMarketingStudio,
      alt: 'UI/UX product designers reviewing wireframes and color swatch palettes at a minimalist desk',
      width: 1200,
      height: 900,
      caption: 'Design Systems',
      objectPosition: 'center 45%',
      fallbackGradient: PLACEHOLDER,
    },
    'social-management': {
      src: reelsProductionStudio,
      alt: 'Creative director filming commercial product video content with a cinema camera on a gimbal in a lit production studio',
      width: 1200,
      height: 900,
      caption: 'Content Studio',
      objectPosition: 'center 28%',
      fallbackGradient: PLACEHOLDER,
    },
    'social-marketing': {
      src: heroPhoneDashboard,
      alt: 'Growth strategist reviewing real-time paid acquisition funnel metrics and campaign ROI on mobile',
      width: 1200,
      height: 900,
      caption: 'Performance Ads',
      objectPosition: 'center 28%',
      fallbackGradient: PLACEHOLDER,
    },
    ecommerce: {
      src: ecommerceLuxuryCommerce,
      alt: 'Modern e-commerce fulfillment and checkout counter with matte black and brushed silver packaging boxes, POS terminal, and tablet stand',
      width: 1200,
      height: 900,
      caption: 'Commerce Hub',
      objectPosition: 'center 55%',
      fallbackGradient: PLACEHOLDER,
    },
    branding: {
      src: brandIdentityStationery,
      alt: 'Overhead flat-lay of luxury matte charcoal and brushed platinum embossed corporate stationery, tactile paper swatches, and metallic pen',
      width: 1200,
      height: 900,
      caption: 'Brand Identity',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    },
    'general-trading': {
      src: jebelAliPort,
      alt: 'Twilight view of an international maritime container port with illuminated gantry cranes loading a docked cargo vessel',
      width: 1200,
      height: 900,
      caption: 'Global Trade',
      objectPosition: 'center 56%',
      fallbackGradient: PLACEHOLDER,
    },
  } as Record<string, ImageAsset>,

  process: [
    {
      src: heroClientHandshake,
      alt: 'Client discovery meeting and partnership kickoff handshake in an executive lounge',
      width: 1200,
      height: 900,
      caption: 'Step 01 · Discovery',
      objectPosition: 'center 25%',
      fallbackGradient: PLACEHOLDER,
    },
    {
      src: brandIdentityStationery,
      alt: 'Tactile specification samples, brand guidelines folder, and color swatch blueprint on dark slate',
      width: 1200,
      height: 900,
      caption: 'Step 02 · Blueprint',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    },
    {
      src: heroTeamLaptop,
      alt: 'Engineering and strategy team shipping weekly staging sprints together around a laptop',
      width: 1200,
      height: 900,
      caption: 'Step 03 · Execution',
      objectPosition: 'center 35%',
      fallbackGradient: PLACEHOLDER,
    },
    {
      src: serviceTradingWarehouse,
      alt: 'Final quality inspection, wrapped pallet staging, and cross-border freight fulfillment warehouse',
      width: 1200,
      height: 900,
      caption: 'Step 04 · Delivery',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    },
  ] as ImageAsset[],

  timeline: {
    dubaiOpen: {
      src: bannerDubaiSkyline,
      alt: 'Dubai executive office overlooking the modern skyline during business hours',
      width: 1200,
      height: 780,
      caption: '08:30 GST · Dubai Desk',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    studioSprint: {
      src: webEngineeringDesk,
      alt: 'Senior web architect pushing full-stack code updates across dual monitors in our engineering studio',
      width: 1200,
      height: 780,
      caption: '10:15 PKT · Tech Studio',
      objectPosition: 'center 36%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    warehouseCheck: {
      src: jebelAliPort,
      alt: 'Illuminated gantry cranes and container terminal operations coordinating Jebel Ali shipments',
      width: 1200,
      height: 780,
      caption: '13:00 GST · Jebel Ali Bay',
      objectPosition: 'center 56%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    designReview: {
      src: reelsProductionStudio,
      alt: 'Creative studio recording vertical product visuals and reviewing lighting monitor output',
      width: 1200,
      height: 780,
      caption: '16:20 GST · Creative Studio',
      objectPosition: 'center 28%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    settlement: {
      src: mobileAppTesting,
      alt: 'Real-time milestone sign-off and performance tracking inside a dark-mode mobile dashboard',
      width: 1200,
      height: 780,
      caption: '19:00 GST · Milestone Paid',
      objectPosition: 'center 45%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
  },

  industries: {
    logistics: {
      src: serviceTradingWarehouse,
      alt: 'Organized freight warehouse and loading bay with wrapped export pallets for cross-border logistics',
      width: 1200,
      height: 900,
      caption: 'Logistics & Freight',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    },
    property: {
      src: bannerDubaiSkyline,
      alt: 'High-rise glass skyline representing commercial property and real estate portfolios',
      width: 1200,
      height: 900,
      caption: 'Commercial Property',
      objectPosition: 'left center',
      fallbackGradient: PLACEHOLDER,
    },
    retail: {
      src: ecommerceLuxuryCommerce,
      alt: 'Luxury retail and e-commerce order counter with boxed merchandise, barcode scanner, and contactless POS terminal',
      width: 1200,
      height: 900,
      caption: 'Retail & E-Commerce',
      objectPosition: 'center 55%',
      fallbackGradient: PLACEHOLDER,
    },
    enterprise: {
      src: heroClientHandshake,
      alt: 'Corporate directors finalizing an enterprise B2B trading and technology partnership',
      width: 1200,
      height: 900,
      caption: 'Enterprise B2B',
      objectPosition: 'center 22%',
      fallbackGradient: PLACEHOLDER,
    },
    creative: {
      src: brandIdentityStationery,
      alt: 'Refined monochrome embossed stationery and tactile color chip deck crafted for hospitality and lifestyle brands',
      width: 1200,
      height: 900,
      caption: 'Brands & Hospitality',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    },
    tech: {
      src: heroTeamLaptop,
      alt: 'Software engineers collaborating on digital platforms for SaaS ventures and clinics',
      width: 1200,
      height: 900,
      caption: 'SaaS & Clinics',
      objectPosition: 'center 35%',
      fallbackGradient: PLACEHOLDER,
    },
  } as Record<string, ImageAsset>,

  blog: {
    tradeGuide: {
      src: jebelAliPort,
      alt: 'Maritime container vessel loading under illuminated gantry cranes on the Dubai to Karachi freight corridor',
      width: 1200,
      height: 810,
      caption: 'Trade & Logistics',
      objectPosition: 'center 56%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    speedGuide: {
      src: webEngineeringDesk,
      alt: 'Lead developer profiling frontend web speed and architecture across dual monitors',
      width: 1200,
      height: 810,
      caption: 'Web Engineering',
      objectPosition: 'center 36%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    growthGuide: {
      src: serviceMarketingStudio,
      alt: 'Design and marketing strategists crafting a cohesive regional brand system and campaign plan',
      width: 1200,
      height: 810,
      caption: 'Brand & Growth',
      objectPosition: 'center 42%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
  },

  banner: {
    dubaiSkyline: {
      src: bannerDubaiSkyline,
      alt: 'Wide glass executive office overlooking the illuminated Dubai skyline at twilight',
      width: 1600,
      height: 900,
      caption: 'Dubai UAE · Global Trade Hub',
      objectPosition: 'center center',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
    aboutCorridor: {
      src: jebelAliPort,
      alt: 'Panoramic twilight view of an international container shipping terminal bridging UAE and South Asian trade',
      width: 1600,
      height: 900,
      caption: 'Dubai HQ · Global Trade & Engineering',
      objectPosition: 'center 58%',
      fallbackGradient: PLACEHOLDER,
    } as ImageAsset,
  },
};
