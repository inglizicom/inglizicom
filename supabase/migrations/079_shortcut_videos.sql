-- 079_shortcut_videos.sql
-- English Shortcut: the student sends the two recordings of a day (the conversation and the 30-second-to-a-minute
-- speech) to the teacher, and the teacher answers each with a written correction (2026-12-11).
--
--   shortcut_videos   one row per recording sent: the buyer, the day, which recording (talk | speech), where the file
--                     is, and the teacher's correction (text, when, by whom) with `seen_at`, the moment the student
--                     opened it. A recording sent again for the same day and kind makes a new row; the CRM shows the
--                     latest first.
--   storage           private bucket 'shortcut-videos', one folder per buyer (<buyer id>/day-NN-<kind>-<time>.<ext>).
--                     Videos are uploaded by the browser straight to a signed URL the API hands out (Vercel bodies
--                     stop at 4.5 MB); `uploaded_at` is set when the API has seen the file arrive.
--
--   The student never touches the table: /api/shortcut/video and /api/shortcut/inbox check the session cookie and
--   use the service role. Staff read and write corrections; only a founder deletes. Re-running this file is a no-op.

create table if not exists public.shortcut_videos (
  id           uuid primary key default gen_random_uuid(),
  buyer_id     uuid not null references public.shortcut_buyers(id) on delete cascade,
  day          integer not null check (day between 1 and 30),
  kind         text not null check (kind in ('talk', 'speech')),
  path         text not null unique,
  mime         text not null default 'video/webm',
  secs         integer not null default 0 check (secs between 0 and 600),
  bytes        bigint not null default 0,
  at           timestamptz not null default now(),
  uploaded_at  timestamptz,
  correction   text check (length(correction) <= 3000),
  corrected_at timestamptz,
  corrected_by uuid references auth.users(id) on delete set null,
  seen_at      timestamptz
);
create index if not exists shortcut_videos_buyer_idx on public.shortcut_videos (buyer_id, day, at desc);
create index if not exists shortcut_videos_todo_idx on public.shortcut_videos (at desc) where uploaded_at is not null and corrected_at is null;

alter table public.shortcut_videos enable row level security;
revoke all on public.shortcut_videos from anon;

drop policy if exists shortcut_videos_staff_read on public.shortcut_videos;
create policy shortcut_videos_staff_read on public.shortcut_videos
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_videos_staff_correct on public.shortcut_videos;
create policy shortcut_videos_staff_correct on public.shortcut_videos
  for update using (public.is_crm_staff(auth.uid())) with check (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_videos_founder_delete on public.shortcut_videos;
create policy shortcut_videos_founder_delete on public.shortcut_videos
  for delete using (public.is_founder(auth.uid()));

-- The recordings: private, video or voice, 60 MB at most (a minute at about 1 Mbit/s is under 10 MB).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('shortcut-videos', 'shortcut-videos', false, 62914560,
        array['video/webm', 'video/mp4', 'video/quicktime', 'audio/webm', 'audio/mp4', 'audio/mpeg'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists shortcut_videos_staff_files on storage.objects;
create policy shortcut_videos_staff_files on storage.objects
  for select to authenticated
  using (bucket_id = 'shortcut-videos' and public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_videos_founder_files on storage.objects;
create policy shortcut_videos_founder_files on storage.objects
  for delete to authenticated
  using (bucket_id = 'shortcut-videos' and public.is_founder(auth.uid()));
