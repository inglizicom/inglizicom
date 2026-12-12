'use client'

/* The teacher's corrections in the English Shortcut CRM (migrations 079 and 080), for the recordings and for the
   handwritten pages. Pieces:
   - VideosFolder: in a buyer's file, every recording they sent, day by day, with a player, a box for the written
     correction, and a WhatsApp button that sends the correction as a message too.
   - WritingReview: a handwritten page full size with the same correction box (the page's `note`, read by the student).
   - VideoQueue: on the page, the recordings and pages still waiting for a correction, oldest first.
   A saved correction reaches the student at once: their app's bell shows it (/api/shortcut/inbox). */

import { useEffect, useState } from 'react'
import { Check, Loader2, MessageCircle, Video } from 'lucide-react'
import { correctShortcutVideo, correctShortcutWriting, correctionMessage, fetchShortcutVideos, fetchVideosToCorrect, fetchWritingToCorrect, videoKindAr, waLink, type ShortcutBuyer, type ShortcutVideo, type ShortcutWriting } from '@/lib/shortcut-db'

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

/** A handwritten page full size, with the box for the correction (migration 080) and the WhatsApp button. */
export function WritingReview({ w, buyer, onSaved, onClose }: { w: ShortcutWriting; buyer: ShortcutBuyer; onSaved: (w: ShortcutWriting) => void; onClose: () => void }) {
  const [text, setText] = useState(w.note ?? '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const dirty = text.trim() !== (w.note ?? '')
  const save = async () => {
    setBusy(true); setErr('')
    try { await correctShortcutWriting(w.id, text); onSaved({ ...w, note: text.trim() || null, reviewed_at: text.trim() ? new Date().toISOString() : null, seen_at: null }) }
    catch (e) { setErr((e as Error).message) }
    setBusy(false)
  }
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3" onClick={onClose}>
      <div className="flex max-h-full w-full max-w-4xl flex-col gap-3 overflow-y-auto rounded-2xl bg-white p-3 md:flex-row" onClick={e => e.stopPropagation()}>
        {w.url && <img src={w.url} alt={`كتابة اليوم ${w.day}`} className="max-h-[70vh] w-full rounded-lg object-contain md:w-3/5" />}
        <div className="flex-1">
          <p className="text-[13px] font-black text-zinc-900">{buyer.full_name} · كتابة اليوم {w.day} · {stamp(w.at)}</p>
          <textarea value={text} onChange={e => setText(e.target.value)} rows={7} maxLength={3000} placeholder="اكتب تصحيحك: أخطاء الإملاء والقواعد، وما أجاد فيه…" className="mt-2 w-full rounded-lg border border-zinc-200 p-2 text-[13.5px] outline-none focus:border-zinc-900" />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button type="button" onClick={save} disabled={busy || !dirty} className="inline-flex items-center gap-1.5 rounded-lg bg-black px-3 py-1.5 text-[12.5px] font-bold text-white disabled:opacity-40">{busy ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />} {w.note ? 'حدّث التصحيح' : 'أرسل التصحيح للطالب'}</button>
            {w.note && !dirty && (
              <>
                <span className={`rounded-md px-2 py-0.5 text-[11.5px] font-bold ${w.seen_at ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>{w.seen_at ? '✓ قرأه الطالب' : 'وصله في التطبيق · لم يقرأه بعد'}</span>
                <a href={waLink(buyer.phone, correctionMessage(buyer.full_name, { day: w.day, kind: 'write', correction: w.note }))} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-[12.5px] font-bold text-zinc-700 hover:bg-zinc-50"><MessageCircle size={14} /> أرسله بواتساب أيضًا</a>
              </>
            )}
            <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 px-3 py-1.5 text-[12.5px] font-bold text-zinc-600">إغلاق</button>
            {err && <span className="text-[12px] font-bold text-red-600">{err}</span>}
          </div>
          <p className="mt-2 text-[11.5px] text-zinc-500">وصول الملاحظة إلى الطالب في التطبيق: جرس 🔔 وشريط «ملاحظات أستاذك».</p>
        </div>
      </div>
    </div>
  )
}

/** The teacher's queue, always on the page: every recording waiting for a correction, each opening right here with its
    player and the box for the correction (no need to open the buyer's file first). */
export function VideoQueue({ buyers, onOpen, version, onChanged }: { buyers: ShortcutBuyer[]; onOpen: (buyerId: string) => void; version: number; onChanged: () => void }) {
  const [videos, setVideos] = useState<ShortcutVideo[] | null>(null)
  const [pages, setPages] = useState<ShortcutWriting[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  useEffect(() => { fetchVideosToCorrect().then(setVideos); fetchWritingToCorrect().then(setPages) }, [version])
  const by = new Map(buyers.map(b => [b.id, b]))
  type Row = { key: string; at: string; buyerId: string; label: string; v?: ShortcutVideo; w?: ShortcutWriting }
  const rows: Row[] | null = videos === null ? null : [
    ...videos.map(v => ({ key: v.id, at: v.at, buyerId: v.buyer_id, label: `اليوم ${v.day} · ${videoKindAr(v.kind)}`, v })),
    ...pages.map(w => ({ key: w.id, at: w.at, buyerId: w.buyer_id ?? '', label: `اليوم ${w.day} · كتابة بخط اليد`, w })),
  ].sort((a, b) => (a.at < b.at ? -1 : 1))
  const done = (key: string) => { setVideos(rs => rs?.filter(r => r.id !== key) ?? null); setPages(ps => ps.filter(p => p.id !== key)); setOpenId(null); onChanged() }
  return (
    <div id="video-corrections" className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
      <h3 className="mb-1 flex items-center gap-2 text-[14px] font-black text-zinc-900"><Video size={16} /> تصحيح الفيديوهات والكتابة{rows?.length ? ` — ${rows.length} تنتظر` : ''}</h3>
      <p className="mb-3 text-[12px] text-zinc-500">يرسل الطالب فيديو الحوار أو الخطاب وصورة كتابته بخط اليد من التطبيق، فتظهر هنا. افتحها، اكتب تصحيحك، فيصل إلى الطالب في التطبيق (جرس 🔔) ويمكنك إرساله بواتساب أيضًا.</p>
      {rows === null && <Loader2 className="animate-spin text-zinc-400" size={18} />}
      {rows && !rows.length && <p className="rounded-xl border border-dashed border-amber-300 bg-white p-4 text-center text-[13px] font-bold text-zinc-500">لا فيديو ولا كتابة تنتظر التصحيح الآن. كل ما يرسله طالب يظهر هنا.</p>}
      <div className="space-y-2">
        {rows?.slice(0, 40).map(r => {
          const b = by.get(r.buyerId)
          const open = openId === r.key
          return (
            <div key={r.key} className="rounded-xl border border-amber-200 bg-white">
              <button type="button" onClick={() => setOpenId(open ? null : r.key)} className="flex w-full items-center justify-between gap-2 px-3 py-2 text-right text-[13px] font-bold">
                <span className="truncate">{b?.full_name ?? 'طالب'} · {r.label}</span>
                <span className="shrink-0 text-zinc-400">{stamp(r.at)}</span>
              </button>
              {open && b && r.v && (
                <div className="border-t border-amber-100 p-2">
                  <VideoRow v={r.v} buyer={b} onSaved={() => done(r.key)} />
                  <button type="button" onClick={() => onOpen(b.id)} className="mt-2 text-[12px] font-bold text-zinc-500 underline">افتح ملف الطالب</button>
                </div>
              )}
              {open && b && r.w && <WritingReview w={r.w} buyer={b} onSaved={() => done(r.key)} onClose={() => setOpenId(null)} />}
            </div>
          )
        })}
      </div>
      {rows && rows.length > 40 && <p className="mt-2 text-[12px] text-zinc-500">وغيرها {rows.length - 40}…</p>}
    </div>
  )
}
