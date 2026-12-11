# CLAUDE.md

This file guides Claude Code (claude.ai/code) when it works in this repository.

## What this is

Inglizi.com (إنجليزي.كوم) teaches English to Arabic speakers. Everything runs from one Next.js 14 App Router app, and middleware routes requests to four surfaces by hostname:

| Host | Serves | Code |
|---|---|---|
| `inglizi.com` | Marketing site, courses, level test, blog, pricing | `src/app/(public)/*` (shared Header/Footer/ChatBot layout), plus `free`, `gcc`, `ebook`, `private/lessons` |
| `student.` / `space.` / `my.inglizi.com` | Student portal | every path is rewritten to `src/app/student-space/page.tsx` (one very large client component) |
| `teacher.inglizi.com` | `/` → public teacher directory (`teacher-showcase`); any other path → `/teacher/*` workspace | `src/app/teacher/*`, `src/app/teacher-showcase/*` |
| `admin.inglizi.com` | Staff CRM. Clean paths map to `/sales/*` and `/admin/*` through `ADMIN_ROUTES` | `src/app/sales/*`, `src/app/admin/*`, `src/app/crm-login` |

All of this routing lives in [src/middleware.ts](src/middleware.ts). For local development, use hosts like `admin.localhost:3000`, `teacher.localhost:3000` and `student.localhost:3000`, or add the query flags `?_admin=1`, `?_teacher=1` or `?_student=1`. A new admin-domain page needs an entry in `ADMIN_ROUTES`. CRM links should build their paths with `useCrmBasePath()` ([src/lib/use-crm-path.ts](src/lib/use-crm-path.ts)), which returns `''` on the admin domain and `/sales` everywhere else.

The UI is Arabic and right-to-left: the root layout sets `<html lang="ar" dir="rtl">`. User-facing copy is in Arabic. Code comments and developer docs are in English.

## Commands

```bash
npm run dev          # next dev on :3000
npm run build        # production build
npm run typecheck    # tsc --noEmit (strict); there is no ESLint config, so this is the main static check
npm test             # test:unit + test:db
npm run test:unit    # node --test tests/unit/   (needs Node ≥ 22.18: imports .ts directly through type stripping)
npm run test:db      # node supabase/tests/run-db-tests.mjs  (in-process Postgres via PGlite, touches no real project)
node --test --test-name-pattern="teacher isolation" supabase/tests/run-db-tests.mjs   # run a single describe/it
npm run test:e2e     # Playwright smoke tests (e2e/), desktop + phone, installed Chrome
npx playwright test --project=desktop e2e/crm.spec.ts   # one file, one viewport
```

The e2e suite starts its own `next dev` on port 3123 with a separate build folder (`.next-e2e`, via `NEXT_DIST_DIR`) and a fake Supabase URL. [e2e/mock.ts](e2e/mock.ts) answers every Supabase request with fixed data and records calls, so it never touches the real project and needs no secrets. Add a page to the route lists in `e2e/crm.spec.ts` / `e2e/spaces.spec.ts` when you add one.

The one-off AI content generators in `scripts/gen-*.mjs` write straight to the production Supabase. Run them as `node --env-file=.env.local scripts/<name>.mjs`, and only when asked to.

`git` is not on PATH in this Windows/PowerShell environment.

## Architecture

### Data: Supabase, mostly called from the client
- [src/lib/supabase.ts](src/lib/supabase.ts) holds the browser client (anon key). Most pages are `'use client'` and query Supabase directly through the helper modules in `src/lib/*-db.ts`, `teachers.ts`, `lms.ts` and `student-portal.ts`. Keep Supabase calls in those `src/lib` modules, not in components.
- Security is enforced in Postgres through RLS and `security definer` RPCs, not in the UI. Teachers get zero rows from the `crm_*` tables. They only reach data through RPCs such as `teacher_overview`, `teacher_my_students` and `teacher_class_roster`, which return masked phone numbers. Staff RPCs call `require_staff()`.
- Server-only work uses the service-role key in API routes (`src/app/api/**/route.ts`, `runtime = 'nodejs'`) and in [src/lib/teacher-public.ts](src/lib/teacher-public.ts). These routes authenticate the caller from a `Authorization: Bearer <access token>` header and then check `profiles.role`. Never import a service-role module into client code. Routes that spend money or act in the academy's name (AI generation, image search, WhatsApp sending) are staff-only through `isStaffRequest` ([src/lib/staff-auth.ts](src/lib/staff-auth.ts)); the browser sends the token with `authHeader()` from `lib/lms.ts`. Public AI routes (voice, chatbot, practice, level-test grading) are limited per visitor with `rateLimiter` (`lib/rate-limit.ts`).
- The `@/*` alias resolves to `src/*`.

