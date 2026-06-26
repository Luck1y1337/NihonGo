import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card } from "../components/Card";
import { useUserStore } from "../store/useUserStore";
import { useSrsStore } from "../store/useSrsStore";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";
import { format, subDays, startOfWeek, addDays } from "date-fns";
import { BookOpen, CalendarDays, Flame, GraduationCap } from "lucide-react";

const PIE_COLORS = ["#6b7280", "#3b82f6", "#f59e0b", "#22c55e"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function StatsPage() {
  const { t } = useTranslation();
  const { totalXp, studyDays, longestStreak } = useUserStore();
  const { getCardCount } = useSrsStore();
  const isDark = useUserStore((s) => s.theme) === "dark";
  const [cardCounts, setCardCounts] = useState({ total: 0, new: 0, learning: 0, reviewing: 0, mastered: 0 });
  const [xpRange, setXpRange] = useState<30 | 90 | 365>(30);

  useEffect(() => {
    getCardCount().then(setCardCounts);
  }, [getCardCount]);

  const xpData = Array.from({ length: xpRange }, (_, i) => {
    const date = format(subDays(new Date(), xpRange - 1 - i), "yyyy-MM-dd");
    const day = studyDays.find((d) => d.date === date);
    return { date: format(subDays(new Date(), xpRange - 1 - i), "MMM dd"), xp: day?.xp ?? 0 };
  });

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const date = format(addDays(weekStart, i), "yyyy-MM-dd");
    const day = studyDays.find((d) => d.date === date);
    return { day: format(addDays(weekStart, i), "EEE"), minutes: day?.minutes ?? 0 };
  });

  const pieData = [
    { name: t("common.new"), value: cardCounts.new },
    { name: t("common.learning"), value: cardCounts.learning },
    { name: t("common.reviewing"), value: cardCounts.reviewing },
    { name: t("common.mastered"), value: cardCounts.mastered },
  ].filter((d) => d.value > 0);

  const activeDays = studyDays.filter((d) => d.minutes > 0).length;

  const statCards = [
    { icon: GraduationCap, color: "text-blue-400", value: cardCounts.mastered, label: t("stats.totalWords"), gradient: "stat-gradient-review" },
    { icon: BookOpen, color: "text-purple-400", value: cardCounts.total, label: "Total Cards", gradient: "stat-gradient-xp" },
    { icon: CalendarDays, color: "text-green-400", value: activeDays, label: t("stats.daysActive"), gradient: "stat-gradient-study" },
    { icon: Flame, color: "text-orange-400", value: longestStreak, label: t("stats.longestStreak"), gradient: "stat-gradient-fire" },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.h1 variants={itemVariants} className="text-2xl md:text-3xl font-bold">{t("stats.title")}</motion.h1>

      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {statCards.map(({ icon: Icon, color, value, label, gradient }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card gradient={gradient}>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 rounded-lg bg-white/5">
                  <Icon size={18} className={color} />
                </div>
                <span className="text-2xl font-bold">{value}</span>
              </div>
              <p className="text-[11px] text-text-muted">{label}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {t("stats.xpOverTime")}
            </h3>
            <div className="flex gap-1">
              {([30, 90, 365] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setXpRange(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all btn-press ${
                    xpRange === r ? "bg-accent text-white" : "text-text-muted hover:text-text-secondary"
                  }`}
                >
                  {r}d
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={xpData}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: isDark ? "#5c5c6e" : "#9898a8" }} interval="preserveStartEnd" />
              <YAxis tick={{ fontSize: 10, fill: isDark ? "#5c5c6e" : "#9898a8" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "rgba(22,22,32,0.9)" : "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 12,
                  backdropFilter: "blur(10px)",
                }}
              />
              <Line type="monotone" dataKey="xp" stroke="#e63946" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-info" />
            {t("stats.studyTime")}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? "#5c5c6e" : "#9898a8" }} />
              <YAxis tick={{ fontSize: 10, fill: isDark ? "#5c5c6e" : "#9898a8" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "rgba(22,22,32,0.9)" : "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 12,
                  backdropFilter: "blur(10px)",
                }}
              />
              <Bar dataKey="minutes" fill="#e63946" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            {t("stats.cardsByStatus")}
          </h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-50 flex items-center justify-center text-text-muted text-sm">
              No cards yet. Add some from Kanji or Vocabulary pages.
            </div>
          )}
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card glow>
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-warning" />
            Total XP
          </h3>
          <p className="text-4xl font-bold text-gradient">{totalXp} XP</p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
