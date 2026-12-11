'use client'
/* The day-30 certificate: a 1080×1350 picture (an Instagram portrait) drawn on a canvas in the device, in the app's
   colours, with the student's name (the one their daily speech uses, `shortcut.me`) and what they did in 30 days
   from `summary()`. It is downloaded or shared straight from the phone (`navigator.share` with the file), so a
   finished student carries English Shortcut to their friends. Nothing is sent to the server. Shown on the dashboard
   once the 30 days are done and at the end of day 30. */

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Download, Share2 } from 'lucide-react'
import { TOTAL } from '@/data/shortcut/days'
import { summary, useStore } from './store'
import { BRICO, Btn, C, Card, Label } from './ui'
import { LAKAART_WHATSAPP } from '@/data/lakaart-offer'

const W = 1080, H = 1350
const KUFI = "'Noto Kufi Arabic', system-ui, sans-serif"
const BRIC = "'Bricolage Grotesque', 'Noto Kufi Arabic', system-ui, sans-serif"

type Facts = { name: string; secs: number; sentences: number; words: number; date: string }

async function draw(cv: HTMLCanvasElement, f: Facts) {
  // the page's fonts must be ready, or the canvas falls back to the system font
  try {
    await Promise.all([`800 64px ${KUFI}`, `700 40px ${KUFI}`, `800 120px ${BRIC}`, `700 36px ${BRIC}`].map(x => document.fonts.load(x, 'English أنهيت')))
  } catch {}
  const g = cv.getContext('2d')
  if (!g) return
  cv.width = W; cv.height = H
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'

  // paper, a navy band, a saffron rule
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H)
  g.fillStyle = C.navy; g.fillRect(0, 0, W, 330)
  g.fillStyle = C.saff; g.fillRect(0, 330, W, 18)
  g.strokeStyle = C.navy; g.lineWidth = 6; g.strokeRect(40, 388, W - 80, H - 428)

  g.fillStyle = C.saff; g.font = `800 34px ${BRIC}`; g.direction = 'ltr'
  g.fillText('ENGLISH SHORTCUT', W / 2, 120)
  g.fillStyle = '#fff'; g.font = `800 118px ${BRIC}`
  g.fillText(`${TOTAL} DAYS`, W / 2, 255)

  g.direction = 'rtl'
  g.fillStyle = C.grey; g.font = `700 38px ${KUFI}`
  g.fillText('شهادة إتمام تحدّي التحدّث بالإنجليزية', W / 2, 480)

  // the name, shrunk to fit
  const name = f.name.trim() || 'بطل التحدي'
  let size = 96
  g.font = `800 ${size}px ${KUFI}`
  while (g.measureText(name).width > W - 200 && size > 48) { size -= 4; g.font = `800 ${size}px ${KUFI}` }
  g.fillStyle = C.navy; g.fillText(name, W / 2, 620)
  g.fillStyle = C.red; g.fillRect(W / 2 - 90, 660, 180, 8)

  g.fillStyle = C.navy; g.font = `700 40px ${KUFI}`
  g.fillText(`${TOTAL} يومًا من الكلام بالإنجليزية، بالصوت والصورة`, W / 2, 750)

  // three numbers
  const cells = [
    { v: String(f.secs), l: 'ثانية من الكلام' },
    { v: String(f.sentences), l: 'جملة منطوقة' },
    { v: String(f.words), l: 'كلمة جديدة' },
  ]
  const cw = (W - 160) / 3
  cells.forEach((c, i) => {
    const x = W - 80 - cw * i - cw / 2
    g.fillStyle = '#fff'; g.fillRect(x - cw / 2 + 12, 820, cw - 24, 220)
    g.fillStyle = C.saff; g.fillRect(x - cw / 2 + 12, 820, cw - 24, 10)
    g.direction = 'ltr'; g.fillStyle = C.navy; g.font = `800 92px ${BRIC}`; g.fillText(c.v, x, 950)
    g.direction = 'rtl'; g.fillStyle = C.grey; g.font = `700 30px ${KUFI}`; g.fillText(c.l, x, 1005)
  })

  g.direction = 'rtl'; g.fillStyle = C.navy; g.font = `800 44px ${KUFI}`
  g.fillText('من الصمت إلى دقيقة كاملة بالإنجليزية', W / 2, 1140)
  g.direction = 'ltr'; g.fillStyle = C.grey; g.font = `700 32px ${BRIC}`
  g.fillText(`${f.date}  ·  inglizi.com/challenge`, W / 2, 1240)
}

const toBlob = (cv: HTMLCanvasElement) => new Promise<Blob | null>(r => cv.toBlob(r, 'image/png'))

