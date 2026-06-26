import Dexie, { type EntityTable } from "dexie";
import type { SrsCard } from "../lib/srs";

export type ReviewRecord = {
  id?: number;
  cardId: string;
  rating: string;
  timestamp: string;
};

const db = new Dexie("NihonGoRoadmap") as Dexie & {
  cards: EntityTable<SrsCard, "id">;
  reviews: EntityTable<ReviewRecord, "id">;
};

db.version(1).stores({
  cards: "id, type, state, dueDate",
  reviews: "++id, cardId, timestamp",
});

export { db };
