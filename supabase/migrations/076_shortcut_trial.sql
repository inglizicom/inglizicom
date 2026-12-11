-- 076_shortcut_trial.sql
-- English Shortcut's free day 1 (/shortcut/1, open to anyone since 2026-12-11), followed in the CRM:
--
--   shortcut_trial   one row per device that opened the free day, under an anonymous id the browser makes
--                    (no name, no number). `phases` is the furthest step reached (0–9), `done` that day 1 was
--                    finished, `src` where the visit came from (?src= on the link, e.g. an ad). `buyer_id` is
--                    filled when the visitor leaves their WhatsApp number at the end of the day, or later opens
--                    the app with a token: that is how a free day is followed to a sale.
--   shortcut_buyers  a visitor who leaves their number becomes a lead with source 'free_day'.
--   shortcut_events  gains the kind 'lead' (left their number after the free day).
--
--   Visitors never touch the tables: the API routes use the service role. Staff read; only a founder deletes.
--   Re-running this file is a no-op.

alter table public.shortcut_buyers drop constraint if exists shortcut_buyers_source_check;
alter table public.shortcut_buyers add constraint shortcut_buyers_source_check
  check (source in ('instagram', 'tiktok', 'facebook', 'whatsapp', 'youtube', 'ads', 'friend', 'student', 'free_day', 'other'));

alter table public.shortcut_buyers alter column price_mad set default 200;

alter table public.shortcut_events drop constraint if exists shortcut_events_kind_check;
alter table public.shortcut_events add constraint shortcut_events_kind_check
  check (kind in ('unlock', 'open', 'day_done', 'lead'));

create table if not exists public.shortcut_trial (
  id         uuid primary key,
  phases     integer not null default 0 check (phases between 0 and 9),
  done       boolean not null default false,
  src        text check (length(src) <= 40),
  buyer_id   uuid references public.shortcut_buyers(id) on delete set null,
  lead_at    timestamptz,
  first_at   timestamptz not null default now(),
  last_at    timestamptz not null default now(),
  done_at    timestamptz
);
create index if not exists shortcut_trial_first_idx on public.shortcut_trial (first_at desc);
create index if not exists shortcut_trial_buyer_idx on public.shortcut_trial (buyer_id);

/* The furthest step only ever grows, and a finished day stays finished, whatever order the reports arrive in. */
create or replace function public.shortcut_trial_keep_best()
returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.done_at := case when new.done then now() end;
    return new;
  end if;
  new.phases   := greatest(new.phases, old.phases);
  new.done     := new.done or old.done;
  new.done_at  := coalesce(old.done_at, case when new.done then now() end);
  new.src      := coalesce(old.src, new.src);
  -- keep an earlier link, unless that buyer has just been deleted (the foreign key is clearing it)
  new.buyer_id := coalesce(new.buyer_id, (select b.id from public.shortcut_buyers b where b.id = old.buyer_id));
  new.lead_at  := coalesce(old.lead_at, new.lead_at);
  new.first_at := old.first_at;
  new.last_at  := now();
  return new;
end $$;
drop trigger if exists shortcut_trial_keep_best on public.shortcut_trial;
create trigger shortcut_trial_keep_best before insert or update on public.shortcut_trial
  for each row execute function public.shortcut_trial_keep_best();

alter table public.shortcut_trial enable row level security;
revoke all on public.shortcut_trial from anon;

drop policy if exists shortcut_trial_staff_read on public.shortcut_trial;
create policy shortcut_trial_staff_read on public.shortcut_trial
  for select using (public.is_crm_staff(auth.uid()));
drop policy if exists shortcut_trial_founder_delete on public.shortcut_trial;
create policy shortcut_trial_founder_delete on public.shortcut_trial
  for delete using (public.is_founder(auth.uid()));
