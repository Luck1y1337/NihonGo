export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

export function getLevelFromXp(totalXp: number): { level: number; currentXp: number; requiredXp: number } {
  let level = 1;
  let remaining = totalXp;

  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }

  return {
    level,
    currentXp: remaining,
    requiredXp: xpForLevel(level),
  };
}

export const XP_REWARDS = {
  reviewCard: 5,
  completeLesson: 20,
  quizCorrect: 3,
  quizComplete: 15,
  dailyGoal: 50,
  streakBonus: 10,
} as const;
