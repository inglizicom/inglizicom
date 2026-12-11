'use client'

/* Records one of the day's two videos. The step is not passed without one, but the student chooses what it shows:
   the camera (pointed wherever they like), or the voice alone, which is turned into a video on the device (the app's
   drawing and moving sound bars, drawn on a canvas and recorded with the voice). Before the first recording a notice
   says no face or body part has to appear and the recording never leaves the phone; a "read and accepted" box must
   be ticked (kept per device, `shortcut.videoConsent`). Then a three-second countdown, a timer against the target, and playback. Stopping opens at 80% of the target
   and the recording ends by itself at 150%. Where the browser has speech recognition, the words said are counted
   (the dashboard shows them). The video is kept in IndexedDB (media.ts). With `send` (a buyer, not a guest) the review
   shows "send to your teacher": the recording goes to the academy for a written correction (send.ts, migration 079). */

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Download, Mic, RotateCcw, Send, ShieldCheck, Square, Video } from 'lucide-react'
import type { VideoMeta } from './store'
import { getVideo, putVideo } from './media'
import { inAppBrowser, mediaError } from './media-help'
import { forgetSent, sendRecording, wasSent, type SendKind } from './send'
import { BRICO, Btn, C, Ring } from './ui'

type Phase = 'idle' | 'ready' | 'count' | 'rec' | 'review'
const CONSENT = 'shortcut.videoConsent'

/** Turns a voice-only stream into a video stream: a 640×480 canvas with the app's drawing and bars that follow the
    voice, plus the voice itself. null when the browser cannot record a canvas (then the voice alone is kept). */
function voiceVideo(mic: MediaStream): { stream: MediaStream; stop: () => void } | null {
  const cv = document.createElement('canvas')
  if (!('captureStream' in cv)) return null
  cv.width = 640; cv.height = 480
  const g = cv.getContext('2d')
  if (!g) return null
  const AC = window.AudioContext || (window as any).webkitAudioContext
  const ac: AudioContext | null = AC ? new AC() : null
  const an = ac ? ac.createAnalyser() : null
  if (ac && an) { an.fftSize = 64; ac.createMediaStreamSource(mic).connect(an) }
  const bins = new Uint8Array(an ? an.frequencyBinCount : 32)
  const img = new Image(); img.src = '/shortcut/record.png'
  let raf = 0
  const draw = () => {
    g.fillStyle = C.paper; g.fillRect(0, 0, 640, 480)
    g.fillStyle = C.navy; g.fillRect(0, 0, 640, 56)
    g.fillStyle = C.saff; g.font = '800 22px sans-serif'; g.textAlign = 'center'; g.fillText('ENGLISH SHORTCUT', 320, 37)
    if (img.complete && img.naturalWidth) { const h = 230, w = (img.naturalWidth / img.naturalHeight) * h; g.drawImage(img, 320 - w / 2, 80, w, h) }
    an?.getByteFrequencyData(bins)
    const n = 24, bw = 14, gap = 8, x0 = 320 - (n * (bw + gap) - gap) / 2
    for (let i = 0; i < n; i++) {
      const v = (bins[i + 2] ?? 0) / 255, h = 8 + v * 110
      g.fillStyle = i % 5 === 0 ? C.red : C.navy; g.fillRect(x0 + i * (bw + gap), 400 - h / 2, bw, h)
    }
    raf = requestAnimationFrame(draw)
  }
  draw()
  const video = (cv as HTMLCanvasElement & { captureStream: (fps: number) => MediaStream }).captureStream(30)
  const stream = new MediaStream([...video.getVideoTracks(), ...mic.getAudioTracks()])
  return { stream, stop: () => { cancelAnimationFrame(raf); video.getTracks().forEach(t => t.stop()); ac?.close().catch(() => {}) } }
}

