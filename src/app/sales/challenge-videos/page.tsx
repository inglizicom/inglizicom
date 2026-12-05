'use client'

/* The videos students send at the end of each day of English Shortcut: watch,
   mark as seen, download the ones the student agreed to publish. */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, Download, Loader2, Play, Trash2 } from 'lucide-react'
import { useStaff } from '@/lib/staff-context'
import { useCrmBasePath } from '@/lib/use-crm-path'
import { challengeVideoUrl, deleteChallengeVideo, fetchChallengeVideos, markVideoReviewed, type ChallengeVideo } from '@/lib/challenge-video'

const MODE = { face: 'بالوجه', faceless: 'بدون وجه', upload: 'من الهاتف' }
const FILTERS = [['new', 'جديدة'], ['share', 'يمكن نشرها'], ['all', 'الكل']] as const
const when = (iso: string) => new Date(iso).toLocaleString('ar-MA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Casablanca' })
const btn = 'inline-flex items-center gap-1.5 border border-zinc-200 bg-white px-3 py-1.5 text-[12.5px] font-bold text-zinc-700 hover:bg-zinc-50'

export default function ChallengeVideosPage() {
  const founder = useStaff()?.role === 'founder'
  const base = useCrmBasePath()
  const [rows, setRows] = useState<ChallengeVideo[] | null>(null)
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('new')
  const [open, setOpen] = useState<{ id: string; url: string } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => { fetchChallengeVideos().then(setRows).catch(() => { setRows([]); setError('تعذّر تحميل الفيديوهات.') }) }, [])

  const run = (job: Promise<unknown>) => job.then(() => setError('')).catch(() => setError('تعذّر تنفيذ الطلب.'))
  const watch = (v: ChallengeVideo) => run(challengeVideoUrl(v.path).then(url => setOpen({ id: v.id, url })))
  const download = (v: ChallengeVideo) => run(challengeVideoUrl(v.path, true).then(url => { window.location.href = url }))
  const seen = (v: ChallengeVideo) => run(markVideoReviewed(v.id).then(() => setRows(r => r!.map(x => (x.id === v.id ? { ...x, reviewed_at: new Date().toISOString() } : x)))))
  const remove = (v: ChallengeVideo) => {
    if (!window.confirm(`حذف فيديو ${v.full_name} (اليوم ${v.day}) نهائيًا؟`)) return
    run(deleteChallengeVideo(v).then(() => setRows(r => r!.filter(x => x.id !== v.id))))
  }

  const shown = (rows ?? []).filter(v => (filter === 'new' ? !v.reviewed_at : filter === 'share' ? v.share_ok : true))
  return (
    <div className="px-4 lg:px-8 py-6 max-w-[900px] mx-auto space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key}
            className={`border px-3.5 py-1.5 text-[13px] font-bold ${filter === key ? 'bg-black text-white border-black' : 'bg-white border-zinc-200 text-zinc-600'}`}>{label}</button>
        ))}
      </div>
      {error && <p className="text-[13px] font-bold text-red-600">{error}</p>}
      {rows === null && <Loader2 className="mx-auto animate-spin text-zinc-400" size={22} />}
      {rows !== null && !shown.length && <p className="bg-white border border-zinc-200 p-6 text-center text-[13.5px] text-zinc-500">لا توجد فيديوهات هنا.</p>}
      {shown.map(v => (
        <article key={v.id} className="bg-white border border-zinc-200 p-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="bg-black text-white px-2 py-0.5 text-[12px] font-black">اليوم {v.day}</span>
            {v.student_id
              ? <Link href={`${base}/students/${v.student_id}`} className="text-[14.5px] font-black text-zinc-900 underline">{v.full_name}</Link>
              : <span className="text-[14.5px] font-black text-zinc-900">{v.full_name}</span>}
            {v.phone && <a href={`https://wa.me/${v.phone.replace(/\D/g, '').replace(/^0/, '212')}`} target="_blank" rel="noopener noreferrer" dir="ltr" className="text-[12.5px] font-bold text-green-700">{v.phone}</a>}
            <span className="text-[12px] text-zinc-500">{MODE[v.mode]} · {when(v.created_at)}</span>
            {v.share_ok && <span className="bg-green-50 border border-green-200 text-green-700 px-2 py-0.5 text-[11.5px] font-bold">وافق على النشر</span>}
          </div>
          {open?.id === v.id && <video controls autoPlay playsInline src={open.url} className="mt-3 max-h-[70vh] w-full bg-black" />}
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => watch(v)} className={btn}><Play size={14} /> مشاهدة</button>
            <button onClick={() => download(v)} className={btn}><Download size={14} /> تحميل</button>
            {!v.reviewed_at && <button onClick={() => seen(v)} className={btn}><Check size={14} /> شاهدته</button>}
            {founder && <button onClick={() => remove(v)} className={`${btn} text-red-600`}><Trash2 size={14} /> حذف</button>}
          </div>
        </article>
      ))}
    </div>
  )
}
