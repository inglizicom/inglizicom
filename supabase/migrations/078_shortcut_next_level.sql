-- 078_shortcut_next_level.sql
-- A waitlist for a second English Shortcut (A1 → A2), measured before it is built (2026-12-11): the day-30
-- certificate carries a "I want the next level" button. A tap is an event of kind 'next_level' on the buyer's
-- timeline, once per buyer; the CRM counts them and filters the buyers who asked.
--   Written only by /api/shortcut/next-level (service role, buyer's session cookie). Re-running this file is a no-op.

alter table public.shortcut_events drop constraint if exists shortcut_events_kind_check;
alter table public.shortcut_events add constraint shortcut_events_kind_check
  check (kind in ('unlock', 'open', 'day_done', 'lead', 'next_level'));

-- one request per buyer, however many times they tap
create unique index if not exists shortcut_events_next_level_once
  on public.shortcut_events (buyer_id) where kind = 'next_level';
