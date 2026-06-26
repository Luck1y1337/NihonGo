import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Timer, Zap } from "lucide-react";
import { Card } from "../components/Card";
import { useUserStore } from "../store/useUserStore";
import { hiragana, katakana } from "../data/kana";
import vocabN5 from "../data/vocab/n5.json";
import n5Kanji from "../data/kanji/n5.json";
import { XP_REWARDS } from "../lib/xp";

type QuizMode = "kanaRecognition" | "kanaTyping" | "vocabEnJp" | "vocabJpEn" | "kanjiMeaning";

type Question = {
  prompt: string;
  answer: string;
  options?: string[];
  isTyping?: boolean;
};

function generateQuestions(mode: QuizMode, count: number): Question[] {
  const questions: Question[] = [];
  const allKana = [...hiragana.filter((k) => k.group === "gojuon"), ...katakana.filter((k) => k.group === "gojuon")];
  const vocab = vocabN5 as Array<{ kanji: string; kana: string; romaji: string; meaning: { en: string } }>;
  const kanji = n5Kanji as Array<{ char: string; meaning: string; onyomi: string }>;

  for (let i = 0; i < count; i++) {
    if (mode === "kanaRecognition") {
      const pool = i % 2 === 0 ? hiragana.filter((k) => k.group === "gojuon") : katakana.filter((k) => k.group === "gojuon");
      const correct = pool[Math.floor(Math.random() * pool.length)];
      const others = pool.filter((k) => k.romaji !== correct.romaji).sort(() => Math.random() - 0.5).slice(0, 3);
      questions.push({
        prompt: correct.char,
        answer: correct.romaji,
        options: [correct.romaji, ...others.map((o) => o.romaji)].sort(() => Math.random() - 0.5),
      });
    } else if (mode === "kanaTyping") {
      const k = allKana[Math.floor(Math.random() * allKana.length)];
      questions.push({ prompt: k.char, answer: k.romaji, isTyping: true });
    } else if (mode === "vocabEnJp") {
      const word = vocab[Math.floor(Math.random() * vocab.length)];
      const others = vocab.filter((w) => w.kana !== word.kana).sort(() => Math.random() - 0.5).slice(0, 3);
      questions.push({
        prompt: word.meaning.en,
        answer: word.kana,
        options: [word.kana, ...others.map((o) => o.kana)].sort(() => Math.random() - 0.5),
      });
    } else if (mode === "vocabJpEn") {
      const word = vocab[Math.floor(Math.random() * vocab.length)];
      const others = vocab.filter((w) => w.meaning.en !== word.meaning.en).sort(() => Math.random() - 0.5).slice(0, 3);
      questions.push({
        prompt: word.kanji || word.kana,
        answer: word.meaning.en,
        options: [word.meaning.en, ...others.map((o) => o.meaning.en)].sort(() => Math.random() - 0.5),
      });
    } else {
      const k = kanji[Math.floor(Math.random() * kanji.length)];
      const others = kanji.filter((x) => x.meaning !== k.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
      questions.push({
        prompt: k.char,
        answer: k.meaning,
        options: [k.meaning, ...others.map((o) => o.meaning)].sort(() => Math.random() - 0.5),
      });
    }
  }
  return questions;
}

const modes: Array<{ key: QuizMode; label: string }> = [
  { key: "kanaRecognition", label: "quiz.modes.kanaRecognition" },
  { key: "kanaTyping", label: "quiz.modes.kanaTyping" },
  { key: "vocabEnJp", label: "quiz.modes.vocabEnJp" },
  { key: "vocabJpEn", label: "quiz.modes.vocabJpEn" },
  { key: "kanjiMeaning", label: "quiz.modes.kanjiMeaning" },
];

const sessionLengths = [10, 20, 50];

export function QuizPage() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<QuizMode>("kanaRecognition");
  const [sessionLength, setSessionLength] = useState(10);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [typingInput, setTypingInput] = useState("");
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [started, setStarted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addXp, logStudyTime } = useUserStore();

  const handleStart = () => {
    const qs = generateQuestions(mode, sessionLength);
    setQuestions(qs);
    setCurrentIdx(0);
    setScore(0);
    setAnswer(null);
    setTypingInput("");
    setStartTime(Date.now());
    setEndTime(0);
    setStarted(true);
  };

  useEffect(() => {
    if (started && questions[currentIdx]?.isTyping) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [currentIdx, started, questions]);

  const handleAnswer = (ans: string) => {
    if (answer !== null) return;
    setAnswer(ans);
    if (ans.toLowerCase() === questions[currentIdx].answer.toLowerCase()) {
      setScore((s) => s + 1);
    }
  };

  const handleTypingSubmit = () => {
    handleAnswer(typingInput.trim());
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
      setAnswer(null);
      setTypingInput("");
    } else {
      setEndTime(Date.now());
      const earnedXp = score * XP_REWARDS.quizCorrect + XP_REWARDS.quizComplete;
      addXp(earnedXp);
      logStudyTime(Math.round((Date.now() - startTime) / 60000));
    }
  };

  const isFinished = started && endTime > 0;
  const currentQ = questions[currentIdx];
  const timeTaken = isFinished ? Math.round((endTime - startTime) / 1000) : 0;
  const accuracy = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  if (!started || isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <h1 className="text-2xl md:text-3xl font-bold">{t("quiz.title")}</h1>

        {isFinished && (
          <Card className="text-center py-8">
            <p className="text-2xl font-bold mb-4">
              {score}/{questions.length}
            </p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-text-muted">{t("quiz.accuracy")}</p>
                <p className="text-lg font-bold">{accuracy}%</p>
              </div>
              <div>
                <p className="text-text-muted">{t("quiz.timeTaken")}</p>
                <p className="text-lg font-bold flex items-center justify-center gap-1">
                  <Timer size={14} /> {timeTaken}s
                </p>
              </div>
              <div>
                <p className="text-text-muted">{t("quiz.xpEarned")}</p>
                <p className="text-lg font-bold flex items-center justify-center gap-1 text-yellow-500">
                  <Zap size={14} /> +{score * XP_REWARDS.quizCorrect + XP_REWARDS.quizComplete}
                </p>
              </div>
            </div>
          </Card>
        )}

        <Card>
          <h3 className="font-semibold mb-4">Quiz Mode</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {modes.map((m) => (
              <button
                key={m.key}
                onClick={() => setMode(m.key)}
                className={`p-3 rounded-xl text-sm text-left transition-colors border ${
                  mode === m.key ? "border-accent bg-accent/10 text-accent" : "border-border hover:bg-bg-card-hover"
                }`}
              >
                {t(m.label)}
              </button>
            ))}
          </div>

          <h3 className="font-semibold mb-3">Questions</h3>
          <div className="flex gap-2 mb-6">
            {sessionLengths.map((n) => (
              <button
                key={n}
                onClick={() => setSessionLength(n)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  sessionLength === n ? "bg-accent text-white" : "bg-bg-card-hover text-text-secondary"
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="w-full py-3 rounded-xl bg-accent text-white font-medium"
          >
            {isFinished ? t("quiz.tryAgain") : t("quiz.start")}
          </button>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("quiz.title")}</h1>
        <span className="text-sm text-text-muted">
          {t("quiz.question", { current: currentIdx + 1, total: questions.length })}
        </span>
      </div>

      <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-accent rounded-full"
          animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card className="text-center py-8">
            <p className="text-4xl md:text-5xl font-jp mb-8">{currentQ.prompt}</p>

            {currentQ.isTyping ? (
              <div className="flex items-center justify-center gap-3">
                <input
                  ref={inputRef}
                  value={typingInput}
                  onChange={(e) => setTypingInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (answer === null ? handleTypingSubmit() : handleNext())}
                  disabled={answer !== null}
                  className="w-40 px-4 py-2 rounded-xl bg-bg-primary border border-border text-center text-lg focus:outline-none focus:border-accent disabled:opacity-50"
                  autoComplete="off"
                />
                {answer === null ? (
                  <button onClick={handleTypingSubmit} className="px-4 py-2 rounded-xl bg-accent text-white text-sm">
                    Check
                  </button>
                ) : (
                  <button onClick={handleNext} className="px-4 py-2 rounded-xl bg-accent text-white text-sm">
                    {t("common.next")}
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                {currentQ.options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    className={`p-3 rounded-xl text-sm transition-colors border ${
                      answer === null
                        ? "border-border hover:bg-bg-card-hover"
                        : opt.toLowerCase() === currentQ.answer.toLowerCase()
                          ? "border-green-500 bg-green-500/10"
                          : opt === answer
                            ? "border-red-500 bg-red-500/10"
                            : "border-border opacity-50"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {answer !== null && opt.toLowerCase() === currentQ.answer.toLowerCase() && <Check size={14} className="text-green-500" />}
                      {answer !== null && opt === answer && opt.toLowerCase() !== currentQ.answer.toLowerCase() && <X size={14} className="text-red-500" />}
                      <span className="font-jp">{opt}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {answer !== null && !currentQ.isTyping && (
              <button
                onClick={handleNext}
                className="mt-6 px-6 py-2 rounded-xl bg-accent text-white text-sm font-medium"
              >
                {currentIdx + 1 < questions.length ? t("common.next") : "Finish"}
              </button>
            )}

            {answer !== null && currentQ.isTyping && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`mt-4 font-medium ${
                  typingInput.trim().toLowerCase() === currentQ.answer.toLowerCase() ? "text-green-500" : "text-red-500"
                }`}
              >
                {typingInput.trim().toLowerCase() === currentQ.answer.toLowerCase()
                  ? "Correct!"
                  : `Incorrect → ${currentQ.answer}`}
              </motion.p>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
