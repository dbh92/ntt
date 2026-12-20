# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

"Nghiện Tiếng Trung": a Chinese-learning web app (Pinyin, HSK 1–3) for Vietnamese speakers, with a free tier and Premium. All UI text, code comments, route slugs (`/hoc`, `/on-tap`, `/dang-nhap`…) and docs are in Vietnamese. Keep new user-facing text and comments in Vietnamese to match. `README.md` is the operator's guide (admin workflows, env vars, cron, offline) and is in Vietnamese.

Stack: Next.js 16.5 (App Router, `cacheComponents: true`), React 19.3, Tailwind 4 (via `@tailwindcss/turbopack` loader), Drizzle ORM on PostgreSQL/PGlite, Better Auth, ts-fsrs, hanzi-writer, pinyin-pro, motion. Next 16 differs from older versions: read `node_modules/next/dist/docs/` before using Next APIs (see AGENTS.md).

## Commands

```bash
npm run dev            # runs scripts/copy-hanzi-data.ts first (predev), then next dev on :3000
npm run build          # prebuild: copy hanzi data + content check; fails on content errors
npm start              # serve the build (only way to test the service worker / offline mode)
npm run typecheck      # tsc --noEmit
npm run lint           # eslint (next core-web-vitals + typescript)
npm test               # node:test via tsx, runs src/**/*.test.ts (pure logic in src/lib)
npx tsx --test src/lib/mock-exam.test.ts   # a single test file
npm run content:check  # validate lesson content (pinyin vs pinyin-pro, syllable/Hán Việt counts, duplicate ids, arrange tokens)
npm run pinyin:build   # regenerate src/content/generated/*.json (pinyin chart, syllables)
npm run db:generate    # drizzle-kit: new migration in drizzle/ after editing src/server/db/schema.ts
```

Tests use Node's built-in `node:test` + `node:assert` (no Vitest/Jest). They cover only pure modules in `src/lib/`; anything importing `server-only` (`src/server/*`) can't be imported in tests. Generators are random, so tests assert invariants over many runs. Verify other changes with `typecheck`, `lint`, `content:check`, and by running the app.

After adding a route, run `npx next typegen` (or start `next dev`) before `tsc`, otherwise `PageProps<"/new/[param]">` fails to type-check.

Local login: `admin@nghientiengtrung.local` / `matkhau123` (admin because it is in `ADMIN_EMAILS` in `.env.local`).

## Architecture

