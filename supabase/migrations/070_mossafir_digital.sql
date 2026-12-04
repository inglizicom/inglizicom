-- 070_mossafir_digital.sql
-- MOSSAFIR interactive (/mossafir): the conversation and functional English
-- Student's Book (B1) as a clickable app, sold like the other interactive
-- books (066-069) and with the same sign-in (the student's token, the same
-- session cookie). Its own date and its own progress:
--
--   crm_students.mossafir_access_until   the last day the student may use it
--                                        (Morocco day); null = not bought
--   mossafir_progress                    one row per student, the shape of
--                                        viiza_progress; written by the app's
--                                        server route, read by staff
--
-- Re-running this file is a no-op.

alter table public.crm_students add column if not exists mossafir_access_until date;

comment on column public.crm_students.mossafir_access_until is
  'MOSSAFIR interactive (/mossafir): the last day the student may use it (Africa/Casablanca). Null = no access.';

create table if not exists public.mossafir_progress (
  student_id  uuid primary key references public.crm_students(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

alter table public.mossafir_progress enable row level security;
drop policy if exists mossafir_progress_staff_read on public.mossafir_progress;
create policy mossafir_progress_staff_read on public.mossafir_progress
  for select using (public.is_crm_staff(auth.uid()));
revoke insert, update, delete on public.mossafir_progress from anon, authenticated;
revoke all on public.mossafir_progress from anon;
