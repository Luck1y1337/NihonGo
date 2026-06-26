import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { Modal } from "../components/Modal";
import { useSrsStore } from "../store/useSrsStore";
import n5Data from "../data/kanji/n5.json";
import n4Data from "../data/kanji/n4.json";
import n3Data from "../data/kanji/n3.json";
import n2Data from "../data/kanji/n2.json";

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.01 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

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

      <div className="flex gap-2 overflow-x-auto pb-1">
        {levels.map((l) => (
          <button
            key={l.key}
            onClick={() => setLevel(l.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap btn-press ${
              level === l.key
                ? "bg-accent text-white glow-accent-sm"
                : "glass text-text-secondary hover:text-text-primary"
            }`}
          >
            {l.key} ({l.data.length})
          </button>
        ))}
      </div>

      <motion.div
        key={level}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2"
      >
        {currentData.map((k) => (
          <motion.button
            key={k.char}
            variants={itemVariants}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(k)}
            className={`aspect-square flex flex-col items-center justify-center rounded-xl text-2xl font-jp transition-all duration-200 ${
              addedCards.has(k.char)
                ? "bg-accent/10 border border-accent/20 glow-accent-sm"
                : "glass hover:bg-white/8"
            }`}
          >
            {k.char}
            <span className="text-[9px] text-text-muted mt-0.5 truncate max-w-full px-1">
              {k.meaning.split(";")[0].split(",")[0]}
            </span>
          </motion.button>
        ))}
      </motion.div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.char}>
        {selected && (
          <div className="space-y-4">
            <p className="text-6xl font-jp text-center text-gradient">{selected.char}</p>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-white/3">
                <span className="text-text-muted text-xs">{t("kanji.onyomi")}</span>
                <p className="font-jp font-medium mt-0.5">{selected.onyomi || "—"}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/3">
                <span className="text-text-muted text-xs">{t("kanji.kunyomi")}</span>
                <p className="font-jp font-medium mt-0.5">{selected.kunyomi || "—"}</p>
              </div>
            </div>

            <div>
              <span className="text-text-muted text-xs">{t("kanji.meaning")}</span>
              <p className="font-medium mt-0.5">{selected.meaning}</p>
            </div>

            {selected.examples.length > 0 && (
              <div>
                <span className="text-text-muted text-xs">{t("kanji.examples")}</span>
                <div className="space-y-1.5 mt-1">
                  {selected.examples.map((ex, i) => (
                    <p key={i} className="text-sm p-2 rounded-lg bg-white/2">
                      <span className="font-jp font-medium">{ex.word}</span>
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
              className={`w-full py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all btn-press ${
                addedCards.has(selected.char)
                  ? "bg-green-500/15 text-green-400 cursor-default"
                  : "bg-accent text-white hover:bg-accent-light glow-accent-sm"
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
