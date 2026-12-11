'use client'

/**
 * The day sheet download: at the end of each day the student keeps a PDF of that lesson (its words, expressions,
 * conversation and their own speech with their name and city, one or two pages in the books' look, printed by
 * /api/shortcut/sheet), and after day 30 the whole notebook in one file. The file is fetched and saved as a
 * download so the button can say it is being prepared (printing takes a few seconds); where a browser cannot save a
 * blob (some in-app browsers) it opens the file instead.
 */
import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { TOTAL } from '@/data/shortcut/days'
import { sheetFileName } from '@/lib/shortcut-sheet'
import { BRICO, C } from './ui'

const me = () => { try { const m = JSON.parse(localStorage.getItem('shortcut.me') || '{}'); return { name: String(m?.name || '').trim(), city: String(m?.city || '').trim() } } catch { return { name: '', city: '' } } }

export function useSheet() {
  const [busy, setBusy] = useState<number | 'all' | null>(null)
  const [err, setErr] = useState('')
  const get = async (day: number | 'all') => {
    if (busy) return
    setBusy(day); setErr('')
    const { name, city } = me()
    const url = `/api/shortcut/sheet?day=${day}${name ? `&name=${encodeURIComponent(name)}` : ''}${city ? `&city=${encodeURIComponent(city)}` : ''}`
    try {
      const r = await fetch(url)
      if (!r.ok) throw new Error(String(r.status))
      const blob = await r.blob()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = sheetFileName(day)
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000)
    } catch (e) {
      if (String((e as Error).message) === '401') setErr('افتح التحدي بالتوكن الخاص بك لتحمّل هذه الورقة.')
      else if (String((e as Error).message) === '429') setErr('حمّلت كثيرًا في وقت قصير. أعد المحاولة بعد دقائق.')
      else { setErr('لم يكتمل التحميل. أعد المحاولة.'); try { window.open(url, '_blank') } catch {} }
    } finally { setBusy(null) }
  }
  return { busy, err, get }
}

/** One button: "download today's sheet" (a day) or "download my 30 days" (the whole notebook). */
export function SheetButton({ day, className = '' }: { day: number | 'all'; className?: string }) {
  const { busy, err, get } = useSheet()
  const all = day === 'all'
  return (
    <div className={className}>
      <button type="button" onClick={() => get(day)} disabled={!!busy} className="flex w-full items-center gap-3 p-3 text-right transition active:translate-y-[1px] disabled:opacity-70" style={{ background: all ? C.navy : '#fff', color: all ? '#fff' : C.navy, border: `2px solid ${C.navy}`, borderRight: `6px solid ${C.saff}`, borderRadius: 3 }}>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center" style={{ background: C.saff, color: C.navy, borderRadius: 2 }}>{busy ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-extrabold leading-snug">{busy ? 'نجهّز ملفك…' : all ? 'حمّل دفترك كاملًا (PDF)' : `حمّل ورقة اليوم ${day} (PDF)`}</span>
          <span className="block text-[12px] font-bold" style={{ color: all ? C.saff : C.grey }}>{all ? `${TOTAL} يومًا: الكلمات والعبارات والحوارات وخطاباتك، وفهرس من A إلى Z` : 'كلمات اليوم وعباراته وحواره وخطابك، باسمك'}</span>
        </span>
        <span className="shrink-0 px-2 py-1 text-[11px] font-extrabold" style={{ ...BRICO, background: all ? C.saff : C.paper, color: C.navy }}>PDF</span>
      </button>
      {err && <p className="mt-1.5 text-[12px] font-bold" style={{ color: C.red }}>{err}</p>}
    </div>
  )
}

/** The dashboard's notebook: a sheet for every finished day, and the whole notebook once the thirty are done. */
export function Notebook({ done }: { done: number[] }) {
  const { busy, err, get } = useSheet()
  if (!done.length) return null
  return (
    <div className="bg-white p-5" style={{ border: `2px solid ${C.navy}`, borderTop: `6px solid ${C.saff}`, borderRadius: 3 }}>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em]" style={{ ...BRICO, color: C.red }}>MY NOTEBOOK · دفتري</p>
      <p className="mt-1 text-[15px] font-extrabold">ورقة لكل يوم أنهيته: {done.length} من {TOTAL}</p>
      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {Array.from({ length: TOTAL }, (_, i) => i + 1).map(d => {
          const ok = done.includes(d)
          return (
            <button key={d} type="button" disabled={!ok || !!busy} onClick={() => get(d)} aria-label={`ورقة اليوم ${d}`} className="flex aspect-square flex-col items-center justify-center gap-0.5 disabled:cursor-default" style={{ background: ok ? C.navy : C.paper, color: ok ? C.saff : '#B9B2A4', border: `2px solid ${ok ? C.navy : C.line}`, borderRadius: 3 }}>
              {busy === d ? <Loader2 size={16} className="animate-spin" /> : <span className="text-[16px] font-extrabold leading-none" style={BRICO}>{d}</span>}
              {ok && busy !== d && <Download size={11} />}
            </button>
          )
        })}
      </div>
      {err && <p className="mt-2 text-[12px] font-bold" style={{ color: C.red }}>{err}</p>}
      {done.length >= TOTAL
        ? <SheetButton day="all" className="mt-3" />
        : <p className="mt-3 text-[12px] font-bold" style={{ color: C.grey }}>بعد اليوم {TOTAL} تحمّل دفترك كاملًا في ملف واحد، مع فهرس لكل الكلمات.</p>}
    </div>
  )
}
