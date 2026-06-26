import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card } from "../components/Card";
import { SakuraPetal } from "../components/SakuraPetal";
import { Heart } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const phaseColors = [
  "text-green-400",
  "text-blue-400",
  "text-yellow-400",
  "text-red-400",
];

const phases = [
  {
    title: "Phase 1 — Foundations (Months 1–3)",
    items: [
      "Master all Hiragana and Katakana",
      "Learn basic greetings and self-introduction",
      "Build first 100 vocabulary words",
      "Understand basic sentence structure",
    ],
  },
  {
    title: "Phase 2 — JLPT N5 (Months 4–9)",
    items: [
      "Learn ~100 kanji and ~800 vocabulary words",
      "Master basic grammar (particles, て-form, adjectives)",
      "Start reading simple sentences and dialogs",
      "Pass JLPT N5 level mock tests",
    ],
  },
  {
    title: "Phase 3 — JLPT N4 (Months 10–18)",
    items: [
      "Expand to ~300 kanji and ~1,500 vocabulary",
      "Learn intermediate grammar and verb conjugations",
      "Read simple articles and manga",
      "Begin conversation practice",
    ],
  },
  {
    title: "Phase 4 — N3 → N2 (Months 19–36)",
    items: [
      "Master ~1,000 kanji and ~6,000 vocabulary",
      "Complete N3 and N2 grammar",
      "Prepare for EJU (Examination for Japanese University)",
      "Master CS/IT vocabulary in Japanese",
      "Practice university application essays and interviews",
      "Apply to Japanese universities for CS/IT programs",
    ],
  },
];

const techStack = ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Dexie.js", "Framer Motion", "Recharts", "i18next"];

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.h1 variants={itemVariants} className="text-2xl md:text-3xl font-bold">{t("about.title")}</motion.h1>

      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden" glow>
          <SakuraPetal className="absolute -top-8 -right-8 w-40 h-40 text-accent rotate-12 animate-float-slow" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 space-y-4">
            <p className="text-5xl font-jp font-bold text-gradient">日本Go</p>
            <p className="text-text-secondary max-w-lg leading-relaxed">{t("about.description")}</p>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            3-Year Study Plan
          </h2>
          <div className="space-y-6 text-sm">
            {phases.map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <h3 className={`font-semibold ${phaseColors[i]} mb-2`}>{phase.title}</h3>
                <ul className="space-y-1.5">
                  {phase.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-text-secondary">
                      <span className="w-1 h-1 rounded-full bg-text-muted mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-info" />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="px-3.5 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/15"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <p className="text-sm text-text-secondary flex items-center gap-1.5">
            Built with <Heart size={14} className="text-accent" fill="currentColor" /> and determination.
          </p>
          <p className="text-sm text-text-muted mt-1">
            All data stays on your device — no backend, no tracking, fully offline.
          </p>
          <p className="text-xs text-text-muted mt-3 pt-3 border-t border-border">
            Made by Luck1y — Uzbekistan, 2026
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
