'use client'
/* Sends one of the day's recordings to the teacher (migration 079, /api/shortcut/video) and reads the corrections
   back (/api/shortcut/inbox). The file goes from the device straight to the private bucket through a signed upload
   URL, because a video is over Vercel's body limit. Whether a recording was sent is kept per device so the button
   can say so; recording again clears it. */

import { createClient } from '@supabase/supabase-js'
import { getVideo } from './media'

export type SendKind = 'talk' | 'speech'
export interface InboxItem { id: string; day: number; kind: SendKind | 'write'; at: string; correction: string | null; corrected_at: string | null; seen_at: string | null }

const key = (id: string) => `shortcut.sent.${id}`
export const wasSent = (id: string) => { try { return !!localStorage.getItem(key(id)) } catch { return false } }
export const forgetSent = (id: string) => { try { localStorage.removeItem(key(id)) } catch {} }

const WHY: Record<string, string> = {
  locked: 'الإرسال لأصحاب التحدي الكامل. افتح التطبيق برقمك ورمزك.',
  too_big: 'الفيديو كبير جدًا. سجّل من جديد بالصوت فقط أو بمدة أقصر.',
  slow: 'محاولات كثيرة. انتظر دقائق ثم أعد الإرسال.',
}

/** Sends the saved recording `id` ("d4-speech"). Resolves to an Arabic message on failure, or null when it went. */
export async function sendRecording(id: string, day: number, kind: SendKind, secs: number): Promise<string | null> {
  try {
    const blob = await getVideo(id)
    if (!blob) return 'لم نجد التسجيل على هاتفك. سجّل من جديد.'
    const r = await fetch('/api/shortcut/video', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ day, kind, mime: blob.type || 'video/webm', secs, bytes: blob.size }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok || !j.ok) return WHY[j.reason] ?? 'لم يصل الفيديو. تحقّق من الإنترنت وأعد المحاولة.'
    // the type without codec parameters, as the bucket lists it
    const type = (blob.type || 'video/webm').split(';')[0]
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } })
    const up = await sb.storage.from('shortcut-videos').uploadToSignedUrl(j.path, j.token, blob, { contentType: type })
    if (up.error) return 'انقطع رفع الفيديو. أعد المحاولة من شبكة أقوى.'
    const c = await fetch('/api/shortcut/video', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: j.id }) })
    if (!c.ok) return 'لم يكتمل الرفع. أعد المحاولة.'
    try { localStorage.setItem(key(id), String(Date.now())) } catch {}
    return null
  } catch { return 'لم يصل الفيديو. تحقّق من الإنترنت وأعد المحاولة.' }
}

export async function fetchInbox(): Promise<{ items: InboxItem[]; unseen: number }> {
  try {
    const r = await fetch('/api/shortcut/inbox', { cache: 'no-store' })
    if (!r.ok) return { items: [], unseen: 0 }
    const j = await r.json()
    return { items: j.items ?? [], unseen: j.unseen ?? 0 }
  } catch { return { items: [], unseen: 0 } }
}

export const markSeen = (body: { id: string } | { all: true }) =>
  fetch('/api/shortcut/inbox', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {})
