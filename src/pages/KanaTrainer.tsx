import { useState, useCallback, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Check, X } from "lucide-react";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { hiragana, katakana, type KanaChar } from "../data/kana";
import { useUserStore } from "../store/useUserStore";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.02 } },
};

const charVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

export function KanaTrainer() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<"hiragana" | "katakana">("hiragana");
  const [selected, setSelected] = useState<KanaChar | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizKana, setQuizKana] = useState<KanaChar | null>(null);
  const [quizInput, setQuizInput] = useState("");
  const [quizResult, setQuizResult] = useState<"correct" | "incorrect" | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { kanaAccuracy, updateKanaAccuracy } = useUserStore();
  const { addXp, logStudyTime } = useUserStore();

  const chars = tab === "hiragana" ? hiragana : katakana;
  const gojuon = chars.filter((c) => c.group === "gojuon");
  const dakuten = chars.filter((c) => c.group === "dakuten");
  const handakuten = chars.filter((c) => c.group === "handakuten");
  const yoon = chars.filter((c) => c.group === "yoon");

  const speak = useCallback((text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }, []);

  const isMastered = (char: string) => {
    const acc = kanaAccuracy[char];
    if (!acc || acc.total < 10) return false;
    return acc.correct / acc.total >= 0.9;
  };

  const nextQuiz = useCallback(() => {
    const pool = tab === "hiragana" ? hiragana : katakana;
    const basicPool = pool.filter((c) => c.group === "gojuon" || c.group === "dakuten");
    const item = basicPool[Math.floor(Math.random() * basicPool.length)];
    setQuizKana(item);
    setQuizInput("");
    setQuizResult(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [tab]);

  const checkAnswer = () => {
    if (!quizKana || !quizInput.trim()) return;
    const correct = quizInput.trim().toLowerCase() === quizKana.romaji.toLowerCase();
    setQuizResult(correct ? "correct" : "incorrect");
    updateKanaAccuracy(quizKana.char, correct);
    if (correct) {
      addXp(3);
      logStudyTime(0.5);
    }
    setTimeout(nextQuiz, 1200);
  };

  useEffect(() => {
    if (quizMode) nextQuiz();
  }, [quizMode, nextQuiz]);

  const renderGrid = (chars: KanaChar[], label: string) => (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-text-muted mb-2 uppercase tracking-wider">{label}</h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5"
      >
        {chars.map((k) => (
          <motion.button
            key={k.char}
            variants={charVariants}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setSelected(k);
              speak(k.char);
            }}
            className={`aspect-square flex flex-col items-center justify-center rounded-xl font-jp transition-all duration-200 ${
              isMastered(k.char)
                ? "bg-green-500/15 text-green-400 border border-green-500/20 glow-accent-sm"
                : "glass hover:bg-white/8"
            }`}
            style={isMastered(k.char) ? { boxShadow: "0 0 10px rgba(34,197,94,0.1)" } : undefined}
          >
            <span className="text-base md:text-lg">{k.char}</span>
            <span className="text-[9px] text-text-muted">{k.romaji}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("kana.title")}</h1>

      <div className="flex gap-2">
        {(["hiragana", "katakana"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setTab(type)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 btn-press ${
              tab === type
                ? "bg-accent text-white glow-accent-sm"
                : "glass text-text-secondary hover:text-text-primary"
            }`}
          >
            {t(`kana.${type}`)}
          </button>
        ))}
        <button
          onClick={() => setQuizMode(!quizMode)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ml-auto btn-press ${
            quizMode
              ? "bg-accent text-white glow-accent-sm"
              : "glass text-text-secondary hover:text-text-primary"
          }`}
        >
          {t("kana.quiz")}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {quizMode ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="text-center py-12">
              {quizKana && (
                <>
                  <motion.p
                    key={quizKana.char}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-7xl font-jp mb-6 text-gradient"
                  >
                    {quizKana.char}
                  </motion.p>
                  <p className="text-sm text-text-muted mb-4">{t("kana.typeRomaji")}</p>
                  <div className="flex items-center justify-center gap-3">
                    <input
                      ref={inputRef}
                      value={quizInput}
                      onChange={(e) => setQuizInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
                      className="w-32 px-4 py-2.5 rounded-xl glass text-center text-lg focus:ring-2 focus:ring-accent/30"
                      autoComplete="off"
                    />
                    <button
                      onClick={checkAnswer}
                      className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors"
                    >
                      Check
                    </button>
                  </div>
                  <AnimatePresence>
                    {quizResult && (
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`mt-4 flex items-center justify-center gap-2 text-lg font-semibold ${
                          quizResult === "correct" ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {quizResult === "correct" ? <Check /> : <X />}
                        {quizResult === "correct" ? t("kana.correct") : `${t("kana.incorrect")} → ${quizKana.romaji}`}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {renderGrid(gojuon, "Gojūon (Basic)")}
            {renderGrid(dakuten, "Dakuten (Voiced)")}
            {renderGrid(handakuten, "Handakuten (P-sounds)")}
            {renderGrid(yoon, "Yōon (Combinations)")}
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.char}>
        {selected && (
          <div className="text-center space-y-4">
            <p className="text-6xl font-jp text-gradient">{selected.char}</p>
            <p className="text-xl font-medium">{selected.romaji}</p>
            <button
              onClick={() => speak(selected.char)}
              className="mx-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 text-accent hover:bg-accent/20 transition-all btn-press"
            >
              <Volume2 size={18} /> Listen
            </button>
            {selected.example && (
              <div className="text-sm text-text-secondary space-y-1">
                <p className="font-jp text-lg">{selected.example.word}</p>
                <p>{selected.example.reading} — {selected.example.meaning}</p>
              </div>
            )}
            {kanaAccuracy[selected.char] && (
              <p className="text-xs text-text-muted">
                {t("kana.accuracy")}: {Math.round((kanaAccuracy[selected.char].correct / kanaAccuracy[selected.char].total) * 100)}%
                ({kanaAccuracy[selected.char].correct}/{kanaAccuracy[selected.char].total})
              </p>
            )}
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
