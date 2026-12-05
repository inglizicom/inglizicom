'use client'

/* One day of English Shortcut: a start card (what the student home will show),
   then five steps in a fixed order — words, listen without the text, shadow the
   conversation, shadow a video, record yourself — and each finished step opens
   the next, so the student never chooses a tab. Progress stays on this device
   and the recording is never uploaded: this is the demo. */

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Check, Eye, Headphones, Lock, Mic, Pause, Play, Repeat, RotateCcw, Square, Volume2, Youtube, BookOpen } from 'lucide-react'
import type { Talk, Word } from '@/data/lakart-app'
import { DAY1_PROMPTS, DAY1_QUESTIONS, DAY1_VIDEOS } from '@/data/challenge/day-1'
import { Ar, AudioProvider, EN, Say, useAudio, useFonts, V } from '../../viiza/_app/kit'
import { VideoShadow } from './VideoShadow'

const STEPS = [
  { en: 'Words', ar: 'الكلمات', min: 4, icon: BookOpen },
  { en: 'Listen', ar: 'استمع دون قراءة', min: 5, icon: Headphones },
  { en: 'Shadow', ar: 'ردّد المحادثة', min: 6, icon: Repeat },
  { en: 'Video', ar: 'ردّد مع الفيديو', min: 6, icon: Youtube },
  { en: 'Speak', ar: 'سجّل صوتك', min: 4, icon: Mic },
]
const KEY = 'shortcut.day1'

export function DayApp({ words, talk, clips }: { words: Word[]; talk: Talk; clips: Record<string, string> }) {
  useFonts()
  return (
    <AudioProvider clips={clips}>
      <Day words={words} talk={talk} />
    </AudioProvider>
  )
}

