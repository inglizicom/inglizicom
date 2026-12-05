'use client'

/* The end of every day: do the day's task on video and send it. Two ways to
   record here — with the face, or faceless (the voice over a card with the
   student's name and the task) — and a video made with the phone's own camera
   can be sent instead. The day is finished only once the video has arrived (or when the server says
   it cannot receive videos yet). */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, Check, EyeOff, Loader2, RotateCcw, Send, Square, Upload } from 'lucide-react'
import { challengeOf, type DayPlan } from '@/data/challenge/days'
import { MAX_VIDEO_BYTES, sendChallengeVideo, type VideoMode } from '@/lib/challenge-video'
import { Ar, useAudio, V } from '../../viiza/_app/kit'
import { Button, card, Hint, Next } from './ui'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const pickType = () => ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) ?? ''

/** The faceless picture: a card, redrawn with the voice's level so it moves while the student speaks. */
function facelessStream(day: number, name: string, task: string, mic: MediaStream): { stream: MediaStream; stop: () => void } {
  const canvas = document.createElement('canvas')
  canvas.width = 480; canvas.height = 854
  const g = canvas.getContext('2d')!
  const audio = new AudioContext()
  const meter = audio.createAnalyser()
  meter.fftSize = 64
  audio.createMediaStreamSource(mic).connect(meter)
  const levels = new Uint8Array(meter.frequencyBinCount)

  const lines: string[] = []
  g.font = '700 30px system-ui, sans-serif'
  for (const word of task.split(' ')) {
    const last = lines[lines.length - 1]
    if (last && g.measureText(`${last} ${word}`).width < 410) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }

  const draw = () => {
    meter.getByteFrequencyData(levels)
    g.fillStyle = V.navy; g.fillRect(0, 0, 480, 854)
    g.fillStyle = V.saff; g.font = '800 26px system-ui, sans-serif'; g.fillText(`ENGLISH SHORTCUT · DAY ${day}`, 36, 80)
    g.fillStyle = '#fff'; g.font = '800 44px system-ui, sans-serif'; g.fillText(name.slice(0, 20), 36, 150)
    g.font = '700 30px system-ui, sans-serif'
    lines.slice(0, 7).forEach((l, i) => g.fillText(l, 36, 250 + i * 44))
    g.fillStyle = V.saff
    for (let i = 0; i < 24; i++) {
      const h = 8 + (levels[i] ?? 0) * 0.7
      g.fillRect(36 + i * 17, 660 - h / 2, 10, h)
    }
    g.fillStyle = '#AEB3DA'; g.font = '600 22px system-ui, sans-serif'; g.fillText('Inglizi.com', 36, 810)
  }
  draw()
  // A timer, not requestAnimationFrame: the picture must keep coming if the screen dims.
  const timer = setInterval(draw, 66)
  const stream = new MediaStream([...canvas.captureStream(15).getVideoTracks(), ...mic.getAudioTracks()])
  return { stream, stop: () => { clearInterval(timer); audio.close().catch(() => {}) } }
}

