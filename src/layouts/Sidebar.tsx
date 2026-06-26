import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Map, Languages, BookOpen, GraduationCap,
  FileText, RotateCcw, HelpCircle, BarChart3, Settings, Info,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { useUserStore } from "../store/useUserStore";

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "nav.dashboard" },
  { path: "/roadmap", icon: Map, label: "nav.roadmap" },
  { path: "/learn/kana", icon: Languages, label: "nav.kana" },
  { path: "/learn/kanji", icon: BookOpen, label: "nav.kanji" },
  { path: "/learn/vocab", icon: GraduationCap, label: "nav.vocab" },
  { path: "/learn/grammar", icon: FileText, label: "nav.grammar" },
  { path: "/review", icon: RotateCcw, label: "nav.review" },
  { path: "/quiz", icon: HelpCircle, label: "nav.quiz" },
  { path: "/stats", icon: BarChart3, label: "nav.stats" },
  { path: "/settings", icon: Settings, label: "nav.settings" },
  { path: "/about", icon: Info, label: "nav.about" },
];

export function Sidebar() {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);
  const theme = useUserStore((s) => s.theme);
  const isDark = theme === "dark";

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      className={`hidden md:flex flex-col h-screen sticky top-0 border-r ${
        isDark ? "bg-bg-card border-border" : "bg-bg-card-light border-border-light"
      }`}
    >
      <div className="flex items-center gap-3 p-4 h-16">
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-bold text-lg whitespace-nowrap text-accent"
            >
              日本Go
            </motion.span>
          )}
        </AnimatePresence>
        {collapsed && <span className="font-bold text-lg text-accent mx-auto">日</span>}
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : isDark
                    ? "text-text-secondary hover:bg-bg-card-hover hover:text-text-primary"
                    : "text-text-secondary-light hover:bg-bg-card-hover-light hover:text-text-primary-light"
              } ${collapsed ? "justify-center" : ""}`
            }
          >
            <Icon size={20} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm font-medium whitespace-nowrap overflow-hidden"
                >
                  {t(label)}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`flex items-center justify-center p-3 m-2 rounded-xl transition-colors ${
          isDark ? "hover:bg-bg-card-hover text-text-muted" : "hover:bg-bg-card-hover-light text-text-muted-light"
        }`}
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </motion.aside>
  );
}
