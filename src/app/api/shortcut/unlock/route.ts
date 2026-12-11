import { NextResponse } from 'next/server'
import { COOKIE, codeMatches, makeSession } from '@/lib/shortcut-access'
import { recordCodeUnlock, tokenUnlock } from '@/lib/shortcut-buyers'
import { isVisitor, link } from '@/lib/shortcut-trial'

/**
 * Unlock English Shortcut: POST { phone, code }. The code is either the buyer's own token from the CRM
 * (shortcut_buyers, migration 075; only a paid or free buyer gets in) or, for those given one before, the code the
 * academy made from the phone number (lib/shortcut-access.ts), who then get a CRM row too. Wrong tries are slowed
 * per address, so neither can be guessed. `visitor`, when sent, is the device's free-day id (migration 076): the visit
 * is tied to the buyer, so the CRM can follow a free day to a sale. DELETE locks again.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const tries = new Map<string, { n: number; at: number }>()

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
  const t = tries.get(ip)
  if (t && Date.now() - t.at < 10 * 60_000 && t.n >= 8) return NextResponse.json({ ok: false, reason: 'slow' }, { status: 429 })
  let body: { phone?: string; code?: string; visitor?: string } = {}
  try { body = await req.json() } catch {}
  const phone = String(body.phone ?? ''), code = String(body.code ?? '')
  const byToken = await tokenUnlock(phone, code).catch(() => 'no' as const)
  if (byToken === 'closed') return NextResponse.json({ ok: false, reason: 'closed' }, { status: 403 })
  const byCode = byToken === 'ok' ? false : codeMatches(phone, code)
  if (byToken !== 'ok' && !byCode) {
    tries.set(ip, { n: (t && Date.now() - t.at < 10 * 60_000 ? t.n : 0) + 1, at: Date.now() })
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 403 })
  }
  tries.delete(ip)
  if (byCode && !(await recordCodeUnlock(phone).catch(() => true))) return NextResponse.json({ ok: false, reason: 'closed' }, { status: 403 })
  if (isVisitor(body.visitor)) await link(body.visitor, phone).catch(() => {})
  const { value, maxAge } = makeSession(phone)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, value, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 })
  return res
}