### Auth and roles
- `AuthProvider` ([src/lib/auth-context.tsx](src/lib/auth-context.tsx)) wraps the whole app in the root layout, together with `ProfileProvider` and `FeatureAccessProvider`.
- `profiles.role` is one of `student`, `assistant`, `founder` or `teacher`. A user with `is_admin = true` and no explicit role counts as a founder.
- Guards are client components:
  - `StaffGuard mode="staff"` protects `/sales` and lets founders and assistants in.
  - `StaffGuard mode="founder"` protects `/admin` and redirects assistants to `/sales`.
  - `TeacherGuard` protects `/teacher`, except `/teacher/login`. It admits teachers, and founders as a read-only "preview". It creates the `teacher_profiles` row the first time a teacher visits.
- The student portal has its own login flow with codes, device IDs and WhatsApp OTP (`/api/auth/send-otp`, `/api/auth/verify-otp`).

### Home page (`src/app/(public)/page.tsx`)
- In the books' look (navy, saffron, red on paper, sharp corners; `.book-face` / `.book-en` in globals.css). Its pictures are in `public/home`; the explaining loops are rendered from `videos/trailer/src/home` (`node scripts/render-home.mjs`). The lead character in all pictures is the teacher, drawn from `videos/trailer/character/teacher.png` (`scripts/make-character.mjs`). The other public pages share the look through `components/site/kit.tsx` and the `.site-theme` class (the `(public)` layout, `/free`, `/gcc`): it repaints Tailwind's colour families (including `brand` and `slate`) navy, saffron, red and paper, squares corners and sets Kufi headings. `PageHero` takes a drawing from `public/home/art` through `art`.

### Student space (`src/app/student-space`)
- Two versions while the redesign rolls out (migration 071): `page.tsx` asks `student_new_space(token)` and opens `NewSpace.tsx` (with `tabs/`) or `classic/ClassicSpace.tsx` (frozen; delete it once everyone is switched). Staff switch one student on their CRM profile; a founder switches everyone in `/admin/settings`. The demo shows the classic one unless the URL has `new=1`.

### English Shortcut front page (`/challenge`)
- `/challenge` is the public, searchable sales page of English Shortcut (`_app/Landing.tsx`: what it is, a day in four real app screens from `public/shortcut/screens`, the five weeks, the price table, FAQ); its numbers are counted from `src/data/shortcut`, the price is `SHORTCUT_PRICE_MAD` in `data/shortcut/price.ts` (also used by the home page, the app and the CRM form). Day 1 is free with no sign-in (`/shortcut/1`); buying goes through WhatsApp, which sends the buyer a token. The old LA KAART-based challenge is gone: `/challenge/[day]` only redirects to `/shortcut/[day]` (old links and QR codes). What stays of it: `src/data/challenge` (the A5 mini books in `admin/shortcut-book` and the interactive day videos in `videos/trailer`) and the old video uploads (`/api/challenge/video`, `/sales/challenge-videos`, migration 073).

