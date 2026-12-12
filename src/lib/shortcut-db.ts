/** Browser side of English Shortcut's CRM page (/sales/shortcut, migration 075): buyers, their tokens and timeline. Staff only (RLS). */
import { supabase } from './supabase'

export type ShortcutStatus = 'lead' | 'paid' | 'free' | 'refunded'
export type ShortcutSource = 'instagram' | 'tiktok' | 'facebook' | 'whatsapp' | 'youtube' | 'ads' | 'friend' | 'student' | 'free_day' | 'other'
export type ShortcutMethod = 'cash' | 'transfer' | 'card' | 'wafacash' | 'other'

export const STATUS_AR: Record<ShortcutStatus, string> = { lead: 'مهتم (لم يدفع)', paid: 'دفع', free: 'مجاني / هدية', refunded: 'مسترجع' }
export const SOURCE_AR: Record<ShortcutSource, string> = { instagram: 'إنستغرام', tiktok: 'تيك توك', facebook: 'فيسبوك', whatsapp: 'واتساب', youtube: 'يوتيوب', ads: 'إعلان ممول', friend: 'صديق', student: 'طالب في الأكاديمية', free_day: 'اليوم المجاني', other: 'أخرى' }
export const METHOD_AR: Record<ShortcutMethod, string> = { cash: 'نقدًا', transfer: 'تحويل بنكي', card: 'بطاقة', wafacash: 'وفاكاش / كاش بلوس', other: 'أخرى' }

export interface DaySnap { done?: boolean; stars?: number; phases?: number; vtest?: number; cloze?: number; speak?: number; talk?: boolean; speech?: boolean; write?: boolean; doneAt?: string }
export interface ShortcutBuyer {
  id: string; token: string; full_name: string; phone: string; city: string | null
  source: ShortcutSource; status: ShortcutStatus; price_mad: number; method: ShortcutMethod | null; paid_at: string | null; notes: string | null
  progress: { days?: Record<string, DaySnap>; summary?: { xp?: number; level?: number; streak?: number; speakScore?: number; listenScore?: number; vocabScore?: number; videos?: number; secsSpoken?: number; wordsLearned?: number } }
  days_done: number; current_day: number; opens: number; first_seen_at: string | null; last_seen_at: string | null; created_at: string
}
export interface ShortcutEvent { id: number; buyer_id: string; kind: 'unlock' | 'open' | 'day_done' | 'lead' | 'next_level'; day: number | null; meta: { stars?: number }; at: string }

const COLS = 'id, token, full_name, phone, city, source, status, price_mad, method, paid_at, notes, progress, days_done, current_day, opens, first_seen_at, last_seen_at, created_at'

/** null when migration 075 is not applied yet. */
export async function fetchShortcutBuyers(): Promise<ShortcutBuyer[] | null> {
  const { data, error } = await supabase.from('shortcut_buyers').select(COLS).order('created_at', { ascending: false }).limit(2000)
  if (error) { if (['42P01', 'PGRST205'].includes(error.code)) return null; throw new Error(error.message) }
  return (data ?? []).map(b => ({ ...b, price_mad: Number(b.price_mad) })) as ShortcutBuyer[]
}

export async function fetchShortcutEvents(sinceDays = 60, buyerId?: string): Promise<ShortcutEvent[]> {
  let q = supabase.from('shortcut_events').select('id, buyer_id, kind, day, meta, at').gte('at', new Date(Date.now() - sinceDays * 864e5).toISOString()).order('at', { ascending: false }).limit(5000)
  if (buyerId) q = q.eq('buyer_id', buyerId)
  const { data, error } = await q
  if (error) throw new Error(error.message)
  return (data ?? []) as ShortcutEvent[]
}

export interface ShortcutTrial { id: string; phases: number; done: boolean; src: string | null; buyer_id: string | null; lead_at: string | null; first_at: string; last_at: string }

/** Guest devices that tried the free day (migration 076); null when it is not applied yet. */
export async function fetchShortcutTrials(sinceDays = 90): Promise<ShortcutTrial[] | null> {
  const { data, error } = await supabase.from('shortcut_trial').select('id, phases, done, src, buyer_id, lead_at, first_at, last_at').gte('first_at', new Date(Date.now() - sinceDays * 864e5).toISOString()).order('first_at', { ascending: false }).limit(5000)
  if (error) { if (['42P01', 'PGRST205'].includes(error.code)) return null; throw new Error(error.message) }
  return (data ?? []) as ShortcutTrial[]
}

