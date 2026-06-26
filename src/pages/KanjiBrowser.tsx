import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { Modal } from "../components/Modal";
import { useSrsStore } from "../store/useSrsStore";
import n5Data from "../data/kanji/n5.json";
import n4Data from "../data/kanji/n4.json";
import n3Data from "../data/kanji/n3.json";
import n2Data from "../data/kanji/n2.json";
import { useEffect } from "react";

type Kanji = {
  char: string;
  onyomi: string;
  kunyomi: string;
  meaning: string;
  jlpt: string;
  examples: Array<{ word: string; reading: string; meaning: string }>;
};

const levels = [
  { key: "N5", data: n5Data as Kanji[] },
  { key: "N4", data: n4Data as Kanji[] },
  { key: "N3", data: n3Data as Kanji[] },
  { key: "N2", data: n2Data as Kanji[] },
];

export function KanjiBrowser() {
  const { t } = useTranslation();
  const [level, setLevel] = useState("N5");
  const [selected, setSelected] = useState<Kanji | null>(null);
  const [addedCards, setAddedCards] = useState<Set<string>>(new Set());
  const { addCard, hasCard } = useSrsStore();

  const currentData = levels.find((l) => l.key === level)?.data ?? [];

  useEffect(() => {
    const checkCards = async () => {
      const added = new Set<string>();
      for (const k of currentData) {
        const exists = await hasCard(`kanji-${k.char}`);
        if (exists) added.add(k.char);
      }
      setAddedCards(added);
    };
    checkCards();
  }, [level, currentData, hasCard]);

  const handleAddToSrs = async (kanji: Kanji) => {
    await addCard(kanji.char, kanji.meaning, "kanji");
    setAddedCards((prev) => new Set(prev).add(kanji.char));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("kanji.title")}</h1>

      <div className="flex gap-2">
        {levels.map((l) => (
          <button
            key={l.key}
            onClick={() => setLevel(l.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              level === l.key ? "bg-accent text-white" : "bg-bg-card text-text-secondary hover:bg-bg-card-hover"
            }`}
          >
            {l.key} ({l.data.length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {currentData.map((k) => (
          <button
            key={k.char}
            onClick={() => setSelected(k)}
            className={`aspect-square flex flex-col items-center justify-center rounded-xl text-2xl font-jp transition-all hover:scale-105 border ${
              addedCards.has(k.char)
                ? "bg-accent/10 border-accent/30"
                : "bg-bg-card border-border hover:bg-bg-card-hover"
            }`}
          >
            {k.char}
            <span className="text-[9px] text-text-muted mt-0.5 truncate max-w-full px-1">
              {k.meaning.split(";")[0].split(",")[0]}
            </span>
          </button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.char}>
        {selected && (
          <div className="space-y-4">
            <p className="text-6xl font-jp text-center">{selected.char}</p>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-text-muted">{t("kanji.onyomi")}:</span>
                <p className="font-jp">{selected.onyomi || "—"}</p>
              </div>
              <div>
                <span className="text-text-muted">{t("kanji.kunyomi")}:</span>
                <p className="font-jp">{selected.kunyomi || "—"}</p>
              </div>
            </div>

            <div>
              <span className="text-text-muted text-sm">{t("kanji.meaning")}:</span>
              <p className="font-medium">{selected.meaning}</p>
            </div>

            {selected.examples.length > 0 && (
              <div>
                <span className="text-text-muted text-sm">{t("kanji.examples")}:</span>
                <div className="space-y-1 mt-1">
                  {selected.examples.map((ex, i) => (
                    <p key={i} className="text-sm">
                      <span className="font-jp">{ex.word}</span>
                      <span className="text-text-muted"> ({ex.reading})</span>
                      <span> — {ex.meaning}</span>
                    </p>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => handleAddToSrs(selected)}
              disabled={addedCards.has(selected.char)}
              className={`w-full py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
                addedCards.has(selected.char)
                  ? "bg-green-500/20 text-green-400 cursor-default"
                  : "bg-accent text-white hover:bg-accent-light"
              }`}
            >
              {addedCards.has(selected.char) ? (
                <><Check size={16} /> Added to SRS</>
              ) : (
                <><Plus size={16} /> {t("kanji.addToSrs")}</>
              )}
            </button>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
