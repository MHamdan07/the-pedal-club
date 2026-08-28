"use client";

import { useState, useEffect } from "react";
import { 
  SiteSettingsConfig, 
  FeatureFlagConfig, 
  AnnouncementItem, 
  NavigationItem, 
  HomepageSectionConfig, 
  PageRecord, 
  MediaAsset,
  AdminUser
} from "./types";
import { logAdminAction } from "./audit-logger";

const CMS_STORAGE_KEY = "tpr_cms_state_v2";

// 1. Initial Site Settings
export const DEFAULT_SITE_SETTINGS: SiteSettingsConfig = {
  clubName: "The Padel Range",
  tagline: "PLAY. COMPETE. CLIMB.",
  description: "Faisalabad's premier championship padel club. Built for players who want to create matches, join competitive games, and climb the club ladder.",
  phone: "+92 323 2020050",
  altPhone: "+92 327 7744474",
  email: "info@thepadelrange.com",
  address: "Canal Villas Rd, Gulshan e Iqbal Town, Faisalabad, Pakistan",
  landmark: "East Canal Road, Next to Beaconhouse School",
  city: "Faisalabad",
  country: "Pakistan",
  googleMapsUrl: "https://maps.app.goo.gl/aPmEe44X5bsnmE1z9",
  openingHoursWeekday: "06:00 AM – 01:00 AM",
  openingHoursWeekend: "06:00 AM – 01:00 AM",
  specialClosure: {
    date: "2026-08-28",
    isClosed: false,
    reason: "No special closures today. Regular championship match play open.",
  },
  social: {
    instagram: "https://instagram.com/thepadelrange",
    facebook: "https://facebook.com/thepadelrange",
    whatsapp: "https://wa.me/923232020050",
    tiktok: "https://tiktok.com/@thepadelrange",
    youtube: "https://youtube.com/@thepadelrange",
  },
  branding: {
    primaryColor: "#CDFF04",
    backgroundColor: "#0B0B0B",
    lightColor: "#F6F6F6",
  },
};

// 2. Initial Feature Flags (Phase 1 Match-First Platform)
export const DEFAULT_FEATURE_FLAGS: FeatureFlagConfig = {
  playerProfiles: true,
  createMatch: true,
  openMatches: true,
  ladder: true,
  beginnerDivision: true,
  intermediateDivision: true,
  rankings: true,
  loyaltyProgram: true,
  coaching: true,
  events: true,
  tournaments: true,
  membership: true,
  shop: true,
  news: true,
  gallery: true,
  maintenanceMode: false,
};

// 3. Initial Top Announcements
export const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-1",
    title: "🎾 CREATE MATCHES & JOIN OPEN SLOTS — AUGUST LOYALTY REWARDS LIVE NOW",
    badge: "MATCH PLATFORM",
    linkText: "CREATE MATCH",
    linkUrl: "/matches/create",
    isEnabled: true,
    priority: "HIGH",
    targetDevice: "ALL",
  },
];

// 4. Initial Navigation Items
export const DEFAULT_NAVIGATION: NavigationItem[] = [
  { id: "nav-1", title: "Home", href: "/", isVisible: true, order: 1 },
  {
    id: "nav-2",
    title: "Play",
    href: "/matches",
    isVisible: true,
    order: 2,
    children: [
      { id: "sub-1", title: "Create a Match", href: "/matches/create", desc: "Set time, court & invite players", isVisible: true },
      { id: "sub-2", title: "Open Matches", href: "/matches", desc: "Browse and join available slots", isVisible: true },
      { id: "sub-3", title: "Padel Ladder", href: "/ladder", desc: "Climb Beginner & Intermediate ladders", isVisible: true },
      { id: "sub-4", title: "Official Rankings", href: "/rankings", desc: "Official club standings & leaderboards", isVisible: true },
    ],
  },
  { id: "nav-3", title: "Coaching", href: "/coaching", isVisible: true, order: 3 },
  { id: "nav-4", title: "Events", href: "/events", isVisible: true, order: 4 },
  { id: "nav-5", title: "Facilities", href: "/facilities", isVisible: true, order: 5 },
  { id: "nav-6", title: "Membership", href: "/membership", isVisible: true, order: 6 },
  { id: "nav-7", title: "About", href: "/about", isVisible: true, order: 7 },
  { id: "nav-8", title: "Shop", href: "/shop", isVisible: true, order: 8 },
];

