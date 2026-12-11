import type { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { COOKIE, normalizePhone, readSession } from '@/lib/shortcut-access'

/**
 * Server side of the recordings a buyer sends to the teacher (migration 079): the service-role client, the buyer
 * found from the session cookie, and the checks on what the browser says it is about to upload. Used by
 * /api/shortcut/video and /api/shortcut/inbox only.
 */

export const VIDEO_BUCKET = 'shortcut-videos'
export const MAX_VIDEO_BYTES = 60 * 1024 * 1024
export type { VideoKind } from './shortcut-video-rules'

export const serviceDb = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })

/** The buyer behind the request's session cookie, or null (guests and unknown phones). */
export async function buyerOf(req: NextRequest, db = serviceDb()): Promise<{ id: string } | null> {
  const phone = readSession(req.cookies.get(COOKIE)?.value)
  if (!phone) return null
  const { data } = await db.from('shortcut_buyers').select('id').eq('phone_key', normalizePhone(phone)).maybeSingle()
  return data ? { id: data.id as string } : null
}

export { isKind, mimeOf } from './shortcut-video-rules'
