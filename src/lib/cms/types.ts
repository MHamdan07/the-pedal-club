import { Division } from "@/types";

export type PublishingStatus = "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED" | "DISABLED";

export type AdminRole = 
  | "SUPER_ADMIN" 
  | "ADMIN" 
  | "MANAGER" 
  | "CONTENT_EDITOR" 
  | "BOOKING_MANAGER" 
  | "COACH" 
  | "STAFF";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
  lastActive: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface AuditLogEntry {
  id: string;
  userName: string;
  userRole: AdminRole;
  action: string;
  entity: string;
  entityId?: string;
  previousValue?: string;
  newValue?: string;
  timestamp: string;
}

export interface FeatureFlagConfig {
  courtBooking: boolean;
  ladder: boolean;
  beginnerDivision: boolean;
  intermediateDivision: boolean;
  challenges: boolean;
  rankings: boolean;
  coaching: boolean;
  events: boolean;
  tournaments: boolean;
  membership: boolean;
  onlinePayments: boolean;
  shop: boolean;
  news: boolean;
  gallery: boolean;
  playerAccounts: boolean;
  maintenanceMode: boolean;
}

export interface SiteSettingsConfig {
  clubName: string;
  tagline: string;
  description: string;
  phone: string;
  altPhone: string;
  email: string;
  address: string;
  landmark: string;
  city: string;
  country: string;
  googleMapsUrl: string;
  openingHoursWeekday: string;
  openingHoursWeekend: string;
  specialClosure?: {
    date: string;
    isClosed: boolean;
    reason: string;
  };
  social: {
    instagram: string;
    facebook: string;
    whatsapp: string;
    tiktok: string;
    youtube?: string;
  };
  branding: {
    primaryColor: string; // #CDFF04
    backgroundColor: string; // #0B0B0B
    lightColor: string; // #F6F6F6
  };
}

export interface AnnouncementItem {
  id: string;
  title: string;
  badge: string;
  linkText: string;
  linkUrl: string;
  isEnabled: boolean;
  startDate?: string;
  endDate?: string;
  priority: "HIGH" | "NORMAL";
  targetDevice: "ALL" | "DESKTOP" | "MOBILE";
}

export interface NavigationItem {
  id: string;
  title: string;
  href: string;
  isVisible: boolean;
  order: number;
  openNewTab?: boolean;
  children?: {
    id: string;
    title: string;
    href: string;
    desc?: string;
    isVisible: boolean;
  }[];
}

export interface MediaAsset {
  id: string;
  filename: string;
  url: string;
  folder: "Brand" | "Courts" | "Coaching" | "Coach Sajjad" | "Events" | "Players" | "Gallery" | "Shop" | "News";
  fileSize: string;
  dimensions: string;
  altText: string;
  caption: string;
  usedOn: string[];
  uploadedAt: string;
}

export interface HomepageHeroContent {
  headingLine1: string;
  headingLine2: string;
  headingLine3: string;
  subheading: string;
  locationBadge: string;
  bgImageUrl: string;
  primaryButtonLabel: string;
  primaryButtonUrl: string;
  secondaryButtonLabel: string;
  secondaryButtonUrl: string;
  overlayOpacity: number;
  isVisible: boolean;
}

export interface HomepageSectionConfig {
  id: string;
  title: string;
  name: string;
  description: string;
  sortOrder: number;
  isVisible: boolean;
  content: Record<string, any>;
  draftContent?: Record<string, any>;
  hasDraftChanges?: boolean;
  lastUpdated: string;
}

export interface PageRecord {
  id: string;
  slug: string;
  title: string;
  status: PublishingStatus;
  lastUpdated: string;
  updatedBy: string;
  publishedAt?: string;
  viewsCount: number;
  seoTitle: string;
  seoDescription: string;
  content: Record<string, any>;
  draftContent?: Record<string, any>;
  versions: {
    versionNumber: number;
    status: PublishingStatus;
    content: Record<string, any>;
    savedAt: string;
    savedBy: string;
  }[];
}
