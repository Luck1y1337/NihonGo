import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Flame, Zap, BookOpen, RotateCcw, ArrowRight, Sparkles } from "lucide-react";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { SakuraPetal } from "../components/SakuraPetal";
import { useUserStore } from "../store/useUserStore";
import { useSrsStore } from "../store/useSrsStore";
import { getLevelFromXp } from "../lib/xp";
import { format, subDays } from "date-fns";
import phrases from "../data/phrases.json";

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<number | undefined>(undefined);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const duration = 600;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    };

    ref.current = requestAnimationFrame(animate);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [value]);

  return <>{display}</>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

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

  const statCards = [
    {
      icon: Flame,
      iconColor: "text-orange-400",
      value: streak,
      label: t("dashboard.streak"),
      gradient: "stat-gradient-fire",
    },
    {
      icon: Zap,
      iconColor: "text-yellow-400",
      value: totalXp,
      label: "Total XP",
      gradient: "stat-gradient-xp",
    },
    {
      icon: RotateCcw,
      iconColor: "text-blue-400",
      value: dueCards.length,
      label: t("dashboard.cardsDue", { count: dueCards.length }),
      gradient: "stat-gradient-review",
    },
    {
      icon: BookOpen,
      iconColor: "text-green-400",
      value: todayMinutes,
      label: t("dashboard.minutesGoal", { minutes: dailyGoalMinutes }),
      gradient: "stat-gradient-study",
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl p-6 md:p-8 gradient-border"
        style={{
          background: "linear-gradient(135deg, rgba(230,57,70,0.15) 0%, rgba(230,57,70,0.03) 50%, rgba(59,130,246,0.05) 100%)",
        }}
      >
        <SakuraPetal className="absolute -top-4 -right-4 w-32 h-32 text-accent rotate-45 animate-float-slow" />
        <div className="absolute top-6 right-20 opacity-5">
          <Sparkles size={60} className="text-accent" />
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mb-1">
          {t("dashboard.greeting", { name })}
        </h1>
        <p className="text-text-secondary text-sm flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
          {t("dashboard.level", { level })}
        </p>
        <div className="mt-4 max-w-xs">
          <ProgressBar value={currentXp} max={requiredXp} size="md" />
          <p className="text-xs text-text-muted mt-1.5">
            {currentXp} / {requiredXp} XP
          </p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {statCards.map(({ icon: Icon, iconColor, value, label, gradient }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
          >
            <Card gradient={gradient} glow>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 rounded-lg bg-white/5">
                  <Icon className={iconColor} size={18} />
                </div>
                <span className="text-2xl font-bold">
                  <AnimatedNumber value={value} />
                </span>
              </div>
              <p className="text-[11px] text-text-muted leading-tight">{label}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            {t("dashboard.todaysTasks")}
          </h3>
          <div className="space-y-3">
            {dueCards.length > 0 && (
              <Link
                to="/review"
                className="flex items-center justify-between p-3 rounded-xl bg-accent/5 hover:bg-accent/10 transition-all duration-200 group"
              >
                <span className="text-sm">
                  {t("dashboard.cardsDue", { count: dueCards.length })}
                </span>
                <ArrowRight size={16} className="text-accent group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/2">
              <span className="text-sm">
                {todayMinutes} / {dailyGoalMinutes} min
              </span>
              <ProgressBar
                value={todayMinutes}
                max={dailyGoalMinutes}
                className="w-24"
                size="sm"
              />
            </div>
          </div>
          {lastVisitedRoute && lastVisitedRoute !== "/" && (
            <Link
              to={lastVisitedRoute}
              className="mt-4 flex items-center gap-2 text-accent text-sm font-medium hover:underline group"
            >
              {t("dashboard.continueLearn")}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </Card>

        <Card>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-info" />
            {t("dashboard.phraseOfDay")}
          </h3>
          {phrase && (
            <div className="space-y-2">
              <p className="text-2xl font-jp font-medium text-gradient">{phrase.japanese}</p>
              <p className="text-sm text-text-secondary">{phrase.romaji}</p>
              <p className="text-sm">{phrase.en}</p>
            </div>
          )}
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            Study Activity (Last 60 Days)
          </h3>
          <div className="flex flex-wrap gap-[3px]">
            {last60.map((d) => (
              <motion.div
                key={d.date}
                title={`${d.date}: ${d.minutes} min`}
                className="w-3 h-3 rounded-[3px] transition-colors duration-200"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: Math.random() * 0.5 }}
                style={{
                  backgroundColor:
                    d.minutes === 0
                      ? "rgba(255,255,255,0.03)"
                      : d.minutes < 10
                        ? "rgba(230,57,70,0.25)"
                        : d.minutes < 20
                          ? "rgba(230,57,70,0.45)"
                          : d.minutes < 40
                            ? "rgba(230,57,70,0.65)"
                            : "rgba(230,57,70,0.85)",
                }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2 text-[10px] text-text-muted">
            <span>Less</span>
            {[0.03, 0.25, 0.45, 0.65, 0.85].map((o, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-[2px]"
                style={{ backgroundColor: i === 0 ? `rgba(255,255,255,${o})` : `rgba(230,57,70,${o})` }}
              />
            ))}
            <span>More</span>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
