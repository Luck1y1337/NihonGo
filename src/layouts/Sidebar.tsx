import { NavLink, useLocation } from "react-router-dom";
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
  const location = useLocation();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: "spring", damping: 20, stiffness: 200 }}
      className={`hidden md:flex flex-col h-screen sticky top-0 glass-strong z-20 ${
        isDark ? "" : "border-r border-border-light"
      }`}
    >
      <div className="flex items-center gap-3 p-4 h-16">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <span className="text-2xl font-jp font-bold text-gradient">日本Go</span>
            </motion.div>
          ) : (
            <motion.span
              key="icon"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="font-bold text-xl text-gradient mx-auto font-jp"
            >
              日
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
          return (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? isDark
                    ? "bg-accent/10 text-accent"
                    : "bg-accent/10 text-accent"
                  : isDark
                    ? "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                    : "text-text-secondary-light hover:bg-black/5 hover:text-text-primary-light"
              } ${collapsed ? "justify-center" : ""}`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="nav-active-indicator"
                  transition={{ type: "spring", damping: 20, stiffness: 300 }}
                />
              )}
              <Icon size={20} className={isActive ? "drop-shadow-[0_0_6px_rgba(230,57,70,0.5)]" : ""} />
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
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`flex items-center justify-center p-3 m-2 rounded-xl transition-all duration-200 ${
          isDark ? "hover:bg-white/5 text-text-muted" : "hover:bg-black/5 text-text-muted-light"
        }`}
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </motion.aside>
  );
}
