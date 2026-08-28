import { Player, Match } from "@/types";

export interface LadderRankingRow {
  rank: number;
  player: Player;
  rating: number;
  levelName: string;
  matchesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  winRate: number;
  trend: number;
  recentForm: ('W' | 'L')[];
}

/**
 * Derives dynamic ladder standings from players and verified completed matches
 */
export function calculateLadderStandings(
  players: Player[],
  completedMatches: Match[] = []
): LadderRankingRow[] {
  // Sort players by Rating descending, then Points descending, then Win Rate descending
  const sorted = [...players].sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    if (b.points !== a.points) return b.points - a.points;
    const rateA = a.matchesPlayed > 0 ? (a.wins / a.matchesPlayed) * 100 : 0;
    const rateB = b.matchesPlayed > 0 ? (b.wins / b.matchesPlayed) * 100 : 0;
    return rateB - rateA;
  });

  return sorted.map((p, idx) => {
    const rank = idx + 1;
    const winRate = p.matchesPlayed > 0 ? Math.round((p.wins / p.matchesPlayed) * 100) : 0;

    return {
      rank,
      player: p,
      rating: p.rating,
      levelName: p.levelName,
      matchesPlayed: p.matchesPlayed,
      wins: p.wins,
      losses: p.losses,
      points: p.points,
      winRate,
      trend: p.trend,
      recentForm: p.recentForm,
    };
  });
}
