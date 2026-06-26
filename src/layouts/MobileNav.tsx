import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Map, Languages, RotateCcw, BarChart3, MoreHorizontal,
  BookOpen, GraduationCap, FileText, HelpCircle, Settings, Info,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUserStore } from "../store/useUserStore";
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
  const location = useLocation();

  return (
    <>
      <AnimatePresence>
        {showMore && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setShowMore(false)}
            />
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed bottom-16 left-3 right-3 z-50 md:hidden rounded-2xl p-4 grid grid-cols-3 gap-2 glass-strong safe-bottom"
            >
              {moreItems.map(({ path, icon: Icon, label }) => {
                const isActive = location.pathname === path || (path !== "/" && location.pathname.startsWith(path));
                return (
                  <NavLink
                    key={path}
                    to={path}
                    onClick={() => setShowMore(false)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-200 btn-press ${
                      isActive
                        ? "bg-accent/15 text-accent"
                        : isDark
                          ? "text-text-secondary active:bg-white/5"
                          : "text-text-secondary-light active:bg-black/5"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-[10px] font-medium">{t(label)}</span>
                  </NavLink>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 md:hidden glass-strong safe-bottom ${
          isDark ? "" : "border-t border-border-light"
        }`}
      >
        <div className="flex items-center justify-around py-1.5 px-1">
          {mainItems.map(({ path, icon: Icon, label }) => {
            const isActive = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
            return (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 btn-press ${
                  isActive
                    ? "text-accent"
                    : isDark
                      ? "text-text-muted active:text-text-secondary"
                      : "text-text-muted-light active:text-text-secondary-light"
                }`}
              >
                <div className="relative">
                  <Icon size={20} />
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav-dot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                      style={{ boxShadow: "0 0 6px rgba(230,57,70,0.6)" }}
                      transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    />
                  )}
                </div>
                <span className="text-[10px] font-medium">{t(label)}</span>
              </NavLink>
            );
          })}
          <button
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl btn-press ${
              isDark ? "text-text-muted" : "text-text-muted-light"
            }`}
          >
            <MoreHorizontal size={20} />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
