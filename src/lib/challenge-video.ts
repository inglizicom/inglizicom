/** Browser side of the challenge videos: sending one (students), and listing, watching and removing them (staff). */
import { supabase } from './supabase'

const BUCKET = 'challenge-videos'
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024

export type VideoMode = 'face' | 'faceless' | 'upload'

const ERRORS: Record<string, string> = {
  too_large: 'الفيديو أكبر من 50 ميغا. صوّر فيديو أقصر.',
  who: 'اكتب اسمك ورقم واتساب.',
  too_many: 'أرسلت عدة فيديوهات اليوم. حاول غدا.',
  no_access: 'سجّل الدخول إلى كتاب LA KAART أولا.',
}
const message = (code?: string) => ERRORS[code ?? ''] ?? 'لم يصل الفيديو. تأكد من الإنترنت وأعد الإرسال.'

/** 'not_open': the academy cannot receive videos yet, so the day must not wait for one. */
export async function sendChallengeVideo(input: { day: number; mode: VideoMode; file: Blob; name?: string; phone?: string; shareOk: boolean }): Promise<'sent' | 'not_open'> {
  // The bucket accepts the plain type; recorders append their codecs to it.
  const type = (input.file.type || 'video/mp4').split(';')[0]
  const file = new Blob([input.file], { type })
  const post = await fetch('/api/challenge/video', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ day: input.day, mode: input.mode, type, size: file.size, name: input.name, phone: input.phone, shareOk: input.shareOk }),
  })
  const ticket = await post.json().catch(() => ({})) as { id?: string; path?: string; token?: string; error?: string }
  if (ticket.error === 'not_open') return 'not_open'
  if (!post.ok || !ticket.id || !ticket.path || !ticket.token) throw new Error(message(ticket.error))
  const up = await supabase.storage.from(BUCKET).uploadToSignedUrl(ticket.path, ticket.token, file, { contentType: type })
  if (up.error) throw new Error(message())
  const done = await fetch('/api/challenge/video', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: ticket.id }) })
  if (!done.ok) throw new Error(message())
  return 'sent'
}

/* ── Staff ──────────────────────────────────────────────────────────── */

export interface ChallengeVideo {
  id: string; student_id: string | null; full_name: string; phone: string | null; day: number
  mode: VideoMode; path: string; share_ok: boolean; reviewed_at: string | null; created_at: string
}

export async function fetchChallengeVideos(): Promise<ChallengeVideo[]> {
  const { data, error } = await supabase.from('challenge_videos')
    .select('id, student_id, full_name, phone, day, mode, path, share_ok, reviewed_at, created_at')
    .not('uploaded_at', 'is', null).order('created_at', { ascending: false }).limit(300)
  if (error) throw new Error(error.message)
  return (data ?? []) as ChallengeVideo[]
}

/** A link that works for an hour: the files are private. */
export async function challengeVideoUrl(path: string, download = false): Promise<string> {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, 3600, download ? { download: true } : undefined)
  if (error) throw new Error(error.message)
  return data.signedUrl
}

export async function markVideoReviewed(id: string): Promise<void> {
  const { error } = await supabase.from('challenge_videos').update({ reviewed_at: new Date().toISOString() }).eq('id', id)
  if (error) throw new Error(error.message)
}

export async function deleteChallengeVideo(v: ChallengeVideo): Promise<void> {
  const files = await supabase.storage.from(BUCKET).remove([v.path])
  if (files.error) throw new Error(files.error.message)
  const { error } = await supabase.from('challenge_videos').delete().eq('id', v.id)
  if (error) throw new Error(error.message)
}
