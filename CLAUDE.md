# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

"Nghiền Tiếng Trung": a Chinese-learning web app (Pinyin, HSK 1–2) for Vietnamese speakers, with a free tier and Premium. All UI text, code comments, route slugs (`/hoc`, `/on-tap`, `/dang-nhap`…) and docs are in Vietnamese. Keep new user-facing text and comments in Vietnamese to match. `README.md` is the operator's guide (admin workflows, env vars, cron, offline) and is in Vietnamese.

Stack: Next.js 16.5 (App Router, `cacheComponents: true`), React 19.3, Tailwind 4 (via `@tailwindcss/turbopack` loader), Drizzle ORM on PostgreSQL/PGlite, Better Auth, ts-fsrs, hanzi-writer, pinyin-pro, motion. Next 16 differs from older versions: read `node_modules/next/dist/docs/` before using Next APIs (see AGENTS.md).

## Commands

```bash
npm run dev            # runs scripts/copy-hanzi-data.ts first (predev), then next dev on :3000
npm run build          # prebuild: copy hanzi data + content check; fails on content errors
npm start              # serve the build (only way to test the service worker / offline mode)
npm run typecheck      # tsc --noEmit
npm run lint           # eslint (next core-web-vitals + typescript)
npm run content:check  # validate lesson content (pinyin vs pinyin-pro, syllable/Hán Việt counts, duplicate ids, arrange tokens)
npm run pinyin:build   # regenerate src/content/generated/*.json (pinyin chart, syllables)
npm run db:generate    # drizzle-kit: new migration in drizzle/ after editing src/server/db/schema.ts
```

There is no test runner. Verify changes with `typecheck`, `lint`, `content:check`, and by running the app.

Local login: `admin@nghientiengtrung.local` / `matkhau123` (admin because it is in `ADMIN_EMAILS` in `.env.local`).

## Architecture

### Database (`src/server/db/`)
- `getDb()` creates the connection lazily (never at import, so `next build` doesn't open a DB) and awaits migrations from `drizzle/` before returning. Migrations run automatically at startup; there is no separate migrate command.
- With `DATABASE_URL` → real Postgres (`postgres-js`). Without it → PGlite (embedded Postgres, WASM) stored in `.data/pglite`. Delete that folder (with dev stopped) to reset the DB. PGlite is listed in `serverExternalPackages`.
- The DB holds only user data (accounts, progress, FSRS review cards, orders, membership, stats). **Lesson content is not in the DB.**

### Content (`src/content/`)
- Lessons are typed TypeScript files (`pinyin-course.ts`, `hsk1-part*.ts`, `hsk2-part*.ts`; types in `types.ts`). `Lesson` is a union: `kind: "pinyin"` (blocks) or `kind: "hsk"` (words, dialogues, grammar, characters, exercises).
- `index.ts` is the registry: `units` (4 lessons per unit, each with a `level` label), `allLessons`, `getLesson`, `getWord`, and the paywall rule `isFreeLesson` (pinyin lessons are always free; HSK lessons with `number <= FREE_HSK_LESSONS`).
- Word `id`s must be unique across the whole course: review cards and stats are keyed by them.
- Vocabulary book, quick practice, dictation, unit tests, and tone drills derive their items from lesson content automatically. Nothing extra to register.
- `scripts/copy-hanzi-data.ts` copies stroke data for every Han character in the content to `public/hanzi/<char>.json` (self-hosted, for offline use).

### Server layer (`src/server/`)
- `data.ts`: server-only reads. `getCurrentUser()` (React `cache`) reads `headers()` then `io()` **before** touching the DB, so prerendering stops there; call it inside `<Suspense>`. Also `requireUser`, `requireAdmin` (admin = email in `ADMIN_EMAILS`), and `canAccess` / `canAccessUnit` for the paywall.
- `actions.ts`: all mutations as Server Actions returning `Result` (`{ ok: true, ... }` or `{ ok: false, reason: "auth" | "locked" | "invalid" | "notfound" }`). Every action re-checks auth and access server-side.
- Learning actions (`saveLessonStep`, `saveUnitTest`, `savePractice`, `saveToneDrill`, `reviewWord`) take a trailing optional `at` timestamp, clamped by `studiedAt()` to the last 3 days, so offline results count toward the right streak day.
- `auth.ts`: Better Auth with the Drizzle adapter; Google login appears only when `GOOGLE_CLIENT_*` are set. Route handler at `src/app/api/auth/[...all]`.
- `email.ts`: sends through Resend, or prints the email to the dev console when `RESEND_API_KEY` is unset. `reminders.ts` + `api/cron/nhac-hoc` handle streak reminder emails (protected by `CRON_SECRET`).

### Paywall
Premium content is gated in Server Components: the page checks `canAccess` and renders `LockedLesson` instead, so locked content never reaches the client. Keep this pattern; don't send Premium lesson data to client components and filter there.

### Routing (`src/app/`)
Route groups pick the layout: `(site)` marketing/legal pages, `(app)` the app shell with sidebar/bottom nav, `(focus)` full-screen lesson/practice screens, `(auth)` login/signup/reset. Pages follow the `cacheComponents` pattern: a static shell, with request-dependent parts (`params`, user, progress) read inside a `<Suspense>` child component (see `(focus)/hoc/[slug]/page.tsx`).

### Offline / PWA
- `public/sw.js` is a hand-written service worker (disabled in `next dev`). It caches static assets and visited pages and never caches `NO_STORE` routes (admin, auth, account, checkout, api). Bump `VERSION` when changing caching behaviour. Its pages cache name must match `PAGES_CACHE` in `src/lib/offline.ts`.
- `src/lib/offline.ts` holds the client-side queue: `saveOrQueue(name, ...args)` calls the server action, or stores it in localStorage with the study time and replays it later. When adding a learning action that should work offline, register it in `ACTIONS`, `Args` and `ARITY` there, and give the server action a trailing `at?: string` parameter.

### Other notable libs (`src/lib/`)
- `srs.ts`: FSRS scheduler and card (de)serialization.
- `lesson-steps.ts`: step ids per lesson kind (HSK: vocab/dialogue/grammar/hanzi/practice; Pinyin: learn/drill).
- `quiz.ts` (`PASS_SCORE`, unit-test generation), `dictation.ts` (pinyin answer grading, accepts tone sandhi), `tone-drill.ts`, `achievements.ts`.
- `audio.ts`: browser speech synthesis, preferring recorded mp3s listed in `public/audio/manifest.json`.

### Config
`src/config/site.ts` holds pricing, plan benefits, daily goals, legal/operator info, and `siteUrl`.

`docs/cong-nghe.md` is the original technology plan. Some of it was never built (Serwist, Azure TTS, R2, Vitest/Playwright, PostHog). Trust the code over that doc.
