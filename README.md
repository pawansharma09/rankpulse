# RankPulse v2.0

**RankPulse** is a commercial-grade CBT (Computer-Based Test) exam simulator, **300-question bilingual offline question bank**, zero-backend **1v1 Live Quiz Duel** arena, PDF-to-mock converter, Mistake Notebook, Formula Vault, and two-tier study coach for **RRB NTPC, RRB JE, SSC, and Banking** aspirants.

Zero paid databases or Firebase required — custom mocks, attempts, bookmarks, streaks, mastery radar data, and mistakes all live privately in your browser (IndexedDB + localStorage), with installable PWA offline caching.

## What's New in v2.0

- **300 Verified Bilingual Questions (6 Packs × 50 Qs)** — Modular packs under `src/data/packs/` with accurate Hindi translations, 10-second shortcuts, and step-by-step solutions:
  1. `ntpcFullMock.js` — RRB NTPC Mixed (Maths, Reasoning, General Awareness)
  2. `jeCbt2Sprint.js` — RRB JE CBT-II (Electronics, Computers, Physics/Chem, Environment, GK)
  3. `quantSpeedPack.js` — Profit/Loss, TSD, 2D/3D Mensuration, Ratio, CI/SI, Percentage
  4. `reasoningRapidPack.js` — Calendar, Series, Coding, Syllogism, Blood Relations, Seating
  5. `staticGkPack.js` — All 28 States + 8 UTs Capitals/RTO codes, Parks, Dances, UNESCO, Rivers, Polity
  6. `englishRapidPack.js` — SSC CGL/CHSL Idioms, One-Word Substitution, Synonyms/Antonyms, Error Spotting
- **Full Bilingual Engine (`EN | हिंदी`)** — Seamless toggle in the top navbar AND inside the live CBT exam header (switches questions, options, and UI labels without losing timer state or answers), plus language-aware study coach replies.
- **Zero-Backend 1v1 Live Quiz Duel (`/duel`)** — Direct PeerJS WebRTC room codes + Telegram-ready invite links (`?duel=CODE`), synchronized 10-question sprint & countdown timer, real-time opponent progress ticker, disconnect handling, instant rematch, and downloadable **Head-to-Head Winner Scorecard PNG**.
- **RRB JE On-Screen Virtual Scientific Calculator** — Draggable floating scientific calculator inside the CBT screen (`sin/cos/tan`, inverse/hyperbolic, `log/ln`, `√x`, `x²`, `x³`, `n!`, `π`, `e`, memory keys, Deg/Rad) using a safe zero-`eval` math engine.
- **Full CBT Keyboard Shortcuts & Print Solution Sheet** — `1–4` select option, `Enter` Save & Next, `N`/`→` Next, `P`/`←` Previous, `M` Mark for Review, `C` Clear Response, `?` shortcut hint modal, plus **Export Solution Sheet (Print / Save PDF)** on every Results report.
- **Dashboard Streak, Heatmap & Subject Mastery Radar** — Local 7-day readiness heatmap, study streak counter, and SVG Subject Mastery Radar Chart.
- **Installable PWA** — Web app manifest (`public/manifest.json`), PNG icons, and offline service worker (`public/sw.js`).
- **Vercel Analytics, Speed Insights & Optional Upstash Live Stats** — Mounted `<Analytics />` + `<SpeedInsights />`, 8 custom events (`mock_started`, `mock_completed`, `pdf_converted`, `formula_viewed`, `duel_created`, `pro_modal_opened`, `pro_email_clicked`, `pro_unlocked`), and optional `/api/stats` backed by Upstash Redis REST (silently hidden unless `enabled === true && activeUsers >= 3`).

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

All 300 offline bilingual questions, Scientific Calculator, 1v1 Live Duel, Scorecard PNG, Mistake Notebook, Formula Vault, and Print Solution Sheet work even without setting `GEMINI_API_KEY`.

## Deploy to GitHub + Vercel (3 Steps)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "RankPulse v2.0"
   git branch -M main
   git remote add origin https://github.com/<your-username>/rankpulse.git
   git push -u origin main
   ```

2. **Import on Vercel & Set Environment Variables**
   - Import the repo at [vercel.com/new](https://vercel.com/new) (Preset: **Vite**).
   - Required for Smart Study Coach & Pro unlocking:
     - `GEMINI_API_KEY` — Google Gemini server key
     - `PRO_ACCESS_CODES` — Comma-separated secret Pro codes (e.g. `RANKPRO2026,NTPCBOOST,SSCPASSPRO`)
   - Optional for real live stats pill (`/api/stats`):
     - `UPSTASH_REDIS_REST_URL` — Upstash Redis REST URL
     - `UPSTASH_REDIS_REST_TOKEN` — Upstash Redis REST Token
   - Enable **Analytics** and **Speed Insights** tabs inside your Vercel project dashboard (one click each — both components are already wired in `src/main.jsx`).

3. **Deploy**
   - Click **Deploy**. `vercel.json` routes SPA pages cleanly and serves `/api/ai`, `/api/verify-pro`, and `/api/stats` as serverless functions.

## Scripts

- `npm run dev` — Local Vite dev server with integrated `/api/*` handlers
- `npm run test` — Run Vitest verification suite (scoring, Pro codes, JSON parser, calculator, stats API, and all 300 built-in questions)
- `npm run build` — Production Vite bundle
- `npm run preview` — Preview production build locally
