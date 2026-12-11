import { NextResponse, type NextRequest } from 'next/server'
import { rateLimiter } from '@/lib/rate-limit'
import { MAX_VIDEO_BYTES, VIDEO_BUCKET, buyerOf, isKind, mimeOf, serviceDb } from '@/lib/shortcut-videos'

/**
 * The student sends a recording to the teacher (migration 079). A video is too big for a Vercel body (4.5 MB), so
 * the upload is in two short calls and the file goes from the browser straight to the private bucket:
 *   POST  { day, kind: 'talk' | 'speech', mime, secs, bytes }  → a row is made and a signed upload URL is returned
 *   PATCH { id }                                              → the API checks the file arrived and marks it sent
 * Only buyers (session cookie) may send; the free day's guests cannot. Limited per address.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const allow = rateLimiter(20, 10 * 60_000)
const fail = (reason: string, status: number) => NextResponse.json({ ok: false, reason }, { status })

export async function POST(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const body = await req.json().catch(() => null) as { day?: number; kind?: string; mime?: string; secs?: number; bytes?: number } | null
  const day = Number(body?.day)
  const mime = mimeOf(body?.mime)
  const bytes = Math.round(Number(body?.bytes) || 0)
  if (!body || !Number.isInteger(day) || day < 1 || day > 30 || !isKind(body.kind) || !mime) return fail('bad_request', 400)
  if (bytes <= 0) return fail('empty', 400)
  if (bytes > MAX_VIDEO_BYTES) return fail('too_big', 413)

  const db = serviceDb()
  const buyer = await buyerOf(req, db)
  if (!buyer) return fail('locked', 401)

  const path = `${buyer.id}/day-${String(day).padStart(2, '0')}-${body.kind}-${Date.now()}.${mime.ext}`
  const signed = await db.storage.from(VIDEO_BUCKET).createSignedUploadUrl(path)
  if (signed.error || !signed.data) { console.error('[shortcut-video] sign', signed.error?.message); return fail('server', 503) }
  const { data, error } = await db.from('shortcut_videos')
    .insert({ buyer_id: buyer.id, day, kind: body.kind, path, mime: mime.type, secs: Math.min(600, Math.max(0, Math.round(Number(body.secs) || 0))), bytes })
    .select('id').single()
  if (error || !data) { console.error('[shortcut-video] row', error?.message); return fail('server', 503) }
  return NextResponse.json({ ok: true, id: data.id, path, token: signed.data.token })
}

export async function PATCH(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const body = await req.json().catch(() => null) as { id?: string } | null
  if (!body?.id || typeof body.id !== 'string') return fail('bad_request', 400)
  const db = serviceDb()
  const buyer = await buyerOf(req, db)
  if (!buyer) return fail('locked', 401)

  const { data: row } = await db.from('shortcut_videos').select('id, path').eq('id', body.id).eq('buyer_id', buyer.id).maybeSingle()
  if (!row) return fail('not_found', 404)
  // the file must really be there
  const dir = row.path.slice(0, row.path.lastIndexOf('/')), name = row.path.slice(row.path.lastIndexOf('/') + 1)
  const { data: files } = await db.storage.from(VIDEO_BUCKET).list(dir, { search: name, limit: 5 })
  if (!files?.some(f => f.name === name)) return fail('missing', 409)
  const { error } = await db.from('shortcut_videos').update({ uploaded_at: new Date().toISOString() }).eq('id', row.id)
  if (error) { console.error('[shortcut-video] confirm', error.message); return fail('server', 503) }
  return NextResponse.json({ ok: true })
}
