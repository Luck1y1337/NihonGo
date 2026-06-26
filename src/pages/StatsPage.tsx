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

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("stats.title")}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap size={18} className="text-blue-500" />
            <span className="text-2xl font-bold">{cardCounts.mastered}</span>
          </div>
          <p className="text-xs text-text-muted">{t("stats.totalWords")}</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen size={18} className="text-purple-500" />
            <span className="text-2xl font-bold">{cardCounts.total}</span>
          </div>
          <p className="text-xs text-text-muted">Total Cards</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays size={18} className="text-green-500" />
            <span className="text-2xl font-bold">{activeDays}</span>
          </div>
          <p className="text-xs text-text-muted">{t("stats.daysActive")}</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <Flame size={18} className="text-orange-500" />
            <span className="text-2xl font-bold">{longestStreak}</span>
          </div>
          <p className="text-xs text-text-muted">{t("stats.longestStreak")}</p>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">{t("stats.xpOverTime")}</h3>
          <div className="flex gap-1">
            {([30, 90, 365] as const).map((r) => (
              <button
                key={r}
                onClick={() => setXpRange(r)}
                className={`px-2 py-1 rounded text-xs ${xpRange === r ? "bg-accent text-white" : "text-text-muted"}`}
              >
                {r}d
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={xpData}>
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: isDark ? "#6b6b73" : "#a0a0a8" }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10, fill: isDark ? "#6b6b73" : "#a0a0a8" }} />
            <Tooltip contentStyle={{ backgroundColor: isDark ? "#1a1a1f" : "#fff", border: "none", borderRadius: 8 }} />
            <Line type="monotone" dataKey="xp" stroke="#e63946" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-4">{t("stats.studyTime")}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? "#6b6b73" : "#a0a0a8" }} />
              <YAxis tick={{ fontSize: 10, fill: isDark ? "#6b6b73" : "#a0a0a8" }} />
              <Tooltip contentStyle={{ backgroundColor: isDark ? "#1a1a1f" : "#fff", border: "none", borderRadius: 8 }} />
              <Bar dataKey="minutes" fill="#e63946" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold mb-4">{t("stats.cardsByStatus")}</h3>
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
            <div className="h-[200px] flex items-center justify-center text-text-muted text-sm">
              No cards yet. Add some from Kanji or Vocabulary pages.
            </div>
          )}
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold mb-2">Total XP</h3>
        <p className="text-3xl font-bold text-accent">{totalXp} XP</p>
      </Card>
    </motion.div>
  );
}