// 5. Initial Homepage Sections
export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSectionConfig[] = [
  {
    id: "sec-hero",
    name: "Hero Section",
    title: "PLAY. COMPETE. CLIMB.",
    description: "Main above-the-fold headline, background court photography, and primary CTA buttons.",
    sortOrder: 1,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      headingLine1: "PLAY.",
      headingLine2: "COMPETE.",
      headingLine3: "CLIMB.",
      subheading: "Faisalabad's premier padel community. Create matches in seconds, generate shareable WhatsApp cards, invite players, and earn monthly loyalty rewards.",
      locationBadge: "CANAL VILLAS RD · FAISALABAD",
      bgImageUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1800&auto=format&fit=crop&q=80",
      primaryButtonLabel: "CREATE A MATCH",
      primaryButtonUrl: "/matches/create",
      secondaryButtonLabel: "JOIN THE LADDER",
      secondaryButtonUrl: "/ladder",
      overlayOpacity: 70,
    },
  },
  {
    id: "sec-quick-actions",
    name: "Quick Action Bar",
    title: "Fast Mobile Shortcuts",
    description: "Direct action pills for Create Match, Open Matches, Ladder, Loyalty, and Coaching.",
    sortOrder: 2,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      items: ["CREATE MATCH", "OPEN MATCHES", "PADEL LADDER", "LOYALTY PROGRAM", "COACHING CLINIC"],
    },
  },
  {
    id: "sec-why",
    name: "Why The Padel Range",
    title: "4 Pillars of The Padel Range",
    description: "Play, Compete, Improve, Connect core feature blocks.",
    sortOrder: 3,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      p1Title: "MATCH CREATION",
      p1Desc: "Publish match fixtures with your desired date, court, and level. Share instant WhatsApp invite cards.",
      p2Title: "RATED LADDER",
      p2Desc: "Official competitive Elo rating updates after every verified match result submission.",
      p3Title: "MONTHLY LOYALTY",
      p3Desc: "Every verified completed game counts towards free court hours and exclusive vouchers.",
      p4Title: "COACHING & COMMUNITY",
      p4Desc: "Technique masterclasses with Coach Sajjad and vibrant weekend Americano tournaments.",
    },
  },
  {
    id: "sec-matches-preview",
    name: "Open Matches Showcase",
    title: "Live Match Opportunities",
    description: "Real-time open match cards with available player slots, levels, and instant join buttons.",
    sortOrder: 4,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "LIVE COMMUNITY FIXTURES",
      headline: "OPEN MATCHES & AVAILABLE SLOTS",
      subheadline: "Join active player slots or create your own custom doubles fixture",
    },
  },
  {
    id: "sec-loyalty-preview",
    name: "Loyalty Program Showcase",
    title: "Play More, Earn More",
    description: "Monthly milestone rewards: 10 games for Free Hour, 12 games for 20% Voucher, 15 games for 50% Voucher.",
    sortOrder: 5,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "PADEL RANGE LOYALTY PROGRAM",
      headline: "THE MORE YOU PLAY, THE MORE YOU GET REWARDED",
      subheadline: "Verified completed matches automatically unlock free court hours and shop perks every month.",
    },
  },
  {
    id: "sec-ladder",
    name: "Padel Ladder Standings",
    title: "Beginner & Intermediate Rankings",
    description: "Leaderboard preview with trend movement indicators, points, and challenge actions.",
    sortOrder: 6,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "OFFICIAL CLUB COMPETITION",
      headline: "THE PADEL LADDER",
      subtitle: "Play. Challenge. Win. Climb. Ranked divisions updated from official match results.",
    },
  },
  {
    id: "sec-coaching",
    name: "Coach Sajjad Showcase",
    title: "Private Coaching Promotion",
    description: "Coach Sajjad technique masterclass with Rs. 5,000 package deal breakdown.",
    sortOrder: 7,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "MASTER YOUR TECHNIQUE",
      headline: "PRIVATE COACHING WITH COACH SAJJAD",
      originalPrice: 8000,
      promoPrice: 5000,
    },
  },
  {
    id: "sec-events",
    name: "Upcoming Events & Tournaments",
    title: "The Padel Range Cup & Leagues",
    description: "Tournament cards with entry fees, prize pools, and registration buttons.",
    sortOrder: 8,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "COMPETITIONS & COMMUNITY",
      headline: "UPCOMING EVENTS & TOURNAMENTS",
    },
  },
  {
    id: "sec-gallery",
    name: "Club Gallery & Venue Atmosphere",
    title: "Photo Showcase Grid",
    description: "High-resolution court, night play, tournament, and player atmosphere grid.",
    sortOrder: 9,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "CLUBHOUSE & VENUE ATMOSPHERE",
      headline: "THE RANGE EXPERIENCE",
    },
  },
  {
    id: "sec-location",
    name: "Location & Google Map",
    title: "Canal Villas Road Location",
    description: "Official address, opening hours, amenities, and interactive dark Google Map.",
    sortOrder: 10,
    isVisible: true,
    lastUpdated: "28 Aug 2026, 18:00",
    content: {
      badge: "EAST CANAL ROAD · FAISALABAD",
      headline: "LOCATION & DIRECTIONS",
    },
  },
];

