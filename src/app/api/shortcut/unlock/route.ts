import { NextResponse } from 'next/server'
import { COOKIE, codeMatches, makeSession } from '@/lib/shortcut-access'

/**
 * Unlock English Shortcut: POST { phone, code }. The code is the one the academy made for that phone number
 * (lib/shortcut-access.ts). Wrong tries are slowed per address, so a code cannot be guessed. DELETE locks again.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const tries = new Map<string, { n: number; at: number }>()

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
  const t = tries.get(ip)
  if (t && Date.now() - t.at < 10 * 60_000 && t.n >= 8) return NextResponse.json({ ok: false, reason: 'slow' }, { status: 429 })
  let body: { phone?: string; code?: string } = {}
  try { body = await req.json() } catch {}
  if (!codeMatches(String(body.phone ?? ''), String(body.code ?? ''))) {
    tries.set(ip, { n: (t && Date.now() - t.at < 10 * 60_000 ? t.n : 0) + 1, at: Date.now() })
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 403 })
  }
  tries.delete(ip)
  const { value, maxAge } = makeSession(String(body.phone))
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, value, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 })
  return res
}
