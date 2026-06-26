import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card } from "../components/Card";
import { SakuraPetal } from "../components/SakuraPetal";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("about.title")}</h1>

      <Card className="relative overflow-hidden">
        <SakuraPetal className="absolute -top-8 -right-8 w-40 h-40 text-accent rotate-12" />
        <div className="relative z-10 space-y-4">
          <p className="text-4xl font-jp font-bold text-accent">日本Go</p>
          <p className="text-text-secondary max-w-lg">{t("about.description")}</p>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-4">3-Year Study Plan</h2>
        <div className="space-y-6 text-sm">
          <div>
            <h3 className="font-semibold text-green-400 mb-1">Phase 1 — Foundations (Months 1–3)</h3>
            <ul className="list-disc list-inside text-text-secondary space-y-1">
              <li>Master all Hiragana and Katakana</li>
              <li>Learn basic greetings and self-introduction</li>
              <li>Build first 100 vocabulary words</li>
              <li>Understand basic sentence structure</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-blue-400 mb-1">Phase 2 — JLPT N5 (Months 4–9)</h3>
            <ul className="list-disc list-inside text-text-secondary space-y-1">
              <li>Learn ~100 kanji and ~800 vocabulary words</li>
              <li>Master basic grammar (particles, て-form, adjectives)</li>
              <li>Start reading simple sentences and dialogs</li>
              <li>Pass JLPT N5 level mock tests</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-yellow-400 mb-1">Phase 3 — JLPT N4 (Months 10–18)</h3>
            <ul className="list-disc list-inside text-text-secondary space-y-1">
              <li>Expand to ~300 kanji and ~1,500 vocabulary</li>
              <li>Learn intermediate grammar and verb conjugations</li>
              <li>Read simple articles and manga</li>
              <li>Begin conversation practice</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-red-400 mb-1">Phase 4 — N3 → N2 (Months 19–36)</h3>
            <ul className="list-disc list-inside text-text-secondary space-y-1">
              <li>Master ~1,000 kanji and ~6,000 vocabulary</li>
              <li>Complete N3 and N2 grammar</li>
              <li>Prepare for EJU (Examination for Japanese University)</li>
              <li>Master CS/IT vocabulary in Japanese</li>
              <li>Practice university application essays and interviews</li>
              <li>Apply to Japanese universities for CS/IT programs</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Dexie.js", "Framer Motion", "Recharts", "i18next"].map((tech) => (
            <span key={tech} className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
              {tech}
            </span>
          ))}
        </div>
      </Card>

      <Card>
        <p className="text-sm text-text-muted">
          Built with determination and purpose. All data stays on your device — no backend, no tracking, fully offline.
        </p>
        <p className="text-xs text-text-muted mt-2">
          Made by Luck1y — Uzbekistan, 2026
        </p>
      </Card>
    </motion.div>
  );
}
