import { NextResponse } from 'next/server'
import { isVisitor, lead } from '@/lib/shortcut-trial'
import { rateLimiter } from '@/lib/rate-limit'

/**
 * A visitor who finished English Shortcut's free day leaves their name and WhatsApp number (migration 076):
 * POST { visitor, name, phone, city? }. They become a lead in the CRM (/sales/shortcut, source "free day"), linked to
 * their visit, so staff can offer them days 2–30. Limited per address.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const allow = rateLimiter(6, 10 * 60_000)

export async function POST(req: Request) {
  if (!allow(req)) return NextResponse.json({ ok: false, reason: 'slow' }, { status: 429 })
  let body: any = {}
  try { body = await req.json() } catch {}
  const name = String(body.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)
  const phone = String(body.phone ?? '')
  const city = String(body.city ?? '').trim().slice(0, 60) || null
  if (!isVisitor(body.visitor) || name.length < 2 || phone.replace(/\D/g, '').length < 9) return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  const ok = await lead(body.visitor, name, phone, city).catch(() => false)
  return NextResponse.json({ ok }, { status: ok ? 200 : 503 })
}