### English Shortcut (`/shortcut`, 200 MAD)
- Stand-alone 30-day speaking app in the books' look (paper, navy header, white cards with a thick top rule; tokens in `_app/ui.tsx`). Day 1 is free for anyone (a guest does it on their device and is offered the full challenge at the end); the dashboard and days 2–30 render `_app/Lock.tsx` unless the `shortcut_session` cookie is valid (`_app/gate.tsx`, checked in each page). The buyer opens it with the phone number given to the academy plus a code made from that number (HMAC under `SHORTCUT_SECRET`, falling back to `VIIZA_SESSION_SECRET`; no database): `src/lib/shortcut-access.ts`, `POST /api/shortcut/unlock`, and `node --env-file=.env.local scripts/shortcut-code.mjs <phone>` to make a code. Buyers are followed in the CRM (`/sales/shortcut`, migration 075): staff add a buyer and the database makes their own token (`shortcut_buyers.token`, XXXX-XXXX), which opens the app with their phone number when the status is paid or free; older phone + code openers get a row on unlocking. The app sends a progress snapshot (`/api/shortcut/progress`, `lib/shortcut-buyers.ts`) on opening and after each action; the page's numbers are `lib/shortcut-metrics.ts` (tested). The free day is counted (migration 076): a guest device gets a random visitor id (`_app/trial.ts`) and reports how far it got (`/api/shortcut/trial`, table `shortcut_trial`, with the first `?src=`); at the end it can leave a name and WhatsApp number (`/api/shortcut/lead`), which makes a buyer row with status lead and source `free_day`; unlocking on the same device links the visit to the buyer (`lib/shortcut-trial.ts`). The CRM page shows that funnel step by step and a "ذكّره" WhatsApp button whose message fits the buyer's stage (`reminderStage` / `reminderMessage` in `shortcut-metrics.ts`). Days grow: 8 words, 5 expressions and 6 conversation lines in week 1, 10 / 6 / 8 on days 7–18, 12 / 7 / 10 from day 19 (`content.ts`, `days.ts`; every word has one of the book's drawings). A day has ten steps (`PHASES` in `_app/store.ts`): the two recordings are required but may be voice only, turned into a video on the device (`VideoRec.tsx`, after a "read and accepted" notice that no face or body need show); the last step is the conversation written by hand from memory, with the speech's new lines (the whole speech on day 1 and review days: `speechToWrite`), photographed and sent (`/api/shortcut/writing`, migration 077: private bucket `shortcut-writing`, one folder per buyer, shown in the buyer's file in the CRM). Days finished before that step existed (`doneAt`) count it done. At the end of each day the student downloads that day's sheet: a PDF in the books' look with the teacher's name (Hamza El Qasraoui, as in the books), the day's words (drawings), expressions, whole conversation and their own speech (name and city from `shortcut.me`), one page or two (the conversation and speech move to page 2 when the day runs long, and leftover room becomes ruled lines for the step-10 writing); the dashboard lists every finished day's sheet, and after day 30 the whole notebook (cover, every day, A–Z index) is one file. `lib/shortcut-sheet.ts` (HTML, tested) printed by headless Chrome in `/api/shortcut/sheet?day=<n|all>&name=&city=` (day 1 free, the rest need the session cookie; drawings are redrawn as JPEGs in the page; a page too long is shrunk with `zoom`, never a transform, which Chrome's print layout ignores); buttons in `_app/Sheet.tsx`. After day 30 the student gets a certificate drawn on the device (`_app/Certificate.tsx`, 1080×1350, download or share); under it, "أريد المستوى التالي" records a waitlist request for an A1 → A2 challenge (event `next_level`, once per buyer, migration 078; WhatsApp fallback), counted and filtered in the CRM. The daily speech is a different talk every day (`data/shortcut/speeches.ts`, 30 speeches with titles, 5 lines on day 1 growing to 12 on day 30, review days retell the weeks; `{name}`/`{city}` filled in); the writing step asks for the whole speech only on day 1 and review days. Recordings stay on the device unless the buyer presses "send to your teacher" (`_app/send.ts`, `VideoRec` `send` prop, buyers only, not guests): `POST /api/shortcut/video` makes a `shortcut_videos` row (migration 079) and a signed upload URL, the browser uploads straight to the private bucket `shortcut-videos` (Vercel's 4.5 MB body limit), `PATCH` confirms the file arrived. Staff correct them in the CRM (`/sales/shortcut`: queue "فيديوهات تنتظر التصحيح" and `VideosFolder` in each buyer's file, `_Videos.tsx`, helpers in `lib/shortcut-db.ts`); the correction reaches the student as an in-app notification (bell + banner, `_app/Inbox.tsx`, `/api/shortcut/inbox`; buyers have no Supabase account, so no push) and the CRM can also send it by WhatsApp. The `/challenge` page has a download section (`#download`, previews in `public/shortcut/sheet-*.webp`). Every fixed English line is recorded with OpenAI (teacher, speaker A, speaker B; slow and normal) in `public/shortcut/audio`: `node --env-file=.env.local scripts/gen-shortcut-audio.mjs` records only new lines and rewrites `data/shortcut/audio-keys.ts`; `speak()` plays a recording when there is one and the device's voice otherwise. Word drawings are the book's (`SHORTCUT` in `words.py`).

