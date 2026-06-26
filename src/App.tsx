import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import i18n from "i18next";
import { AppLayout } from "./layouts/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { Roadmap } from "./pages/Roadmap";
import { KanaTrainer } from "./pages/KanaTrainer";
import { KanjiBrowser } from "./pages/KanjiBrowser";
import { VocabPage } from "./pages/VocabPage";
import { GrammarPage } from "./pages/GrammarPage";
import { ReviewPage } from "./pages/ReviewPage";
import { QuizPage } from "./pages/QuizPage";
import { StatsPage } from "./pages/StatsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AboutPage } from "./pages/AboutPage";
import { useUserStore } from "./store/useUserStore";

function RouteTracker() {
  const location = useLocation();
  const setLastVisitedRoute = useUserStore((s) => s.setLastVisitedRoute);

  useEffect(() => {
    if (location.pathname !== "/") {
      setLastVisitedRoute(location.pathname);
    }
  }, [location.pathname, setLastVisitedRoute]);

  return null;
}

function ThemeSync() {
  const theme = useUserStore((s) => s.theme);
  const language = useUserStore((s) => s.language);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeSync />
      <RouteTracker />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="learn/kana" element={<KanaTrainer />} />
          <Route path="learn/kanji" element={<KanjiBrowser />} />
          <Route path="learn/vocab" element={<VocabPage />} />
          <Route path="learn/grammar" element={<GrammarPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