export interface ShortcutWriting { id: string; buyer_id: string | null; day: number; path: string; at: string; reviewed_at: string | null; note: string | null; seen_at?: string | null; url?: string }

/** A buyer's folder of handwritten pages (migration 077), newest first, each with a one-hour link to its picture.
    null when 077 is not applied yet. */
export async function fetchShortcutWriting(buyerId: string): Promise<ShortcutWriting[] | null> {
  const { data, error } = await supabase.from('shortcut_writing').select('id, buyer_id, day, path, at, reviewed_at, note, seen_at').eq('buyer_id', buyerId).order('day', { ascending: false }).order('at', { ascending: false })
  if (error) { if (['42P01', 'PGRST205'].includes(error.code)) return null; throw new Error(error.message) }
  const rows = (data ?? []) as ShortcutWriting[]
  if (!rows.length) return rows
  const { data: links } = await supabase.storage.from('shortcut-writing').createSignedUrls(rows.map(r => r.path), 3600)
  const byPath = new Map((links ?? []).map(l => [l.path, l.signedUrl]))
  return rows.map(r => ({ ...r, url: byPath.get(r.path) ?? undefined }))
}

export async function markShortcutWriting(id: string, reviewed: boolean, note?: string): Promise<void> {
  const { error } = await supabase.from('shortcut_writing').update({ reviewed_at: reviewed ? new Date().toISOString() : null, ...(note !== undefined ? { note: note.trim() || null } : {}) }).eq('id', id)
  if (error) throw new Error(error.message)
}

/** Saves the teacher's correction of a handwritten page (migration 080): the note is what the student reads in the app,
    and the page counts as looked at. An empty text takes the correction back. */
export async function correctShortcutWriting(id: string, text: string): Promise<void> {
  const t = text.trim()
  const { error } = await supabase.from('shortcut_writing').update(t ? { note: t, reviewed_at: new Date().toISOString(), seen_at: null } : { note: null, reviewed_at: null, seen_at: null }).eq('id', id)
  if (error) throw new Error(error.message)
}

/** The handwritten pages of buyers not looked at yet, oldest first, the first 40 with a link to the picture. */
export async function fetchWritingToCorrect(): Promise<ShortcutWriting[]> {
  const { data, error } = await supabase.from('shortcut_writing').select('id, buyer_id, day, path, at, reviewed_at, note').not('buyer_id', 'is', null).is('reviewed_at', null).order('at', { ascending: true }).limit(500)
  if (error) return []
  const rows = (data ?? []) as ShortcutWriting[]
  const head = rows.slice(0, 40)
  if (!head.length) return rows
  const { data: links } = await supabase.storage.from('shortcut-writing').createSignedUrls(head.map(r => r.path), 3600)
  const byPath = new Map((links ?? []).map(l => [l.path, l.signedUrl]))
  return rows.map(r => ({ ...r, url: byPath.get(r.path) ?? undefined }))
}

/** Buyers who asked for the next level from their certificate (migration 078); [] before it is applied. */
export async function fetchNextLevelIds(): Promise<string[]> {
  const { data, error } = await supabase.from('shortcut_events').select('buyer_id').eq('kind', 'next_level').limit(5000)
  if (error) return []
  return (data ?? []).map(r => r.buyer_id as string)
}

export type BuyerInput = Pick<ShortcutBuyer, 'full_name' | 'phone' | 'city' | 'source' | 'status' | 'price_mad' | 'method' | 'notes'>

const DUP = 'هذا الرقم مسجّل من قبل في التحدي.'
const fail = (e: { code?: string; message: string }) => new Error(e.code === '23505' ? DUP : e.code === '23514' ? 'تحقق من الرقم (9 أرقام على الأقل) والاسم.' : e.message)

export async function addShortcutBuyer(input: BuyerInput): Promise<ShortcutBuyer> {
  const { data, error } = await supabase.from('shortcut_buyers').insert(input).select(COLS).single()
  if (error) throw fail(error)
  return { ...data, price_mad: Number(data.price_mad) } as ShortcutBuyer
}

export async function updateShortcutBuyer(id: string, patch: Partial<BuyerInput> & { paid_at?: string | null }): Promise<void> {
  const { error } = await supabase.from('shortcut_buyers').update(patch).eq('id', id)
  if (error) throw fail(error)
}