function Day({ words, talk }: { words: Word[]; talk: Talk }) {
  const [at, setAt] = useState(-1)        // -1: the start card; 5: day done
  const [done, setDone] = useState(0)     // steps finished
  const { stop } = useAudio()
  useEffect(() => { try { setDone(Math.min(STEPS.length, Number(localStorage.getItem(KEY)) || 0)) } catch {} }, [])

  const go = (i: number) => { stop(); setAt(i); window.scrollTo({ top: 0 }) }
  const finish = () => {
    const n = Math.max(done, at + 1)
    setDone(n)
    try { localStorage.setItem(KEY, String(n)) } catch {}
    go(at + 1)
  }

  return (
    <div className="min-h-screen" dir="ltr" style={{ background: V.paper, color: V.ink, fontFamily: EN }}>
      <header className="sticky top-0 z-30" style={{ background: V.navy }}>
        <div className="mx-auto flex max-w-2xl items-center gap-2 px-3 py-2.5">
          {at >= 0 && <button onClick={() => go(-1)} aria-label="Back to the day" className="p-1.5 text-white"><ArrowLeft size={18} /></button>}
          <span className="text-[15px] font-extrabold" style={{ color: V.saff }}>ENGLISH SHORTCUT</span>
          <span className="ml-auto px-2 py-1 text-[12px] font-extrabold text-white" style={{ background: V.red }}>DAY 1 / 30</span>
        </div>
        {at >= 0 && at < STEPS.length && (
          <div className="mx-auto flex max-w-2xl gap-1 px-3 pb-2.5" aria-label={`Step ${at + 1} of ${STEPS.length}`}>
            {STEPS.map((s, i) => <span key={s.en} className="h-1.5 flex-1" style={{ background: i < done ? V.saff : i === at ? '#fff' : 'rgba(255,255,255,0.22)' }} />)}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-2xl px-3 py-4">
        {at === -1 && <Start done={done} go={go} />}
        {at >= 0 && at < STEPS.length && (
          <>
            <div className="mb-3 flex items-end justify-between gap-3 border-b-2 pb-2" style={{ borderColor: V.navy }}>
              <h1 className="text-[20px] font-extrabold">{at + 1} · {STEPS[at].en}</h1>
              <Ar className="text-[15px] font-bold" style={{ color: V.red }}>{STEPS[at].ar}</Ar>
            </div>
            {at === 0 && <Words words={words} next={finish} />}
            {at === 1 && <Listen talk={talk} next={finish} />}
            {at === 2 && <Shadow talk={talk} next={finish} />}
            {at === 3 && <VideoShadow videos={DAY1_VIDEOS} next={finish} />}
            {at === 4 && <Speak next={finish} />}
          </>
        )}
        {at === STEPS.length && <Done again={() => go(-1)} />}
      </main>
    </div>
  )
}

/* ── pieces ─────────────────────────────────────────────── */

const card = 'border bg-white p-4'

export function Button({ children, onClick, tone = 'navy', disabled, className = '' }: { children: ReactNode; onClick: () => void; tone?: 'navy' | 'saff' | 'line' | 'red'; disabled?: boolean; className?: string }) {
  const look = { navy: { background: V.navy, color: '#fff', borderColor: V.navy }, saff: { background: V.saff, color: V.navy, borderColor: V.saff }, red: { background: V.red, color: '#fff', borderColor: V.red }, line: { background: '#fff', color: V.navy, borderColor: V.navy } }[tone]
  return (
    <button type="button" onClick={onClick} disabled={disabled} style={look}
      className={`inline-flex items-center justify-center gap-2 border-2 px-4 py-2.5 text-[14px] font-extrabold transition active:scale-[0.98] disabled:opacity-40 ${className}`}>
      {children}
    </button>
  )
}

export const Next = ({ onClick, disabled, children = 'Next step' }: { onClick: () => void; disabled?: boolean; children?: ReactNode }) =>
  <Button tone="saff" onClick={onClick} disabled={disabled} className="mt-4 w-full">{children}</Button>

export const Hint = ({ children }: { children: string }) =>
  <Ar className="mb-3 text-[13.5px] font-bold leading-[1.8]" style={{ color: V.grey }}>{children}</Ar>

function Start({ done, go }: { done: number; go: (i: number) => void }) {
  const next = Math.min(done, STEPS.length - 1)
  return (
    <>
      <div className="p-4 text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.red}` }}>
        <div className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>TODAY · ABOUT 25 MINUTES</div>
        <h1 className="mt-1 text-[28px] font-extrabold leading-tight" style={{ color: '#fff' }}>Hello! My name is …</h1>
        <Ar className="mt-1 text-[14px] font-bold text-white/85">في نهاية اليوم ستحيّي وتقدّم نفسك بصوتك.</Ar>
        <Button tone="saff" onClick={() => go(next)} className="mt-4 w-full"><Play size={17} /> {done === 0 ? 'Start day 1' : done >= STEPS.length ? 'Do it again' : `Continue · ${STEPS[next].en}`}</Button>
      </div>

      <ol className="mt-3 space-y-1.5">
        {STEPS.map((s, i) => {
          const open = i <= done
          return (
            <li key={s.en}>
              <button disabled={!open} onClick={() => go(i)} className={`${card} flex w-full items-center gap-3 text-left disabled:opacity-55`} style={{ borderColor: V.line }}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center" style={{ background: i < done ? V.green : V.navy, color: '#fff' }}>{i < done ? <Check size={18} /> : <s.icon size={17} />}</span>
                <span className="flex-1"><span className="block text-[14.5px] font-extrabold">{s.en}</span><Ar as="span" className="block text-left text-[12px] font-semibold" style={{ color: V.grey }}>{s.ar}</Ar></span>
                <span className="text-[12px] font-bold" style={{ color: V.grey }}>{open ? `${s.min} min` : <Lock size={15} />}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <Days done={done >= STEPS.length ? 1 : 0} />
    </>
  )
}

/** The 30 days: five lessons, then a speaking review, six times over (day 30 is the final recording). */
function Days({ done }: { done: number }) {
  return (
    <div className={`${card} mt-3`} style={{ borderColor: V.line }}>
      <div className="mb-2 text-[12px] font-extrabold tracking-[0.12em]" style={{ color: V.red }}>YOUR 30 DAYS</div>
      <div className="grid grid-cols-6 gap-1">
        {Array.from({ length: 30 }, (_, i) => i + 1).map(d => (
          <span key={d} className="flex h-8 items-center justify-center text-[12px] font-extrabold"
            style={d <= done ? { background: V.green, color: '#fff' } : d === done + 1 ? { background: V.saff, color: V.navy } : d % 6 === 0 ? { background: V.redS, color: V.red } : { background: V.navyS, color: V.grey }}>
            {d % 6 === 0 && d > done ? <Mic size={13} /> : d}
          </span>
        ))}
      </div>
    </div>
  )
}

function Words({ words, next }: { words: Word[]; next: () => void }) {
  return (
    <>
      <Hint>اضغط كل كلمة، اسمعها، ثم قلها بصوت مرتفع مرتين.</Hint>
      <div className="grid grid-cols-2 gap-2">
        {words.map(w => (
          <div key={w.en} className={`${card} text-center`} style={{ borderColor: V.line }}>
            <div className="text-[28px] leading-none">{w.icon}</div>
            <Say text={w.en} className="mt-1.5 justify-center text-[15px] font-extrabold" />
            <Ar className="text-center text-[12.5px] font-semibold" style={{ color: V.grey }}>{w.ar}</Ar>
          </div>
        ))}
      </div>
      <Next onClick={next} />
    </>
  )
}

/** Plays the lines one after another; `between` may pause after a line. Stops when asked or when the step is left. */
function useRunner() {
  const { play, stop } = useAudio()
  const run = useRef(0)
  const [line, setLine] = useState(-1)
  const [turn, setTurn] = useState(false)   // the student's turn to speak
  const halt = useCallback(() => { run.current++; stop(); setLine(-1); setTurn(false) }, [stop])
  useEffect(() => () => { run.current++ }, [])
  const wait = (ms: number) => new Promise(r => setTimeout(r, ms))

  async function start(lines: string[], opts: { repeat?: boolean; silent?: (i: number) => boolean } = {}) {
    halt()
    const id = ++run.current
    let last = 1800
    for (let i = 0; i < lines.length; i++) {
      if (run.current !== id) return
      setLine(i)
      if (opts.silent?.(i)) { setTurn(true); await wait(Math.max(2200, lines[i].length * 90)); setTurn(false); continue }
      const t0 = Date.now()
      await play(lines[i])
      last = Math.max(900, Date.now() - t0)
      if (run.current !== id) return
      if (opts.repeat) { setTurn(true); await wait(last + 900); setTurn(false) } else await wait(350)
    }
    if (run.current === id) setLine(-1)
  }
  return { line, turn, start, halt }
}

function Lines({ talk, line, turn, hidden }: { talk: Talk; line: number; turn: boolean; hidden?: (who: string) => boolean }) {
  return (
    <div className="space-y-1.5">
      {talk.lines.map((l, i) => (
        <div key={i} className="border-l-4 bg-white px-3 py-2" style={{ borderColor: i === line ? V.saff : V.line, background: i === line ? V.saffS : '#fff' }}>
          <div className="flex items-center justify-between text-[11px] font-extrabold" style={{ color: V.red }}>
            <span>{l.who}</span>
            {i === line && turn && <span className="px-1.5 py-0.5 text-white" style={{ background: V.red }}>YOUR TURN · قلها</span>}
          </div>
          {hidden?.(l.who) ? <div className="text-[15px] font-semibold" style={{ color: V.grey }}>• • • • •</div> : <Say text={l.text} className="text-[15px] font-semibold" />}
        </div>
      ))}
    </div>
  )
}

function Listen({ talk, next }: { talk: Talk; next: () => void }) {
  const { line, start, halt } = useRunner()
  const [picked, setPicked] = useState<Record<number, number>>({})
  const [show, setShow] = useState(false)
  const right = DAY1_QUESTIONS.every((q, i) => picked[i] === q.answer)
  return (
    <>
      <Hint>استمع مرتين دون قراءة النص، ثم أجب. النص يظهر بعد الأجوبة الصحيحة.</Hint>
      <Button onClick={() => (line >= 0 ? halt() : start(talk.lines.map(l => l.text)))} className="w-full">
        {line >= 0 ? <><Pause size={17} /> Stop · line {line + 1} of {talk.lines.length}</> : <><Volume2 size={17} /> Play the conversation</>}
      </Button>
      <div className="mt-3 space-y-2">
        {DAY1_QUESTIONS.map((q, i) => (
          <fieldset key={q.q} className={card} style={{ borderColor: V.line }}>
            <legend className="sr-only">{q.q}</legend>
            <div className="text-[15px] font-extrabold">{q.q}</div>
            <Ar className="text-[12.5px] font-semibold" style={{ color: V.grey }}>{q.ar}</Ar>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {q.choices.map((c, k) => {
                const on = picked[i] === k
                return <button key={c} onClick={() => setPicked(p => ({ ...p, [i]: k }))} aria-pressed={on} className="border-2 px-3 py-1.5 text-[13.5px] font-bold"
                  style={{ borderColor: on ? (k === q.answer ? V.green : V.red) : V.line, background: on ? (k === q.answer ? V.greenS : V.redS) : '#fff' }}>{c}</button>
              })}
            </div>
          </fieldset>
        ))}
      </div>
      {right && !show && <Button tone="line" onClick={() => setShow(true)} className="mt-3 w-full"><Eye size={17} /> Read what you heard</Button>}
      {show && <div className="mt-3"><Lines talk={talk} line={line} turn={false} /></div>}
      <Next onClick={() => { halt(); next() }} disabled={!right} />
    </>
  )
}

const MODES = [
  { en: 'Listen & read', ar: 'استمع وتابع بعينيك' },
  { en: 'Repeat after', ar: 'اسمع الجملة ثم كررها' },
  { en: 'Speak together', ar: 'تكلم مع الصوت في نفس الوقت' },
  { en: 'My part', ar: 'قل دورك وحدك' },
]

function Shadow({ talk, next }: { talk: Talk; next: () => void }) {
  const cast = Array.from(new Set(talk.lines.map(l => l.who)))
  const [mode, setMode] = useState(0)
  const [me, setMe] = useState(cast[0])
  const [tried, setTried] = useState<number[]>([])
  const { line, turn, start, halt } = useRunner()
  const running = line >= 0
  const play = () => {
    setTried(t => (t.includes(mode) ? t : [...t, mode]))
    start(talk.lines.map(l => l.text), { repeat: mode === 1, silent: mode === 3 ? i => talk.lines[i].who === me : undefined })
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-1.5">
        {MODES.map((m, i) => (
          <button key={m.en} onClick={() => { halt(); setMode(i) }} aria-pressed={mode === i} className="border-2 px-2 py-2 text-left"
            style={{ borderColor: mode === i ? V.navy : V.line, background: mode === i ? V.navy : '#fff', color: mode === i ? '#fff' : V.navy }}>
            <span className="flex items-center gap-1.5 text-[13px] font-extrabold">{tried.includes(i) && <Check size={13} color={V.saff} strokeWidth={3} />}{i + 1} · {m.en}</span>
            <Ar as="span" className="block text-left text-[11.5px] font-semibold opacity-75">{m.ar}</Ar>
          </button>
        ))}
      </div>
      {mode === 3 && (
        <div className="mt-2 flex items-center gap-2 text-[13px] font-bold">I am:
          {cast.map(c => <button key={c} onClick={() => { halt(); setMe(c) }} aria-pressed={me === c} className="border-2 px-3 py-1" style={{ borderColor: me === c ? V.red : V.line, color: me === c ? V.red : V.navy }}>{c}</button>)}
        </div>
      )}
      <Button tone={running ? 'red' : 'navy'} onClick={() => (running ? halt() : play())} className="my-3 w-full">
        {running ? <><Pause size={17} /> Stop</> : <><Play size={17} /> {MODES[mode].en}</>}
      </Button>
      <Lines talk={talk} line={line} turn={turn} hidden={mode === 3 ? w => w === me : undefined} />
      <Next onClick={() => { halt(); next() }} disabled={tried.length < MODES.length}>{tried.length < MODES.length ? `Try all four · ${tried.length}/4` : 'Next step'}</Next>
    </>
  )
}

function Speak({ next }: { next: () => void }) {
  const [state, setState] = useState<'idle' | 'on' | 'done'>('idle')
  const [left, setLeft] = useState(60)
  const [url, setUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const timer = useRef<ReturnType<typeof setInterval>>()
  const { stop } = useAudio()

  const end = useCallback(() => { clearInterval(timer.current); if (rec.current?.state === 'recording') rec.current.stop() }, [])
  useEffect(() => () => end(), [end])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  async function record() {
    setError(''); stop()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      const parts: Blob[] = []
      mr.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
      mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); setUrl(URL.createObjectURL(new Blob(parts, { type: mr.mimeType }))); setState('done') }
      rec.current = mr
      mr.start()
      setState('on'); setLeft(60)
      let s = 60
      timer.current = setInterval(() => { s -= 1; setLeft(s); if (s <= 0) end() }, 1000)
    } catch { setError('لم نتمكن من فتح الميكروفون. اسمح للمتصفح باستعماله ثم أعد المحاولة.') }
  }

  return (
    <>
      <Hint>أجب عن الأسئلة الثلاثة بصوتك دون قراءة. دقيقة واحدة تكفي.</Hint>
      <ol className="space-y-1.5">
        {DAY1_PROMPTS.map((p, i) => (
          <li key={p.q} className={card} style={{ borderColor: V.line }}>
            <div className="text-[15px] font-extrabold">{i + 1}. {p.q}</div>
            <Ar className="text-[12.5px] font-semibold" style={{ color: V.grey }}>{p.ar}</Ar>
            <div className="mt-1 text-[13px] font-bold" style={{ color: V.red }}>{p.model}</div>
          </li>
        ))}
      </ol>
      <div className="mt-3">
        {state === 'on'
          ? <Button tone="red" onClick={end} className="w-full"><Square size={16} /> Stop · {left}s</Button>
          : <Button onClick={record} className="w-full">{state === 'done' ? <><RotateCcw size={17} /> Record again</> : <><Mic size={17} /> Record my answer</>}</Button>}
      </div>
      {error && <Ar className="mt-2 text-[13px] font-bold" style={{ color: V.red }}>{error}</Ar>}
      {url && state !== 'on' && <audio controls src={url} className="mt-3 w-full" />}
      <Next onClick={next} disabled={!url || state === 'on'}>Finish day 1</Next>
    </>
  )
}

function Done({ again }: { again: () => void }) {
  return (
    <>
      <div className="p-5 text-center text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.saff}` }}>
        <Check size={34} className="mx-auto" color={V.saff} strokeWidth={3} />
        <h1 className="mt-2 text-[26px] font-extrabold" style={{ color: '#fff' }}>Day 1 done</h1>
        <Ar className="text-center text-[14px] font-bold text-white/85">قدّمت نفسك بالإنجليزية بصوتك. موعدنا غدا مع اليوم الثاني.</Ar>
      </div>
      <Days done={1} />
      <Button tone="line" onClick={again} className="mt-3 w-full">Back to the day</Button>
    </>
  )
}
