import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { COOKIE, normalizePhone, readSession } from '@/lib/shortcut-access'
import { isVisitor } from '@/lib/shortcut-trial'
import { rateLimiter } from '@/lib/rate-limit'

/**
 * English Shortcut's last step of a day (migration 077): the picture of the page the student wrote by hand.
 * POST /api/shortcut/writing?day=N[&visitor=<uuid>] with the image as the body (the app has already shrunk it to a
 * JPEG). A buyer is found from the session cookie and the file goes to their folder in the private bucket
 * (<buyer id>/day-NN-<time>.jpg); a guest may only send day 1, under trial/<visitor id>/. Each picture gets a row in
 * shortcut_writing, which staff see in the buyer's file in the CRM. Limited per address.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUCKET = 'shortcut-writing'
const MAX = 5 * 1024 * 1024
const allow = rateLimiter(30, 10 * 60_000)
const admin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })

// the first bytes of the image types the bucket takes
const kindOf = (b: Uint8Array): { ext: string; type: string } | null => {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', type: 'image/jpeg' }
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', type: 'image/png' }
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45) return { ext: 'webp', type: 'image/webp' }
  return null
}

const fail = (reason: string, status: number) => NextResponse.json({ ok: false, reason }, { status })

export async function POST(req: NextRequest) {
  if (!allow(req)) return fail('slow', 429)
  const day = Number(req.nextUrl.searchParams.get('day'))
  const visitor = req.nextUrl.searchParams.get('visitor')
  if (!Number.isInteger(day) || day < 1 || day > 30) return fail('bad_request', 400)

  const buf = new Uint8Array(await req.arrayBuffer().catch(() => new ArrayBuffer(0)))
  if (!buf.length) return fail('empty', 400)
  if (buf.length > MAX) return fail('too_big', 413)
  const kind = kindOf(buf)
  if (!kind) return fail('not_image', 415)

  const db = admin()
  const phone = readSession(req.cookies.get(COOKIE)?.value)
  let owner: { buyer_id: string | null; visitor: string | null; folder: string }
  if (phone) {
    const { data: b } = await db.from('shortcut_buyers').select('id').eq('phone_key', normalizePhone(phone)).maybeSingle()
    if (!b) return fail('no_buyer', 404)
    owner = { buyer_id: b.id, visitor: null, folder: b.id }
  } else {
    // a guest: the free day only
    if (day !== 1 || !isVisitor(visitor)) return fail('locked', 401)
    owner = { buyer_id: null, visitor, folder: `trial/${visitor}` }
  }

  const path = `${owner.folder}/day-${String(day).padStart(2, '0')}-${Date.now()}.${kind.ext}`
  const up = await db.storage.from(BUCKET).upload(path, buf, { contentType: kind.type, upsert: false })
  if (up.error) { console.error('[shortcut-writing] upload', up.error.message); return fail('server', 503) }
  const { error } = await db.from('shortcut_writing').insert({ buyer_id: owner.buyer_id, visitor: owner.visitor, day, path, bytes: buf.length })
  if (error) {
    console.error('[shortcut-writing] row', error.message)
    await db.storage.from(BUCKET).remove([path])
    return fail('server', 503)
  }
  return NextResponse.json({ ok: true })
}
