<p align="center">
  <img src="https://em-content.zobj.net/source/apple/391/cherry-blossom_1f338.png" width="80" alt="sakura" />
</p>

<h1 align="center">日本Go — NihonGo Roadmap</h1>

<p align="center">
  <b>Your personal Japanese learning dashboard — from zero to JLPT N2</b>
</p>

<p align="center">
  <a href="https://app-nihongo.netlify.app/"><img src="https://img.shields.io/badge/%E2%96%B6%20Live%20Demo-app--nihongo.netlify.app-e63946?style=for-the-badge" alt="Live Demo" /></a>
</p>

<p align="center">
  <a href="https://app-nihongo.netlify.app/"><img src="https://img.shields.io/badge/demo-online-brightgreen" alt="Live Demo" /></a>
  <a href="https://github.com/Luck1y1337/NihonGo/actions/workflows/ci.yml"><img src="https://github.com/Luck1y1337/NihonGo/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Offline-First-22c55e" alt="Offline First" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
</p>

---

## What is NihonGo?

**NihonGo Roadmap** is a fully client-side Japanese language learning app designed for a structured **3-year study plan** from absolute beginner to JLPT N2. No backend, no accounts — all your progress stays in your browser.

Built for learners who want to study **kana, kanji, vocabulary, and grammar** with spaced repetition, quizzes, and progress tracking — all in one place.

---

## Features

| Feature | Description |
|---|---|
| **Kana Trainer** | Interactive hiragana & katakana grid with speech synthesis and quiz mode |
| **Kanji Browser** | 400+ kanji organized by JLPT level (N5 → N2) with readings and examples |
| **Vocabulary** | 120+ N5 words across 8 topics with one-click SRS deck creation |
| **Grammar Lessons** | 15 structured N5 lessons with embedded quizzes |
| **SRS Review** | Spaced repetition flashcards using the SM-2 algorithm |
| **Quiz Mode** | 5 quiz types — kana recognition, typing, vocab, kanji meaning |
| **Study Roadmap** | 4-phase checklist from foundations through N2 |
| **Statistics** | XP charts, study time tracking, card status breakdown |
| **Streak & XP** | Daily streak counter, XP leveling system |
| **Dark / Light** | Theme toggle with glassmorphism design |
| **Multilingual UI** | English, Русский, O'zbek |
| **Offline First** | Zero API calls — works without internet |
| **Data Export** | Full backup / restore as JSON |

---

## Tech Stack

```
Frontend        React 19  ·  TypeScript 6  ·  Vite 8
Styling         Tailwind CSS 4  ·  Framer Motion 12
State           Zustand (localStorage)  ·  Dexie (IndexedDB)
Routing         React Router DOM 7
Charts          Recharts 3
i18n            i18next  ·  react-i18next
Icons           Lucide React
```

---

## Quick Start

```bash
# Clone
git clone https://github.com/Luck1y1337/NihonGo.git
cd nihongo-roadmap

# Install
npm install

# Dev
npm run dev
```

Open **http://localhost:5173** and start learning!

---

## Build & Deploy

```bash
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
```

### Deploy to Netlify

Push to GitHub → connect the repo in [Netlify](https://app.netlify.com).  
Config is included via `netlify.toml` — build command, output dir, and SPA redirects are pre-configured.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Luck1y1337/NihonGo)

### Deploy to Vercel

Import the repo in [Vercel](https://vercel.com/new).  
Config is included via `vercel.json` — SPA rewrites are pre-configured.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Luck1y1337/NihonGo)

---

## Project Structure

```
src/
├── components/      Card, Modal, ProgressBar, SakuraPetal
├── pages/           11 pages (Dashboard, Roadmap, Kana, Kanji, Vocab,
│                    Grammar, Review, Quiz, Stats, Settings, About)
├── layouts/         AppLayout, Sidebar (desktop), MobileNav (mobile)
├── store/           Zustand stores (user data, SRS)
├── db/              Dexie IndexedDB schema
├── lib/             SRS algorithm, XP calculation
├── data/            Static content (kana, kanji, vocab, grammar, phrases)
├── i18n/            Translations (EN, RU, UZ)
├── App.tsx          Router
├── main.tsx         Entry point
└── index.css        Design system
```

---

## Routes

| Route | Page |
|---|---|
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

---

## 3-Year Study Plan

| Phase | Timeline | Goal |
|---|---|---|
| **Foundations** | Months 1–3 | Hiragana, Katakana, 100 words, basic greetings |
| **JLPT N5** | Months 4–9 | 100 kanji, 800 words, basic grammar |
| **JLPT N4** | Months 10–18 | 300 kanji, 1,500 words, intermediate grammar |
| **N3 → N2** | Months 19–36 | 1,000 kanji, 6,000 words, EJU prep, CS vocabulary |

---

## Design

- **Glassmorphism** — cards with `backdrop-blur` and translucent backgrounds
- **Floating sakura** petals animated in dark mode
- **Gradient orbs** — ambient background lighting
- **Staggered animations** — elements appear sequentially
- **Micro-interactions** — hover lift, press scale, spring physics
- **Mobile-first** — glass bottom nav, safe area support, touch-optimized

---

## Security & Privacy

- **No backend, no accounts, no telemetry** — the app makes **zero network calls** at runtime.
- **Your data stays on your device** — progress lives in `localStorage`, and SRS cards live in the browser's IndexedDB (via Dexie). Nothing is ever uploaded.
- **No secrets in the repo** — there are no API keys or credentials; the project needs no environment variables to build or run.
- **Own your data** — export a full JSON backup and restore it any time from the Settings page.

Found a security issue? Please open a [private security advisory](https://github.com/Luck1y1337/NihonGo/security/advisories/new) rather than a public issue.

---

## License

Released under the [MIT License](LICENSE) © 2026 [Luck1y](https://github.com/Luck1y1337).

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Luck1y1337"><b>Luck1y</b></a>
</p>
