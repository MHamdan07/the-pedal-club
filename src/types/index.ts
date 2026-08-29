export type Division = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'PRO';

export interface PlayerLevel {
  id: string;
  name: string;
  shortName: string;
  levelCode?: string;
  minRating: number;
  maxRating: number;
  description: string;
  badgeColor: string;
  sortOrder: number;
  isActive: boolean;
  [key: string]: any;
}

export interface Player {
  id: string;
  username: string;
  name: string;
  displayName?: string;
  avatar: string;
  email?: string;
  phone?: string;
  division: Division;
  levelId: string;
  levelName: string;
  rating: number; // e.g. 1176, 1245
  previousRating: number;
  rank: number;
  bestRank: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  trend: number; // +2, -1, 0
  recentForm: ('W' | 'L')[];
  preferredSide: 'Left' | 'Right' | 'Both';
  handedness?: 'Right' | 'Left' | 'Ambidextrous';
  racket?: string;
  bio?: string;
  isPublic: boolean;
  joinedDate: string;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  division: Division;
  rank: number;
  previousRank: number;
  points: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  winRate: number;
  trend: number;
  joinedDate: string;
  players: Player[];
}

export type ChallengeStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'COMPLETED' | 'CANCELLED';

export interface Challenge {
  id: string;
  challengerTeamId: string;
  challengerTeamName: string;
  challengerRank?: number;
  defenderTeamId?: string;
  defenderTeamName?: string;
  challengedTeamId?: string;
  challengedTeamName?: string;
  defenderRank?: number;
  division: Division;
  date?: string;
  timeSlot?: string;
  proposedDate?: string;
  proposedTimeSlot?: string;
  court?: string;
  courtName?: string;
  status: ChallengeStatus;
  notes?: string;
  createdAt: string;
}

export interface RatingHistoryEntry {
  id: string;
  playerId: string;
  matchId?: string;
  ratingBefore: number;
  ratingAfter: number;
  changeAmount: number;
  reason: string;
  recordedAt: string;
}

export type CourtStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'HIDDEN';

export interface Court {
  id: string;
  number: number;
  name: string;
  type: 'Panoramic Championship' | 'Indoor Pro' | 'Outdoor Ultra';
  surface: 'Mondo Supercourt XN';
  lighting: 'LED Pro 1000 Lux';
  features: string[];
  description: string;
  image: string;
  status: CourtStatus;
  sortOrder?: number;
  hourlyRate?: number; // displayed as reference value
}

export type MatchStatus = 
  | 'OPEN' 
  | 'FULL' 
  | 'IN_PROGRESS' 
  | 'AWAITING_RESULT' 
  | 'RESULT_SUBMITTED' 
  | 'PENDING_CONFIRMATION' 
  | 'CONFIRMED' 
  | 'DISPUTED' 
  | 'CANCELLED' 
  | 'COMPLETED';

export type MatchType = 'DOUBLES' | 'SINGLES' | 'FRIENDLY' | 'COMPETITIVE' | 'LADDER_CHALLENGE';

export interface MatchPlayerSlot {
  id?: string;
  matchId?: string;
  playerId?: string;
  playerName?: string;
  playerUsername?: string;
  playerAvatar?: string;
  playerRating?: number;
  playerLevel?: string;
  playerLevelName?: string;
  slotNumber?: number; // 1, 2, 3, 4
  teamNumber?: number; // 1 or 2
  team?: 'A' | 'B' | 'TEAM_A' | 'TEAM_B' | string;
  joinedAt?: string;
  status: 'CONFIRMED' | 'PENDING' | 'OPEN' | 'EMPTY';
}