### Lessons and exercises (student space)
- A lesson is video then exercise on one full screen: `VideoPlayer` `onNext` hands over to `QuizRunner` (one question at a time, missed ones come back until all are right, then the next lesson). No popup on closing. Choices are shuffled on screen (`lib/use-choice-order`); write a question as "تعليمة عربية: English". The A0 → A1 quizzes are hand-written in migration 074 (old ones in `lms_quiz_backup`). Game word drawings: `public/games`, cut from `videos/trailer/character/words`.

### LA KAART printed book (`/admin/level1-book`)
- `bindBook` (`data/level1-book-pages.ts`, tested) lays the sheets for binding on the right (opens like an Arabic book), double-sided: blank cover insides, contents as a spread, units starting a new leaf, a multiple of four. The identity is the student space's (navy, brick red, saffron, paper, square cards; Bricolage + Alexandria; binding gutter; folio on the outer corner): `KAART`, `KAART_LOOK` and `KaartHeader` in `_blocks.tsx`; other books keep their own look. Words have drawings instead of emoji, added unit by unit: jobs and the cutting script are in `videos/trailer/character/book` (it writes `data/book-pictures.ts` and `public/books/lakaart/pictures`); a block shows drawings only when all its words have one (all 353 book words are drawn; `cut.py` evens each picture's background to the frame's paper tone, and a block of 8 or more cards uses a lower frame, `cardFrame`, so the page's text keeps its size). The covers are `public/covers/lakaart/book-*.jpg`. Arabic is set in 'Kaart Arabic' (Alexandria at 80%) so it stays quieter than the English; `ExerciseCard` lays exercises out as worksheets. Every page head is `KaartHeader`: a saffron band with the unit block and a QR code, the lesson's audio page on lessons 1–19 and the same page in the app (`kaartUrl`, `/lakart/<unit>`) everywhere else, so a change to the book shows in `/lakart` by itself. Examples are shown with pictures, not plain text: the `shots` block (picture key, sentence, Arabic) and `scene` (one drawing beside a short exchange); conversations colour each speaker (`speakersOf`). A page added to a recorded lesson uses `{ t: 'pageBreak', extra: true }` and prints as "03b", so no later page number moves. New drawings: add `key|description` to `AUDIT`/`words.py`, `make-jobs.py`, `make-character.mjs`, then `cut.py`. Exercise pages are capped at zoom 1.04 and set in small type; add questions rather than letting them zoom. Lessons 1–19 are on video, so their page numbers must not move. The printed book carries no exercises (`buildLevel1Pages(..., { exercises: false })`: they are built separately; /lakart keeps them). Readings carry a wide 3:1 picture (`public/books/lakaart/readings`, matched by the text's first words in `READING_PICTURES`; drawn two per sheet, `videos/trailer/character/book/readings.json`). Teaching diagrams drawn in SVG (the two clocks with past / to, AM / PM, the week, how often as a week of dots, this / that / these / those at a distance, the verb table) are the blocks `clockGuide`, `ampm`, `week`, `frequency`, `demo`, `conj` in `admin/level1-book/_guides.tsx`; conversations (`data-talk`) grow into leftover page room; a `shots` card whose sentence says can't / don't / never is marked red with a cross; lessons 20–25 show every drawn word as picture cards (`groupBlocks`, `EXPR_PICS` in `level1-book-more.ts`). A unit's title page shows a mosaic of its drawn words (`divider.pics`). The same drawings and sentences feed the student space's games: `data/kaart-packs.ts` makes a pack per unit (words with their drawing, example sentences), played in cards, quiz, pairs, missing letters and sentence building (`games/WordGame.tsx`). Every conversation has a wide 3:1 scene drawn for it (`public/books/lakaart/talks/t01…t34.webp`, matched by the first two lines in `TALK_PICTURES`, book order; two panels per sheet, cut from `talk-N.png`): the scene across the top, the lines in two compact columns below, and the conversation gets its own page. `qacards` (picture, question, answer, Arabic) are the question-and-answer cards. The six samples in `public/books/lakaart` are captures of these pages.

