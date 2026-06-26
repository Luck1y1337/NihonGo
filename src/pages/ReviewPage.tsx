import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Check, Sparkles } from "lucide-react";
import { Card } from "../components/Card";
import { useSrsStore } from "../store/useSrsStore";
import { useUserStore } from "../store/useUserStore";
import type { Rating } from "../lib/srs";
import { XP_REWARDS } from "../lib/xp";

const ratingButtons: Array<{ rating: Rating; label: string; color: string; hint: string }> = [
  { rating: "again", label: "review.again", color: "bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/20", hint: "1 min" },
  { rating: "hard", label: "review.hard", color: "bg-orange-500/15 text-orange-400 hover:bg-orange-500/25 border border-orange-500/20", hint: "10 min" },
  { rating: "good", label: "review.good", color: "bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 border border-blue-500/20", hint: "1 day" },
  { rating: "easy", label: "review.easy", color: "bg-green-500/15 text-green-400 hover:bg-green-500/25 border border-green-500/20", hint: "4 days" },
];

export function ReviewPage() {
  const { t } = useTranslation();
  const { dueCards, loadDueCards, reviewCard } = useSrsStore();
  const { addXp, logStudyTime } = useUserStore();
  const [showBack, setShowBack] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  useEffect(() => {
    loadDueCards();
  }, [loadDueCards]);

  const currentCard = dueCards[0];

  const handleRate = async (rating: Rating) => {
    if (!currentCard) return;
    await reviewCard(currentCard.id, rating);
    addXp(XP_REWARDS.reviewCard);
    logStudyTime(0.5);
    setReviewedCount((c) => c + 1);
    setShowBack(false);
  };

  if (!currentCard && reviewedCount === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <h1 className="text-2xl md:text-3xl font-bold">{t("review.title")}</h1>
        <Card className="text-center py-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
          >
            <Check size={48} className="mx-auto text-green-400 mb-4" />
          </motion.div>
          <p className="text-lg font-medium">{t("review.noCards")}</p>
          <p className="text-sm text-text-muted mt-2">
            Add cards from Kanji or Vocabulary pages to start reviewing.
          </p>
        </Card>
      </motion.div>
    );
  }

  if (!currentCard) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <h1 className="text-2xl md:text-3xl font-bold">{t("review.title")}</h1>
        <Card className="text-center py-16" glow>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12 }}
          >
            <Sparkles size={48} className="mx-auto text-yellow-400 mb-4" />
          </motion.div>
          <p className="text-lg font-bold">Session Complete!</p>
          <p className="text-sm text-text-muted mt-2">
            You reviewed {reviewedCount} cards. <span className="text-yellow-400 font-medium">+{reviewedCount * XP_REWARDS.reviewCard} XP</span>
          </p>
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
        <h1 className="text-2xl md:text-3xl font-bold">{t("review.title")}</h1>
        <span className="text-sm text-text-muted px-3 py-1 rounded-lg glass">
          {t("review.remaining", { count: dueCards.length })}
        </span>
      </div>

      <div className="flex justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard.id}
            initial={{ opacity: 0, rotateY: -10, scale: 0.95 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 10, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-md"
            style={{ perspective: 1000 }}
          >
            <Card
              className="min-h-75 flex flex-col items-center justify-center cursor-pointer gradient-border"
              onClick={() => !showBack && setShowBack(true)}
              glow={showBack}
            >
              <div className="text-center space-y-4">
                <span className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent font-medium capitalize">
                  {currentCard.type}
                </span>
                <motion.p
                  key={`front-${currentCard.id}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-4xl md:text-5xl font-jp text-gradient"
                >
                  {currentCard.front}
                </motion.p>

                <AnimatePresence>
                  {showBack ? (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="h-px bg-linear-to-r from-transparent via-border-accent to-transparent my-4 w-32 mx-auto" />
                      <p className="text-xl font-medium">{currentCard.back}</p>
                    </motion.div>
                  ) : (
                    <motion.p className="text-sm text-text-muted flex items-center gap-2 justify-center">
                      <RotateCcw size={14} className="animate-pulse" /> {t("review.showAnswer")}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </Card>

            <AnimatePresence>
              {showBack && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="grid grid-cols-4 gap-2 mt-4"
                >
                  {ratingButtons.map(({ rating, label, color, hint }, i) => (
                    <motion.button
                      key={rating}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRate(rating)}
                      className={`py-3 rounded-xl text-sm font-medium transition-all btn-press ${color}`}
                    >
                      <div>{t(label)}</div>
                      <div className="text-[10px] opacity-60 mt-0.5">{hint}</div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
