import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Map, Languages, RotateCcw, BarChart3, MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUserStore } from "../store/useUserStore";
import {
  BookOpen, GraduationCap, FileText, HelpCircle, Settings, Info,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const mainItems = [
  { path: "/", icon: LayoutDashboard, label: "nav.dashboard" },
  { path: "/roadmap", icon: Map, label: "nav.roadmap" },
  { path: "/learn/kana", icon: Languages, label: "nav.kana" },
  { path: "/review", icon: RotateCcw, label: "nav.review" },
  { path: "/stats", icon: BarChart3, label: "nav.stats" },
];

const moreItems = [
  { path: "/learn/kanji", icon: BookOpen, label: "nav.kanji" },
  { path: "/learn/vocab", icon: GraduationCap, label: "nav.vocab" },
  { path: "/learn/grammar", icon: FileText, label: "nav.grammar" },
  { path: "/quiz", icon: HelpCircle, label: "nav.quiz" },
  { path: "/settings", icon: Settings, label: "nav.settings" },
  { path: "/about", icon: Info, label: "nav.about" },
];

export function MobileNav() {
  const { t } = useTranslation();
  const [showMore, setShowMore] = useState(false);
  const theme = useUserStore((s) => s.theme);
  const isDark = theme === "dark";

  return (
    <>
      <AnimatePresence>
        {showMore && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setShowMore(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className={`fixed bottom-16 left-0 right-0 z-50 md:hidden rounded-t-2xl p-4 grid grid-cols-3 gap-3 ${
                isDark ? "bg-bg-card" : "bg-bg-card-light"
              }`}
            >
              {moreItems.map(({ path, icon: Icon, label }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setShowMore(false)}
                  className={({ isActive }) =>
                    `flex flex-col items-center gap-1 p-3 rounded-xl transition-colors ${
                      isActive ? "bg-accent/10 text-accent" : isDark ? "text-text-secondary" : "text-text-secondary-light"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span className="text-xs">{t(label)}</span>
                </NavLink>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 md:hidden border-t flex items-center justify-around py-2 px-1 ${
          isDark ? "bg-bg-card border-border" : "bg-bg-card-light border-border-light"
        }`}
      >
        {mainItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors ${
                isActive ? "text-accent" : isDark ? "text-text-muted" : "text-text-muted-light"
              }`
            }
          >
            <Icon size={20} />
            <span className="text-[10px]">{t(label)}</span>
          </NavLink>
        ))}
        <button
          onClick={() => setShowMore(!showMore)}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg ${
            isDark ? "text-text-muted" : "text-text-muted-light"
          }`}
        >
          <MoreHorizontal size={20} />
          <span className="text-[10px]">More</span>
        </button>
      </nav>
    </>
  );
}
