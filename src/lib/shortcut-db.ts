/** Browser side of English Shortcut's CRM page (/sales/shortcut, migration 075): buyers, their tokens and timeline. Staff only (RLS). */
import { supabase } from './supabase'

export type ShortcutStatus = 'lead' | 'paid' | 'free' | 'refunded'
export type ShortcutSource = 'instagram' | 'tiktok' | 'facebook' | 'whatsapp' | 'youtube' | 'ads' | 'friend' | 'student' | 'free_day' | 'other'
export type ShortcutMethod = 'cash' | 'transfer' | 'card' | 'wafacash' | 'other'

export const STATUS_AR: Record<ShortcutStatus, string> = { lead: 'مهتم (لم يدفع)', paid: 'دفع', free: 'مجاني / هدية', refunded: 'مسترجع' }
export const SOURCE_AR: Record<ShortcutSource, string> = { instagram: 'إنستغرام', tiktok: 'تيك توك', facebook: 'فيسبوك', whatsapp: 'واتساب', youtube: 'يوتيوب', ads: 'إعلان ممول', friend: 'صديق', student: 'طالب في الأكاديمية', free_day: 'اليوم المجاني', other: 'أخرى' }
export const METHOD_AR: Record<ShortcutMethod, string> = { cash: 'نقدًا', transfer: 'تحويل بنكي', card: 'بطاقة', wafacash: 'وفاكاش / كاش بلوس', other: 'أخرى' }

export interface DaySnap { done?: boolean; stars?: number; phases?: number; vtest?: number; cloze?: number; speak?: number; talk?: boolean; speech?: boolean; doneAt?: string }
export interface ShortcutBuyer {
  id: string; token: string; full_name: string; phone: string; city: string | null
  source: ShortcutSource; status: ShortcutStatus; price_mad: number; method: ShortcutMethod | null; paid_at: string | null; notes: string | null
  progress: { days?: Record<string, DaySnap>; summary?: { xp?: number; level?: number; streak?: number; speakScore?: number; listenScore?: number; vocabScore?: number; videos?: number; secsSpoken?: number; wordsLearned?: number } }
  days_done: number; current_day: number; opens: number; first_seen_at: string | null; last_seen_at: string | null; created_at: string
}
export interface ShortcutEvent { id: number; buyer_id: string; kind: 'unlock' | 'open' | 'day_done' | 'lead'; day: number | null; meta: { stars?: number }; at: string }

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
