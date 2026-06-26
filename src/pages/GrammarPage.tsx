import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, X, ArrowLeft } from "lucide-react";
import { Card } from "../components/Card";
import Markdown from "react-markdown";
import { grammarLessons, type GrammarLesson } from "../data/grammarLessons";
import { useUserStore } from "../store/useUserStore";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export function GrammarPage() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<GrammarLesson | null>(null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const isDark = useUserStore((s) => s.theme) === "dark";
  const { addXp, logStudyTime } = useUserStore();

  const handleStartQuiz = () => {
    setQuizActive(true);
    setQuizIdx(0);
    setQuizAnswer(null);
    setQuizScore(0);
  };

  const handleAnswer = (idx: number) => {
    if (quizAnswer !== null || !selected) return;
    setQuizAnswer(idx);
    if (idx === selected.quiz[quizIdx].correct) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (!selected) return;
    if (quizIdx + 1 < selected.quiz.length) {
      setQuizIdx(quizIdx + 1);
      setQuizAnswer(null);
    } else {
      addXp(quizScore * 5 + 15);
      logStudyTime(5);
      setQuizActive(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("grammar.title")}</h1>

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.div
            key="lesson"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => { setSelected(null); setQuizActive(false); }}
              className="flex items-center gap-1.5 text-sm text-accent hover:underline mb-4 btn-press"
            >
              <ArrowLeft size={14} /> {t("common.back")}
            </button>

            {quizActive ? (
              <Card>
                {quizIdx < selected.quiz.length ? (
                  <motion.div
                    key={quizIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <p className="text-xs text-text-muted">
                      {t("quiz.question", { current: quizIdx + 1, total: selected.quiz.length })}
                    </p>
                    <p className="font-medium text-lg">{selected.quiz[quizIdx].question}</p>
                    <div className="space-y-2">
                      {selected.quiz[quizIdx].options.map((opt, i) => (
                        <motion.button
                          key={i}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAnswer(i)}
                          className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 border btn-press ${
                            quizAnswer === null
                              ? "glass hover:bg-white/6"
                              : i === selected.quiz[quizIdx].correct
                                ? "border-green-500/50 bg-green-500/10"
                                : i === quizAnswer
                                  ? "border-red-500/50 bg-red-500/10"
                                  : "glass opacity-40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {quizAnswer !== null && i === selected.quiz[quizIdx].correct && <Check size={16} className="text-green-400" />}
                            {quizAnswer !== null && i === quizAnswer && i !== selected.quiz[quizIdx].correct && <X size={16} className="text-red-400" />}
                            <span className="text-sm">{opt}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                    {quizAnswer !== null && (
                      <motion.button
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={handleNext}
                        className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors"
                      >
                        {quizIdx + 1 < selected.quiz.length ? t("common.next") : "Finish"}
                      </motion.button>
                    )}
                  </motion.div>
                ) : null}
              </Card>
            ) : (
              <>
                {!quizActive && quizScore > 0 && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                    <Card className="mb-4 text-center" glow>
                      <p className="text-lg font-bold">Quiz Complete!</p>
                      <p className="text-text-secondary">
                        {quizScore} / {selected.quiz.length} correct
                      </p>
                    </Card>
                  </motion.div>
                )}
                <Card>
                  <div className={`prose prose-sm max-w-none ${isDark ? "prose-invert" : ""}`}>
                    <Markdown>{selected.content}</Markdown>
                  </div>
                </Card>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStartQuiz}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-accent text-white font-medium text-sm btn-press hover:bg-accent-light transition-colors glow-accent-sm"
                >
                  Take Quiz ({selected.quiz.length} questions)
                </motion.button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
          >
            <div className="space-y-2">
              {grammarLessons.map((lesson, i) => (
                <motion.div key={lesson.id} variants={itemVariants}>
                  <Card
                    onClick={() => setSelected(lesson)}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-accent/10 text-accent text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-sm group-hover:text-accent transition-colors">{lesson.title}</p>
                        <p className="text-xs text-text-muted">{lesson.jlpt}</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
