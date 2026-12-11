import { NextResponse, type NextRequest } from 'next/server'
import { rateLimiter } from '@/lib/rate-limit'
import { buyerOf, serviceDb } from '@/lib/shortcut-videos'

/**
 * The student's side of the corrections (migration 079). GET lists the recordings they sent with the teacher's
 * correction when there is one; POST { id } (or { all: true }) marks corrections as read, which clears the bell.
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
  const { data, error } = await db.from('shortcut_videos')
    .select('id, day, kind, at, correction, corrected_at, seen_at')
    .eq('buyer_id', buyer.id).not('uploaded_at', 'is', null)
    .order('at', { ascending: false }).limit(80)
  if (error) return NextResponse.json({ ok: true, items: [], unseen: 0 })
  const items = data ?? []
  return NextResponse.json({ ok: true, items, unseen: items.filter(i => i.correction && !i.seen_at).length })
}

export async function POST(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const body = await req.json().catch(() => null) as { id?: string; all?: boolean } | null
  const db = serviceDb()
  const buyer = await buyerOf(req, db)
  if (!buyer) return fail('locked', 401)
  let q = db.from('shortcut_videos').update({ seen_at: new Date().toISOString() }).eq('buyer_id', buyer.id).not('correction', 'is', null).is('seen_at', null)
  if (body?.id) q = q.eq('id', body.id)
  else if (!body?.all) return fail('bad_request', 400)
  const { error } = await q
  if (error) return fail('server', 503)
  return NextResponse.json({ ok: true })
}
