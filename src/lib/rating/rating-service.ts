import { Player, MatchScoreSet, RatingHistoryEntry } from "@/types";

export interface RatingCalculationResult {
  winnerTeam: 'TEAM_A' | 'TEAM_B';
  teamAChange: number; // e.g. +24
  teamBChange: number; // e.g. -24
  playerUpdates: {
    playerId: string;
    oldRating: number;
    newRating: number;
    change: number;
  }[];
}

/**
 * Calculates rating changes for a completed match.
 * Uses an Elo-based calculation weighted by sets won and score dominance.
 * 
 * @param teamAPlayers Players in Team A
 * @param teamBPlayers Players in Team B
 * @param sets Set scores (e.g. Set 1: 6-4, Set 2: 4-6, Set 3: 10-8)
 * @param winner Winner team ('TEAM_A' | 'TEAM_B')
 * @param kFactor Elo sensitivity factor (default 32)
 */
export function calculateMatchRatingChange(
  teamAPlayers: Player[],
  teamBPlayers: Player[],
  sets: MatchScoreSet[],
  winner: 'TEAM_A' | 'TEAM_B',
  kFactor: number = 32
): RatingCalculationResult {
  const avgRatingA = teamAPlayers.length > 0
    ? teamAPlayers.reduce((sum, p) => sum + (p.rating || 1200), 0) / teamAPlayers.length
    : 1200;

  const avgRatingB = teamBPlayers.length > 0
    ? teamBPlayers.reduce((sum, p) => sum + (p.rating || 1200), 0) / teamBPlayers.length
    : 1200;

  // Expected outcome for Team A (between 0 and 1)
  const expectedA = 1 / (1 + Math.pow(10, (avgRatingB - avgRatingA) / 400));
  const expectedB = 1 - expectedA;

  // Actual outcome
  const actualA = winner === 'TEAM_A' ? 1 : 0;
  const actualB = winner === 'TEAM_B' ? 1 : 0;

  // Set multiplier based on match closeness (straight sets vs 3 sets)
  let setMultiplier = 1.0;
  if (sets.length === 2) {
    setMultiplier = 1.15; // dominant 2-set sweep
  } else if (sets.length >= 3) {
    setMultiplier = 0.9; // closely contested 3-set battle
  }

  const rawChangeA = Math.round(kFactor * (actualA - expectedA) * setMultiplier);
  const teamAChange = rawChangeA === 0 ? (winner === 'TEAM_A' ? 8 : -8) : rawChangeA;
  const teamBChange = -teamAChange;

  const playerUpdates = [
    ...teamAPlayers.map((p) => {
      const oldRating = p.rating || 1200;
      const newRating = Math.max(100, Math.round(oldRating + teamAChange));
      return {
        playerId: p.id,
        oldRating,
        newRating,
        change: teamAChange,
      };
    }),
    ...teamBPlayers.map((p) => {
      const oldRating = p.rating || 1200;
      const newRating = Math.max(100, Math.round(oldRating + teamBChange));
      return {
        playerId: p.id,
        oldRating,
        newRating,
        change: teamBChange,
      };
    }),
  ];

  return {
    winnerTeam: winner,
    teamAChange,
    teamBChange,
    playerUpdates,
  };
}

/**
 * Creates rating audit log entries from calculation results
 */
export function createRatingHistoryEntries(
  matchId: string,
  calculationResult: RatingCalculationResult,
  matchTitle: string
): RatingHistoryEntry[] {
  const now = new Date().toISOString();
  return calculationResult.playerUpdates.map((update) => ({
    id: `rh_${Date.now()}_${update.playerId.slice(0, 5)}`,
    playerId: update.playerId,
    matchId,
    ratingBefore: update.oldRating,
    ratingAfter: update.newRating,
    changeAmount: update.change,
    reason: `Official match: ${matchTitle} (${update.change > 0 ? '+' : ''}${update.change} pts)`,
    recordedAt: now,
  }));
}
