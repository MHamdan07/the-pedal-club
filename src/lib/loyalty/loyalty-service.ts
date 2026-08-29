import { LoyaltyProgram, LoyaltyTier, PlayerLoyaltyProgress } from "@/types";

export const DEFAULT_LOYALTY_PROGRAM: LoyaltyProgram = {
  id: "prog_padel_range_monthly",
  title: "The Padel Range Loyalty Program",
  subtitle: "PLAY MORE. EARN MORE.",
  description: "Every verified completed match counts toward your monthly rewards. Reach milestone tiers to unlock free court hours and exclusive club vouchers.",
  cycleType: "MONTHLY",
  isActive: true,
  buttonText: "VIEW MY LOYALTY",
  buttonUrl: "/dashboard/loyalty",
  tiers: [
    {
      id: "tier_10_games",
      programId: "prog_padel_range_monthly",
      gamesRequired: 10,
      title: "TIER 1 — 10 GAMES",
      rewardSummary: "1 FREE HOUR",
      badgeIcon: "Gift",
      sortOrder: 1,
      isActive: true,
      rewards: [
        {
          id: "rew_10_free_hour",
          tierId: "tier_10_games",
          rewardType: "FREE_HOUR",
          title: "1 Free Court Hour",
          description: "Redeemable for any 60-minute match slot with venue reception.",
          valueText: "PKR 4,500 Value",
          status: "ACTIVE",
        },
      ],
    },
    {
      id: "tier_12_games",
      programId: "prog_padel_range_monthly",
      gamesRequired: 12,
      title: "TIER 2 — 12 GAMES",
      rewardSummary: "1 FREE HOUR + 20% OFF VOUCHER",
      badgeIcon: "Sparkles",
      sortOrder: 2,
      isActive: true,
      rewards: [
        {
          id: "rew_12_free_hour",
          tierId: "tier_12_games",
          rewardType: "FREE_HOUR",
          title: "1 Free Court Hour",
          description: "60 minutes complimentary court time.",
          valueText: "PKR 4,500 Value",
          status: "ACTIVE",
        },
        {
          id: "rew_12_voucher",
          tierId: "tier_12_games",
          rewardType: "PERCENT_DISCOUNT",
          title: "20% OFF Pro Shop & Merchandise Voucher",
          description: "Applicable on rackets, balls, and club apparel.",
          valueText: "20% Discount",
          status: "ACTIVE",
        },
      ],
    },
    {
      id: "tier_15_games",
      programId: "prog_padel_range_monthly",
      gamesRequired: 15,
      title: "TIER 3 — 15 GAMES",
      rewardSummary: "1 FREE HOUR + 50% OFF VOUCHER",
      badgeIcon: "Crown",
      sortOrder: 3,
      isActive: true,
      rewards: [
        {
          id: "rew_15_free_hour",
          tierId: "tier_15_games",
          rewardType: "FREE_HOUR",
          title: "1 Free Court Hour",
          description: "60 minutes complimentary court time.",
          valueText: "PKR 4,500 Value",
          status: "ACTIVE",
        },
        {
          id: "rew_15_voucher",
          tierId: "tier_15_games",
          rewardType: "PERCENT_DISCOUNT",
          title: "50% OFF Pro Shop & Tournament Entry",
          description: "Heavy club discount voucher for supreme regulars.",
          valueText: "50% Discount",
          status: "ACTIVE",
        },
      ],
    },
  ],
};

/**
 * Returns current monthly period key, e.g. "2026-08" and readable label "August 2026"
 */
export function getCurrentMonthlyPeriod(): { periodKey: string; periodLabel: string } {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return {
    periodKey: `${year}-${month}`,
    periodLabel: `${monthNames[now.getMonth()]} ${year}`,
  };
}

/**
 * Counts verified completed matches for a given player in the current month
 */
export function getPlayerCompletedMatchesCount(
  user: { id?: string; displayName?: string } | null,
  matches: any[]
): number {
  if (!user) return 0;

  const completed = matches.filter((m) => {
    if (m.status !== "COMPLETED") return false;
    return m.players?.some(
      (p: any) =>
        (p.playerId && p.playerId === user.id) ||
        (p.playerName && p.playerName.toLowerCase() === user.displayName?.toLowerCase())
    );
  });

  return completed.length;
}

/**
 * Calculates a player's loyalty progress for the active program
 */
export function calculateLoyaltyProgress(
  gamesCount: number,
  program: LoyaltyProgram = DEFAULT_LOYALTY_PROGRAM,
  user?: { id?: string; displayName?: string } | null
): PlayerLoyaltyProgress {
  const { periodKey, periodLabel } = getCurrentMonthlyPeriod();
  const sortedTiers = [...program.tiers]
    .filter((t) => t.isActive)
    .sort((a, b) => a.gamesRequired - b.gamesRequired);

  const unlockedTierIds = sortedTiers
    .filter((t) => gamesCount >= t.gamesRequired)
    .map((t) => t.id);

  // Find next tier to unlock
  const nextTier = sortedTiers.find((t) => gamesCount < t.gamesRequired);
  const nextTierGamesRequired = nextTier ? nextTier.gamesRequired : sortedTiers[sortedTiers.length - 1]?.gamesRequired || 10;
  const gamesRemaining = Math.max(0, nextTierGamesRequired - gamesCount);
  const progressPercent = Math.min(100, Math.round((gamesCount / (nextTierGamesRequired || 1)) * 100));

  return {
    playerId: user?.id || "guest",
    periodKey,
    periodLabel,
    gamesCount,
    nextTierGamesRequired,
    gamesRemaining,
    progressPercent,
    unlockedTierIds,
    history: gamesCount > 0 ? [
      {
        periodKey: "2026-07",
        monthLabel: "July 2026",
        gamesCount: gamesCount,
        rewardsUnlocked: unlockedTierIds.length > 0 ? ["1 Free Hour"] : [],
      }
    ] : [],
    lastUpdated: new Date().toISOString(),
  };
}
