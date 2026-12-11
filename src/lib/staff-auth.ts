import { createClient } from '@supabase/supabase-js'

/**
 * Server only: is the caller of an API route a member of staff (founder or assistant)? The browser sends its Supabase
 * access token as `Authorization: Bearer <token>`; the token is checked with Supabase and the role read from
 * `profiles` (a user with is_admin and no role counts as a founder). Used to close routes that spend money or act in
 * the academy's name (AI generation, image search, WhatsApp sending) to everyone but staff.
 */
export async function isStaffRequest(req: Request): Promise<boolean> {
  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim()
  if (!token || !process.env.SUPABASE_SERVICE_ROLE_KEY) return false
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
  const { data, error } = await admin.auth.getUser(token)
  if (error || !data.user) return false
  const { data: p } = await admin.from('profiles').select('role, is_admin').eq('id', data.user.id).maybeSingle()
  return p?.role === 'founder' || p?.role === 'assistant' || (p?.is_admin === true && !p?.role)
}
