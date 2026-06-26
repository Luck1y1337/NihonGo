import { create } from "zustand";
import { db } from "../db";
import { createCard, getNextReview, isDueToday, type Rating, type SrsCard } from "../lib/srs";

type SrsState = {
  dueCards: SrsCard[];
  isLoading: boolean;
  loadDueCards: () => Promise<void>;
  addCard: (front: string, back: string, type: SrsCard["type"]) => Promise<void>;
  addCards: (cards: Array<{ front: string; back: string; type: SrsCard["type"] }>) => Promise<void>;
  reviewCard: (cardId: string, rating: Rating) => Promise<void>;
  getCardCount: () => Promise<{ total: number; new: number; learning: number; reviewing: number; mastered: number }>;
  hasCard: (id: string) => Promise<boolean>;
};

export const useSrsStore = create<SrsState>()((set) => ({
  dueCards: [],
  isLoading: false,

  loadDueCards: async () => {
    set({ isLoading: true });
    const allCards = await db.cards.toArray();
    const due = allCards.filter(isDueToday);
    set({ dueCards: due, isLoading: false });
  },

  addCard: async (front, back, type) => {
    const id = `${type}-${front}`;
    const existing = await db.cards.get(id);
    if (!existing) {
      const card = createCard(id, front, back, type);
      await db.cards.add(card);
    }
  },

  addCards: async (cards) => {
    const toAdd: SrsCard[] = [];
    for (const c of cards) {
      const id = `${c.type}-${c.front}`;
      const existing = await db.cards.get(id);
      if (!existing) {
        toAdd.push(createCard(id, c.front, c.back, c.type));
      }
    }
    if (toAdd.length > 0) {
      await db.cards.bulkAdd(toAdd);
    }
  },

  reviewCard: async (cardId, rating) => {
    const card = await db.cards.get(cardId);
    if (!card) return;

    const updated = getNextReview(card, rating);
    await db.cards.put(updated);
    await db.reviews.add({
      cardId,
      rating,
      timestamp: new Date().toISOString(),
    });

    set((s) => ({
      dueCards: s.dueCards.filter((c) => c.id !== cardId),
    }));
  },

  hasCard: async (id: string) => {
    const card = await db.cards.get(id);
    return !!card;
  },

  getCardCount: async () => {
    const all = await db.cards.toArray();
    return {
      total: all.length,
      new: all.filter((c) => c.state === "new").length,
      learning: all.filter((c) => c.state === "learning").length,
      reviewing: all.filter((c) => c.state === "reviewing").length,
      mastered: all.filter((c) => c.state === "mastered").length,
    };
  },
}));
