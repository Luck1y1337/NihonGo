import { useState, useCallback, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Check, X } from "lucide-react";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { hiragana, katakana, type KanaChar } from "../data/kana";
import { useUserStore } from "../store/useUserStore";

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
      <h3 className="text-sm font-medium text-text-muted mb-2">{label}</h3>
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5">
        {chars.map((k) => (
          <button
            key={k.char}
            onClick={() => {
              setSelected(k);
              speak(k.char);
            }}
            className={`aspect-square flex flex-col items-center justify-center rounded-xl text-lg font-jp transition-all hover:scale-105 ${
              isMastered(k.char)
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-bg-card hover:bg-bg-card-hover border border-border"
            }`}
          >
            <span className="text-base md:text-lg">{k.char}</span>
            <span className="text-[9px] text-text-muted">{k.romaji}</span>
          </button>
        ))}
      </div>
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
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              tab === type ? "bg-accent text-white" : "bg-bg-card text-text-secondary hover:bg-bg-card-hover"
            }`}
          >
            {t(`kana.${type}`)}
          </button>
        ))}
        <button
          onClick={() => setQuizMode(!quizMode)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ml-auto ${
            quizMode ? "bg-accent text-white" : "bg-bg-card text-text-secondary hover:bg-bg-card-hover"
          }`}
        >
          {t("kana.quiz")}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {quizMode ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="text-center py-12">
              {quizKana && (
                <>
                  <p className="text-6xl font-jp mb-6">{quizKana.char}</p>
                  <p className="text-sm text-text-muted mb-4">{t("kana.typeRomaji")}</p>
                  <div className="flex items-center justify-center gap-3">
                    <input
                      ref={inputRef}
                      value={quizInput}
                      onChange={(e) => setQuizInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
                      className="w-32 px-4 py-2 rounded-xl bg-bg-primary border border-border text-center text-lg focus:outline-none focus:border-accent"
                      autoComplete="off"
                    />
                    <button
                      onClick={checkAnswer}
                      className="px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium"
                    >
                      Check
                    </button>
                  </div>
                  {quizResult && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`mt-4 flex items-center justify-center gap-2 text-lg font-medium ${
                        quizResult === "correct" ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {quizResult === "correct" ? <Check /> : <X />}
                      {quizResult === "correct" ? t("kana.correct") : `${t("kana.incorrect")} → ${quizKana.romaji}`}
                    </motion.div>
                  )}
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
            <p className="text-6xl font-jp">{selected.char}</p>
            <p className="text-xl font-medium">{selected.romaji}</p>
            <button
              onClick={() => speak(selected.char)}
              className="mx-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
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
