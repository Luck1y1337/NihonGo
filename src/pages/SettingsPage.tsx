import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Download, Upload, Trash2, AlertTriangle } from "lucide-react";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { useUserStore } from "../store/useUserStore";
import { db } from "../db";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export function SettingsPage() {
  const { t, i18n } = useTranslation();
  const store = useUserStore();
  const [showReset, setShowReset] = useState(false);
  const [nameInput, setNameInput] = useState(store.name);
  const [goalInput, setGoalInput] = useState(store.dailyGoalMinutes);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSaveName = () => {
    store.setName(nameInput);
  };

  const handleSaveGoal = () => {
    store.setDailyGoal(goalInput);
  };

  const handleLanguageChange = (lang: "en" | "ru" | "uz") => {
    store.setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const handleExport = async () => {
    const cards = await db.cards.toArray();
    const reviews = await db.reviews.toArray();
    const state = useUserStore.getState();
    const data = { userStore: state, cards, reviews, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nihongo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const data = JSON.parse(text);
    if (data.userStore) {
      const { setName, setTheme, setLanguage, setDailyGoal } = useUserStore.getState();
      if (data.userStore.name) setName(data.userStore.name);
      if (data.userStore.theme) setTheme(data.userStore.theme);
      if (data.userStore.language) setLanguage(data.userStore.language);
      if (data.userStore.dailyGoalMinutes) setDailyGoal(data.userStore.dailyGoalMinutes);
    }
    if (data.cards) {
      await db.cards.clear();
      await db.cards.bulkAdd(data.cards);
    }
    if (data.reviews) {
      await db.reviews.clear();
      await db.reviews.bulkAdd(data.reviews);
    }
    window.location.reload();
  };

  const handleReset = async () => {
    store.resetAll();
    await db.cards.clear();
    await db.reviews.clear();
    setShowReset(false);
    window.location.reload();
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      <motion.h1 variants={itemVariants} className="text-2xl md:text-3xl font-bold">{t("settings.title")}</motion.h1>

      <motion.div variants={itemVariants}>
        <Card>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">{t("settings.name")}</label>
          <div className="flex gap-2">
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl glass text-sm"
            />
            <button onClick={handleSaveName} className="px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors">
              {t("common.save")}
            </button>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-3">{t("settings.theme")}</label>
          <div className="flex gap-2">
            {(["dark", "light"] as const).map((theme) => (
              <button
                key={theme}
                onClick={() => store.setTheme(theme)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 btn-press ${
                  store.theme === theme
                    ? "bg-accent text-white glow-accent-sm"
                    : "glass text-text-secondary hover:text-text-primary"
                }`}
              >
                {t(`settings.${theme}`)}
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-3">{t("settings.language")}</label>
          <div className="flex gap-2 flex-wrap">
            {([
              { key: "en", label: "English" },
              { key: "ru", label: "Русский" },
              { key: "uz", label: "O'zbek" },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleLanguageChange(key)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 btn-press ${
                  store.language === key
                    ? "bg-accent text-white glow-accent-sm"
                    : "glass text-text-secondary hover:text-text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-3">{t("settings.dailyGoal")}</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              min={5}
              max={120}
              value={goalInput}
              onChange={(e) => setGoalInput(Number(e.target.value))}
              className="w-24 px-4 py-2.5 rounded-xl glass text-sm"
            />
            <span className="text-sm text-text-muted">min/day</span>
            <button onClick={handleSaveGoal} className="px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-medium btn-press hover:bg-accent-light transition-colors">
              {t("common.save")}
            </button>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-3">Data</label>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 text-sm font-medium transition-all btn-press border border-blue-500/20"
            >
              <Download size={16} /> {t("settings.exportData")}
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-500/15 text-green-400 hover:bg-green-500/25 text-sm font-medium transition-all btn-press border border-green-500/20"
            >
              <Upload size={16} /> {t("settings.importData")}
            </button>
            <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border border-red-500/15">
          <button
            onClick={() => setShowReset(true)}
            className="flex items-center gap-2 text-red-400 text-sm font-medium hover:text-red-300 transition-colors btn-press"
          >
            <Trash2 size={16} /> {t("settings.resetAll")}
          </button>
        </Card>
      </motion.div>

      <Modal open={showReset} onClose={() => setShowReset(false)} title={t("settings.resetAll")}>
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
          >
            <AlertTriangle size={48} className="mx-auto text-yellow-400" />
          </motion.div>
          <p className="text-sm">{t("settings.resetConfirm")}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setShowReset(false)}
              className="px-5 py-2.5 rounded-xl glass text-sm font-medium btn-press"
            >
              {t("common.cancel")}
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium btn-press hover:bg-red-400 transition-colors"
            >
              {t("common.confirm")}
            </button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