### Database (`src/server/db/`)
- `getDb()` creates the connection lazily (never at import, so `next build` doesn't open a DB) and awaits migrations from `drizzle/` before returning. Migrations run automatically at startup; there is no separate migrate command.
- With `DATABASE_URL` → real Postgres (`postgres-js`). Without it → PGlite (embedded Postgres, WASM) stored in `.data/pglite`. Delete that folder (with dev stopped) to reset the DB. PGlite is listed in `serverExternalPackages`.
- The DB holds only user data (accounts, progress, FSRS review cards, orders, membership, stats). **Lesson content is not in the DB.**

### Content (`src/content/`)
- Lessons are typed TypeScript files (`pinyin-course.ts`, `hsk1-chang-*.ts`, `hsk2-chang-*.ts`; types in `types.ts`). `Lesson` is a union: `kind: "pinyin"` (blocks) or `kind: "hsk"` (words, dialogues, grammar, characters, exercises).
- `index.ts` is the registry: `units` (4 lessons per unit, each with a `level` label), `allLessons`, `getLesson`, `getWord`, and the paywall rule `isFreeLesson` (pinyin lessons are always free; HSK lessons with `number <= FREE_HSK_LESSONS`).
- Word `id`s must be unique across the whole course: review cards and stats are keyed by them.
- Vocabulary book, quick practice, dictation, unit tests, and tone drills derive their items from lesson content automatically. Nothing extra to register.
- HSK content is being realigned to the HSK 3.0 standard (textbook 《新HSK教程》, originals in `F:\HSK`; plan and word lists in `docs/hsk-3.0/`). New lessons live in `hsk1-chang-*.ts`, match the textbook lesson of the same number, and carry `hsk3: { level, lesson }`. For those, `content:check` requires a card for every standard word of that lesson (list in `scripts/data/hsk3.ts`) and fails on any character in dialogues/examples/grammar/arrange not yet learned (cast names 阮兰, 王明, 李老师 are allowed). Write dialogues ourselves; never copy the textbook's texts, exercises or audio. Until the migration ends, `index.ts` keeps the old lessons after the new ones, minus words that moved (old lessons left with < 4 words are dropped) and renumbered.
- Short reading stories (`stories.ts`, route `/truyen`) sit after a lesson (`afterLesson`) and share its paywall rule. `src/lib/story.ts` segments sentences by longest match against the words of lessons up to `afterLesson` plus the story's `glossary`; `content:check` fails on any character outside that set. Segmentation runs on the server (`readyStory`), so the client gets tokens, not the whole word list.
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

### Mock HSK exams (`/thi-thu`)
- `src/lib/mock-exam.ts` generates HSK 1/2/3 mock exams in the HSK 3.0 format (sample tests in the workbooks; table in `docs/hsk-3.0/lo-trinh.md` §4) from lesson content (words, dialogue lines, Q→A pairs, example sentences, arrange items). `EXAMS` lists each level's parts (`L*`, `R*`, `W*`), each with a `kind` that picks the generator, plus counts and time limits. Each section (Listening, Reading, Writing for HSK 2/3) is scaled to 100; pass at 60% of the total (`maxScore`, `passScore`). Item `type` is `choice`, `write` (handwrite one character with hanzi-writer in exam mode, no outline) or `arrange`; the learner's answer is correct when it equals `answerId`.
- Fill-in-the-blank avoids ambiguous answers heuristically: distractors must differ in part of speech from the answer and exclude loose categories (`LOOSE_POS`), and no blank at sentence start or before 们. It is not airtight; check new rules against sampled exams.
- Exams are built on the server in `(focus)/thi-thu/[level]` (after `io()`, since they're random) and by the `newMockExam` action for retries. `saveMockExam` recomputes the score from per-section correct counts and stores every attempt in `mock_exams`. Premium-only via `canAccessExam`.

### Placement test (`/kiem-tra-dau-vao`)
- `src/lib/placement.ts`: stages Pinyin → HSK 1 → HSK 2 → HSK 3, each a few choice items (Pinyin: hear a word, pick the right tones; HSK: sampled from `buildMockExam`). Passing a stage unlocks the next; the learner starts at the first lesson of the first stage not passed. Open to guests; the first stage is built on the page, later ones by the `placementStage` action.
- `savePlacement` stores that lesson in `user_stats.start_lesson`. `firstUnfinished` (path map, "next lesson") skips unfinished lessons before it; nothing is marked as completed.

### Other notable libs (`src/lib/`)
- `srs.ts`: FSRS scheduler and card (de)serialization.
- `lesson-steps.ts`: step ids per lesson kind (HSK: vocab/dialogue/grammar/hanzi/practice; Pinyin: learn/drill).
- `quiz.ts` (`PASS_SCORE`, unit-test generation), `dictation.ts` (pinyin answer grading, accepts tone sandhi), `tone-drill.ts`, `achievements.ts`.
- `audio.ts`: browser speech synthesis, preferring recorded mp3s listed in `public/audio/manifest.json`. Real recordings come later from the owner; for now improve the browser-TTS path. `components/chinese/voice-check.tsx` warns learners whose device has no Chinese voice.

### Config
`src/config/site.ts` holds pricing, plan benefits, daily goals, legal/operator info, and `siteUrl`.

`docs/cong-nghe.md` is the original technology plan. Some of it was never built (Serwist, Azure TTS, R2, Vitest/Playwright, PostHog). Trust the code over that doc.
