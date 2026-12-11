import { NextResponse, type NextRequest } from 'next/server'
import { COOKIE, readSession } from '@/lib/shortcut-access'
import { wantNextLevel } from '@/lib/shortcut-buyers'

/**
 * The day-30 certificate's "I want the next level" button (migration 078): POST, from an unlocked session. Records
 * the request once per buyer so the CRM can count the waitlist for an A1 → A2 challenge before it is built.
 * Answers 503 until 078 is applied; the app then falls back to WhatsApp.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const phone = readSession(req.cookies.get(COOKIE)?.value)
  if (!phone) return NextResponse.json({ ok: false }, { status: 401 })
  const ok = await wantNextLevel(phone).catch(() => false)
  return NextResponse.json({ ok }, { status: ok ? 200 : 503 })
}
