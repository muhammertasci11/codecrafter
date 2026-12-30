<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**A programming course that plays like an RPG. Six chapters, 18 challenges, six bosses — solved in an editor that runs your code.**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[Website](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [Play the demo](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Releases](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Issues](https://github.com/muhammertasci11/codecrafter/issues)

**English** &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="Animated demo: the CodeCrafter welcome screen, the language picker, an intro story scene, a quiz challenge, a code challenge typed into the Monaco editor and the green success banner." />
</p>

<p align="center"><sub>Recorded from the local build: pick a language, read the intro scene, answer a quiz, write one line of JavaScript in Monaco and watch the tests go green.</sub></p>

CodeCrafter teaches the basics of programming as a role-playing game. Six chapters — basics, loops, functions, arrays, objects and ES6+ modern JavaScript — each hold three challenges and end with a three-stage boss. Challenges are solved in **Monaco**, the editor from VS Code, and the Run button sends your code to the server, where it is executed against that challenge's own test script; the first assertion that fails comes back in the output box. A chapter stays locked until its boss falls.

The game interface is Turkish. The welcome screen is translated into 17 UI languages, and challenge content — statement, starter code, test script and hint — exists for **24 programming languages**. JavaScript, Python and Java are the three that actually run; the other 21 carry concept-level content.

> **Official links**
>
> - Website: [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - Code: [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - Deployed demo: [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — an earlier build; this repository holds the Monaco rewrite. There is no APK and no other official download.

## Why CodeCrafter

- **Real code, really executed.** Each challenge ships a starter file, a test script and a hint. Your submission runs on the server (`/api/run`, `/api/run/python`, `/api/run/java`) and the error you see is the one your code produced.
- **A course with a spine.** Six chapters unlock one after another. Each ends with a boss that asks three problems in a row behind one health bar; three cleared stages open the next chapter and earn a skill point.
- **Game systems that keep score.** 18 challenges (14 code, 2 quiz, 2 drag-and-drop), +50 XP and +2 coins per clear, five energy that regenerates one every 10 minutes, daily streaks, eight profile badges, a coin shop, cosmetics and a codex of flip cards for each chapter's concept.
- **24 languages in one codebase.** A single file per language in `src/lib/challenges/` holds starter code, tests and a hint for all 18 challenges, so a new language is a data file, not a rewrite.
- **Plays without an account, syncs when you want one.** Progress lives in `localStorage`. Registering (username and password, hashed with bcrypt) syncs it to the server and enters the leaderboard; Google sign-in through Firebase is optional.
- **Web today, an Android shell in the tree.** The app is Next.js 16 (App Router) with React 19 and Tailwind CSS 4; a Capacitor project lives in `android/`.

## Quick start

1. **Pick a language** — the welcome screen offers 24, from JavaScript and Python to Haskell and Julia. Your pick decides the starter code, test script and hint for every challenge after it.
2. **Clear three challenges** — write code, answer a quiz, or drag statements into order. A wrong answer costs one energy out of five; the next energy arrives 10 minutes after the last one was spent.
3. **Defeat the boss** — three problems in a row behind one health bar. Clear all three stages to unlock the next chapter, earn a skill point and see the next story scene.
4. **Level up** — every passed challenge pays +50 XP and +2 coins. Coins and XP show on your profile next to streaks, badges and owned skills; the shop sells energy packs, coin packs and remove-ads, and the Codex ("Yetenekler" tab) holds a concept card for each chapter.
5. **Sync (optional)** — register an account to save progress on the server and appear on the leaderboard.

## Play it

| Where | Link | What you get |
|---|---|---|
| **Website** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | Landing page in English and Turkish: the demo GIF, screenshots, chapter list, how it works and the FAQ |
| **Deployed demo** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | A hosted **earlier build**, from before the Monaco rewrite; it can take 15–20 seconds to wake up |
| **Local build** | `npm run dev` → `http://localhost:3000` | This source: Monaco editor, the three run routes, everything in the screenshots |

> **The hosted demo is not this source.** The Vercel deployment predates the Monaco editor and the current chapter flow. Run the repository locally to see what the GIF and screenshots show. The run routes are Next.js route handlers and need a Node server, so a static host is not enough; the Python and Java routes also need `python` and `javac`/`java` on that machine's `PATH`.

**Android.** `android/` holds a Capacitor shell (`com.codecrafter.app`) that loads a hosted URL, and `.github/workflows/build-apk.yml` is written to build an APK. The workflow is currently disabled, no APK has ever been released, and the Capacitor config still points at an older Netlify host — treat the Android build as unfinished.

## How it works

```mermaid
flowchart LR
    P["Player<br/>browser"] --> W["Welcome screen<br/>24 languages"]
    W --> C["Chapter<br/>3 challenges"]
    C -->|"Run"| R["POST /api/run<br/>server executes code against tests"]
    R -->|"passed"| X["+50 XP · +2 coins"]
    R -->|"failed"| E["−1 energy"]
    C -->|"3 challenges cleared"| B["Boss<br/>3 stages · 3 HP"]
    B -->|"3 stages cleared"| N["Next chapter unlocks<br/>+1 skill point"]
    N --> C
```

- **Welcome screen** — pick one of 24 languages and one of 17 UI languages. The choice is stored in `localStorage` (`codecrafter_language`, `codecrafter_ui_language`) and decides which language's challenge content is loaded.
- **Challenges** — three kinds share one frame: code challenges (Monaco plus a Run button), quiz challenges (multiple choice) and drag-and-drop challenges (order the statements). Each chapter has three, then its boss.
- **Execution** — the Run button POSTs `{ code, tests }` to `/api/run` (JavaScript), `/api/run/python` or `/api/run/java`. The route wraps both strings into one program, runs it with a timeout and reports `{ passed, error }`. Passed stages the challenge's success banner and pays the reward.
- **Energy and streaks** — five energy by default. A wrong answer costs one; one regenerates every 10 minutes up to five. A new day of play extends the streak on the profile.
- **Bosses** — three stages per boss, one health bar. A failed run takes a heart; three cleared stages finish the boss, add a skill point and advance `currentSection`.
- **Persistence** — `codecrafter_progress` in `localStorage` for local play. With an account, `POST /api/progress/sync` stores the same object in Turso (libSQL), or in a local SQLite file when Turso is not configured.

## Features

| Feature | What it does |
|---|---|
| **Monaco editor** | The VS Code editor with line numbers, syntax highlighting for JavaScript, Python and Java, a custom dark theme and a per-challenge starter file |
| **Tests that run** | Every challenge has a real test script; the server executes code and tests together and returns the first failure message |
| **Three challenge types** | Code (14), quiz (2) and drag-and-drop (2) across six chapters |
| **Six three-stage bosses** | Syntax Devil, Infinite Loop Monster, Code King, Array Master, JSON Monster and ES6 Titan, each with hints and a health bar |
| **XP, coins, energy, streaks** | +50 XP and +2 coins per passed challenge, five regenerating energy, a daily streak counter |
| **Eight badges** | Profile achievements from first challenge to all 18 challenges and all six bosses |
| **Codex** | Six flip cards — concept on one side, example code on the other — with per-chapter progress |
| **Coin shop and cosmetics** | Energy packs, coin packs, remove-ads, VIP (priced in `PurchaseService.ts`), cosmetic looks and ad toggles |
| **24 languages** | JavaScript, Python and Java with runners; 21 more languages with starter code, tests and hints |
| **17 UI languages** | The welcome screen picks its UI language independently of the challenge language |
| **Accounts and sync** | Username/password registration with bcrypt, optional Firebase Google sign-in, progress sync, a top-50 leaderboard |
| **Ads and payments** | AdSense slots on the web when configured, rewarded-video and interstitial helpers, Gumroad checkout links and license verification |
| **Web and Android** | Next.js production build; Capacitor shell in `android/` (no APK released) |

## Screenshots

| Chapter map | Challenge editor |
|:--:|:--:|
| ![Chapter map](docs/shots/map.jpg) | ![Challenge editor](docs/shots/editor.jpg) |

| Boss fight | Challenge passed |
|:--:|:--:|
| ![Boss fight](docs/shots/boss.jpg) | ![Challenge passed](docs/shots/challenge.jpg) |

| Codex | Pick a language |
|:--:|:--:|
| ![Codex](docs/shots/codex.jpg) | ![Language picker](docs/shots/language-select.jpg) |

| Coin shop | Profile |
|:--:|:--:|
| ![Coin shop](docs/shots/shop.jpg) | ![Profile](docs/shots/profile.jpg) |

<sub>All screenshots are 1440×900 crops of the running local build (game interface in Turkish).</sub>

## Architecture

| Component | Responsibility |
|---|---|
| `src/app/page.tsx` | The web app's own Turkish landing screen |
| `src/app/game/page.tsx`, `src/app/game/client.tsx` | Game shell: view routing, navigation, auth modal, sync triggers |
| `src/lib/gameState.tsx` | React context: progress model, XP/coins/energy/streak logic, language list, `localStorage` persistence |
| `src/lib/gameData.ts` | Six sections, 18 challenges, six bosses, story scenes, the skill catalogue |
| `src/lib/challenges/*.ts` | One file per language (24 files): starter code, tests and hint for every challenge |
| `src/lib/codexData.ts`, `src/lib/cosmeticsData.ts` | Codex concept cards and cosmetic items |
| `src/lib/i18n.ts` | 17 UI translations for the welcome screen and the 24 language names |
| `src/components/ChallengeScreen.tsx` | Challenge frame and the code, quiz and drag-and-drop challenge types |
| `src/components/BossFight.tsx` | Three-stage boss fight with health bar |
| `src/components/SkillTree.tsx` | The Codex: six concept flip cards |
| `src/components/Profile.tsx`, `HesabimModal.tsx`, `shop/ShopScreen.tsx` | Profile, badges, shop, ads toggle and purchases |
| `src/components/Leaderboard.tsx` | Top-50 leaderboard |
| `src/app/api/run/route.ts`, `run/python/route.ts`, `run/java/route.ts` | Code execution routes |
| `src/app/api/auth/*`, `progress/sync`, `leaderboard` | Accounts, progress sync and leaderboard |
| `src/app/api/payment/*`, `ads/*` | Gumroad checkout and verification, ad revenue endpoints |
| `src/lib/db/index.ts` | Turso / local SQLite connection and schema |
| `src/components/ads/*`, `src/lib/ads/*` | AdSense slots, mobile and web ad services, rewarded video |
| `android/` | Capacitor Android shell |

**API routes**

| Route | Method | Purpose |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | Create an account or log in; returns a bearer token |
| `/api/progress/sync` | GET, POST | Read or replace the signed-in player's saved progress |
| `/api/leaderboard` | GET, POST | Top 50 by score, or submit a new score |
| `/api/run`, `/api/run/python`, `/api/run/java` | POST | Execute `{ code, tests }` and return `{ passed, error }` |
| `/api/payment`, `/api/payment/verify` | POST | Gumroad product link, Gumroad license verification |
| `/api/ads/earn`, `/api/ads/withdraw` | POST | Credit or withdraw ad revenue on the signed-in account |

## Running submitted code

The three run routes execute whatever the browser sends. That is the point of the game, and it is also its main limitation.

| Route | Language | How a submission runs | Timeout |
|---|---|---|---|
| `POST /api/run` | JavaScript | Node `vm` context | 2 s |
| `POST /api/run/python` | Python | Temp `.py` file, `python` child process | 5 s |
| `POST /api/run/java` | Java | Temp directory with `Main.java`, `javac -d`, then `java -cp` | 10 s compile, 5 s run |

- **Request** `{ "code": "...", "tests": "..." }`; **response** `{ "passed": true }` or `{ "passed": false, "error": "..." }`. A short program wraps code and tests and prints `ALL_TESTS_PASSED` only when every test returns.
- **A Node `vm` context is not a security boundary** and a child process is not one either. As deployed, a submission can read and write files the server process can reach, use the network, and consume CPU for up to the timeout. Run this build for yourself, a class or a trusted group — not as an open public sandbox.
- **What a public deployment needs** — one of: a throwaway container per run (nsjail, gVisor, Firecracker) or a third-party execution service; network egress and filesystem writes denied; a strict wall-clock and memory cap; and rate limiting in front of the routes.
- **Accounts are demo-grade too.** The bearer token is the base64 encoding of `id:username`, not a signed token, so it can be forged; the leaderboard score (`10 × challenges + 50 × bosses`) and ad revenue amounts are computed by the client. Do not reuse a password you care about. See [SECURITY.md](SECURITY.md).

## Build from source

Requires Node.js 20 or newer. Python 3 and a JDK are needed only for `/api/run/python` and `/api/run/java`.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # optional: Turso, Gumroad, AdSense
npm run dev                  # http://localhost:3000
```

For a production build: `npm run build`, then `npm run start`. Without `TURSO_DATABASE_URL` the tables are created in `data/codecrafter.db` (override with `DB_PATH`).

| Variable | Effect when set |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Accounts, progress and leaderboard are stored in Turso (libSQL) instead of the local SQLite file |
| `GUMROAD_TOKEN`, `GUMROAD_PRODUCT_ID` | `/api/payment` resolves the product's Gumroad short URL; without them it answers in demo mode with a link to the hosted game |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_AUTO_ADS`, `NEXT_PUBLIC_ADSENSE_BANNER_SLOT`, `NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`, `NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | AdSense slots; empty means no ads are rendered |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Enables the Google sign-in button; empty hides it |

Never commit `.env.local`. Vercel and Netlify configs (`vercel.json`, `netlify.toml`) are in the repository for hosted deploys.

## FAQ

**Is the live demo the same as this source?** No. `codecrafter-chi.vercel.app` is an earlier deployment from before the Monaco rewrite. Everything in the screenshots and the GIF comes from the repository as it stands.

**What is free, and what is monetised?** The source is MIT licensed and the game is fully playable locally without any keys. The hosted build carries optional AdSense slots, coin and energy packs, remove-ads at $4.99 and a $9.99 full-game button; every one of those surfaces stays hidden or inert when its environment variables and Gumroad product are not configured.

**Can I play without an account?** Yes. Progress is stored in the browser. Registering syncs it to the server, and that sync is what puts you on the leaderboard.

**Which languages can actually be executed?** JavaScript, Python and Java, through the three run routes. The other 21 languages (TypeScript, C#, C++, C, Go, Rust, Kotlin, Swift, PHP, Ruby, Scala, Dart, R, Haskell, Lua, Perl, Julia, SQL, Bash, HTML, CSS) have starter code, tests and hints for all 18 challenges, but pressing Run on them calls a route that does not exist yet.

**Is the interface translated?** The welcome screen speaks 17 UI languages. The rest of the game interface and the challenge statements are Turkish; challenge content itself exists for 24 languages.

**Is there an Android app?** Not as a download. `android/` contains a Capacitor shell and there is an APK workflow, but the workflow is disabled and no APK has been released. The `public/version.json` file still advertises an APK URL from a release that was never published.

**Why does a boss fight stop after three wrong answers?** A boss has three health points and three stages. Every wrong answer costs a heart and one energy; losing all three hearts (or your last energy) ends the attempt. Retry starts the boss again from stage one with a full health bar, and clearing a stage refills the bar for the next one.

**How do I add a language or a challenge?** Add or edit a file in `src/lib/challenges/` (one per language, keyed by challenge id) and register the id in `src/lib/gameData.ts` and `src/lib/gameState.tsx`. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; small, focused pull requests are easiest to review.

**Does the project build right now?** Yes — `npm run build` completes with 15 pages and 11 API routes on Next.js 16.2.6.

## Roadmap

There is no fixed release schedule. What is known to be unfinished, in rough order of importance:

- **Sandbox the run routes** (container or execution service, egress denied, rate limits) before opening a deployment to the public.
- **Signed sessions** instead of the base64 bearer token, and server-side score computation for the leaderboard.
- **Runners for more languages** — the content for 21 more is already written.
- **An APK that installs and points at a live server** — enable the workflow, update `capacitor.config.json` and `public/version.json`.
- **A skill screen** — skill points are awarded and counted on the profile, and six skills are defined in `gameData.ts`, but there is no screen to spend points on them yet.

Ideas and bug reports are tracked in [Issues](https://github.com/muhammertasci11/codecrafter/issues).

## Contributing

Pull requests and bug reports are welcome. Open an issue first for larger changes, keep each pull request focused, and say how you tested it. Run `npm run build` and `npm run lint` before opening a PR; for visual changes include a screenshot. Challenge content changes should keep the existing starter code, tests and hint shape so the other 23 language files stay in step. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full checklist.

## Languages

These docs ship in six languages.

**English** &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

## Author

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — Mechatronics Engineering student, software and automation developer.

## License

MIT — see [LICENSE](LICENSE).