export function VideoRec({ id, target, label, saved, onSaved, script, free, send }: { id: string; target: number; label: string; free?: boolean; send?: { day: number; kind: SendKind }; saved?: VideoMeta; onSaved: (m: VideoMeta) => void; script?: string[] }) {
  const [phase, setPhase] = useState<Phase>(saved ? 'review' : 'idle')
  const [cam, setCam] = useState(true)
  const [agreed, setAgreed] = useState(false)
  const [app, setApp] = useState<string | null>(null)
  useEffect(() => setApp(inAppBrowser()), [])
  useEffect(() => { try { setAgreed(!!localStorage.getItem(CONSENT)) } catch {} }, [])
  const agree = (v: boolean) => { setAgreed(v); try { v ? localStorage.setItem(CONSENT, new Date().toISOString()) : localStorage.removeItem(CONSENT) } catch {} }
  const voice = useRef<{ stop: () => void } | null>(null)
  const [count, setCount] = useState(3)
  const [secs, setSecs] = useState(0)
  const [url, setUrl] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendErr, setSendErr] = useState('')
  useEffect(() => setSent(wasSent(id)), [id])
  const live = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const mr = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const text = useRef('')
  const sr = useRef<any>(null)
  const t0 = useRef(0)
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  // `free`: the conversation has no fixed length; it must run at least 15 s (time to say the lines) and up to 3 minutes
  const min = free ? 15 : Math.round(target * 0.8), max = free ? 180 : Math.round(target * 1.5)

  useEffect(() => { if (saved) getVideo(id).then(b => b && setUrl(URL.createObjectURL(b))) }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { stream.current?.getTracks().forEach(t => t.stop()); voice.current?.stop() }, [])

  const openMedia = async () => {
    setErr('')
    try {
      stream.current?.getTracks().forEach(t => t.stop())
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true, video: cam ? { facingMode: 'user', width: 640, height: 480 } : false })
      setPhase('ready')
      setTimeout(() => { if (live.current) { live.current.srcObject = stream.current; live.current.play().catch(() => {}) } }, 50)
    } catch (e) { setErr(mediaError(e, cam)) }
  }

  const begin = () => {
    setPhase('count'); setCount(3)
    let c = 3
    const iv = setInterval(() => { c--; setCount(c); if (c <= 0) { clearInterval(iv); record() } }, 1000)
  }

  const record = () => {
    if (!stream.current) return
    chunks.current = []; text.current = ''
    // voice only: the recording is still a video, of the app's drawing and the voice's sound bars
    let src = stream.current
    if (!cam) { const v = voiceVideo(stream.current); if (v) { voice.current = v; src = v.stream } }
    const rec = new MediaRecorder(src, { videoBitsPerSecond: 1_000_000, audioBitsPerSecond: 64_000 }) // about 8 MB a minute, small enough to send
    rec.ondataavailable = e => { if (e.data.size) chunks.current.push(e.data) }
    rec.onstop = async () => {
      const blob = new Blob(chunks.current, { type: rec.mimeType || (cam || voice.current ? 'video/webm' : 'audio/webm') })
      voice.current?.stop(); voice.current = null
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1000))
      const words = text.current.split(/\s+/).filter(Boolean).length
      stream.current?.getTracks().forEach(t => t.stop())
      try { await putVideo(id, blob) } catch {}
      forgetSent(id); setSent(false); setSendErr('')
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
  const submit = async () => {
    if (!send || sending) return
    setSending(true); setSendErr('')
    const bad = await sendRecording(id, send.day, send.kind, saved?.secs ?? 0)
    setSending(false)
    if (bad) setSendErr(bad); else setSent(true)
  }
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
            {app && (
              <div className="w-full p-3 text-right text-[13px] font-bold leading-relaxed" style={{ background: C.redSoft, border: `1px solid ${C.red}`, borderRadius: 3, color: C.red }}>
                أنت داخل متصفح {app}، وغالبًا لا يسمح بالتسجيل. افتح هذا الرابط في Chrome أو Safari: اضغط على ⋮ أو ••• في أعلى الشاشة ثم «فتح في المتصفح». الأفضل أن تكمل التحدي كله من هناك، لأن تقدّمك يُحفظ في المتصفح الذي تستعمله.
              </div>
            )}
            <div className="w-full p-3 text-right text-[13px] font-bold leading-relaxed" style={{ background: C.saffSoft, border: `1px solid ${C.saff}`, borderRadius: 3, color: C.navy }}>
              <p className="flex items-center gap-1.5 font-extrabold"><ShieldCheck size={16} /> الفيديو مطلوب لتنتقل إلى الخطوة التالية</p>
              <p className="mt-1">لا يلزمك إظهار وجهك أو أي جزء من جسمك. اختر «بالصوت فقط» فيتحوّل صوتك إلى فيديو بلا صورة، أو وجّه الكاميرا إلى ما تريد. التسجيل يبقى في هاتفك ولا يُرسل إلى أي أحد إلا إذا ضغطت أنت على «أرسل الفيديو لأستاذك»، فيصل إلى أستاذك في الأكاديمية وحده ليصحّحه. وأنت من يقرّر ما يظهر فيه.</p>
              <label className="mt-2 flex cursor-pointer items-center gap-2 font-extrabold">
                <input type="checkbox" checked={agreed} onChange={e => agree(e.target.checked)} className="h-5 w-5 accent-[#0E1240]" />
                قرأت هذا وأوافق عليه
              </label>
            </div>
            <div className="flex gap-2">
              {[{ on: true, I: Camera, t: 'بالكاميرا' }, { on: false, I: Mic, t: 'بالصوت فقط' }].map(o => (
                <button key={o.t} type="button" onClick={() => setCam(o.on)} aria-pressed={cam === o.on} className="flex items-center gap-2 px-4 py-2 text-[13px] font-extrabold" style={{ background: cam === o.on ? C.saff : '#fff', color: C.navy, border: `2px solid ${C.navy}` }}><o.I size={16} />{o.t}</button>
              ))}
            </div>
            <Btn onClick={openMedia} disabled={!agreed}><Video size={18} /> {cam ? 'افتح الكاميرا' : 'افتح الميكروفون'}</Btn>
            {!agreed && <p className="text-[12px] font-bold" style={{ color: C.red }}>ضع علامة على «قرأت هذا وأوافق عليه» لتبدأ.</p>}
          </>
        )}
        {phase === 'ready' && <Btn tone="red" onClick={begin}>● ابدأ التسجيل</Btn>}
        {phase === 'rec' && (
          <div className="flex items-center gap-5">
            <Ring pct={free ? 100 : (secs / target) * 100} size={78} stroke={8} color={free || secs >= target ? C.ok : C.red}><span className="text-[20px] font-extrabold" style={BRICO}>{free ? secs : Math.max(0, target - secs)}</span></Ring>
            <button type="button" onClick={stop} disabled={secs < min} className="flex h-16 w-16 items-center justify-center rounded-full disabled:opacity-30" style={{ background: C.red, border: `2px solid ${C.navy}` }} aria-label="Stop"><Square size={26} color="#fff" /></button>
            <p className="max-w-[9rem] text-[12px] font-bold" style={{ color: C.grey }}>{free ? (secs < min ? `قل الحوار كاملًا… ${min - secs}ث على الأقل` : 'أوقف التسجيل متى انتهيت') : secs < min ? `تابع الكلام… الهدف ${target} ثانية` : 'أحسنت! يمكنك الإيقاف'}</p>
          </div>
        )}
        {phase === 'review' && (
          <>
            {saved && <p className="text-[14px] font-extrabold" style={{ color: C.ok }}>✓ سُجّل {saved.secs} ثانية{saved.words ? ` · ${saved.words} كلمة` : ''}</p>}
            <div className="flex gap-3">
              <Btn tone="ghost" onClick={again}><RotateCcw size={16} /> أعد التسجيل</Btn>
              {url && <a href={url} download={`${id}.webm`} className="inline-flex items-center gap-2 px-4 py-3 text-[14px] font-extrabold no-underline" style={{ border: `2px solid ${C.navy}`, color: C.navy, borderRadius: 3 }}><Download size={16} /> حفظ</a>}
            </div>
            {send && (sent
              ? <p className="w-full p-3 text-center text-[13.5px] font-extrabold" style={{ background: '#E7F4EC', border: `1px solid ${C.ok}`, borderRadius: 3, color: C.ok }}>✓ أُرسل إلى أستاذك. ستصلك ملاحظاته هنا في التطبيق.</p>
              : <div className="w-full space-y-2 text-center">
                  <Btn onClick={submit} disabled={sending}><Send size={17} /> {sending ? 'جارٍ الإرسال…' : 'أرسل الفيديو لأستاذك ليصحّحه'}</Btn>
                  {sendErr && <p className="text-[13px] font-bold" style={{ color: C.red }}>{sendErr}</p>}
                </div>)}
          </>
        )}
        {err && <p className="text-center text-[13px] font-bold" style={{ color: C.red }}>{err}</p>}
      </div>
    </div>
  )
}