export function VideoChallenge({ plan, student, next }: { plan: DayPlan; student: string | null; next: () => void }) {
  const task = challengeOf(plan.day)
  const [name, setName] = useState(student ?? '')
  const [phone, setPhone] = useState('')
  const [share, setShare] = useState(false)
  const [state, setState] = useState<'idle' | 'on' | 'ready' | 'sending' | 'sent' | 'kept'>('idle')
  const [left, setLeft] = useState(task.seconds)
  const [video, setVideo] = useState<{ blob: Blob; url: string; mode: VideoMode } | null>(null)
  const [error, setError] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const timer = useRef<ReturnType<typeof setInterval>>()
  const live = useRef<HTMLVideoElement>(null)
  const release = useRef<() => void>(() => {})
  const { stop } = useAudio()

  const end = useCallback(() => { clearInterval(timer.current); if (rec.current?.state === 'recording') rec.current.stop() }, [])
  useEffect(() => () => { end(); release.current() }, [end])
  useEffect(() => () => { if (video) URL.revokeObjectURL(video.url) }, [video])

  const keep = (blob: Blob, mode: VideoMode) => { setVideo({ blob, mode, url: URL.createObjectURL(blob) }); setState('ready') }

  async function record(mode: 'face' | 'faceless') {
    setError(''); stop()
    if (mode === 'faceless' && !name.trim()) { setError('اكتب اسمك أولا: سيظهر في الفيديو.'); return }
    try {
      const source = await navigator.mediaDevices.getUserMedia({
        audio: true, video: mode === 'face' ? { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 640 } } : false,
      })
      const card = mode === 'faceless' ? facelessStream(plan.day, name.trim(), task.en, source) : null
      const stream = card?.stream ?? source
      release.current = () => { card?.stop(); source.getTracks().forEach(t => t.stop()) }
      // Small enough to send from a phone: three minutes stays well under the limit.
      const type = pickType()
      const mr = new MediaRecorder(stream, { mimeType: type || undefined, videoBitsPerSecond: 800_000, audioBitsPerSecond: 64_000 })
      const parts: Blob[] = []
      mr.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
      mr.onstop = () => { release.current(); keep(new Blob(parts, { type: mr.mimeType || 'video/webm' }), mode) }
      rec.current = mr
      setState('on'); setLeft(task.seconds)
      mr.start()
      if (live.current) { live.current.srcObject = stream; live.current.play().catch(() => {}) }
      let s = task.seconds
      timer.current = setInterval(() => { s -= 1; setLeft(s); if (s <= 0) end() }, 1000)
    } catch {
      release.current()
      setState('idle')
      setError('لم نتمكن من فتح الكاميرا أو الميكروفون. اسمح للمتصفح بهما، أو أرسل فيديو من هاتفك.')
    }
  }

  function choose(file: File | undefined) {
    if (!file) return
    if (file.size > MAX_VIDEO_BYTES) { setError('الفيديو أكبر من 50 ميغا. صوّر فيديو أقصر.'); return }
    setError(''); keep(file, 'upload')
  }

  async function send() {
    if (!video) return
    if (name.trim().length < 2 || (!student && phone.replace(/\D/g, '').length < 9)) { setError('اكتب اسمك ورقم واتساب.'); return }
    setError(''); setState('sending')
    try {
      const result = await sendChallengeVideo({ day: plan.day, mode: video.mode, file: video.blob, name: name.trim(), phone: phone.trim(), shareOk: share })
      setState(result === 'sent' ? 'sent' : 'kept')
    } catch (e) { setError(e instanceof Error ? e.message : 'لم يصل الفيديو.'); setState('ready') }
  }

  const done = state === 'sent' || state === 'kept'
  const input = 'w-full border-2 bg-white px-3 py-2.5 text-[14px] font-bold'
  return (
    <>
      <div className="p-4 text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.saff}` }}>
        <div className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>DAY {plan.day} CHALLENGE · {clock(task.seconds)}</div>
        <div className="mt-1 text-[18px] font-extrabold leading-snug">{task.en}</div>
        <Ar className="mt-1 text-[14px] font-bold text-white/85">{task.ar}</Ar>
      </div>

      <details className={`${card} mt-2`} style={{ borderColor: V.line }}>
        <summary className="cursor-pointer text-[13.5px] font-extrabold">Need help? Questions you can answer</summary>
        <ul className="mt-2 space-y-1.5">
          {plan.prompts.map(p => (
            <li key={p.q}>
              <div className="text-[14px] font-extrabold">{p.q}</div>
              <div className="text-[13px] font-bold" style={{ color: V.red }}>{p.model}</div>
            </li>
          ))}
        </ul>
      </details>

      {!student && (
        <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="الاسم الكامل" aria-label="الاسم الكامل" dir="auto" className={input} style={{ borderColor: V.line }} />
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="رقم واتساب" aria-label="رقم واتساب" inputMode="tel" dir="ltr" className={`${input} text-right`} style={{ borderColor: V.line }} />
        </div>
      )}

      <video ref={live} muted playsInline className={`mt-3 mx-auto max-h-[60vh] w-full bg-black ${state === 'on' ? 'block' : 'hidden'}`} />

      {state === 'on' ? (
        <Button tone="red" onClick={end} className="mt-2 w-full"><Square size={16} /> Stop · {clock(left)}</Button>
      ) : !done && (
        <>
          <Hint>تكلم دون قراءة. إذا لا تريد إظهار وجهك فاختر «بدون وجه»: يظهر اسمك ويُسمع صوتك فقط.</Hint>
          <div className="grid grid-cols-2 gap-1.5">
            <Button disabled={state === 'sending'} onClick={() => record('face')}><Camera size={17} /> With my face</Button>
            <Button tone="line" disabled={state === 'sending'} onClick={() => record('faceless')}><EyeOff size={17} /> Faceless</Button>
          </div>
          <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 border-2 bg-white px-3 py-2.5 text-[13.5px] font-extrabold" style={{ borderColor: V.line }}>
            <Upload size={16} /> Send a video from my phone
            <input type="file" accept="video/*" className="sr-only" disabled={state === 'sending'} onChange={e => choose(e.target.files?.[0])} />
          </label>
        </>
      )}

      {video && state !== 'on' && (
        <>
          <video controls playsInline src={video.url} className="mt-3 mx-auto max-h-[60vh] w-full bg-black" />
          {!done && (
            <>
              <label className="mt-2 flex items-start gap-2 text-[13px] font-bold" dir="rtl">
                <input type="checkbox" checked={share} onChange={e => setShare(e.target.checked)} className="mt-1" />
                <span>أوافق على أن ينشر فريق إنجليزي.كوم هذا الفيديو كدليل على النجاح. (اختياري. إذا كان عمرك أقل من 18 سنة فاطلب إذن وليّك.)</span>
              </label>
              <Button tone="saff" disabled={state === 'sending'} onClick={send} className="mt-2 w-full">
                {state === 'sending' ? <><Loader2 size={17} className="animate-spin" /> Sending…</> : <><Send size={17} /> Send my video</>}
              </Button>
              <Ar className="mt-1 text-center text-[12px] font-semibold" style={{ color: V.grey }}>يصل الفيديو إلى فريق الأكاديمية فقط.</Ar>
            </>
          )}
        </>
      )}

      {state === 'sent' && (
        <div className="mt-3 flex items-center justify-center gap-2 border-2 p-3" style={{ borderColor: V.green, background: V.greenS }}>
          <Check size={20} color={V.green} strokeWidth={3} /><Ar as="span" className="text-[14px] font-extrabold">وصل الفيديو. أحسنت.</Ar>
          <button onClick={() => { setVideo(null); setState('idle') }} className="mr-2 flex items-center gap-1 text-[12.5px] font-bold underline"><RotateCcw size={13} /> أرسل آخر</button>
        </div>
      )}
      {state === 'kept' && <Ar className="mt-3 text-center text-[13.5px] font-extrabold">استقبال الفيديوهات لم يفتح بعد. احتفظ بتحديك وأكمل يومك.</Ar>}
      {error && <Ar className="mt-2 text-[13px] font-bold" style={{ color: V.red }}>{error}</Ar>}
      <Next onClick={next} disabled={!done}>{done ? `Finish day ${plan.day}` : 'Send your video to finish the day'}</Next>
    </>
  )
}
