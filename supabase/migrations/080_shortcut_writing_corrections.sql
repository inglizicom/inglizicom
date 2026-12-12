-- 080_shortcut_writing_corrections.sql
-- English Shortcut: the teacher's correction of a handwritten page reaches the student like the video corrections
-- of 079 (2026-12-12). A page already has `reviewed_at` and a staff `note` (077); the note is now the correction the
-- student reads in the app, so it may be as long as a video correction (3000 characters), and `seen_at` is the moment
-- the student opened it (clears the bell). /api/shortcut/inbox lists both kinds. Re-running this file is a no-op.

alter table public.shortcut_writing add column if not exists seen_at timestamptz;

alter table public.shortcut_writing drop constraint if exists shortcut_writing_note_check;
alter table public.shortcut_writing add constraint shortcut_writing_note_check check (note is null or length(note) <= 3000);