export async function deleteShortcutBuyer(id: string): Promise<void> {
  const { error } = await supabase.from('shortcut_buyers').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

/** The WhatsApp message that hands a buyer their token. */
export function tokenMessage(b: Pick<ShortcutBuyer, 'full_name' | 'token'>, origin = 'https://www.inglizi.com') {
  const first = b.full_name.trim().split(/\s+/)[0]
  return `مرحبًا ${first} 👋\nمرحبًا بك في تحدّي English Shortcut (30 يومًا للتحدّث بالإنجليزية).\n\nافتح التطبيق من هنا:\n${origin}/shortcut\n\nاكتب رقم هاتفك هذا، ثم التوكن الخاص بك:\n${b.token}\n\nلا تشارك التوكن مع أحد. بالتوفيق! 💪`
}

export const waLink = (phone: string, text?: string) => {
  const d = phone.replace(/\D/g, '').replace(/^00/, '')
  const intl = d.startsWith('0') ? '212' + d.slice(1) : d.length === 9 ? '212' + d : d
  return `https://wa.me/${intl}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

export interface ShortcutVideo {
  id: string; buyer_id: string; day: number; kind: 'talk' | 'speech'; path: string; secs: number; at: string
  correction: string | null; corrected_at: string | null; seen_at: string | null; url?: string
}
const VIDEO_COLS = 'id, buyer_id, day, kind, path, secs, at, correction, corrected_at, seen_at'

/** A buyer's recordings sent to the teacher (migration 079), newest day first, each with a one-hour link to play it.
    null when 079 is not applied yet. */
export async function fetchShortcutVideos(buyerId: string): Promise<ShortcutVideo[] | null> {
  const { data, error } = await supabase.from('shortcut_videos').select(VIDEO_COLS).eq('buyer_id', buyerId).not('uploaded_at', 'is', null).order('day', { ascending: false }).order('at', { ascending: false })
  if (error) { if (['42P01', 'PGRST205'].includes(error.code)) return null; throw new Error(error.message) }
  const rows = (data ?? []) as ShortcutVideo[]
  if (!rows.length) return rows
  const { data: links } = await supabase.storage.from('shortcut-videos').createSignedUrls(rows.map(r => r.path), 3600)
  const byPath = new Map((links ?? []).map(l => [l.path, l.signedUrl]))
  return rows.map(r => ({ ...r, url: byPath.get(r.path) ?? undefined }))
}

/** Every recording still waiting for a correction, oldest first (the teacher's queue), the first 40 with a link to play
    them; [] before 079 is applied. */
export async function fetchVideosToCorrect(): Promise<ShortcutVideo[]> {
  const { data, error } = await supabase.from('shortcut_videos').select(VIDEO_COLS).not('uploaded_at', 'is', null).is('corrected_at', null).order('at', { ascending: true }).limit(500)
  if (error) return []
  const rows = (data ?? []) as ShortcutVideo[]
  const head = rows.slice(0, 40)
  if (!head.length) return rows
  const { data: links } = await supabase.storage.from('shortcut-videos').createSignedUrls(head.map(r => r.path), 3600)
  const byPath = new Map((links ?? []).map(l => [l.path, l.signedUrl]))
  return rows.map(r => ({ ...r, url: byPath.get(r.path) ?? undefined }))
}

/** Saves the teacher's correction. The student finds it in the app's bell (and the CRM can send it by WhatsApp too). */
export async function correctShortcutVideo(id: string, text: string): Promise<void> {
  const { data: u } = await supabase.auth.getUser()
  const t = text.trim()
  const { error } = await supabase.from('shortcut_videos').update(t
    ? { correction: t, corrected_at: new Date().toISOString(), corrected_by: u.user?.id ?? null, seen_at: null }
    : { correction: null, corrected_at: null, corrected_by: null, seen_at: null }).eq('id', id)
  if (error) throw new Error(error.message)
}

export const videoKindAr = (k: 'talk' | 'speech' | 'write') => (k === 'talk' ? 'فيديو الحوار' : k === 'speech' ? 'فيديو الخطاب' : 'كتابتك بخط اليد')

/** The WhatsApp text that carries a correction, for students who do not open the app. */
export const correctionMessage = (name: string, v: { day: number; kind: 'talk' | 'speech' | 'write'; correction: string | null }) =>
  `مرحبًا ${name.split(' ')[0]}، ملاحظات أستاذك على ${videoKindAr(v.kind)} لليوم ${v.day} من English Shortcut:\n\n${v.correction}\n\nستجدها أيضًا في التطبيق (الجرس 🔔).`
