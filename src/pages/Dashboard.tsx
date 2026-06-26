import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Flame, Zap, BookOpen, RotateCcw, ArrowRight } from "lucide-react";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { SakuraPetal } from "../components/SakuraPetal";
import { useUserStore } from "../store/useUserStore";
import { useSrsStore } from "../store/useSrsStore";
import { getLevelFromXp } from "../lib/xp";
import { format, subDays } from "date-fns";
import phrases from "../data/phrases.json";

export function Dashboard() {
  const { t } = useTranslation();
  const { name, totalXp, streak, studyDays, dailyGoalMinutes, lastVisitedRoute } = useUserStore();
  const { dueCards, loadDueCards } = useSrsStore();
  const [phraseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    loadDueCards();
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    setPhaseIndex(dayOfYear % phrases.length);
  }, [loadDueCards]);

  const { level, currentXp, requiredXp } = getLevelFromXp(totalXp);
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const todayStudy = studyDays.find((d) => d.date === todayStr);
  const todayMinutes = todayStudy?.minutes ?? 0;
  const phrase = phrases[phraseIndex];

  const last60 = Array.from({ length: 60 }, (_, i) => {
    const date = format(subDays(new Date(), 59 - i), "yyyy-MM-dd");
    const day = studyDays.find((d) => d.date === date);
    return { date, minutes: day?.minutes ?? 0 };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 p-6 md:p-8">
        <SakuraPetal className="absolute -top-4 -right-4 w-32 h-32 text-accent rotate-45" />
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          {t("dashboard.greeting", { name })}
        </h1>
        <p className="text-text-secondary text-sm">
          {t("dashboard.level", { level })}
        </p>
        <div className="mt-4 max-w-xs">
          <ProgressBar value={currentXp} max={requiredXp} />
          <p className="text-xs text-text-muted mt-1">
            {currentXp} / {requiredXp} XP
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <Flame className="text-orange-500" size={20} />
            <span className="text-2xl font-bold">{streak}</span>
          </div>
          <p className="text-xs text-text-muted">{t("dashboard.streak")}</p>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-1">
            <Zap className="text-yellow-500" size={20} />
            <span className="text-2xl font-bold">{totalXp}</span>
          </div>
          <p className="text-xs text-text-muted">Total XP</p>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-1">
            <RotateCcw className="text-blue-500" size={20} />
            <span className="text-2xl font-bold">{dueCards.length}</span>
          </div>
          <p className="text-xs text-text-muted">{t("dashboard.cardsDue", { count: dueCards.length })}</p>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="text-green-500" size={20} />
            <span className="text-2xl font-bold">{todayMinutes}</span>
          </div>
          <p className="text-xs text-text-muted">{t("dashboard.minutesGoal", { minutes: dailyGoalMinutes })}</p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-3">{t("dashboard.todaysTasks")}</h3>
          <div className="space-y-3">
            {dueCards.length > 0 && (
              <Link
                to="/review"
                className="flex items-center justify-between p-3 rounded-xl bg-accent/5 hover:bg-accent/10 transition-colors"
              >
                <span className="text-sm">
                  {t("dashboard.cardsDue", { count: dueCards.length })}
                </span>
                <ArrowRight size={16} className="text-accent" />
              </Link>
            )}
            <div className="flex items-center justify-between p-3 rounded-xl bg-accent/5">
              <span className="text-sm">
                {todayMinutes} / {dailyGoalMinutes} min
              </span>
              <ProgressBar
                value={todayMinutes}
                max={dailyGoalMinutes}
                className="w-24"
              />
            </div>
          </div>
          {lastVisitedRoute && lastVisitedRoute !== "/" && (
            <Link
              to={lastVisitedRoute}
              className="mt-4 flex items-center gap-2 text-accent text-sm font-medium hover:underline"
            >
              {t("dashboard.continueLearn")} <ArrowRight size={14} />
            </Link>
          )}
        </Card>

        <Card>
          <h3 className="font-semibold mb-3">{t("dashboard.phraseOfDay")}</h3>
          {phrase && (
            <div className="space-y-2">
              <p className="text-xl font-jp font-medium">{phrase.japanese}</p>
              <p className="text-sm text-text-secondary">{phrase.romaji}</p>
              <p className="text-sm">{phrase.en}</p>
            </div>
          )}
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold mb-3">Study Activity (Last 60 Days)</h3>
        <div className="flex flex-wrap gap-1">
          {last60.map((d) => (
            <div
              key={d.date}
              title={`${d.date}: ${d.minutes} min`}
              className="w-3 h-3 rounded-sm"
              style={{
                backgroundColor:
                  d.minutes === 0
                    ? "rgba(255,255,255,0.05)"
                    : d.minutes < 10
                      ? "rgba(230,57,70,0.3)"
                      : d.minutes < 20
                        ? "rgba(230,57,70,0.5)"
                        : d.minutes < 40
                          ? "rgba(230,57,70,0.7)"
                          : "rgba(230,57,70,0.9)",
              }}
            />
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