### LA KAART vocabulary book, workbook and app home
- `/admin/level1-wordbook` (`data/level1-wordbook.ts`): every unit's words as drawn picture cards, its sentences as picture cards, an A–Z index; words come from `unitContent`, so book, app and vocabulary book agree. `/admin/level1-workbook` (`data/level1-workbook.ts`): every exercise of the full build (`exercises: true`) with the app's numbering, tests, reviews and the answer key. Both use `bindBook` and the course book's renderer. The old emoji book stays at `/admin/level1-vocab`. In `/lakart`, words, flashcards, sentences, conversations (`talkPicture`) and readings (`readingPicture`) show the drawings, and the home cards use `unitCovers()` (`kaart-packs.ts`).

### Free course preview (`/courses/a0-a1`)
- `components/course/FreeLessons.tsx` + `data/free-lessons.ts`: four real lessons of the A0 → A1 course, each followed by a hand-written exercise, the sign-up from the fifth. Only the open lessons carry a YouTube id. The home and challenge loops show the teacher doing a day: `videos/trailer/src/home/Teacher.tsx`, poses in `public/home/pose` there (from `character/poses`).

### Weekly student report
- `src/lib/weekly-report.ts` (rules and HTML, tested) and `weekly-report-server.ts` (data, PDF through headless Chrome, WhatsApp document template). Staff download or send one from the student's CRM file; the Monday cron `/api/reports/weekly` sends to everyone only when `WEEKLY_REPORT_ENABLED=1`.

### Teacher space (`src/app/teacher`)
- [TeacherRoot.tsx](src/app/teacher/TeacherRoot.tsx) wraps every page in `TeacherGuard`, then `TeacherShell`, which holds the nav. Its sections are today, groups, classes, students, reports, materials, earnings, schedule, reviews and profile.
- The dashboard and profile pages are built from `_kit.tsx`: `Surface`, `Kpi`, `CardHead`, `Btn`/`ShareBtn`, `Face` and `profileChecklist`. The look is ivory ground, white soft-shadow cards and one dark hero, with gold `#C8973F` as the accent. Its private design system lives in underscore files: `_ds.tsx` (tokens `T`, `GRAD`, motion presets, primitives), `_paper.tsx` (editorial "Band"/figure layout), `_ui.tsx`, `_charts.tsx` (Recharts) and `_motion.tsx`. The look is warm paper: the `paper.*` and `domain.*` colours plus the `font-paper` and `font-plex` families in [tailwind.config.js](tailwind.config.js).
- The data layer and types are in [src/lib/teachers.ts](src/lib/teachers.ts) (`TeacherProfile`, `TeacherProfileFull`, `TeacherOverview` and others). The public profile type and its fetch are in `src/lib/teacher-public.ts`.
- Public profile rendering is handled by [TeacherPublicProfileView.tsx](src/components/teachers/TeacherPublicProfileView.tsx), used by `teacher-showcase/[teacherId]` (ISR, `revalidate = 60`). There is also an older `(public)/teachers/[teacherId]` page.
- Demo mode works without any backend. Add `?demo=1` (it is remembered in sessionStorage). The teacher mock data is in `src/app/teacher/_demo.ts` and `teacher/profile/demoData.ts`. The student portal uses `src/lib/demo.ts`. `/teacher-showcase/demo` renders `DEMO_PUBLIC_TEACHER`.