export function Certificate({ home = false }: { home?: boolean }) {
  const { store, ready } = useStore()
  const s = summary(store)
  const cv = useRef<HTMLCanvasElement>(null)
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [canShare, setCanShare] = useState(false)

  useEffect(() => { try { setName(JSON.parse(localStorage.getItem('shortcut.me') || '{}')?.name || '') } catch {} }, [])

  // the date of the last finished day, or today
  const lastT = store.log.length ? Math.max(...store.log.map(l => l.t)) : Date.now()
  const date = new Date(lastT).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  useEffect(() => {
    if (!ready || !cv.current) return
    let gone = false
    draw(cv.current, { name, secs: s.secsSpoken, sentences: s.sentencesSpoken, words: s.wordsLearned, date }).then(async () => {
      const b = cv.current && await toBlob(cv.current)
      if (gone || !b) return
      setUrl(u => { if (u) URL.revokeObjectURL(u); return URL.createObjectURL(b) })
      try { setCanShare(!!navigator.canShare?.({ files: [new File([b], 'certificate.png', { type: 'image/png' })] })) } catch {}
    })
    return () => { gone = true }
  }, [ready, name, s.secsSpoken, s.sentencesSpoken, s.wordsLearned, date])

  const share = async () => {
    if (!cv.current) return
    const b = await toBlob(cv.current)
    if (!b) return
    try {
      await navigator.share({ files: [new File([b], 'english-shortcut.png', { type: 'image/png' })], text: `أنهيت تحدي English Shortcut: ${TOTAL} يومًا من الكلام بالإنجليزية. جرّب اليوم الأول مجانًا: https://inglizi.com/challenge` })
    } catch {}
  }

  if (s.done < TOTAL) return null
  return (
    <Card className="p-5" shadow={C.red}>
      <Label>شهادتك</Label>
      <p className="mt-1 text-[17px] font-extrabold">أنهيت الثلاثين يومًا. هذه شهادتك، شاركها.</p>
      <canvas ref={cv} className="hidden" />
      {url && <img src={url} alt="شهادة English Shortcut" className="mx-auto mt-4 w-full max-w-[340px]" style={{ border: `2px solid ${C.navy}`, borderRadius: 3 }} />}
      <label className="mt-4 block text-[13px] font-bold" style={{ color: C.grey }}>
        الاسم على الشهادة
        <input value={name} onChange={e => setName(e.target.value.slice(0, 40))} className="mt-1 w-full px-3 py-2 text-[15px] font-bold text-black outline-none" style={{ border: `2px solid ${C.line}`, borderRadius: 3 }} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {canShare && <Btn onClick={share} tone="navy"><Share2 size={16} /> شارك</Btn>}
        {url && <a href={url} download="english-shortcut.png" className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-extrabold no-underline" style={{ ...BRICO, border: `2px solid ${C.navy}`, color: C.navy, borderRadius: 3 }}><Download size={16} /> حمّل الصورة</a>}
        {home && <Btn href="/shortcut" tone="ghost">لوحتي</Btn>}
      </div>
      <NextLevel />
    </Card>
  )
}

const NEXT = 'shortcut.nextLevel'
const NEXT_WA = `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent('السلام عليكم، أنهيت تحدي English Shortcut وأريد المستوى التالي (A1 → A2) حين يجهز.')}`

/** A waitlist for a second challenge (A1 → A2), measured before it is built (/api/shortcut/next-level, migration 078).
    If the request cannot be recorded, the student is sent to the academy's WhatsApp with the same request. */
function NextLevel() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  useEffect(() => { try { if (localStorage.getItem(NEXT)) setState('sent') } catch {} }, [])
  const ask = async () => {
    setState('sending')
    const ok = await fetch('/api/shortcut/next-level', { method: 'POST' }).then(r => r.ok).catch(() => false)
    if (!ok) { window.open(NEXT_WA, '_blank', 'noopener'); setState('idle'); return }
    try { localStorage.setItem(NEXT, new Date().toISOString()) } catch {}
    setState('sent')
  }
  return (
    <div className="mt-5 border-t pt-4" style={{ borderColor: C.line }}>
      <p className="text-[16px] font-extrabold">ماذا بعد؟ نحضّر مستوى ثانيًا: من A1 إلى A2، بنفس الطريقة.</p>
      {state === 'sent'
        ? <p className="mt-3 flex items-center gap-2 p-3 text-[14.5px] font-extrabold" style={{ background: C.okSoft, color: C.ok, borderRadius: 3 }}><Check size={17} /> سجّلنا طلبك. نخبرك أول ما يجهز.</p>
        : <Btn onClick={ask} disabled={state === 'sending'} tone="red" className="mt-3"><ArrowUpRight size={18} /> {state === 'sending' ? '...' : 'أريد المستوى التالي'}</Btn>}
    </div>
  )
}
