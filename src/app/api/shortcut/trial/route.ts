import { NextResponse } from 'next/server'
import { cleanSrc, isVisitor, report } from '@/lib/shortcut-trial'
import { rateLimiter } from '@/lib/rate-limit'

/**
 * English Shortcut's free day, followed (migration 076): POST { visitor, phases, done, src } from /shortcut/1 for a
 * visitor without a token. Anonymous: an id made by the browser, how far they got, and where the link came from.
 * Never blocks the app: it always answers quickly, and failures are swallowed.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const allow = rateLimiter(120, 10 * 60_000)

export async function POST(req: Request) {
  if (!allow(req)) return NextResponse.json({ ok: false }, { status: 429 })
  let body: any = {}
  try { body = await req.json() } catch {}
  if (!isVisitor(body.visitor)) return NextResponse.json({ ok: false }, { status: 400 })
  await report(body.visitor, body.phases, !!body.done, cleanSrc(body.src)).catch(() => {})
  return NextResponse.json({ ok: true })
}
