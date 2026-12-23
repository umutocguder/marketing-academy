# Marketing & Growth Engineering Academy — Project Rules & Architecture

## Overview
- **Project Name:** Marketing & Growth Engineering Academy (`marketing-academy`)
- **Location:** `/Users/umut/mycodespaces/marketing-academy`
- **Live URL:** `https://marketing.11hopem.com`
- **GitHub Repository:** `https://github.com/umutocguder/marketing-academy` (Private)
- **Purpose:** Interactive self-study platform, AARRR funnel & unit economics simulator (CAC, LTV, ROAS, Payback Period, K-Factor), copywriting grader, and hands-on marketing homework lab built for software engineers.

## Tech Stack & Architecture
- **Runtime:** Pure ES Modules (`type: "module"`), zero external dependencies for deterministic fast execution.
- **Core Engine:** `src/lib/marketingEngine.js` (AARRR math, LTV/CAC diagnostics, K-Factor viral loops, copywriting heuristic scorer, 8 curriculum modules, 4 case-study homeworks, 6-question mastery quiz).
- **Frontend UI:** `public/index.html` + `src/app.js` (synced to `public/src/app.js` via `npm run build`).
- **Telemetry:** `src/telemetry/firebaseLogger.js` (Rule 7 & Rule 18 non-blocking Firestore REST + localStorage custody).
- **Backup:** `scripts/backupService.js` (Rule 17 SHA-256 snapshot verification).

## Commands
- `npm run build`: Syncs `src/` to `public/src/` and generates SHA-256 backup snapshot.
- `npm run lint`: Verifies `Created by 11Hopem` headers, zero forbidden corporate suffixes, and zero Turkish characters in code comments.
- `npm test`: Runs automated unit tests via Node.js native test runner (`node --test tests/*.test.js`).
- `npm start`: Serves `public/` locally on port 3000.

## Mandatory Rules
- **Brand Identity:** Every source file must start with the `Created by 11Hopem` header. Footer links must point to `https://11hopem.com`.

## Shared rules
Language, tests, signature, branches, commits, publishing and security follow the shared rules: read `/Users/umut/AGENTS.md` first.
Work on `dev`; `master` is only for shipped versions: `/Users/umut/ai-context/kurallar/git-ve-yayin.md`.
