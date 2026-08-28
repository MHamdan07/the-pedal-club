export type Division = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'PRO';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  division: Division;
  rating: number; // e.g. 3.5
  rank: number;
  bestRank: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  trend: number; // +2, -1, 0
  preferredSide: 'Left' | 'Right' | 'Both';
  bio?: string;
  racket?: string;
  joinedDate: string;
  recentForm: ('W' | 'L')[];
}

export interface Team {
  id: string;
  slug: string;
  name: string;
  division: Division;
  rank: number;
  previousRank: number;
  trend: number;
  points: number;
  wins: number;
  losses: number;
  matchesPlayed: number;
  winRate: number; // percentage e.g. 88
  players: Player[];
  avatar?: string;
  activeChallengesCount: number;
}

export type ChallengeStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED' | 'COMPLETED';

export interface Challenge {
  id: string;
  challengerTeamId: string;
  challengerTeamName: string;
  challengerRank: number;
  defenderTeamId: string;
  defenderTeamName: string;
  defenderRank: number;
  division: Division;
  date: string;
  timeSlot: string;
  court: string;
  status: ChallengeStatus;
  createdAt: string;
  notes?: string;
}

export interface MatchScoreSet {
  setNumber: number;
  team1Score: number;
  team2Score: number;
  tiebreak?: boolean;
}

export interface Match {
  id: string;
  team1: Team;
  team2: Team;
  division: Division;
  date: string;
  time: string;
  court: string;
  score: string; // e.g. "6-4, 4-6, 10-8"
  sets: MatchScoreSet[];
  winnerId: string;
  winnerName: string;
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED';
  durationMinutes?: number;
}

export type CourtStatus = 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE';

export interface Court {
  id: string;
  number: number;
  name: string;
  type: 'Panoramic Championship' | 'Indoor Pro' | 'Outdoor Ultra';
  surface: 'Mondo Supercourt XN';
  lighting: 'LED Pro 1000 Lux';
  image: string;
  status: CourtStatus;
  hourlyRate: number; // in PKR e.g. 4000
}

export interface TimeSlot {
  id: string;
  time: string; // e.g. "18:00 - 19:30"
  startTime: string;
  endTime: string;
  available: boolean;
  courtId: string;
  price: number;
  isPeak: boolean;
}

export interface Booking {
  id: string;
  courtId: string;
  courtName: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  playerName: string;
  playerPhone: string;
  playerEmail: string;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  paymentStatus: 'PAID' | 'UNPAID' | 'PARTIAL';
  paymentMethod: 'CARD' | 'PAYFAST' | 'CASH_AT_VENUE';
  racketRentalCount?: number;
  ballCansCount?: number;
  createdAt: string;
}

export interface Coach {
  id: string;
  name: string;
  title: string;
  role: string;
  image: string;
  bio: string;
  experienceYears: number;
  specialties: string[];
  pricePerSession: number; // PKR
  rating: number;
  reviewsCount: number;
  availableDays: string[];
  packageDeal?: {
    originalPrice: number;
    discountPrice: number;
    description: string;
  };
}

export interface CoachingSession {
  id: string;
  coachId: string;
  coachName: string;
  sessionType: 'Private 1-on-1' | 'Semi-Private (2 players)' | 'Group Clinic' | 'Beginner Intensive';
  durationMinutes: number;
  price: number;
  includes: string[];
  description: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: 'TOURNAMENTS' | 'LADDER' | 'SOCIAL' | 'COACHING' | 'COMMUNITY';
  division?: Division | 'OPEN';
  date: string;
  time: string;
  entryFee: number; // PKR
  maxTeams: number;
  registeredTeams: number;
  prizePool: string;
  image: string;
  description: string;
  rules: string[];
  status: 'UPCOMING' | 'REGISTRATION_OPEN' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  courtDiscountPercent: number;
  bookingAdvanceDays: number;
  freeRacketRentals: boolean;
  coachingDiscountPercent: number;
  guestPassesPerMonth: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'Rackets' | 'Balls' | 'Apparel' | 'Bags' | 'Accessories' | 'TPR Merch';
  price: number; // PKR
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockCount: number;
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  description: string;
  specs?: { label: string; value: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface NewsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  content: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Courts' | 'Players' | 'Coaching' | 'Tournaments' | 'Clubhouse';
  imageUrl: string;
  caption: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Booking' | 'Ladder' | 'Coaching' | 'Equipment' | 'Club Info';
}