// 6. Initial Pages
export const DEFAULT_PAGES: PageRecord[] = [
  {
    id: "page-home",
    slug: "/",
    title: "Home",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 4230,
    seoTitle: "The Padel Range | Official Match Creation & Padel Club Faisalabad",
    seoDescription: "Create matches, invite players with WhatsApp cards, compete on the official ladder, and unlock monthly loyalty rewards at The Padel Range Faisalabad.",
    content: { sectionsCount: 10 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { sectionsCount: 10 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-create-match",
    slug: "/matches/create",
    title: "Create a Match",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1950,
    seoTitle: "Create a Padel Match | The Padel Range Faisalabad",
    seoDescription: "Set your match date, time, court, level, and player count. Instantly generate shareable WhatsApp match cards and public join links.",
    content: { defaultPlayers: 4 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { defaultPlayers: 4 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-matches",
    slug: "/matches",
    title: "Open Matches & Results",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 3100,
    seoTitle: "Open Padel Matches & Scores | The Padel Range",
    seoDescription: "Find open match slots in Faisalabad, join competitive games, and view verified match scores and histories.",
    content: { defaultFilter: "ALL" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { defaultFilter: "ALL" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-ladder",
    slug: "/ladder",
    title: "Padel Ladder",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 3120,
    seoTitle: "Official Padel Ladder & Standings | The Padel Range Faisalabad",
    seoDescription: "Climb the Beginner & Intermediate padel ladder rankings at The Padel Range. Verified ratings and monthly standings.",
    content: { activeSeason: "Season 1 (Autumn 2026)" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { activeSeason: "Season 1" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-coaching",
    slug: "/coaching",
    title: "Coaching & Clinics",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Coach Sajjad",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1740,
    seoTitle: "Professional Padel Coaching with Coach Sajjad | The Padel Range",
    seoDescription: "Master your padel shots, bandeja, vibora, and court positioning with certified Coach Sajjad in Faisalabad.",
    content: { promoRate: 5000 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { promoRate: 5000 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Coach Sajjad",
      },
    ],
  },
  {
    id: "page-events",
    slug: "/events",
    title: "Events & Tournaments",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1980,
    seoTitle: "Padel Tournaments & Community Events | The Padel Range",
    seoDescription: "Register for upcoming padel tournaments, cup championships, and social weekend leagues in Faisalabad.",
    content: { featuredCup: "The Padel Range Cup" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { featuredCup: "The Padel Range Cup" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-membership",
    slug: "/membership",
    title: "Membership Plans",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 890,
    seoTitle: "Club Membership Plans & Benefits | The Padel Range",
    seoDescription: "Join The Padel Range VIP & Player membership tiers for profile verification, monthly loyalty perks, and tournament priority.",
    content: { plansCount: 2 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { plansCount: 2 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-shop",
    slug: "/shop",
    title: "Pro Shop (SportEQ)",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Tariq Mahmood",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1450,
    seoTitle: "Padel Pro Shop & Equipment | The Padel Range Faisalabad",
    seoDescription: "Shop premium padel rackets, Wilson/Babolat balls, bags, and club apparel at The Padel Range Pro Shop.",
    content: { featuredBrand: "SportEQ" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { featuredBrand: "SportEQ" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Tariq Mahmood",
      },
    ],
  },
  {
    id: "page-about",
    slug: "/about",
    title: "About The Club",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1200,
    seoTitle: "About Us | The Padel Range Faisalabad",
    seoDescription: "The story, mission, and world-class vision behind The Padel Range — Faisalabad's premier sports club.",
    content: { mission: "Grow championship padel in Faisalabad" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { mission: "Grow championship padel" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-facilities",
    slug: "/facilities",
    title: "Facilities & Courts",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 980,
    seoTitle: "Championship Courts & Clubhouse Facilities | The Padel Range",
    seoDescription: "Explore our Mondo Supercourt XN turf, 1000 Lux LED stadium lighting, luxury lounge cafe, and pro lockers.",
    content: { courtsCount: 4 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { courtsCount: 4 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-gallery",
    slug: "/gallery",
    title: "Photo Gallery",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Hamza Staff",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 760,
    seoTitle: "Photo Gallery & Club Atmosphere | The Padel Range",
    seoDescription: "Night padel matches, tournament action, coaching clinics, and community moments at The Padel Range.",
    content: { photosCount: 2 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { photosCount: 2 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Hamza Staff",
      },
    ],
  },
  {
    id: "page-news",
    slug: "/news",
    title: "Club News & Updates",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 650,
    seoTitle: "Club News, League Updates & Coaching Tips | The Padel Range",
    seoDescription: "Official club announcements, tournament results, and padel tips from The Padel Range Faisalabad.",
    content: { articlesCount: 1 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { articlesCount: 1 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
  {
    id: "page-faq",
    slug: "/faq",
    title: "FAQ",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Tariq Mahmood",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 820,
    seoTitle: "Frequently Asked Questions | The Padel Range",
    seoDescription: "How match creation works, WhatsApp sharing, rating calculations, loyalty reward claims, and equipment rental FAQs.",
    content: { questionsCount: 4 },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { questionsCount: 4 },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Tariq Mahmood",
      },
    ],
  },
  {
    id: "page-contact",
    slug: "/contact",
    title: "Contact & Directions",
    status: "PUBLISHED",
    lastUpdated: "28 Aug 2026, 18:00",
    updatedBy: "Muhammad Ali (Admin)",
    publishedAt: "28 Aug 2026, 18:00",
    viewsCount: 1600,
    seoTitle: "Contact Us & Location Directions | The Padel Range Faisalabad",
    seoDescription: "Visit The Padel Range on Canal Villas Road, East Canal Road, Faisalabad. Call or WhatsApp +92 323 2020050.",
    content: { phone: "+92 323 2020050" },
    versions: [
      {
        versionNumber: 1,
        status: "PUBLISHED",
        content: { phone: "+92 323 2020050" },
        savedAt: "28 Aug 2026, 18:00",
        savedBy: "Muhammad Ali (Admin)",
      },
    ],
  },
];

// 7. Initial Media Assets
export const DEFAULT_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: "med-1",
    filename: "tpr-official-logo.png",
    url: "/logo/the-padel-range-logo.png",
    folder: "Brand",
    fileSize: "142 KB",
    dimensions: "600 x 600",
    altText: "The Padel Range Official Logo",
    caption: "Primary Club Crest & Rackets Graphic",
    usedOn: ["Header", "Footer", "Favicon", "Admin Sidebar"],
    uploadedAt: "28 Aug 2026",
  },
  {
    id: "med-2",
    filename: "coach-sajjad-masterclass.jpg",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    folder: "Coach Sajjad",
    fileSize: "840 KB",
    dimensions: "1200 x 1600",
    altText: "Coach Sajjad Private Padel Coach",
    caption: "Coach Sajjad Technique & Strategy Masterclass",
    usedOn: ["Homepage Coaching Showcase", "Coaching Page"],
    uploadedAt: "28 Aug 2026",
  },
];

// 8. Initial Admin Users
export const DEFAULT_ADMIN_USERS: AdminUser[] = [
  {
    id: "usr-1",
    name: "Muhammad Ali",
    email: "ali@thepadelrange.com",
    role: "SUPER_ADMIN",
    avatar: "MA",
    lastActive: "Just now",
    status: "ACTIVE",
  },
  {
    id: "usr-2",
    name: "Tariq Mahmood",
    email: "tariq@thepadelrange.com",
    role: "MANAGER",
    avatar: "TM",
    lastActive: "10 mins ago",
    status: "ACTIVE",
  },
  {
    id: "usr-3",
    name: "Coach Sajjad",
    email: "sajjad@thepadelrange.com",
    role: "COACH",
    avatar: "CS",
    lastActive: "1 hour ago",
    status: "ACTIVE",
  },
  {
    id: "usr-4",
    name: "Hamza Staff",
    email: "desk@thepadelrange.com",
    role: "STAFF",
    avatar: "HS",
    lastActive: "25 mins ago",
    status: "ACTIVE",
  },
];

// Centralized CMS Store Hook
export function useCMSStore() {
  const [siteSettings, setSiteSettings] = useState<SiteSettingsConfig>(DEFAULT_SITE_SETTINGS);
  const [featureFlags, setFeatureFlags] = useState<FeatureFlagConfig>(DEFAULT_FEATURE_FLAGS);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(DEFAULT_ANNOUNCEMENTS);
  const [navigation, setNavigation] = useState<NavigationItem[]>(DEFAULT_NAVIGATION);
  const [homepageSections, setHomepageSections] = useState<HomepageSectionConfig[]>(DEFAULT_HOMEPAGE_SECTIONS);
  const [pages, setPages] = useState<PageRecord[]>(DEFAULT_PAGES);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(DEFAULT_MEDIA_ASSETS);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(DEFAULT_ADMIN_USERS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(CMS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.siteSettings) setSiteSettings(parsed.siteSettings);
        if (parsed.featureFlags) setFeatureFlags(parsed.featureFlags);
        if (parsed.announcements) setAnnouncements(parsed.announcements);
        if (parsed.navigation) setNavigation(parsed.navigation);
        if (parsed.homepageSections) setHomepageSections(parsed.homepageSections);
        if (parsed.pages) setPages(parsed.pages);
        if (parsed.mediaAssets) setMediaAssets(parsed.mediaAssets);
        if (parsed.adminUsers) setAdminUsers(parsed.adminUsers);
      }
    } catch {
      // ignore
    }
  }, []);

  const saveToStorage = (updatedState: Record<string, any>) => {
    if (typeof window !== "undefined") {
      try {
        const current = JSON.parse(localStorage.getItem(CMS_STORAGE_KEY) || "{}");
        const merged = { ...current, ...updatedState };
        localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // ignore
      }
    }
  };

  const updateSiteSettings = (newSettings: Partial<SiteSettingsConfig>) => {
    const updated = { ...siteSettings, ...newSettings };
    setSiteSettings(updated);
    saveToStorage({ siteSettings: updated });
    logAdminAction({
      action: "Updated Site Settings",
      entity: "Site Settings CMS",
      newValue: JSON.stringify(newSettings),
    });
  };

  const toggleFeature = (key: keyof FeatureFlagConfig, value: boolean) => {
    const updated = { ...featureFlags, [key]: value };
    setFeatureFlags(updated);
    saveToStorage({ featureFlags: updated });
    logAdminAction({
      action: `Set Feature Flag ${key} to ${value ? "ON" : "OFF"}`,
      entity: "Feature Flags",
      previousValue: String(featureFlags[key]),
      newValue: String(value),
    });
  };

  const updateAnnouncement = (item: AnnouncementItem) => {
    const updated = announcements.map((a) => (a.id === item.id ? item : a));
    setAnnouncements(updated);
    saveToStorage({ announcements: updated });
    logAdminAction({
      action: `Updated Announcement: ${item.title}`,
      entity: "Announcements CMS",
    });
  };

  const addAnnouncement = (item: AnnouncementItem) => {
    const updated = [item, ...announcements];
    setAnnouncements(updated);
    saveToStorage({ announcements: updated });
    logAdminAction({
      action: `Added New Announcement: ${item.title}`,
      entity: "Announcements CMS",
    });
  };

  const toggleAnnouncement = (id: string, isEnabled: boolean) => {
    const updated = announcements.map((a) => (a.id === id ? { ...a, isEnabled } : a));
    setAnnouncements(updated);
    saveToStorage({ announcements: updated });
  };

  const updateNavigation = (items: NavigationItem[]) => {
    setNavigation(items);
    saveToStorage({ navigation: items });
    logAdminAction({
      action: "Updated Navigation Menu Structure",
      entity: "Navigation CMS",
    });
  };

  const saveSectionDraft = (sectionId: string, draftContent: Record<string, any>) => {
    const updated = homepageSections.map((s) => {
      if (s.id === sectionId) {
        return {
          ...s,
          draftContent,
          hasDraftChanges: true,
          lastUpdated: `Draft saved ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return s;
    });
    setHomepageSections(updated);
    saveToStorage({ homepageSections: updated });
    logAdminAction({
      action: `Saved Draft for ${sectionId}`,
      entity: "Homepage CMS",
    });
  };

  const publishSection = (sectionId: string) => {
    const updated = homepageSections.map((s) => {
      if (s.id === sectionId && s.draftContent) {
        return {
          ...s,
          content: { ...s.draftContent },
          draftContent: undefined,
          hasDraftChanges: false,
          lastUpdated: `Published ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return s;
    });
    setHomepageSections(updated);
    saveToStorage({ homepageSections: updated });
    logAdminAction({
      action: `Published Changes for ${sectionId}`,
      entity: "Homepage CMS",
    });
  };

  const publishAllDrafts = () => {
    const updated = homepageSections.map((s) => {
      if (s.draftContent) {
        return {
          ...s,
          content: { ...s.draftContent },
          draftContent: undefined,
          hasDraftChanges: false,
          lastUpdated: `Published ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return s;
    });
    setHomepageSections(updated);
    saveToStorage({ homepageSections: updated });
    logAdminAction({
      action: "Published All Pending Homepage Drafts",
      entity: "Homepage CMS",
    });
  };

  const discardSectionDraft = (sectionId: string) => {
    const updated = homepageSections.map((s) => {
      if (s.id === sectionId) {
        return {
          ...s,
          draftContent: undefined,
          hasDraftChanges: false,
          lastUpdated: `Draft discarded ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return s;
    });
    setHomepageSections(updated);
    saveToStorage({ homepageSections: updated });
    logAdminAction({
      action: `Discarded Draft for ${sectionId}`,
      entity: "Homepage CMS",
    });
  };

  const reorderHomepageSections = (reorderedSections: HomepageSectionConfig[]) => {
    setHomepageSections(reorderedSections);
    saveToStorage({ homepageSections: reorderedSections });
    logAdminAction({
      action: "Reordered Homepage Sections",
      entity: "Homepage CMS",
    });
  };

  const toggleSectionVisibility = (sectionId: string, forceVisible?: boolean) => {
    const updated = homepageSections.map((s) => {
      if (s.id === sectionId) {
        return { ...s, isVisible: forceVisible !== undefined ? forceVisible : !s.isVisible };
      }
      return s;
    });
    setHomepageSections(updated);
    saveToStorage({ homepageSections: updated });
    logAdminAction({
      action: `Toggled Visibility for ${sectionId}`,
      entity: "Homepage CMS",
    });
  };

  const updatePage = (pageOrId: string | PageRecord, maybeNewPage?: Partial<PageRecord>) => {
    const pageId = typeof pageOrId === "string" ? pageOrId : pageOrId.id;
    const newPage = typeof pageOrId === "string" ? maybeNewPage || {} : pageOrId;
    const updated = pages.map((p) => {
      if (p.id === pageId) {
        return {
          ...p,
          ...newPage,
          lastUpdated: `Updated ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return p;
    });
    setPages(updated);
    saveToStorage({ pages: updated });
    logAdminAction({
      action: `Updated Page: ${pageId}`,
      entity: "Page Manager CMS",
    });
  };

  const publishPage = (pageId: string) => {
    const updated = pages.map((p) => {
      if (p.id === pageId) {
        return {
          ...p,
          status: "PUBLISHED" as const,
          publishedAt: `${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}, ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
          lastUpdated: `Published ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        };
      }
      return p;
    });
    setPages(updated);
    saveToStorage({ pages: updated });
    logAdminAction({
      action: `Published Page: ${pageId}`,
      entity: "Page Manager CMS",
    });
  };

  const addMediaAsset = (asset: MediaAsset) => {
    const updated = [asset, ...mediaAssets];
    setMediaAssets(updated);
    saveToStorage({ mediaAssets: updated });
    logAdminAction({
      action: `Uploaded Media Asset: ${asset.filename}`,
      entity: "Media Library",
    });
  };

  const deleteMediaAsset = (assetId: string) => {
    const updated = mediaAssets.filter((m) => m.id !== assetId);
    setMediaAssets(updated);
    saveToStorage({ mediaAssets: updated });
    logAdminAction({
      action: `Deleted Media Asset: ${assetId}`,
      entity: "Media Library",
    });
  };

  const pendingDraftsCount = homepageSections.filter((s) => s.hasDraftChanges).length;

  return {
    siteSettings,
    featureFlags,
    announcements,
    navigation,
    homepageSections,
    pages,
    mediaAssets,
    adminUsers,
    mounted,
    pendingDraftsCount,
    updateSiteSettings,
    toggleFeature,
    updateAnnouncement,
    addAnnouncement,
    toggleAnnouncement,
    updateNavigation,
    saveSectionDraft,
    publishSection,
    publishAllDrafts,
    discardSectionDraft,
    reorderHomepageSections,
    toggleSectionVisibility,
    updatePage,
    publishPage,
    addMediaAsset,
    deleteMediaAsset,
  };
}
