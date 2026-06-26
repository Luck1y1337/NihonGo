import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { useUserStore } from "../store/useUserStore";

type Milestone = { id: string; label: string };

const phases: Array<{
  key: string;
  titleKey: string;
  descKey: string;
  color: string;
  gradient: string;
  milestones: Milestone[];
}> = [
  {
    key: "phase1",
    titleKey: "roadmap.phase1",
    descKey: "roadmap.phase1Desc",
    color: "border-l-green-500",
    gradient: "from-green-500/10 to-transparent",
    milestones: [
      { id: "p1-hiragana", label: "Learn all Hiragana (46 basic characters)" },
      { id: "p1-katakana", label: "Learn all Katakana (46 basic characters)" },
      { id: "p1-dakuten", label: "Learn Dakuten & Handakuten" },
      { id: "p1-yoon", label: "Learn Yōon (combination characters)" },
      { id: "p1-greetings", label: "Master basic greetings" },
      { id: "p1-numbers", label: "Learn numbers 1–100" },
      { id: "p1-self-intro", label: "Write a self-introduction in Japanese" },
      { id: "p1-100words", label: "Learn 100 basic vocabulary words" },
    ],
  },
  {
    key: "phase2",
    titleKey: "roadmap.phase2",
    descKey: "roadmap.phase2Desc",
    color: "border-l-blue-500",
    gradient: "from-blue-500/10 to-transparent",
    milestones: [
      { id: "p2-kanji100", label: "Learn 100 N5 kanji" },
      { id: "p2-vocab800", label: "Build vocabulary to 800 words" },
      { id: "p2-grammar-desu", label: "Master です/ます form" },
      { id: "p2-grammar-particles", label: "Master particles (は/が/を/に/で/と/も/の)" },
      { id: "p2-grammar-te", label: "Learn て-form and progressive" },
      { id: "p2-grammar-past", label: "Learn past tense (た-form)" },
      { id: "p2-grammar-adj", label: "Learn い/な adjectives" },
      { id: "p2-grammar-counters", label: "Learn basic counters" },
      { id: "p2-listening", label: "Complete N5 listening practice" },
      { id: "p2-mock", label: "Pass an N5 mock test" },
    ],
  },
  {
    key: "phase3",
    titleKey: "roadmap.phase3",
    descKey: "roadmap.phase3Desc",
    color: "border-l-yellow-500",
    gradient: "from-yellow-500/10 to-transparent",
    milestones: [
      { id: "p3-kanji300", label: "Learn 300 kanji (N5 + N4)" },
      { id: "p3-vocab1500", label: "Build vocabulary to 1,500 words" },
      { id: "p3-grammar-potential", label: "Learn potential form" },
      { id: "p3-grammar-conditional", label: "Learn conditional forms (たら/ば/と)" },
      { id: "p3-grammar-passive", label: "Learn passive form" },
      { id: "p3-grammar-causative", label: "Learn causative form" },
      { id: "p3-grammar-keigo", label: "Introduction to keigo (polite language)" },
      { id: "p3-reading", label: "Read simple articles and manga" },
      { id: "p3-mock", label: "Pass an N4 mock test" },
    ],
  },
  {
    key: "phase4",
    titleKey: "roadmap.phase4",
    descKey: "roadmap.phase4Desc",
    color: "border-l-red-500",
    gradient: "from-red-500/10 to-transparent",
    milestones: [
      { id: "p4-kanji1000", label: "Learn 1,000 kanji (through N2)" },
      { id: "p4-vocab6000", label: "Build vocabulary to 6,000 words" },
      { id: "p4-grammar-n3", label: "Complete N3 grammar" },
      { id: "p4-grammar-n2", label: "Complete N2 grammar" },
      { id: "p4-essay", label: "Write university application essays" },
      { id: "p4-eju-prep", label: "EJU Japanese subject preparation" },
      { id: "p4-eju-science", label: "EJU Science/Math vocabulary in Japanese" },
      { id: "p4-cs-vocab", label: "Master CS/IT vocabulary in Japanese" },
      { id: "p4-interview", label: "Practice university interview in Japanese" },
      { id: "p4-n2-mock", label: "Pass an N2 mock test" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const phaseVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Roadmap() {
  const { t } = useTranslation();
  const { roadmapChecks, toggleRoadmapCheck } = useUserStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("roadmap.title")}</h1>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-linear-to-b from-green-500/30 via-blue-500/30 to-red-500/30 hidden md:block" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {phases.map((phase) => {
            const checked = phase.milestones.filter((m) => roadmapChecks[m.id]);
            const pct = (checked.length / phase.milestones.length) * 100;
            const isComplete = pct === 100;

            return (
              <motion.div key={phase.key} variants={phaseVariants}>
                <Card
                  className={`md:ml-12 border-l-4 ${phase.color} bg-linear-to-r ${phase.gradient}`}
                  glow={isComplete}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-lg font-bold">{t(phase.titleKey)}</h2>
                      <p className="text-sm text-text-secondary">{t(phase.descKey)}</p>
                    </div>
                    <span className={`text-sm font-bold px-2.5 py-1 rounded-lg ${
                      isComplete
                        ? "bg-green-500/15 text-green-400"
                        : "bg-accent/10 text-accent"
                    }`}>
                      {Math.round(pct)}%
                    </span>
                  </div>

                  <ProgressBar value={checked.length} max={phase.milestones.length} className="mb-4" size="sm" />

                  <div className="space-y-1">
                    {phase.milestones.map((m) => (
                      <motion.button
                        key={m.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleRoadmapCheck(m.id)}
                        className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-white/5 transition-all duration-200 group btn-press"
                      >
                        {roadmapChecks[m.id] ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", damping: 15 }}
                          >
                            <Check size={18} className="text-green-400 shrink-0" />
                          </motion.div>
                        ) : (
                          <Circle size={18} className="text-text-muted shrink-0 group-hover:text-text-secondary transition-colors" />
                        )}
                        <span
                          className={`text-sm transition-all duration-200 ${
                            roadmapChecks[m.id] ? "line-through text-text-muted" : "group-hover:text-text-primary"
                          }`}
                        >
                          {m.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
