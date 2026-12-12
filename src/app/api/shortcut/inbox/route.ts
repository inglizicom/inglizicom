import { NextResponse, type NextRequest } from 'next/server'
import { rateLimiter } from '@/lib/rate-limit'
import { buyerOf, serviceDb } from '@/lib/shortcut-videos'

/**
 * The student's side of the corrections (migrations 079 and 080). GET lists the recordings and handwritten pages they
 * sent with the teacher's correction when there is one (kind 'write' is a page); POST { id } (or { all: true }) marks corrections as read, which clears the bell.
 * Buyers only, by the session cookie. Before the migration is applied the list is simply empty.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const allow = rateLimiter(120, 10 * 60_000)
const fail = (reason: string, status: number) => NextResponse.json({ ok: false, reason }, { status })

export async function GET(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const db = serviceDb()
  const buyer = await buyerOf(req, db)
  if (!buyer) return NextResponse.json({ ok: true, items: [], unseen: 0 })
  const [v, w] = await Promise.all([
    db.from('shortcut_videos').select('id, day, kind, at, correction, corrected_at, seen_at').eq('buyer_id', buyer.id).not('uploaded_at', 'is', null).order('at', { ascending: false }).limit(80),
    db.from('shortcut_writing').select('id, day, at, note, reviewed_at, seen_at').eq('buyer_id', buyer.id).order('at', { ascending: false }).limit(80),
  ])
  const pages = (w.error ? [] : w.data ?? []).map(r => ({ id: r.id, day: r.day, kind: 'write' as const, at: r.at, correction: r.reviewed_at && r.note ? r.note : null, corrected_at: r.reviewed_at, seen_at: r.seen_at }))
  const items = [...(v.error ? [] : v.data ?? []), ...pages].sort((a, b) => (a.at < b.at ? 1 : -1))
  return NextResponse.json({ ok: true, items, unseen: items.filter(i => i.correction && !i.seen_at).length })
}

export async function POST(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const body = await req.json().catch(() => null) as { id?: string; all?: boolean } | null
  const db = serviceDb()
  const buyer = await buyerOf(req, db)
  if (!buyer) return fail('locked', 401)
  if (!body?.id && !body?.all) return fail('bad_request', 400)
  const now = new Date().toISOString()
  const mark = (table: 'shortcut_videos' | 'shortcut_writing', col: 'correction' | 'note') => {
    let q = db.from(table).update({ seen_at: now }).eq('buyer_id', buyer.id).not(col, 'is', null).is('seen_at', null)
    if (body?.id) q = q.eq('id', body.id)
    return q
  }
  const [a, b2] = await Promise.all([mark('shortcut_videos', 'correction'), mark('shortcut_writing', 'note')])
  if (a.error && b2.error) return fail('server', 503)
  return NextResponse.json({ ok: true })
}
