import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { BookOpen, Check } from "lucide-react";
import { Card } from "../components/Card";
import { useSrsStore } from "../store/useSrsStore";
import { useUserStore } from "../store/useUserStore";
import vocabN5 from "../data/vocab/n5.json";

type VocabWord = {
  kanji: string;
  kana: string;
  romaji: string;
  meaning: { en: string; ru: string };
  jlpt: string;
  topic: string;
  example?: { jp: string; en: string };
};

const allVocab = vocabN5 as VocabWord[];
const topics = [...new Set(allVocab.map((w) => w.topic))];

const topicLabels: Record<string, string> = {
  greetings: "Greetings",
  school: "School & Study",
  food: "Food & Drinks",
  daily_life: "Daily Life",
  family: "Family",
  time: "Time & Seasons",
  numbers: "Numbers",
  tech: "Tech & IT",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export function VocabPage() {
  const { t } = useTranslation();
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const { addCards } = useSrsStore();
  const lang = useUserStore((s) => s.language);
  const [addedDecks, setAddedDecks] = useState<Set<string>>(new Set());

  const filtered = selectedTopic
    ? allVocab.filter((w) => w.topic === selectedTopic)
    : allVocab;

  const handleStudyDeck = async (topic: string) => {
    const words = allVocab.filter((w) => w.topic === topic);
    await addCards(
      words.map((w) => ({
        front: w.kana,
        back: w.meaning.en,
        type: "vocab" as const,
      }))
    );
    setAddedDecks((prev) => new Set(prev).add(topic));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">{t("vocab.title")}</h1>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedTopic(null)}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 btn-press ${
            !selectedTopic
              ? "bg-accent text-white glow-accent-sm"
              : "glass text-text-secondary hover:text-text-primary"
          }`}
        >
          All ({allVocab.length})
        </button>
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 btn-press ${
              selectedTopic === topic
                ? "bg-accent text-white glow-accent-sm"
                : "glass text-text-secondary hover:text-text-primary"
            }`}
          >
            {topicLabels[topic] ?? topic} ({allVocab.filter((w) => w.topic === topic).length})
          </button>
        ))}
      </div>

      {selectedTopic && (
        <motion.button
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => handleStudyDeck(selectedTopic)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all btn-press ${
            addedDecks.has(selectedTopic)
              ? "bg-green-500/15 text-green-400"
              : "bg-accent text-white hover:bg-accent-light glow-accent-sm"
          }`}
        >
          {addedDecks.has(selectedTopic) ? <Check size={16} /> : <BookOpen size={16} />}
          {addedDecks.has(selectedTopic) ? "Added to SRS" : t("vocab.studyDeck")}
        </motion.button>
      )}

      <motion.div
        key={selectedTopic ?? "all"}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-2"
      >
        {filtered.map((word, i) => (
          <motion.div key={`${word.kana}-${i}`} variants={itemVariants}>
            <Card className="flex items-center gap-4">
              <div className="text-2xl font-jp w-20 shrink-0 text-center text-gradient font-medium">
                {word.kanji || word.kana}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  {word.kanji && <span className="text-sm font-jp text-text-secondary">{word.kana}</span>}
                  <span className="text-xs text-text-muted">{word.romaji}</span>
                </div>
                <p className="text-sm mt-0.5">
                  {lang === "ru" ? word.meaning.ru : word.meaning.en}
                </p>
                {word.example && (
                  <p className="text-xs text-text-muted mt-1 font-jp">
                    {word.example.jp}
                  </p>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
