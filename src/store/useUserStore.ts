import { create } from "zustand";
import { persist } from "zustand/middleware";
import { format, differenceInCalendarDays } from "date-fns";

type StudyDay = {
  date: string;
  minutes: number;
  xp: number;
};

type UserState = {
  name: string;
  theme: "dark" | "light";
  language: "en" | "ru" | "uz";
  dailyGoalMinutes: number;
  totalXp: number;
  streak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  studyDays: StudyDay[];
  lastVisitedRoute: string;
  roadmapChecks: Record<string, boolean>;
  kanaAccuracy: Record<string, { correct: number; total: number }>;

  setName: (name: string) => void;
  setTheme: (theme: "dark" | "light") => void;
  setLanguage: (lang: "en" | "ru" | "uz") => void;
  setDailyGoal: (minutes: number) => void;
  addXp: (amount: number) => void;
  logStudyTime: (minutes: number) => void;
  setLastVisitedRoute: (route: string) => void;
  toggleRoadmapCheck: (id: string) => void;
  updateKanaAccuracy: (kana: string, correct: boolean) => void;
  resetAll: () => void;
};

const initialState = {
  name: "Luck1y",
  theme: "dark" as const,
  language: "en" as const,
  dailyGoalMinutes: 20,
  totalXp: 0,
  streak: 0,
  longestStreak: 0,
  lastStudyDate: null as string | null,
  studyDays: [] as StudyDay[],
  lastVisitedRoute: "/",
  roadmapChecks: {} as Record<string, boolean>,
  kanaAccuracy: {} as Record<string, { correct: number; total: number }>,
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,

      setName: (name) => set({ name }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setDailyGoal: (dailyGoalMinutes) => set({ dailyGoalMinutes }),

      addXp: (amount) =>
        set((s) => ({ totalXp: s.totalXp + amount })),

      logStudyTime: (minutes) =>
        set((s) => {
          const today = format(new Date(), "yyyy-MM-dd");
          const updatedDays = [...s.studyDays];
          const todayEntry = updatedDays.find((d) => d.date === today);

          if (todayEntry) {
            todayEntry.minutes += minutes;
          } else {
            updatedDays.push({ date: today, minutes, xp: 0 });
          }

          let streak = s.streak;
          if (s.lastStudyDate) {
            const daysDiff = differenceInCalendarDays(new Date(), new Date(s.lastStudyDate));
            if (daysDiff === 1) {
              streak += 1;
            } else if (daysDiff > 1) {
              streak = 1;
            }
          } else {
            streak = 1;
          }

          return {
            studyDays: updatedDays,
            lastStudyDate: today,
            streak,
            longestStreak: Math.max(s.longestStreak, streak),
          };
        }),

      setLastVisitedRoute: (route) => set({ lastVisitedRoute: route }),

      toggleRoadmapCheck: (id) =>
        set((s) => ({
          roadmapChecks: {
            ...s.roadmapChecks,
            [id]: !s.roadmapChecks[id],
          },
        })),

      updateKanaAccuracy: (kana, correct) =>
        set((s) => {
          const current = s.kanaAccuracy[kana] ?? { correct: 0, total: 0 };
          return {
            kanaAccuracy: {
              ...s.kanaAccuracy,
              [kana]: {
                correct: current.correct + (correct ? 1 : 0),
                total: current.total + 1,
              },
            },
          };
        }),

      resetAll: () => set(initialState),
    }),
    { name: "nihongo-user-store" }
  )
);
