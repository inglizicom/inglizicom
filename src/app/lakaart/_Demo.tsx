'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, Pause, Play, Square, Volume2 } from 'lucide-react'

/**
 * The funnel's live demo: the visitor does the book's three steps in one sitting. READ the card (drawing, English,
 * Arabic), LISTEN (the real recordings from the book's audio bucket, slow or normal), SPEAK (record themselves on the
 * microphone and hear it back). Nothing is sent anywhere: the recording stays in the browser.
 */

export interface DemoCard { en: string; ar: string; pic?: string; slow: string; normal: string }
export interface DemoLine { who: string; en: string; slow: string; normal: string; right: boolean }

const BTN = 'inline-flex items-center justify-center gap-2 font-extrabold transition active:translate-y-0.5'

function useAudio() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState<string | null>(null)
  useEffect(() => () => { ref.current?.pause() }, [])
  const play = (id: string, src: string, then?: () => void) => {
    ref.current?.pause()
    const a = new Audio(src)
    ref.current = a
    setPlaying(id)
    a.onended = () => { setPlaying(null); then?.() }
    a.onerror = () => setPlaying(null)
    void a.play().catch(() => setPlaying(null))
  }
  const stop = () => { ref.current?.pause(); setPlaying(null) }
  return { playing, play, stop }
}

