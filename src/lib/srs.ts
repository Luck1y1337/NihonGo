export type CardState = "new" | "learning" | "reviewing" | "mastered";
export type Rating = "again" | "hard" | "good" | "easy";

export type SrsCard = {
  id: string;
  front: string;
  back: string;
  type: "kana" | "kanji" | "vocab";
  state: CardState;
  interval: number;
  easeFactor: number;
  repetitions: number;
  dueDate: string;
  lastReview?: string;
};

const INTERVALS: Record<Rating, number> = {
  again: 1,
  hard: 10,
  good: 1440,
  easy: 5760,
};

export function getNextReview(card: SrsCard, rating: Rating): SrsCard {
  const now = new Date();
  let { interval, easeFactor, repetitions, state } = card;

  if (rating === "again") {
    repetitions = 0;
    interval = INTERVALS.again;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    state = "learning";
  } else if (rating === "hard") {
    if (repetitions === 0) {
      interval = INTERVALS.hard;
    } else {
      interval = Math.round(interval * 1.2);
    }
    easeFactor = Math.max(1.3, easeFactor - 0.15);
    repetitions += 1;
    state = "reviewing";
  } else if (rating === "good") {
    if (repetitions === 0) {
      interval = INTERVALS.good;
    } else if (repetitions === 1) {
      interval = INTERVALS.good * 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
    state = repetitions >= 5 ? "mastered" : "reviewing";
  } else {
    if (repetitions === 0) {
      interval = INTERVALS.easy;
    } else {
      interval = Math.round(interval * easeFactor * 1.3);
    }
    easeFactor += 0.15;
    repetitions += 1;
    state = repetitions >= 3 ? "mastered" : "reviewing";
  }

  const dueDate = new Date(now.getTime() + interval * 60 * 1000);

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    state,
    dueDate: dueDate.toISOString(),
    lastReview: now.toISOString(),
  };
}

export function isDueToday(card: SrsCard): boolean {
  return new Date(card.dueDate) <= new Date();
}

export function createCard(
  id: string,
  front: string,
  back: string,
  type: SrsCard["type"]
): SrsCard {
  return {
    id,
    front,
    back,
    type,
    state: "new",
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueDate: new Date().toISOString(),
  };
}
