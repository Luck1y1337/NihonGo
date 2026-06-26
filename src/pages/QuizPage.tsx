import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Timer, Zap, Trophy } from "lucide-react";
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
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="text-center py-8" glow>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12 }}
              >
                <Trophy size={40} className="mx-auto text-yellow-400 mb-3" />
              </motion.div>
              <p className="text-3xl font-bold mb-4 text-gradient">
                {score}/{questions.length}
              </p>
              <div className="grid grid-cols-3 gap-4 text-sm max-w-sm mx-auto">
                <div className="p-3 rounded-xl bg-white/5">
                  <p className="text-text-muted text-xs">{t("quiz.accuracy")}</p>
                  <p className="text-lg font-bold mt-0.5">{accuracy}%</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <p className="text-text-muted text-xs">{t("quiz.timeTaken")}</p>
                  <p className="text-lg font-bold flex items-center justify-center gap-1 mt-0.5">
                    <Timer size={14} /> {timeTaken}s
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <p className="text-text-muted text-xs">{t("quiz.xpEarned")}</p>
                  <p className="text-lg font-bold flex items-center justify-center gap-1 text-yellow-400 mt-0.5">
                    <Zap size={14} /> +{score * XP_REWARDS.quizCorrect + XP_REWARDS.quizComplete}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        <Card>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Quiz Mode
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
            {modes.map((m) => (
              <motion.button
                key={m.key}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode(m.key)}
                className={`p-3.5 rounded-xl text-sm text-left transition-all duration-200 btn-press ${
                  mode === m.key
                    ? "bg-accent/10 text-accent border border-accent/30 glow-accent-sm"
                    : "glass hover:bg-white/5"
                }`}
              >
                {t(m.label)}
              </motion.button>
            ))}
          </div>

          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-info" />
            Questions
          </h3>
          <div className="flex gap-2 mb-6">
            {sessionLengths.map((n) => (
              <button
                key={n}
                onClick={() => setSessionLength(n)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 btn-press ${
                  sessionLength === n
                    ? "bg-accent text-white glow-accent-sm"
                    : "glass text-text-secondary"
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStart}
            className="w-full py-3.5 rounded-xl bg-accent text-white font-semibold transition-all glow-accent-sm hover:bg-accent-light"
          >
            {isFinished ? t("quiz.tryAgain") : t("quiz.start")}
          </motion.button>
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
        <span className="text-sm text-text-muted px-3 py-1 rounded-lg glass">
          {t("quiz.question", { current: currentIdx + 1, total: questions.length })}
        </span>
      </div>

      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-linear-to-r from-accent to-accent-light rounded-full shimmer"
          animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="text-center py-8">
            <motion.p
              key={`prompt-${currentIdx}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl md:text-5xl font-jp mb-8 text-gradient"
            >
              {currentQ.prompt}
            </motion.p>

            {currentQ.isTyping ? (
              <div className="flex items-center justify-center gap-3">
                <input
                  ref={inputRef}
                  value={typingInput}
                  onChange={(e) => setTypingInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (answer === null ? handleTypingSubmit() : handleNext())}
                  disabled={answer !== null}
                  className="w-40 px-4 py-2.5 rounded-xl glass text-center text-lg disabled:opacity-50"
                  autoComplete="off"
                />
                {answer === null ? (
                  <button onClick={handleTypingSubmit} className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors">
                    Check
                  </button>
                ) : (
                  <button onClick={handleNext} className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors">
                    {t("common.next")}
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                {currentQ.options?.map((opt) => (
                  <motion.button
                    key={opt}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAnswer(opt)}
                    className={`p-3.5 rounded-xl text-sm transition-all duration-200 btn-press ${
                      answer === null
                        ? "glass hover:bg-white/8"
                        : opt.toLowerCase() === currentQ.answer.toLowerCase()
                          ? "border border-green-500/50 bg-green-500/10"
                          : opt === answer
                            ? "border border-red-500/50 bg-red-500/10"
                            : "glass opacity-40"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {answer !== null && opt.toLowerCase() === currentQ.answer.toLowerCase() && <Check size={14} className="text-green-400" />}
                      {answer !== null && opt === answer && opt.toLowerCase() !== currentQ.answer.toLowerCase() && <X size={14} className="text-red-400" />}
                      <span className="font-jp">{opt}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {answer !== null && !currentQ.isTyping && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNext}
                className="mt-6 px-6 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold btn-press hover:bg-accent-light transition-colors glow-accent-sm"
              >
                {currentIdx + 1 < questions.length ? t("common.next") : "Finish"}
              </motion.button>
            )}

            {answer !== null && currentQ.isTyping && (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-4 font-semibold ${
                  typingInput.trim().toLowerCase() === currentQ.answer.toLowerCase() ? "text-green-400" : "text-red-400"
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
