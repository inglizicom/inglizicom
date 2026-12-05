-- 073_challenge_videos.sql
-- English Shortcut: every day ends with a video challenge, and the academy keeps
-- the videos. One row per video; the file sits in a private bucket.
--
--   Students never touch the table or the bucket. The API route
--   (/api/challenge/video, service role) writes the row and hands out a
--   one-time upload link; uploaded_at is set once the file has arrived.
--   Staff read and mark reviewed; only a founder deletes.
--   share_ok is the student's own, separate "you may publish it" tick.
--
-- Re-running this file is a no-op.

create table if not exists public.challenge_videos (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid references public.crm_students(id) on delete set null,
  full_name   text not null check (length(btrim(full_name)) between 2 and 80),
  phone       text,
  day         integer not null check (day between 1 and 30),
  mode        text not null check (mode in ('face', 'faceless', 'upload')),
  path        text not null unique,
  size_bytes  bigint,
  share_ok    boolean not null default false,
  uploaded_at timestamptz,
  reviewed_at timestamptz,
  created_at  timestamptz not null default now()
);

create index if not exists challenge_videos_created_idx on public.challenge_videos (created_at desc);
create index if not exists challenge_videos_student_idx on public.challenge_videos (student_id, day);

alter table public.challenge_videos enable row level security;
revoke all on public.challenge_videos from anon;

drop policy if exists challenge_videos_staff_read on public.challenge_videos;
create policy challenge_videos_staff_read on public.challenge_videos
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists challenge_videos_staff_update on public.challenge_videos;
create policy challenge_videos_staff_update on public.challenge_videos
  for update using (public.is_crm_staff(auth.uid())) with check (public.is_crm_staff(auth.uid()));
drop policy if exists challenge_videos_founder_delete on public.challenge_videos;
create policy challenge_videos_founder_delete on public.challenge_videos
  for delete using (public.is_founder(auth.uid()));

-- The files: private, video only, 50 MB at most.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('challenge-videos', 'challenge-videos', false, 52428800,
        array['video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists challenge_videos_staff_files on storage.objects;
create policy challenge_videos_staff_files on storage.objects
  for select to authenticated
  using (bucket_id = 'challenge-videos' and public.is_crm_staff(auth.uid()));
drop policy if exists challenge_videos_founder_files on storage.objects;
create policy challenge_videos_founder_files on storage.objects
  for delete to authenticated
  using (bucket_id = 'challenge-videos' and public.is_founder(auth.uid()));
