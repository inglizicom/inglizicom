import { NextResponse, type NextRequest } from 'next/server'
import { COOKIE, readSession } from '@/lib/shortcut-access'
import { cleanSnapshot, saveProgress } from '@/lib/shortcut-buyers'

/**
 * English Shortcut's progress, for the CRM (migration 075): POST { open?, days, summary } from the app, a small
 * snapshot of what is stored on the device. Only an unlocked session (the cookie) is heard; the buyer is found by
 * the phone number in it. Never blocks the app: any failure still answers 200.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const phone = readSession(req.cookies.get(COOKIE)?.value)
  if (!phone) return NextResponse.json({ ok: false }, { status: 401 })
  const text = await req.text().catch(() => '')
  if (text.length > 40_000) return NextResponse.json({ ok: false }, { status: 413 })
  try {
    const body = JSON.parse(text || '{}')
    await saveProgress(phone, cleanSnapshot(body), !!body.open)
  } catch {}
  return NextResponse.json({ ok: true })
}
