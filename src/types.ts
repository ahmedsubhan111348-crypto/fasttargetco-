export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'app-dev'
  | 'web-dev'
  | 'ui-ux'
  | 'social-media'
  | 'trading'
  | 'why-us'
  | 'contact'
  | 'admin';

export type ServiceCategory =
  | 'All Services'
  | 'Digital & Software'
  | 'UI/UX & Branding'
  | 'Social & Marketing'
  | 'General Trading';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: Exclude<ServiceCategory, 'All Services'>;
  iconName:
    | 'Globe'
    | 'Smartphone'
    | 'Layers'
    | 'Share2'
    | 'TrendingUp'
    | 'ShoppingBag'
    | 'Palette'
    | 'Ship';
  variant: 'blue' | 'emerald' | 'amber' | 'rose' | 'slate' | 'dark';
  deepDivePage?: PageId;
  technicalScope: string[];
  deliverables: string[];
  timeline: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'in_progress' | 'closed';
export type InquiryPriority = 'high' | 'medium' | 'standard';
export type InquirySource = 'contact_form' | 'manual_admin' | 'service_modal';

export interface InquiryItem {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  status: InquiryStatus;
  priority: InquiryPriority;
  notes: string;
  source: InquirySource;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface CallIntentRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  desk: 'UAE Desk' | 'Pakistan Desk';
  phoneNumber: string;
  createdAt: Date | null;
}

export interface TradeHub {
  id: string;
  name: string;
  region: string;
  role: string;
  x: number;
  y: number;
  transitTime: string;
  specialization: string;
  volumeShare: string;
}
