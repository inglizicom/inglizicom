'use client'

/* The teacher's corrections in the English Shortcut CRM (migration 079). Two pieces:
   - VideosFolder: in a buyer's file, every recording they sent, day by day, with a player, a box for the written
     correction, and a WhatsApp button that sends the correction as a message too.
   - VideoQueue: on the page, the recordings still waiting for a correction, oldest first, opening the buyer's file.
   A saved correction reaches the student at once: their app's bell shows it (/api/shortcut/inbox). */

import { useEffect, useState } from 'react'
import { Check, Loader2, MessageCircle, Video } from 'lucide-react'
import { correctShortcutVideo, correctionMessage, fetchShortcutVideos, fetchVideosToCorrect, videoKindAr, waLink, type ShortcutBuyer, type ShortcutVideo } from '@/lib/shortcut-db'

const stamp = (iso: string) => new Date(iso).toLocaleString('ar-MA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Casablanca' })

export function VideoRow({ v, buyer, onSaved }: { v: ShortcutVideo; buyer: ShortcutBuyer; onSaved: (v: ShortcutVideo) => void }) {
  const [text, setText] = useState(v.correction ?? '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const dirty = text.trim() !== (v.correction ?? '')
  const save = async () => {
    setBusy(true); setErr('')
    try { await correctShortcutVideo(v.id, text); onSaved({ ...v, correction: text.trim() || null, corrected_at: text.trim() ? new Date().toISOString() : null, seen_at: null }) }
    catch (e) { setErr((e as Error).message) }
    setBusy(false)
  }
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-3">
      <div className="flex items-center justify-between gap-2 text-[12.5px] font-bold text-zinc-700">
        <span>اليوم {v.day} · {videoKindAr(v.kind)} · {v.secs} ث</span>
        <span className="text-zinc-400">{stamp(v.at)}</span>
      </div>
      {v.url ? <video src={v.url} controls playsInline preload="metadata" className="mt-2 max-h-72 w-full rounded-lg bg-black" /> : <p className="mt-2 text-[12px] text-zinc-400">تعذّر تحميل الملف.</p>}
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3} maxLength={3000} placeholder="اكتب تصحيحك: الأخطاء، النطق، وما أجاد فيه…" className="mt-2 w-full rounded-lg border border-zinc-200 p-2 text-[13.5px] outline-none focus:border-zinc-900" />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={save} disabled={busy || !dirty} className="inline-flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-[12.5px] font-bold text-white disabled:opacity-40">{busy ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />} {v.correction ? 'حدّث التصحيح' : 'أرسل التصحيح للطالب'}</button>
        {v.correction && !dirty && (
          <>
            <span className={`rounded-md px-2 py-0.5 text-[11.5px] font-bold ${v.seen_at ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>{v.seen_at ? '✓ قرأه الطالب' : 'وصله في التطبيق · لم يقرأه بعد'}</span>
            <a href={waLink(buyer.phone, correctionMessage(buyer.full_name, v))} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-[12.5px] font-bold text-zinc-700 hover:bg-zinc-50"><MessageCircle size={14} /> أرسله بواتساب أيضًا</a>
          </>
        )}
        {err && <span className="text-[12px] font-bold text-red-600">{err}</span>}
      </div>
    </div>
  )
}

export function VideosFolder({ buyer, onChanged }: { buyer: ShortcutBuyer; onChanged?: () => void }) {
  const [rows, setRows] = useState<ShortcutVideo[] | null | undefined>(undefined)
  useEffect(() => { fetchShortcutVideos(buyer.id).then(setRows).catch(() => setRows([])) }, [buyer.id])
  if (rows === null) return null
  const todo = rows?.filter(r => !r.corrected_at).length ?? 0
  return (
    <div>
      <h3 className="mb-2 text-[13.5px] font-black text-zinc-900">ملف الفيديو — {rows?.length ?? 0} تسجيل{todo ? ` · ${todo} ينتظر التصحيح` : ''}</h3>
      {rows === undefined && <Loader2 className="animate-spin text-zinc-400" size={18} />}
      {rows && !rows.length && <p className="text-[12.5px] text-zinc-500">لم يرسل فيديو بعد.</p>}
      <div className="space-y-3">
        {rows?.map(v => <VideoRow key={v.id} v={v} buyer={buyer} onSaved={n => { setRows(rs => rs?.map(r => (r.id === n.id ? { ...r, ...n } : r))); onChanged?.() }} />)}
      </div>
    </div>
  )
}

/** The teacher's queue, always on the page: every recording waiting for a correction, each opening right here with its
    player and the box for the correction (no need to open the buyer's file first). */
export function VideoQueue({ buyers, onOpen, version, onChanged }: { buyers: ShortcutBuyer[]; onOpen: (buyerId: string) => void; version: number; onChanged: () => void }) {
  const [rows, setRows] = useState<ShortcutVideo[] | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  useEffect(() => { fetchVideosToCorrect().then(setRows) }, [version])
  const by = new Map(buyers.map(b => [b.id, b]))
  return (
    <div id="video-corrections" className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
      <h3 className="mb-1 flex items-center gap-2 text-[14px] font-black text-zinc-900"><Video size={16} /> تصحيح الفيديوهات{rows?.length ? ` — ${rows.length} تنتظر` : ''}</h3>
      <p className="mb-3 text-[12px] text-zinc-500">يرسل الطالب فيديو الحوار أو الخطاب من التطبيق، فيظهر هنا. شاهده، اكتب تصحيحك، فيصل إلى الطالب في التطبيق (جرس 🔔) ويمكنك إرساله بواتساب أيضًا.</p>
      {rows === null && <Loader2 className="animate-spin text-zinc-400" size={18} />}
      {rows && !rows.length && <p className="rounded-xl border border-dashed border-amber-300 bg-white p-4 text-center text-[13px] font-bold text-zinc-500">لا فيديو ينتظر التصحيح الآن. كل ما يرسله طالب يظهر هنا.</p>}
      <div className="space-y-2">
        {rows?.slice(0, 40).map(v => {
          const b = by.get(v.buyer_id)
          const open = openId === v.id
          return (
            <div key={v.id} className="rounded-xl border border-amber-200 bg-white">
              <button type="button" onClick={() => setOpenId(open ? null : v.id)} className="flex w-full items-center justify-between gap-2 px-3 py-2 text-right text-[13px] font-bold">
                <span className="truncate">{b?.full_name ?? 'طالب'} · اليوم {v.day} · {videoKindAr(v.kind)}</span>
                <span className="shrink-0 text-zinc-400">{stamp(v.at)}</span>
              </button>
              {open && b && (
                <div className="border-t border-amber-100 p-2">
                  <VideoRow v={v} buyer={b} onSaved={() => { setRows(rs => rs?.filter(r => r.id !== v.id) ?? null); setOpenId(null); onChanged() }} />
                  <button type="button" onClick={() => onOpen(b.id)} className="mt-2 text-[12px] font-bold text-zinc-500 underline">افتح ملف الطالب</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
      {rows && rows.length > 40 && <p className="mt-2 text-[12px] text-zinc-500">وغيرها {rows.length - 40}…</p>}
    </div>
  )
}
