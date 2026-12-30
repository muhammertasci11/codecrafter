# Contributing to CodeCrafter

Bug reports, feature ideas and pull requests are welcome. Turkish and English are both fine.

## Issues

- Search the [existing issues](https://github.com/muhammertasci11/codecrafter/issues) before opening a new one.
- Say which build you tested: the local build (`npm run dev`) or the hosted demo at `codecrafter-chi.vercel.app`. They are not the same — the hosted demo predates the Monaco rewrite.
- Include the language you picked, the chapter and challenge id if you know it (for example `functions-2`), what you expected and what happened. Console output or the text in the output box helps; remove personal paths and tokens first.
- Please do not open a public issue for a security problem. Follow [SECURITY.md](SECURITY.md) instead.

## Development setup

Requirements: Node.js 20 or newer. Python 3 is needed for `/api/run/python`, and a JDK on `PATH` for `/api/run/java`; the game itself runs without either.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

- Without `TURSO_DATABASE_URL` the database is the local SQLite file `data/codecrafter.db`; delete it to start from empty accounts.
- Without `GUMROAD_TOKEN` the payment route answers in demo mode and opens a link to the hosted game instead of a checkout page. That is expected.
- Before opening a pull request run `npm run build` and `npm run lint`. The build currently produces 15 pages and 11 API routes.
- Never commit `.env.local`, `data/`, `.next/` or `node_modules/`.

## Challenge content

Challenges are data, not code. `src/lib/gameData.ts` defines the chapters, the 18 challenge entries and the six bosses, with JavaScript as the base content; `src/lib/challenges/*.ts` holds one file per language with `startingCode`, `tests` and `hint` for every challenge id.

- Keep the shape: every language file uses the `LangContentMap` type and covers the same 36 keys — the 18 challenge ids (`basics-1` … `es6-3`) and the 18 boss stage keys (`boss-<section>-0`, `-1`, `-2` for each of the six bosses). The JavaScript base entries live in `gameData.ts` itself.
- A test script passes by not raising and by letting the wrapper print `ALL_TESTS_PASSED`. For Python that means a failing test raises; for Java a failing test throws; for JavaScript the test code throws.
- Starter code and hints are part of the teaching, so keep them in the language of the surrounding file (Turkish is the current convention) and make sure the starter code runs without a syntax error before the player edits anything.
- If you add a new language, add its id, name, icon, colour and tier to `ALL_LANGUAGES` in `src/lib/gameState.tsx`, import the new file and add it to `LANG_MODULES` in `src/lib/challenges/index.ts`, and add any new interface strings to `UI_TRANSLATIONS` in `src/lib/i18n.ts`. A new runner route is a separate pull request.

## UI changes

- The game interface is Turkish and uses the CSS variables in `src/app/globals.css`. Do not hard-code colors that bypass the palette.
- Monaco stays the editor for code challenges; do not replace it with a textarea.
- Every interactive control needs a visible keyboard focus state and a label (`aria-label` when there is no visible text).
- Animations use `framer-motion`; keep them short and avoid motion that conveys information on its own.
- Add a before/after screenshot to the pull request when the layout changes.

## Pull requests

- Open an issue first for larger changes, then keep the pull request focused on one subject.
- Describe what changed and how you tested it; include the commands you ran and, for UI changes, screenshots.
- Do not commit `android/app/capacitor.build.gradle`, `android/capacitor.settings.gradle`, keystores, APKs or other generated Android files.
- Do not change the run route guarantee (that a submission only passes when the challenge's tests pass) without saying so in the pull request.
- By contributing, you agree that your changes are licensed under the MIT license.
