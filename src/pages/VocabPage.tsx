import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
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
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            !selectedTopic ? "bg-accent text-white" : "bg-bg-card text-text-secondary hover:bg-bg-card-hover"
          }`}
        >
          All ({allVocab.length})
        </button>
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
              selectedTopic === topic
                ? "bg-accent text-white"
                : "bg-bg-card text-text-secondary hover:bg-bg-card-hover"
            }`}
          >
            {topicLabels[topic] ?? topic} ({allVocab.filter((w) => w.topic === topic).length})
          </button>
        ))}
      </div>

      {selectedTopic && (
        <button
          onClick={() => handleStudyDeck(selectedTopic)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            addedDecks.has(selectedTopic)
              ? "bg-green-500/20 text-green-400"
              : "bg-accent text-white hover:bg-accent-light"
          }`}
        >
          <BookOpen size={16} />
          {addedDecks.has(selectedTopic) ? "Added to SRS" : t("vocab.studyDeck")}
        </button>
      )}

      <div className="space-y-2">
        {filtered.map((word, i) => (
          <Card key={`${word.kana}-${i}`} className="flex items-center gap-4">
            <div className="text-2xl font-jp w-20 shrink-0 text-center">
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
        ))}
      </div>
    </motion.div>
  );
}
