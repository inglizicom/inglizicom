import { createClient } from '@supabase/supabase-js'
import { normalizePhone } from './shortcut-access'
import { SHORTCUT_PRICE_MAD } from '@/data/shortcut/price'

/**
 * Server only (service role): English Shortcut's free day 1, followed in the CRM (migration 076). A visitor is an
 * anonymous id their browser made; `report` keeps how far they got, `lead` turns them into a CRM lead when they
 * leave their WhatsApp number at the end of the day, and `link` ties the visit to a buyer who later opens the app
 * with a token. Until 076 is applied every call quietly does nothing.
 */

const admin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
export const isVisitor = (v: unknown): v is string => typeof v === 'string' && UUID.test(v)
/** A short, plain source label from the link (?src=ig): letters, digits, dash and underscore only. */
export const cleanSrc = (s: unknown) => (typeof s === 'string' ? s.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || null : null)

/** How far a visitor got in the free day: the furthest step (0–9) and whether they finished. */
export async function report(visitor: string, phases: number, done: boolean, src: string | null) {
  const p = Math.min(10, Math.max(0, Math.round(Number(phases) || 0)))
  await admin().from('shortcut_trial').upsert({ id: visitor, phases: p, done: !!done || p >= 10, src }, { onConflict: 'id' })
}

/** A visitor who finished the free day leaves their name and number: a lead (or the existing buyer), linked to the visit. */
export async function lead(visitor: string, name: string, phone: string, city: string | null): Promise<boolean> {
  const db = admin(), key = normalizePhone(phone)
  if (key.length !== 9) return false
  let { data: b } = await db.from('shortcut_buyers').select('id').eq('phone_key', key).maybeSingle()
  if (!b) {
    const ins = await db.from('shortcut_buyers')
      .insert({ full_name: name, phone: '0' + key, city, status: 'lead', source: 'free_day', price_mad: SHORTCUT_PRICE_MAD, notes: 'ترك رقمه بعد اليوم المجاني.' })
      .select('id').maybeSingle()
    if (ins.error) return false
    b = ins.data
  }
  if (!b) return false
  await db.from('shortcut_events').insert({ buyer_id: b.id, kind: 'lead', day: 1, meta: {} })
  await db.from('shortcut_trial').upsert({ id: visitor, buyer_id: b.id, lead_at: new Date().toISOString() }, { onConflict: 'id' })
  return true
}

/** Someone who did the free day on this device has just opened the app with a token: tie the visit to them. */
export async function link(visitor: string, phone: string) {
  const db = admin(), key = normalizePhone(phone)
  const { data: b } = await db.from('shortcut_buyers').select('id').eq('phone_key', key).maybeSingle()
  if (b) await db.from('shortcut_trial').update({ buyer_id: b.id }).eq('id', visitor)
}
