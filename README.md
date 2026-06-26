# NihonGo Roadmap

A personal Japanese learning dashboard designed to take you from absolute beginner to JLPT N2 in 3 years. Built for offline use — all data stays on your device.

## Features

- **3-Year Roadmap** — Visual timeline from N5 to N2 with trackable milestones
- **Kana Trainer** — Full Hiragana & Katakana grids with pronunciation (Web Speech API) and quiz mode
- **Kanji Browser** — 100 N5 + 100 N4 kanji with readings, meanings, and example words (N3/N2 starter sets included)
- **Vocabulary** — 120+ N5 words organized by topic (greetings, food, school, tech/IT, family, time, numbers)
- **Grammar Lessons** — 15 N5 grammar lessons with embedded quizzes
- **SRS Review** — Spaced repetition using a simplified SM-2 algorithm, stored in IndexedDB
- **Quiz Mode** — 5 quiz types (kana recognition, kana typing, vocab EN↔JP, kanji meaning) with configurable session length
- **Statistics** — XP over time, study time charts, card status breakdown
- **Streak & XP System** — Daily streak tracking, XP rewards, level progression
- **Offline-First** — No backend, no API calls. Data persisted in localStorage + IndexedDB
- **Multilingual** — English, Russian (Русский), Uzbek (O'zbek) UI
- **Dark/Light Theme** — Dark mode by default with Japanese-themed accent colors
- **Export/Import** — Full data backup and restore via JSON files

## Quick Start

```powershell
# Clone the repo
git clone https://github.com/Luck1y1337/nihongo-roadmap.git

# Enter the directory
cd nihongo-roadmap

# Install dependencies
yarn

# Start development server
yarn dev
```

Open `http://localhost:5173` in your browser.

## Build for Production

```powershell
yarn build
yarn preview
```

## Tech Stack

- **Vite + React 18 + TypeScript** — Fast build tooling with strict type checking
- **Tailwind CSS v4** — Utility-first styling
- **Zustand** — Lightweight state management (persisted to localStorage)
- **Dexie.js** — IndexedDB wrapper for SRS cards and review history
- **Framer Motion** — Smooth page transitions and animations
- **Recharts** — Statistics charts (line, bar, pie)
- **Lucide React** — Icon library
- **i18next + react-i18next** — Internationalization (EN/RU/UZ)
- **date-fns** — Date utilities
- **react-markdown** — Grammar lesson rendering

## Project Structure

```
nihongo-roadmap/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # ProgressBar, Card, Modal, SakuraPetal
│   ├── pages/             # Dashboard, Roadmap, KanaTrainer, KanjiBrowser,
│   │                      # VocabPage, GrammarPage, ReviewPage, QuizPage,
│   │                      # StatsPage, SettingsPage, AboutPage
│   ├── layouts/           # AppLayout, Sidebar, MobileNav
│   ├── store/             # useUserStore, useSrsStore (Zustand)
│   ├── db/                # Dexie schema (IndexedDB)
│   ├── data/              # kana.ts, kanji/*.json, vocab/*.json, phrases.json,
│   │                      # grammarLessons.ts
│   ├── lib/               # SRS algorithm (srs.ts), XP calculation (xp.ts)
│   ├── i18n/              # en.json, ru.json, uz.json
│   ├── App.tsx            # Router setup
│   ├── main.tsx           # Entry point
│   └── index.css          # Tailwind + design tokens
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tsconfig.app.json
```

## Routes

| Route | Page |
|-------|------|
| `/` | Dashboard — streak, XP, daily tasks, phrase of the day |
| `/roadmap` | 3-year roadmap with milestone checkboxes |
| `/learn/kana` | Hiragana & Katakana trainer with quiz |
| `/learn/kanji` | Kanji browser by JLPT level |
| `/learn/vocab` | Vocabulary decks by topic |
| `/learn/grammar` | Grammar lessons with mini quizzes |
| `/review` | SRS review session |
| `/quiz` | Quiz mode (5 types, configurable length) |
| `/stats` | Charts and statistics |
| `/settings` | Theme, language, daily goal, data management |
| `/about` | About the app and study plan |

## Push to GitHub

```powershell
git init
git add .
git commit -m "feat: initial NihonGo Roadmap app"
git branch -M main
git remote add origin https://github.com/Luck1y1337/nihongo-roadmap.git
git push -u origin main
```

## Design Decisions

- **Grammar lessons stored as TypeScript objects** instead of separate markdown files — simpler bundling and allows embedding quizzes directly alongside content
- **SRS algorithm is simplified SM-2** — four buttons (Again/Hard/Good/Easy) with growing intervals, good enough for language learning without the complexity of full Anki
- **All vocab includes Russian translations** — since the user studies at a Russian-medium school in Uzbekistan
- **Tech/IT vocabulary included in N5 deck** — even though these are katakana loanwords not in official JLPT lists, they're essential for the CS university goal
- **No external API calls** — fully offline, all data bundled. External links (if any) are plain `<a>` tags to resources like Jisho
- **Chunk size warning is expected** — the app bundles 400+ kanji and 120+ vocab entries as JSON, plus Recharts. Could be code-split but keeping it simple for a personal tool

## 3-Year Study Plan

### Phase 1 — Foundations (Months 1–3)
- Master all Hiragana and Katakana (basic + dakuten + yoon)
- Learn basic greetings and self-introduction
- Build first 100 vocabulary words
- Understand basic sentence structure (は, です, を)

### Phase 2 — JLPT N5 (Months 4–9)
- Learn 100 N5 kanji
- Build vocabulary to 800 words
- Master basic grammar (particles, て-form, adjectives, counters)
- Complete N5 listening practice
- Pass an N5 mock test

### Phase 3 — JLPT N4 (Months 10–18)
- Expand to 300 kanji (N5 + N4)
- Build vocabulary to 1,500 words
- Learn intermediate grammar (potential, conditional, passive, causative)
- Begin reading simple articles and manga
- Pass an N4 mock test

### Phase 4 — JLPT N3 → N2 + University Prep (Months 19–36)
- Master 1,000 kanji (through N2)
- Build vocabulary to 6,000 words
- Complete N3 and N2 grammar
- Prepare for EJU (Examination for Japanese University)
- Master CS/IT vocabulary in Japanese
- Write university application essays in Japanese
- Practice interview skills
- Apply to Japanese universities for Computer Science
