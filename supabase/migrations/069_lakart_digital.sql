-- 069_lakart_digital.sql
-- LA KAART interactive (/lakart): the Level 1 book (A0 → A1) as a clickable
-- app, sold like VIIZA and PIIRMI interactive (066-068) and with the same
-- sign-in (the student's token, the same session cookie). Its own date and
-- its own progress:
--
--   crm_students.lakart_access_until   the last day the student may use it
--                                      (Morocco day); null = not bought
--   lakart_progress                    one row per student, the shape of
--                                      viiza_progress; written by the app's
--                                      server route, read by staff
--
-- Re-running this file is a no-op.

alter table public.crm_students add column if not exists lakart_access_until date;

comment on column public.crm_students.lakart_access_until is
  'LA KAART interactive (/lakart): the last day the student may use it (Africa/Casablanca). Null = no access.';

create table if not exists public.lakart_progress (
  student_id  uuid primary key references public.crm_students(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

alter table public.lakart_progress enable row level security;
drop policy if exists lakart_progress_staff_read on public.lakart_progress;
create policy lakart_progress_staff_read on public.lakart_progress
  for select using (public.is_crm_staff(auth.uid()));
revoke insert, update, delete on public.lakart_progress from anon, authenticated;
revoke all on public.lakart_progress from anon;
