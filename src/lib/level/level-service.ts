import { PlayerLevel } from "@/types";

export const DEFAULT_MATCH_LEVELS: PlayerLevel[] = [
  {
    id: "lvl_beginner",
    name: "Beginner",
    shortName: "1.0 - 2.0",
    minRating: 0,
    maxRating: 1150,
    description: "New to padel, developing basic groundstrokes, positioning, and court awareness.",
    badgeColor: "#94A3B8",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "lvl_beginner_lower_int",
    name: "Beginner - Lower Intermediate",
    shortName: "2.0 - 3.0",
    minRating: 1151,
    maxRating: 1250,
    description: "Consistent rallies, understands glass rebounds, able to serve reliably.",
    badgeColor: "#38BDF8",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "lvl_intermediate",
    name: "Intermediate",
    shortName: "3.0 - 4.5",
    minRating: 1251,
    maxRating: 1400,
    description: "Tactical placement, effective bandehas, strong net volleys, and quick transitions.",
    badgeColor: "#CDFF04",
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "lvl_upper_intermediate",
    name: "Upper Intermediate",
    shortName: "4.5 - 5.5",
    minRating: 1401,
    maxRating: 1550,
    description: "Power control, viboras, excellent anticipation, competitive tournament experience.",
    badgeColor: "#F59E0B",
    sortOrder: 4,
    isActive: true,
  },
  {
    id: "lvl_advanced",
    name: "Advanced / Pro",
    shortName: "5.5+",
    minRating: 1551,
    maxRating: 9999,
    description: "Elite club players, smash x3/x4 mastery, flawless movement and defensive recovery.",
    badgeColor: "#EC4899",
    sortOrder: 5,
    isActive: true,
  },
];

/**
 * Returns the matching player level based on rating points and active configured levels
 */
export function getPlayerLevelFromRating(
  rating: number,
  customLevels: PlayerLevel[] = DEFAULT_MATCH_LEVELS
): PlayerLevel {
  const activeLevels = customLevels
    .filter((l) => l.isActive)
    .sort((a, b) => a.minRating - b.minRating);

  const matched = activeLevels.find((lvl) => rating >= lvl.minRating && rating <= lvl.maxRating);

  if (matched) return matched;
  return activeLevels[0] || DEFAULT_MATCH_LEVELS[0];
}

/**
 * Calculates progress toward the next rating tier
 */
export function getLevelProgress(
  rating: number,
  customLevels: PlayerLevel[] = DEFAULT_MATCH_LEVELS
): {
  currentLevel: PlayerLevel;
  nextLevel?: PlayerLevel;
  pointsToNext: number;
  percentProgress: number;
} {
  const current = getPlayerLevelFromRating(rating, customLevels);
  const activeLevels = customLevels
    .filter((l) => l.isActive)
    .sort((a, b) => a.minRating - b.minRating);

  const currentIndex = activeLevels.findIndex((l) => l.id === current.id);
  const nextLevel = activeLevels[currentIndex + 1];

  if (!nextLevel) {
    return {
      currentLevel: current,
      nextLevel: undefined,
      pointsToNext: 0,
      percentProgress: 100,
    };
  }

  const range = current.maxRating - current.minRating;
  const currentOffset = Math.max(0, rating - current.minRating);
  const percentProgress = Math.min(100, Math.round((currentOffset / (range || 1)) * 100));
  const pointsToNext = Math.max(0, Math.round(nextLevel.minRating - rating));

  return {
    currentLevel: current,
    nextLevel,
    pointsToNext,
    percentProgress,
  };
}