### CRM (`src/app/sales`, `src/app/admin`)
- Leads, students, payments, live classes (with attendance), teachers, broadcasts, gamification and support, for all staff. The teachers page is one component served at `/sales/teachers` (staff) and `/admin/teachers`; inside it only a founder can change a teacher's pay (also enforced by `guard_teacher_profile_fields`, migration 058) or delete an account. Founders also get analytics, Team & payroll (`admin/team`: staff, salaries, payouts, the audit trail) and course and lesson builders (`admin/present/*`, which are very large files).
- Every write a founder or assistant makes to the main CRM tables is recorded in `crm_activity_log` by a database trigger (`audit_staff_change`, migration 057). Don't add browser-side `logActivity` calls for those; only server-route actions (account creation) need one.
- The academy brings the students (061). Each `crm_payments` row carries `teacher_id`, the teacher whose lessons it pays for: a trigger fills it when the student has exactly one teacher (assigned or seated in their class), staff pick it in the student's payments tab otherwise. A teacher's revenue, revenue-share pay (`teacher_side_revenue`, `founder_payroll`), the CRM "by teacher" breakdown and the monthly report (`teacher_month_report`, PDF in `src/components/teacher-report`) all use that link, never `origin_teacher_id` (kept as history). Only teachers with `teacher_profiles.can_add_students` (founder-set) may add students or declare payments.
- Notifications (062): staff and teachers get rows in `notifications` (bell: [NotificationBell.tsx](src/components/notifications/NotificationBell.tsx), pages `/sales/notifications`, `/teacher/notifications`); students keep `student_notifications` (their bell in the portal). Events are database triggers (payments, payouts, assignments, absences, sessions, month notes) plus `notify_scheduled()` from the daily cron; add new events there with `notify_profile` / `notify_staff` / `notify_student` and a `dedupe_key`, not from the browser. Sending is targeted only (`staff_send_notification`, `teacher_send_notification`, `student_send_notification`), and every send is logged in `notification_messages`, which staff read. Pushes: a statement trigger calls `/api/notifications/dispatch` through pg_net (secret in `notify_settings`); the dispatcher and the cron deliver whatever `notifications_claim_push()` returns.
- Shared pieces live in `src/app/sales/_components` (KpiCard, Charts, Avatar), `src/components/crm/kit.tsx` and `src/components/analytics/*`.
- The metric definitions in `src/lib/enrollment-metrics.ts` and `crm-stats.ts` are tested. Business dates use the Morocco clock (Africa/Casablanca).

### Content
- Course and lesson content is static TypeScript under `src/data`. Some of these files are huge, for example `writing-course.ts` at about 680 KB. Read them with offsets or grep rather than reading them whole.
- `play/` and `sahla/` are standalone static HTML sites, each deployed as its own Vercel project. They are not part of the Next build. See [docs/SAHLA_SUBDOMAIN.md](docs/SAHLA_SUBDOMAIN.md). `public/units/unit-4` is the source of truth for the copies in `sahla/units/unit-4`.

### Database migrations (`supabase/migrations`)
- Files are numbered `NNN_name.sql` and must be idempotent, so re-applying one changes nothing. The DB tests check this.
- Migrations 001–046 cannot be replayed. Tests start from `supabase/tests/000_legacy_baseline.sql`, a production snapshot at 046, and apply 047 onward. `baseline-fidelity.json` pins the md5 of each production function to catch drift.
- Every new table needs RLS. New RPCs should be revoked from `anon` and should check roles with `require_staff()` or `auth.uid()`.
- Migrations are applied by hand, through Supabase MCP `apply_migration`, `supabase db push` or the SQL editor, in order. Deploy runbook: [docs/online-classes-enrollment.md](docs/online-classes-enrollment.md).
- When you add a migration, add behavioural tests to `supabase/tests/run-db-tests.mjs`, using the helpers in `fixtures.mjs`.

## Environment

The variables live in `.env.local`, which is gitignored:

| Purpose | Variables |
|---|---|
| Supabase | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| AI | `OPENAI_API_KEY`, `GEMINI_API_KEY` (TTS) |
| Images | `UNSPLASH_ACCESS_KEY`, `GOOGLE_CSE_KEY` / `GOOGLE_CSE_CX` |
| Web push | `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` |
| WhatsApp Cloud API | `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`, `WHATSAPP_TPL_*` |
| Cron | `CRON_SECRET` |

Vercel runs one cron, `/api/cron/daily-reminders`, daily at 08:00 ([vercel.json](vercel.json)). The app is also a PWA (`public/sw.js`, `manifest.webmanifest`). Middleware must keep passing `sw.js`, `manifest.webmanifest`, `/offline` and `/icons/*` through on every host.

## Conventions
- Match the comment style in the surrounding code. Files open with a doc comment that explains why the code is shaped the way it is.
- Use Tailwind for styling, with arbitrary values where the design calls for them. Icons come from `lucide-react`, animation from `framer-motion` and charts from `recharts`.
- The `/teacher` tree and staff pages are `noindex`. Keep it that way for anything behind a login.
- Do not break admin or CRM flows when changing shared `src/lib` modules. `teachers.ts` and the guards are used by both the teacher space and the CRM teachers page.
