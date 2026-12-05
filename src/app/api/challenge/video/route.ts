import { NextResponse, type NextRequest } from 'next/server'
import { challengeOf, dayPlan } from '@/data/challenge/days'
import { COOKIE, FREE, admin, currentAccess, readSession } from '@/lib/viiza-access'

/**
 * The daily challenge video of English Shortcut (migration 073). A video is far
 * too big to pass through a serverless function, so:
 *
 *   POST  checks who is sending, writes the row and returns a one-time upload
 *         link into the private bucket;
 *   PUT   confirms the file arrived, which is when staff see it.
 *
 * Until migration 073 is applied POST answers 'not_open', and the day can be
 * finished without sending; from then on the video is required.
 *
 * A student with the book is known by their sign-in. Day 1 is free, so a guest
 * may send it with a name and a phone number; both are limited per day.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUCKET = 'challenge-videos'
const MAX_BYTES = 50 * 1024 * 1024
const TYPES: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' }
const PER_PERSON = 6        // a day's retries
const GUESTS_PER_DAY = 200  // all guests together: a ceiling on what the open door can fill

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as
    { day?: number; mode?: string; type?: string; size?: number; name?: string; phone?: string; shareOk?: boolean } | null
  const plan = body && Number.isInteger(body.day) ? dayPlan(body.day!) : undefined
  const ext = TYPES[body?.type ?? '']
  if (!body || !plan || !ext || !['face', 'faceless', 'upload'].includes(body.mode ?? '')) return fail('bad_request', 400)
  if (!body.size || body.size > MAX_BYTES) return fail('too_large', 413)

  const cookie = req.cookies.get(COOKIE)?.value
  const access = await currentAccess(cookie, 'lakart')
  const free = plan.lessons.every(n => FREE.lakart.includes(n))
  if (!free && !access) return fail('no_access', 403)

  const studentId = access ? readSession(cookie)?.sid ?? null : null
  const name = (access?.name ?? body.name ?? '').trim().slice(0, 80)
  const phone = access ? null : (body.phone ?? '').replace(/[^\d+]/g, '').slice(0, 20)
  if (name.length < 2 || (!access && (phone ?? '').replace(/\D/g, '').length < 9)) return fail('who', 400)

  const db = admin()
  const probe = await db.from('challenge_videos').select('id').limit(1)
  if (probe.error && ['42P01', 'PGRST205'].includes(probe.error.code)) return fail('not_open', 503)
  const since = new Date(Date.now() - 24 * 3600_000).toISOString()
  const recent = () => db.from('challenge_videos').select('id', { count: 'exact', head: true }).gte('created_at', since)
  const mine = studentId ? await recent().eq('student_id', studentId) : await recent().eq('phone', phone)
  if (mine.error) return fail('server', 500)
  if ((mine.count ?? 0) >= PER_PERSON) return fail('too_many', 429)
  if (!studentId) {
    const guests = await recent().is('student_id', null)
    if ((guests.count ?? 0) >= GUESTS_PER_DAY) return fail('too_many', 429)
  }

  const id = crypto.randomUUID()
  const path = `day-${String(plan.day).padStart(2, '0')}/${id}.${ext}`
  const signed = await db.storage.from(BUCKET).createSignedUploadUrl(path)
  if (signed.error) { console.error('[challenge-video] sign', signed.error.message); return fail('server', 500) }
  const { error } = await db.from('challenge_videos').insert({
    id, student_id: studentId, full_name: name, phone, day: plan.day, mode: body.mode, path, size_bytes: body.size, share_ok: body.shareOk === true,
  })
  if (error) { console.error('[challenge-video] insert', error.message); return fail('server', 500) }
  return NextResponse.json({ id, path, token: signed.data.token, task: challengeOf(plan.day).en })
}

export async function PUT(req: NextRequest) {
  const { id } = await req.json().catch(() => ({})) as { id?: string }
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return fail('bad_request', 400)
  const db = admin()
  const { data: row } = await db.from('challenge_videos').select('path').eq('id', id).maybeSingle()
  if (!row) return fail('not_found', 404)
  const [folder, file] = String(row.path).split('/')
  const { data: found } = await db.storage.from(BUCKET).list(folder, { search: file, limit: 1 })
  if (!found?.length) return fail('not_uploaded', 409)
  const { error } = await db.from('challenge_videos').update({ uploaded_at: new Date().toISOString() }).eq('id', id)
  return error ? fail('server', 500) : NextResponse.json({ ok: true })
}
