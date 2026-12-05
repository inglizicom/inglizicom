-- 071_student_space_rollout.sql
-- The new student space is rolled out student by student before everyone gets
-- it. Two switches, either one is enough:
--
--   crm_students.new_space                    staff turn it on for one student
--   student_space_settings.new_for_all        a founder turns it on for all
--
-- The portal asks student_new_space(token) which version to open. Students are
-- anonymous to the database, so that function is open to anon; it answers only
-- yes or no, and "no" for a token it does not know.
--
-- Re-running this file is a no-op.

alter table public.crm_students add column if not exists new_space boolean not null default false;

comment on column public.crm_students.new_space is
  'This student sees the new student space before everyone does.';

create table if not exists public.student_space_settings (
  id          integer primary key default 1 check (id = 1),
  new_for_all boolean not null default false,
  updated_at  timestamptz not null default now()
);
insert into public.student_space_settings (id) values (1) on conflict (id) do nothing;

alter table public.student_space_settings enable row level security;
drop policy if exists student_space_settings_staff_read on public.student_space_settings;
create policy student_space_settings_staff_read on public.student_space_settings
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists student_space_settings_founder_write on public.student_space_settings;
create policy student_space_settings_founder_write on public.student_space_settings
  for update using (public.is_founder(auth.uid())) with check (public.is_founder(auth.uid()));
revoke all on public.student_space_settings from anon, authenticated;
grant select, update on public.student_space_settings to authenticated;

create or replace function public.student_new_space(p_token text)
returns boolean language sql stable security definer set search_path to 'public' as $$
  select coalesce((
    select s.new_space or coalesce((select g.new_for_all from student_space_settings g where g.id = 1), false)
    from crm_students s
    where s.verification_token = upper(trim(p_token)) and s.deleted_at is null
    limit 1
  ), false)
$$;
revoke all on function public.student_new_space(text) from public;
grant execute on function public.student_new_space(text) to anon, authenticated;
