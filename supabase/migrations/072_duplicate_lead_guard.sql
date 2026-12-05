-- 072_duplicate_lead_guard.sql
-- A visitor who presses a form twice, or signs up again a few days later, must
-- not become two leads. When a public form (anon or a signed-in non-staff user)
-- sends someone who already has an open lead — same phone, same first name,
-- created in the last 30 days — the new row is not inserted; the first lead gets
-- one dated note per day instead, so staff still see the renewed interest.
--
-- Left alone: staff entries, imports run as the database owner, rows without a
-- phone, a relative sharing the phone (another first name), and anyone whose
-- earlier lead is closed, archived or older than 30 days.
--
-- Re-running this file is a no-op.

create or replace function public.guard_duplicate_lead()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_digits text := regexp_replace(coalesce(new.phone, ''), '\D', '', 'g');
  v_first  text := lower(split_part(btrim(new.full_name), ' ', 1));
  v_today  text := to_char(now() at time zone 'Africa/Casablanca', 'YYYY-MM-DD');
  v_id     uuid;
begin
  -- The API roles only: PostgREST sets the role, and security definer keeps the setting.
  if coalesce(current_setting('role', true), '') not in ('anon', 'authenticated') then return new; end if;
  if auth.uid() is not null and public.is_crm_staff(auth.uid()) then return new; end if;
  if length(v_digits) < 9 then return new; end if;

  -- Two clicks arriving together wait for each other.
  perform pg_advisory_xact_lock(hashtext('lead:' || right(v_digits, 9)));

  select l.id into v_id
    from public.subscription_leads l
   where right(regexp_replace(coalesce(l.phone, ''), '\D', '', 'g'), 9) = right(v_digits, 9)
     and lower(split_part(btrim(l.full_name), ' ', 1)) = v_first
     and not l.is_archived and l.deleted_at is null
     and l.status not in ('paid', 'converted', 'cancelled', 'rejected')
     and l.created_at > now() - interval '30 days'
   order by l.created_at desc
   limit 1;
  if v_id is null then return new; end if;

  update public.subscription_leads
     set notes = concat_ws(E'\n', nullif(notes, ''),
           'أعاد التسجيل ' || v_today || ' (' || coalesce(new.source, new.plan_id) || ')')
   where id = v_id
     and coalesce(notes, '') not like '%أعاد التسجيل ' || v_today || '%';
  return null;
end;
$$;

revoke all on function public.guard_duplicate_lead() from public, anon, authenticated;

drop trigger if exists trg_guard_duplicate_lead on public.subscription_leads;
create trigger trg_guard_duplicate_lead
  before insert on public.subscription_leads
  for each row execute function public.guard_duplicate_lead();

create index if not exists subscription_leads_phone_tail_idx
  on public.subscription_leads (right(regexp_replace(coalesce(phone, ''), '\D', '', 'g'), 9));
