'use client'

/* Records one of the day's two videos: the camera (or the voice alone, for a student who prefers not to show their
   face), a three-second countdown, a timer against the target, and playback. Stopping opens at 80% of the target
   and the recording ends by itself at 150%. Where the browser has speech recognition, the words said are counted
   (the dashboard shows them). The video is kept in IndexedDB (media.ts). */

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, CameraOff, Download, RotateCcw, Square, Video } from 'lucide-react'
import type { VideoMeta } from './store'
import { getVideo, putVideo } from './media'
import { BRICO, Btn, C, Ring } from './ui'

type Phase = 'idle' | 'ready' | 'count' | 'rec' | 'review'

export function VideoRec({ id, target, label, saved, onSaved, script, free }: { id: string; target: number; label: string; free?: boolean; saved?: VideoMeta; onSaved: (m: VideoMeta) => void; script?: string[] }) {
  const [phase, setPhase] = useState<Phase>(saved ? 'review' : 'idle')
  const [cam, setCam] = useState(true)
  const [count, setCount] = useState(3)
  const [secs, setSecs] = useState(0)
  const [url, setUrl] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const live = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const mr = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const text = useRef('')
  const sr = useRef<any>(null)
  const t0 = useRef(0)
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  // `free`: the conversation has no fixed length, so it can be stopped any time after 3 s and runs up to 3 minutes
  const min = free ? 3 : Math.round(target * 0.8), max = free ? 180 : Math.round(target * 1.5)

  useEffect(() => { if (saved) getVideo(id).then(b => b && setUrl(URL.createObjectURL(b))) }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { stream.current?.getTracks().forEach(t => t.stop()) }, [])

  const openMedia = async () => {
    setErr('')
    try {
      stream.current?.getTracks().forEach(t => t.stop())
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true, video: cam ? { facingMode: 'user', width: 640, height: 480 } : false })
      setPhase('ready')
      setTimeout(() => { if (live.current) { live.current.srcObject = stream.current; live.current.play().catch(() => {}) } }, 50)
    } catch { setErr('اسمح للمتصفح باستعمال ' + (cam ? 'الكاميرا والميكروفون' : 'الميكروفون') + ' ثم أعد المحاولة.') }
  }

  const begin = () => {
    setPhase('count'); setCount(3)
    let c = 3
    const iv = setInterval(() => { c--; setCount(c); if (c <= 0) { clearInterval(iv); record() } }, 1000)
  }

  const record = () => {
    if (!stream.current) return
    chunks.current = []; text.current = ''
    const rec = new MediaRecorder(stream.current)
    rec.ondataavailable = e => { if (e.data.size) chunks.current.push(e.data) }
    rec.onstop = async () => {
      const blob = new Blob(chunks.current, { type: rec.mimeType || (cam ? 'video/webm' : 'audio/webm') })
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1000))
      const words = text.current.split(/\s+/).filter(Boolean).length
      stream.current?.getTracks().forEach(t => t.stop())
      try { await putVideo(id, blob) } catch {}
      setUrl(old => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob) })
      setPhase('review'); onSaved({ secs: s, words, at: Date.now() })
    }
    mr.current = rec; t0.current = Date.now(); setSecs(0); rec.start(); setPhase('rec')
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SR) {
      try {
        const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = false
        r.onresult = (e: any) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; text.current = t }
        r.onend = () => { if (mr.current?.state === 'recording') { try { r.start() } catch {} } }
        r.start(); sr.current = r
      } catch {}
    }
    const iv = setInterval(() => {
      const s = Math.round((Date.now() - t0.current) / 1000); setSecs(s)
      if (rec.state !== 'recording') clearInterval(iv)
      else if (s >= max) { clearInterval(iv); stop() }
    }, 250)
  }

  const stop = () => { try { sr.current?.stop() } catch {}; if (mr.current?.state === 'recording') mr.current.stop() }
  const again = () => { setUrl(null); setPhase('idle') }
  const hasVideo = url && saved ? true : !!url

  return (
    <div className="overflow-hidden" style={{ background: '#fff', border: `2px solid ${C.navy}`, borderTop: `6px solid ${C.red}`, borderRadius: 3 }}>
      <div className={`relative w-full ${phase === 'idle' || phase === 'review' ? 'aspect-[16/10]' : script ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} style={{ background: phase === 'idle' ? C.paper : '#0B0F33' }}>
        {(phase === 'ready' || phase === 'count' || phase === 'rec') && (
          <video ref={live} muted playsInline className="h-full w-full object-cover" style={{ transform: 'scaleX(-1)', display: cam ? 'block' : 'none' }} />
        )}
        {(phase === 'ready' || phase === 'count' || phase === 'rec') && !cam && (
          <div className="absolute inset-0 flex items-center justify-center"><img src="/shortcut/record.png" alt="" className="h-48 object-contain" /></div>
        )}
        {phase === 'review' && hasVideo && <video src={url!} controls playsInline className="h-full w-full object-cover" />}
        {phase === 'review' && !hasVideo && <div className="flex h-full items-center justify-center text-[14px] font-bold text-white/70">تم التسجيل ✓</div>}
        {phase === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <img src="/shortcut/record.png" alt="" className="h-36 object-contain" />
            <p className="text-[16px] font-extrabold" style={{ color: C.navy }}>{label}</p>
          </div>
        )}
        {script && (phase === 'ready' || phase === 'count' || phase === 'rec') && (
          <div ref={box} className={`absolute inset-x-0 bottom-0 h-[62%] ${free ? 'overflow-y-auto' : 'overflow-hidden'}`} style={{ background: 'linear-gradient(to top, rgba(8,10,40,.92) 70%, rgba(8,10,40,0))' }}>
            <div ref={inner} className="px-5 pb-4 pt-6 text-center" dir="ltr" style={{ ...BRICO, transform: `translateY(-${!free && phase === 'rec' && box.current && inner.current ? Math.max(0, inner.current.scrollHeight - box.current.clientHeight + 24) * Math.min(1, secs / target) : 0}px)` }}>
              {script.map((l, k) => <p key={k} className="mb-2 text-[21px] font-extrabold leading-snug text-white">{l}</p>)}
            </div>
          </div>
        )}
        {phase === 'count' && <div className="absolute inset-0 flex items-center justify-center bg-black/50"><motion.span key={count} initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-[120px] font-extrabold" style={{ ...BRICO, color: C.saff }}>{count || '🎬'}</motion.span></div>}
        {phase === 'rec' && (
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-[13px] font-extrabold" style={BRICO}>
            <motion.span className="h-3 w-3 rounded-full" style={{ background: C.red }} animate={{ opacity: [1, 0.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} /> REC {secs}s
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-3 p-4">
        {phase === 'idle' && (
          <>
            <div className="flex gap-2">
              {[{ on: true, I: Camera, t: 'بالكاميرا' }, { on: false, I: CameraOff, t: 'بالصوت فقط' }].map(o => (
                <button key={o.t} type="button" onClick={() => setCam(o.on)} className="flex items-center gap-2 px-4 py-2 text-[13px] font-extrabold" style={{ background: cam === o.on ? C.saff : '#fff', color: C.navy, border: `2px solid ${C.navy}` }}><o.I size={16} />{o.t}</button>
              ))}
            </div>
            <Btn onClick={openMedia}><Video size={18} /> افتح {cam ? 'الكاميرا' : 'الميكروفون'}</Btn>
          </>
        )}
        {phase === 'ready' && <Btn tone="red" onClick={begin}>● ابدأ التسجيل</Btn>}
        {phase === 'rec' && (
          <div className="flex items-center gap-5">
            <Ring pct={free ? 100 : (secs / target) * 100} size={78} stroke={8} color={free || secs >= target ? C.ok : C.red}><span className="text-[20px] font-extrabold" style={BRICO}>{free ? secs : Math.max(0, target - secs)}</span></Ring>
            <button type="button" onClick={stop} disabled={secs < min} className="flex h-16 w-16 items-center justify-center rounded-full disabled:opacity-30" style={{ background: C.red, border: `2px solid ${C.navy}` }} aria-label="Stop"><Square size={26} color="#fff" /></button>
            <p className="max-w-[9rem] text-[12px] font-bold" style={{ color: C.grey }}>{free ? 'أوقف التسجيل متى انتهيت' : secs < min ? `تابع الكلام… الهدف ${target} ثانية` : 'أحسنت! يمكنك الإيقاف'}</p>
          </div>
        )}
        {phase === 'review' && (
          <>
            {saved && <p className="text-[14px] font-extrabold" style={{ color: C.ok }}>✓ سُجّل {saved.secs} ثانية{saved.words ? ` · ${saved.words} كلمة` : ''}</p>}
            <div className="flex gap-3">
              <Btn tone="ghost" onClick={again}><RotateCcw size={16} /> أعد التسجيل</Btn>
              {url && <a href={url} download={`${id}.webm`} className="inline-flex items-center gap-2 px-4 py-3 text-[14px] font-extrabold no-underline" style={{ border: `2px solid ${C.navy}`, color: C.navy, borderRadius: 3 }}><Download size={16} /> حفظ</a>}
            </div>
          </>
        )}
        {err && <p className="text-center text-[13px] font-bold" style={{ color: C.red }}>{err}</p>}
      </div>
    </div>
  )
}
