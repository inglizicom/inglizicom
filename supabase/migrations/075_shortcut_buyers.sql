-- 075_shortcut_buyers.sql
-- English Shortcut (/shortcut, 150 MAD) in the CRM: who bought it, how they
-- found us, and what they do in the app, to test the water before the
-- challenge becomes a product of its own.
--
--   shortcut_buyers  one row per person. `token` is their own access key for
--                    this event (XXXX-XXXX, made by the database): with their
--                    phone number it opens the app. Only status paid / free
--                    opens it; lead and refunded do not. `progress` is the
--                    last snapshot the app sent (days, scores, videos).
--   shortcut_events  their timeline: unlock, open (once a day), day_done.
--
--   Buyers never touch the tables: the unlock and progress API routes use the
--   service role. Staff read and write buyers, read events; only a founder
--   deletes. Re-running this file is a no-op.

/* An unguessable 8-character key from 31 unambiguous characters (no 0/O, 1/I/L). */
create or replace function public.shortcut_new_token()
returns text language plpgsql volatile set search_path = public as $$
declare
  alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  b bytea := uuid_send(gen_random_uuid()) || uuid_send(gen_random_uuid());
  out text := '';
begin
  for i in 0..7 loop
    out := out || substr(alphabet, 1 + get_byte(b, i) % 31, 1);
  end loop;
  return substr(out, 1, 4) || '-' || substr(out, 5, 4);
end $$;
revoke all on function public.shortcut_new_token() from public, anon;

create table if not exists public.shortcut_buyers (
  id            uuid primary key default gen_random_uuid(),
  token         text not null unique default public.shortcut_new_token(),
  full_name     text not null check (length(btrim(full_name)) between 2 and 80),
  phone         text not null,
  -- The last nine digits identify a number however it was typed (+212 6.., 06..).
  phone_key     text generated always as (right(regexp_replace(phone, '\D', '', 'g'), 9)) stored,
  city          text,
  source        text not null default 'other'
                check (source in ('instagram', 'tiktok', 'facebook', 'whatsapp', 'youtube', 'ads', 'friend', 'student', 'other')),
  status        text not null default 'paid' check (status in ('lead', 'paid', 'free', 'refunded')),
  price_mad     numeric(10, 2) not null default 150 check (price_mad >= 0),
  method        text check (method in ('cash', 'transfer', 'card', 'wafacash', 'other')),
  paid_at       timestamptz,
  notes         text,
  progress      jsonb not null default '{}'::jsonb,
  days_done     integer not null default 0 check (days_done between 0 and 30),
  current_day   integer not null default 1 check (current_day between 1 and 30),
  opens         integer not null default 0,
  first_seen_at timestamptz,
  last_seen_at  timestamptz,
  created_by    uuid default auth.uid(),
  created_at    timestamptz not null default now(),
  constraint shortcut_buyers_phone_ok check (length(right(regexp_replace(phone, '\D', '', 'g'), 9)) = 9)
);

create unique index if not exists shortcut_buyers_phone_key on public.shortcut_buyers (phone_key);
create index if not exists shortcut_buyers_created_idx on public.shortcut_buyers (created_at desc);

/* Paying stamps the date once; staff may correct it afterwards. */
create or replace function public.shortcut_buyers_paid_at()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.status = 'paid' and new.paid_at is null then new.paid_at := now(); end if;
  return new;
end $$;
drop trigger if exists shortcut_buyers_paid_at on public.shortcut_buyers;
create trigger shortcut_buyers_paid_at before insert or update of status on public.shortcut_buyers
  for each row execute function public.shortcut_buyers_paid_at();

create table if not exists public.shortcut_events (
  id        bigint generated always as identity primary key,
  buyer_id  uuid not null references public.shortcut_buyers(id) on delete cascade,
  kind      text not null check (kind in ('unlock', 'open', 'day_done')),
  day       integer check (day between 1 and 30),
  meta      jsonb not null default '{}'::jsonb,
  at        timestamptz not null default now()
);
create index if not exists shortcut_events_buyer_idx on public.shortcut_events (buyer_id, at desc);
create index if not exists shortcut_events_at_idx on public.shortcut_events (at desc);

alter table public.shortcut_buyers enable row level security;
alter table public.shortcut_events enable row level security;
revoke all on public.shortcut_buyers from anon;
revoke all on public.shortcut_events from anon;

drop policy if exists shortcut_buyers_staff_read on public.shortcut_buyers;
create policy shortcut_buyers_staff_read on public.shortcut_buyers
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_buyers_staff_insert on public.shortcut_buyers;
create policy shortcut_buyers_staff_insert on public.shortcut_buyers
  for insert with check (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_buyers_staff_update on public.shortcut_buyers;
create policy shortcut_buyers_staff_update on public.shortcut_buyers
  for update using (public.is_crm_staff(auth.uid())) with check (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_buyers_founder_delete on public.shortcut_buyers;
create policy shortcut_buyers_founder_delete on public.shortcut_buyers
  for delete using (public.is_founder(auth.uid()));

drop policy if exists shortcut_events_staff_read on public.shortcut_events;
create policy shortcut_events_staff_read on public.shortcut_events
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_events_founder_delete on public.shortcut_events;
create policy shortcut_events_founder_delete on public.shortcut_events
  for delete using (public.is_founder(auth.uid()));
