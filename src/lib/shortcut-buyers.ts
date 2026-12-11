import { createClient } from '@supabase/supabase-js'
import { normalizePhone } from './shortcut-access'

/**
 * Server only (service role): English Shortcut's buyers (migration 075). A buyer opens the app with their phone
 * number and their own token; the app's progress snapshots and visits are written here so staff can follow the
 * event in the CRM (/sales/shortcut). Until 075 is applied every call quietly does nothing, so the app keeps
 * working on the older phone + code access alone.
 */

const admin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })
const squash = (s: string) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
const token = (s: string) => { const t = squash(s); return t.length === 8 ? `${t.slice(0, 4)}-${t.slice(4)}` : '' }

/** Statuses that open the app. */
const OPEN = ['paid', 'free']

/** 'ok' when this phone and token belong to one buyer who may open the app; 'closed' when they match a lead or a refund. */
export async function tokenUnlock(phone: string, code: string): Promise<'ok' | 'closed' | 'no'> {
  const t = token(code), key = normalizePhone(phone)
  if (!t || key.length !== 9) return 'no'
  const { data, error } = await admin().from('shortcut_buyers').select('id, status, phone_key').eq('token', t).maybeSingle()
  if (error || !data || data.phone_key !== key) return 'no'
  if (!OPEN.includes(data.status)) return 'closed'
  await admin().from('shortcut_events').insert({ buyer_id: data.id, kind: 'unlock' })
  return 'ok'
}

/** Someone who opened with an older phone + code (no token yet) still gets a row, so they show in the CRM.
    false when staff have closed that number (lead or refunded): the old code no longer opens it either. */
export async function recordCodeUnlock(phone: string): Promise<boolean> {
  const db = admin(), key = normalizePhone(phone)
  let { data } = await db.from('shortcut_buyers').select('id, status').eq('phone_key', key).maybeSingle()
  if (data && !OPEN.includes(data.status)) return false
  if (!data) {
    const ins = await db.from('shortcut_buyers')
      .insert({ full_name: `مشترك ${key.slice(-4)}`, phone: '0' + key, status: 'free', price_mad: 0, notes: 'دخل برمز قديم (رقم + رمز)، قبل التوكن.' })
      .select('id, status').maybeSingle()
    data = ins.data
  }
  if (data) await db.from('shortcut_events').insert({ buyer_id: data.id, kind: 'unlock' })
  return true
}

/* ── What the app sends ─────────────────────────────────────────────── */

/** One day as the app reports it: done, stars 0–3, phases passed of 9, scores, the two videos. */
export interface DaySnap { done?: boolean; stars?: number; phases?: number; vtest?: number; cloze?: number; speak?: number; talk?: boolean; speech?: boolean; write?: boolean; doneAt?: string }
export interface Snapshot {
  days: Record<string, DaySnap>
  summary: { xp?: number; level?: number; streak?: number; speakScore?: number; listenScore?: number; vocabScore?: number; videos?: number; secsSpoken?: number; wordsLearned?: number }
}

const num = (x: unknown, lo: number, hi: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x))) : undefined)

/** Keeps only the known fields, in range: the snapshot comes from the browser. */
export function cleanSnapshot(raw: any): Snapshot {
  const days: Record<string, DaySnap> = {}
  for (const [k, d] of Object.entries(raw?.days ?? {})) {
    const n = Number(k)
    if (!Number.isInteger(n) || n < 1 || n > 30 || typeof d !== 'object' || !d) continue
    const x = d as any
    days[n] = { done: !!x.done, stars: num(x.stars, 0, 3), phases: num(x.phases, 0, 10), vtest: num(x.vtest, 0, 100), cloze: num(x.cloze, 0, 100), speak: num(x.speak, 0, 100), talk: !!x.talk, speech: !!x.speech, write: !!x.write, doneAt: typeof x.doneAt === 'string' ? x.doneAt.slice(0, 30) : undefined }
  }
  const s = raw?.summary ?? {}
  return { days, summary: { xp: num(s.xp, 0, 1e6), level: num(s.level, 0, 1000), streak: num(s.streak, 0, 400), speakScore: num(s.speakScore, 0, 100), listenScore: num(s.listenScore, 0, 100), vocabScore: num(s.vocabScore, 0, 100), videos: num(s.videos, 0, 60), secsSpoken: num(s.secsSpoken, 0, 1e5), wordsLearned: num(s.wordsLearned, 0, 1e4) } }
}

const casablancaDay = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'Africa/Casablanca' })

/** Saves the snapshot on the buyer's row; logs each newly finished day, and the first visit of each day. */
export async function saveProgress(phone: string, snap: Snapshot, open: boolean) {
  const db = admin(), key = normalizePhone(phone)
  const { data: b, error } = await db.from('shortcut_buyers').select('id, progress, opens, first_seen_at, last_seen_at').eq('phone_key', key).maybeSingle()
  if (error || !b) return
  const now = new Date()
  const before = new Set(Object.entries((b.progress as Snapshot)?.days ?? {}).filter(([, d]) => d?.done).map(([k]) => Number(k)))
  const doneDays = Object.entries(snap.days).filter(([, d]) => d.done).map(([k]) => Number(k))
  const firstOfDay = open && (!b.last_seen_at || casablancaDay(new Date(b.last_seen_at)) !== casablancaDay(now))
  const next = Array.from({ length: 30 }, (_, i) => i + 1).find(n => !snap.days[n]?.done) ?? 30

  await db.from('shortcut_buyers').update({
    progress: snap, days_done: doneDays.length, current_day: next,
    opens: (b.opens ?? 0) + (open ? 1 : 0), first_seen_at: b.first_seen_at ?? now.toISOString(), last_seen_at: now.toISOString(),
  }).eq('id', b.id)

  const events = [
    // Every row carries every column: in a bulk insert a missing key is sent as null, not as the default.
    ...(firstOfDay ? [{ buyer_id: b.id, kind: 'open', day: next, meta: {} }] : []),
    ...doneDays.filter(n => !before.has(n)).map(n => ({ buyer_id: b.id, kind: 'day_done', day: n, meta: { stars: snap.days[n].stars ?? 0 } })),
  ]
  if (events.length) await db.from('shortcut_events').insert(events)
}

/** The buyer asked for the next level (migration 078): one event per buyer. true when it is recorded (or already was). */
export async function wantNextLevel(phone: string): Promise<boolean> {
  const db = admin()
  const { data: b } = await db.from('shortcut_buyers').select('id').eq('phone_key', normalizePhone(phone)).maybeSingle()
  if (!b) return false
  const { error } = await db.from('shortcut_events').insert({ buyer_id: b.id, kind: 'next_level', day: 30, meta: {} })
  return !error || error.code === '23505'
}