export function WordDemo({ cards }: { cards: DemoCard[] }) {
  const { playing, play, stop } = useAudio()
  const [slow, setSlow] = useState(true)
  const [sel, setSel] = useState(0)
  const [rec, setRec] = useState<'idle' | 'recording' | 'done' | 'denied'>('idle')
  const [mine, setMine] = useState<string | null>(null)
  const mr = useRef<MediaRecorder | null>(null)
  const card = cards[sel]

  const listen = () => (playing === 'w' ? stop() : play('w', slow ? card.slow : card.normal))

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const r = new MediaRecorder(stream)
      mr.current = r
      r.ondataavailable = e => chunks.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach(t => t.stop())
        setMine(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })))
        setRec('done')
      }
      r.start()
      setRec('recording')
      setTimeout(() => { if (r.state === 'recording') r.stop() }, 5000)
    } catch { setRec('denied') }
  }
  const stopRec = () => { if (mr.current?.state === 'recording') mr.current.stop() }
  const choose = (i: number) => { stop(); setSel(i); setRec('idle'); setMine(null) }

  return (
    <div className="bg-white border-2 border-[#0E1240] shadow-[8px_8px_0_0_#F2B300]">
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-px bg-[#D9D2C3]">
        {cards.map((c, i) => (
          <button key={c.en} type="button" onClick={() => choose(i)} aria-label={c.en}
            className={`relative aspect-square bg-[#FBF6EC] p-1 ${i === sel ? 'outline outline-[3px] -outline-offset-[3px] outline-[#F2B300] bg-white' : 'opacity-70 hover:opacity-100'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.pic ? <img src={c.pic} alt="" className="w-full h-full object-contain" /> : <span className="text-[11px] font-bold">{c.en}</span>}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-8 grid sm:grid-cols-[220px_1fr] gap-6 items-center">
        <div className="mx-auto w-[200px] sm:w-full aspect-square bg-[#FBF6EC] border border-[#D9D2C3] flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {card.pic && <img src={card.pic} alt={card.en} className="w-full h-full object-contain" />}
        </div>
        <div className="text-center sm:text-right">
          <p className="text-[12.5px] font-extrabold text-[#A3262A]">١ · اقرأ</p>
          <p dir="ltr" className="mt-1 text-[34px] sm:text-[40px] font-extrabold leading-tight text-[#0E1240]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{card.en}</p>
          <p className="text-[19px] font-bold text-[#454B6B]">{card.ar}</p>

          <p className="mt-5 text-[12.5px] font-extrabold text-[#A3262A]">٢ · اسمع</p>
          <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <button type="button" onClick={listen} className={`${BTN} bg-[#0E1240] text-white px-5 py-3 text-[15px] shadow-[0_3px_0_0_#A3262A]`}>
              {playing === 'w' ? <Pause size={18} /> : <Play size={18} />} {playing === 'w' ? 'إيقاف' : 'استمع'}
            </button>
            <div className="inline-flex border border-[#0E1240] text-[13px] font-bold" role="group" aria-label="السرعة">
              {[['بطيء', true], ['عادي', false]].map(([t, v]) => (
                <button key={String(t)} type="button" onClick={() => setSlow(v as boolean)} className={`px-3 py-2 ${slow === v ? 'bg-[#0E1240] text-white' : 'bg-white text-[#0E1240]'}`}>{t}</button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[12.5px] font-extrabold text-[#A3262A]">٣ · تكلّم</p>
          <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {rec === 'recording'
              ? <button type="button" onClick={stopRec} className={`${BTN} bg-[#A3262A] text-white px-5 py-3 text-[15px] animate-pulse`}><Square size={16} /> أنهِ التسجيل</button>
              : <button type="button" onClick={startRec} className={`${BTN} bg-[#F2B300] text-[#0E1240] px-5 py-3 text-[15px] shadow-[0_3px_0_0_#8A6400]`}><Mic size={18} /> كرّر بصوتك</button>}
            {mine && rec === 'done' && (
              <button type="button" onClick={() => play('m', mine)} className={`${BTN} border-2 border-[#0E1240] text-[#0E1240] px-4 py-2.5 text-[14px]`}>
                <Volume2 size={17} /> اسمع صوتك
              </button>
            )}
          </div>
          <p className="mt-2 text-[12.5px] text-[#454B6B]">
            {rec === 'denied' ? 'لم نتمكّن من فتح الميكروفون. اسمح به من المتصفح لتجرّب.' : rec === 'done' ? 'قارن صوتك بصوت المعلّمة، ثم أعد حتى يشبهه.' : 'يُحفظ التسجيل على جهازك فقط ولا يُرسل إلى أحد.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export function TalkDemo({ lines }: { lines: DemoLine[] }) {
  const { playing, play, stop } = useAudio()
  const all = () => {
    const go = (i: number) => { if (i < lines.length) play(`l${i}`, lines[i].slow, () => go(i + 1)) }
    playing ? stop() : go(0)
  }
  return (
    <div className="bg-white border-2 border-[#0E1240] shadow-[8px_8px_0_0_#F2B300] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-extrabold text-[#0E1240]">محادثة في مقهى · اسمعها بصوتين</p>
        <button type="button" onClick={all} className={`${BTN} bg-[#0E1240] text-white px-4 py-2.5 text-[14px] shadow-[0_3px_0_0_#A3262A]`}>
          {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'إيقاف' : 'شغّل كلها'}
        </button>
      </div>
      <ul className="mt-5 space-y-2.5" dir="ltr">
        {lines.map((l, i) => (
          <li key={i} className={`flex ${l.right ? 'justify-end' : 'justify-start'}`}>
            <button type="button" onClick={() => (playing === `l${i}` ? stop() : play(`l${i}`, l.slow))}
              className={`max-w-[88%] text-left px-4 py-2.5 border-2 transition ${l.right ? 'bg-[#FBF6EC] border-[#0E1240]' : 'bg-[#0E1240] text-white border-[#0E1240]'} ${playing === `l${i}` ? 'ring-4 ring-[#F2B300]' : ''}`}>
              <span className={`block text-[11px] font-extrabold ${l.right ? 'text-[#A3262A]' : 'text-[#F2B300]'}`}>{l.who}</span>
              <span className="block text-[16px] font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{l.en}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Appears after the visitor has scrolled past the first screen: the price and the one action. */
export function StickyBuy({ price, href }: { price: number; href: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const f = () => setOn(window.scrollY > 700)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 bg-[#0E1240] border-t-4 border-[#F2B300] px-4 py-3 flex items-center justify-between gap-3 transition-transform duration-300 ${on ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="text-white leading-tight">
        <p className="text-[12px] text-white/70">باقة LA KAART كاملة</p>
        <p className="text-[20px] font-extrabold">{price} <span className="text-[13px]">د.م</span></p>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-[#F2B300] text-[#0E1240] px-6 py-3 text-[16px] shadow-[0_3px_0_0_#8A6400] no-underline`}>اطلب الآن</a>
    </div>
  )
}
