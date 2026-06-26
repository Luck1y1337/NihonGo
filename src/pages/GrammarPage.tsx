import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, X } from "lucide-react";
import { Card } from "../components/Card";
import Markdown from "react-markdown";
import { grammarLessons, type GrammarLesson } from "../data/grammarLessons";
import { useUserStore } from "../store/useUserStore";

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
          <motion.div key="lesson" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button
              onClick={() => { setSelected(null); setQuizActive(false); }}
              className="text-sm text-accent hover:underline mb-4 block"
            >
              ← {t("common.back")}
            </button>

            {quizActive ? (
              <Card>
                {quizIdx < selected.quiz.length ? (
                  <div className="space-y-4">
                    <p className="text-sm text-text-muted">
                      {t("quiz.question", { current: quizIdx + 1, total: selected.quiz.length })}
                    </p>
                    <p className="font-medium text-lg">{selected.quiz[quizIdx].question}</p>
                    <div className="space-y-2">
                      {selected.quiz[quizIdx].options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleAnswer(i)}
                          className={`w-full text-left p-3 rounded-xl transition-colors border ${
                            quizAnswer === null
                              ? "border-border hover:bg-bg-card-hover"
                              : i === selected.quiz[quizIdx].correct
                                ? "border-green-500 bg-green-500/10"
                                : i === quizAnswer
                                  ? "border-red-500 bg-red-500/10"
                                  : "border-border opacity-50"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {quizAnswer !== null && i === selected.quiz[quizIdx].correct && <Check size={16} className="text-green-500" />}
                            {quizAnswer !== null && i === quizAnswer && i !== selected.quiz[quizIdx].correct && <X size={16} className="text-red-500" />}
                            <span className="text-sm">{opt}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    {quizAnswer !== null && (
                      <button
                        onClick={handleNext}
                        className="px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium"
                      >
                        {quizIdx + 1 < selected.quiz.length ? t("common.next") : "Finish"}
                      </button>
                    )}
                  </div>
                ) : null}
              </Card>
            ) : (
              <>
                {!quizActive && quizScore > 0 && (
                  <Card className="mb-4 text-center">
                    <p className="text-lg font-bold">Quiz Complete!</p>
                    <p className="text-text-secondary">
                      {quizScore} / {selected.quiz.length} correct
                    </p>
                  </Card>
                )}
                <Card>
                  <div className={`prose prose-sm max-w-none ${isDark ? "prose-invert" : ""}`}>
                    <Markdown>{selected.content}</Markdown>
                  </div>
                </Card>
                <button
                  onClick={handleStartQuiz}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-accent text-white font-medium text-sm"
                >
                  Take Quiz ({selected.quiz.length} questions)
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-2">
              {grammarLessons.map((lesson, i) => (
                <Card
                  key={lesson.id}
                  onClick={() => setSelected(lesson)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-accent/10 text-accent text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-sm">{lesson.title}</p>
                      <p className="text-xs text-text-muted">{lesson.jlpt}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-text-muted" />
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