export interface Match {
  id: string;
  publicCode: string; // e.g. "tHSRPP"
  title: string;
  date: string; // e.g. "Thursday, August 20" or "2026-08-20"
  startTime: string; // e.g. "19:30"
  endTime: string; // e.g. "21:00"
  courtId: string;
  courtName: string;
  venueName?: string; // "The Padel Range"
  matchType: MatchType;
  maxPlayers: number; // 4 for doubles, 2 for singles
  levelId: string;
  levelName: string;
  isRanked?: boolean;
  creatorPlayerId?: string;
  createdByPlayerId?: string;
  creatorName?: string;
  createdByName?: string;
  visibility?: 'PUBLIC' | 'PRIVATE' | string;
  description?: string;
  specialNotes?: string;
  additionalInfo?: string;
  shareCount?: number;
  status: MatchStatus;
  players: MatchPlayerSlot[];
  result?: MatchResult;
  resultSubmitted?: boolean;
  score?: string; // e.g. "6-4, 7-5"
  winnerTeamNumber?: number; // 1 or 2
  createdAt?: string;
}

export interface MatchScoreSet {
  setNumber?: number;
  team1Games?: number;
  team2Games?: number;
  teamAScore?: number;
  teamBScore?: number;
  tiebreakA?: number;
  tiebreakB?: number;
  isTiebreak?: boolean;
}

export interface MatchResult {
  id: string;
  matchId: string;
  submittedByPlayerId: string;
  winnerTeamNumber?: number;
  winnerTeam?: 'TEAM_A' | 'TEAM_B';
  scoreString?: string;
  set1Score: string; // "6-4"
  set2Score: string; // "7-5"
  set3Score?: string; // "10-7"
  isConfirmed: boolean;
  confirmedByPlayerId?: string;
  isDisputed: boolean;
  disputeNotes?: string;
  ratingProcessed: boolean;
  loyaltyProcessed: boolean;
  createdAt: string;
}

export type LoyaltyRewardType = 
  | 'FREE_HOUR' 
  | 'FREE_MATCH'
  | 'PERCENT_DISCOUNT'
  | 'DISCOUNT_VOUCHER' 
  | 'PRO_SHOP_ITEM' 
  | 'COACHING_SESSION' 
  | 'CUSTOM'
  | string;

export interface LoyaltyReward {
  id: string;
  tierId: string;
  rewardType: LoyaltyRewardType;
  title: string;
  description: string;
  valueText: string; // "1 Free Hour", "20% Off"
  status: 'ACTIVE' | 'CLAIMED' | 'EXPIRED';
  voucherCode?: string;
}

export interface LoyaltyTier {
  id: string;
  programId: string;
  gamesRequired: number; // e.g. 10, 12, 15
  title: string;
  rewardSummary: string; // "1 Free Hour"
  badgeIcon: string;
  sortOrder: number;
  isActive: boolean;
  rewards: LoyaltyReward[];
}

export interface LoyaltyProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText?: string;
  buttonUrl?: string;
  cycleType: 'MONTHLY' | string;
  periodLabel?: string; // "August 2026"
  isActive?: boolean;
  tiers: LoyaltyTier[];
}

export interface PlayerLoyaltyProgress {
  id?: string;
  playerId: string;
  monthCycle?: string; // "2026-08"
  periodKey?: string;
  periodLabel?: string;
  gamesCount?: number;
  gamesPlayedCount?: number;
  gamesRemaining?: number;
  progressPercent?: number;
  nextTierGamesRequired?: number;
  currentTierTitle?: string;
  percentToNextTier?: number;
  activeRewards?: LoyaltyReward[] | any[];
  unlockedTierIds?: string[];
  history?: { periodKey?: string; monthLabel: string; gamesCount: number; rewardsUnlocked: string[] }[];
  lastUpdated?: string;
  [key: string]: any;
}

export interface MatchTemplate {
  id: string;
  name?: string;
  templateName?: string;
  templateContent?: string;
  templateText?: string;
  availableVariables: string[];
  isDefault: boolean;
  [key: string]: any;
}

export interface Coach {
  id: string;
  name: string;
  title: string;
  role: 'HEAD COACH' | 'SENIOR PRO' | 'ACADEMY COACH';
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
  freeRacketRentals?: boolean;
  courtDiscountPercent?: number;
  coachingDiscountPercent?: number;
  guestPassesPerMonth?: number;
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
  category: 'Matches' | 'Ladder' | 'Loyalty' | 'Coaching' | 'Equipment' | 'Club Info';
}
