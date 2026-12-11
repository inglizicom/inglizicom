-- 077_shortcut_writing.sql
-- English Shortcut's tenth and last step of a day (2026-12-11): the student writes the day's conversation and their
-- speech by hand, from memory, corrects it against the text, takes a picture of the page and sends it. Writing it out
-- fixes it in memory and brings down grammar and spelling mistakes; the pictures are the buyer's folder in the CRM.
--
--   shortcut_writing   one row per picture sent: the buyer (or, on the free day, the guest device), the day, where the
--                      file is, and staff's mark that they looked at it (reviewed_at, note).
--   storage            private bucket 'shortcut-writing', one folder per buyer (<buyer id>/day-NN-<time>.jpg; guests
--                      under trial/<visitor id>/). Images only, 5 MB at most.
--   shortcut_trial     a day now has ten steps, so `phases` goes up to 10.
--
--   The app never touches the table or the bucket: /api/shortcut/writing checks the buyer's session cookie and writes
--   with the service role. Staff read and mark; only a founder deletes. Re-running this file is a no-op.

create table if not exists public.shortcut_writing (
  id          uuid primary key default gen_random_uuid(),
  buyer_id    uuid references public.shortcut_buyers(id) on delete cascade,
  visitor     uuid,
  day         integer not null check (day between 1 and 30),
  path        text not null unique,
  bytes       integer not null default 0,
  at          timestamptz not null default now(),
  reviewed_at timestamptz,
  note        text check (length(note) <= 1000),
  constraint shortcut_writing_owner check (buyer_id is not null or visitor is not null)
);
create index if not exists shortcut_writing_buyer_idx on public.shortcut_writing (buyer_id, day);
create index if not exists shortcut_writing_at_idx on public.shortcut_writing (at desc);

alter table public.shortcut_writing enable row level security;
revoke all on public.shortcut_writing from anon;

drop policy if exists shortcut_writing_staff_read on public.shortcut_writing;
create policy shortcut_writing_staff_read on public.shortcut_writing
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_writing_staff_mark on public.shortcut_writing;
create policy shortcut_writing_staff_mark on public.shortcut_writing
  for update using (public.is_crm_staff(auth.uid())) with check (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_writing_founder_delete on public.shortcut_writing;
create policy shortcut_writing_founder_delete on public.shortcut_writing
  for delete using (public.is_founder(auth.uid()));

-- The pictures: private, images only, 5 MB at most.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('shortcut-writing', 'shortcut-writing', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists shortcut_writing_staff_files on storage.objects;
create policy shortcut_writing_staff_files on storage.objects
  for select to authenticated
  using (bucket_id = 'shortcut-writing' and public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_writing_founder_files on storage.objects;
create policy shortcut_writing_founder_files on storage.objects
  for delete to authenticated
  using (bucket_id = 'shortcut-writing' and public.is_founder(auth.uid()));

-- Ten steps a day now.
alter table public.shortcut_trial drop constraint if exists shortcut_trial_phases_check;
alter table public.shortcut_trial add constraint shortcut_trial_phases_check check (phases between 0 and 10);
