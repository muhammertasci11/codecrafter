# Security Policy

## Supported versions

Security fixes land on the `master` branch. Please reproduce a problem on the latest `master` before reporting it.

## Reporting a vulnerability

Please do not open a public issue for a vulnerability.

Use GitHub's private vulnerability reporting on this repository: open the **Security** tab and choose **Report a vulnerability**. If that option is unavailable, open a minimal issue asking for a private contact channel, without technical details or exploit steps.

Include the affected route or screen, steps to reproduce, the impact you expect and, if you have one, a suggested fix. We will acknowledge the report as soon as possible and keep you updated until it is resolved.

## Scope and design

CodeCrafter is a programming course that runs the code players write. It is built for a personal or trusted-group deployment, and several parts are deliberately simple. This is the security model as shipped:

- **Submitted code runs on the server.** `POST /api/run` runs JavaScript in a Node `vm` context (2 s timeout). `POST /api/run/python` writes a temp file and runs `python` as a child process (5 s timeout). `POST /api/run/java` writes `Main.java` into a temp directory, compiles with `javac` (10 s) and runs it with `java` (5 s). A `vm` context is **not** a security boundary and neither is a child process: a submission can touch the files the server process can reach, make network requests and use CPU until the timeout. The routes have no authentication and no rate limit.
- **Accounts are demo-grade.** Registration hashes passwords with bcrypt (cost 10), but the bearer token returned by `/api/auth/login` and `/api/auth/register` is the base64 encoding of `id:username`, not a signed token. Anyone who knows or guesses an id and username can construct it. Do not reuse a password you care about.
- **Client-reported numbers.** The leaderboard score (`10 × completed challenges + 50 × completed bosses`) and ad revenue amounts in `/api/ads/earn` are computed and sent by the browser; `/api/ads/withdraw` only checks them against the saved progress.
- **Payments.** Gumroad checkout links are resolved server-side with `GUMROAD_TOKEN`; `/api/payment/verify` checks a license key against Gumroad's API. Without a token, `/api/payment` returns a demo-mode link instead of a checkout. Purchase state on the client is stored in `localStorage`.
- **Storage.** Turso (libSQL) when `TURSO_DATABASE_URL` is set, otherwise a local SQLite file under `data/` (`DB_PATH`). The database file and `.env.local` are not meant to be committed or served.
- **Optional third parties.** AdSense slots and Firebase Google sign-in run client-side and only when their `NEXT_PUBLIC_*` variables are set. There is no telemetry or analytics written by the project itself.
- **Android shell.** `android/` holds a Capacitor project that loads a hosted URL. No APK is published.

### Known limitations, not vulnerabilities

The following are documented in the README and are known:

- the run routes executing arbitrary code without isolation;
- forgeable bearer tokens and client-reported leaderboard and ad revenue values;
- the disabled APK workflow and the unpublished APK URL in `public/version.json`.

A report that shows a new way to use any of these is welcome, especially with a concrete fix, but it will be treated as hardening work rather than an undisclosed vulnerability.

### Out of scope

Vulnerabilities in Vercel, Turso, Gumroad, Google AdSense, Firebase or GitHub themselves; findings that require the attacker to already control the server, the browser or the database; and reports produced only by automated scanners without a demonstrated impact on CodeCrafter.
