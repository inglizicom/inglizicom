'use client'

/* One day of English Shortcut: a start card, then its steps in a fixed order —
   words (recall on review days), listen without the text, shadow the
   conversation, shadow a video where the day has one, then the video challenge
   — and each finished step opens the next, so the student never chooses a tab.
   Progress stays on this device; only the challenge video is sent to the
   academy, and the day is finished once it has arrived. */

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BookOpen, Check, Eye, Headphones, Lock, Pause, Play, Repeat, Video, Volume2, Youtube } from 'lucide-react'
import type { Talk, Word } from '@/data/lakart-app'
import type { DayContent } from '@/data/challenge/content'
import { dayPlan, stepsOf, TOTAL_DAYS, videosOf, type DayPlan, type ListenQuestion } from '@/data/challenge/days'
import { Ar, AudioProvider, Say, useAudio, useFonts, V } from '../../viiza/_app/kit'
import { isDone, useProgress } from './progress'
import { Button, card, Days, Hint, Next, Page } from './ui'
import { VideoChallenge } from './VideoChallenge'
import { VideoShadow } from './VideoShadow'

const ICONS = { words: BookOpen, listen: Headphones, shadow: Repeat, video: Youtube, challenge: Video }

/** `student` is the signed-in student's name, when there is one. */
export function DayApp({ day, content, student }: { day: number; content: DayContent; student: string | null }) {
  useFonts()
  return (
    <AudioProvider clips={content.clips}>
      <Day plan={dayPlan(day)!} content={content} student={student} />
    </AudioProvider>
  )
}

function Day({ plan, content, student }: { plan: DayPlan; content: DayContent; student: string | null }) {
  const steps = stepsOf(plan)
  const [at, setAt] = useState(-1)        // -1: the start card; steps.length: day done
  const { progress, save, unlocked, today, ready } = useProgress()
  const done = Math.min(steps.length, progress[plan.day] ?? 0)
  const { stop } = useAudio()

  const go = (i: number) => { stop(); setAt(i); window.scrollTo({ top: 0 }) }
  const finish = () => {
    save(plan.day, at + 1)
    go(at + 1)
  }
  const step = steps[at]

  return (
    <Page
      tag={`DAY ${plan.day} / ${TOTAL_DAYS}`}
      back={at >= 0 ? () => go(-1) : '/challenge'}
      bar={step && (
        <div className="mx-auto flex max-w-2xl gap-1 px-3 pb-2.5" aria-label={`Step ${at + 1} of ${steps.length}`}>
          {steps.map((s, i) => <span key={s.key} className="h-1.5 flex-1" style={{ background: i < done ? V.saff : i === at ? '#fff' : 'rgba(255,255,255,0.22)' }} />)}
        </div>
      )}>
      {ready && !unlocked(plan.day) && <Locked before={plan.day - 1} />}

      {ready && unlocked(plan.day) && (
        <>
          {at === -1 && <Start plan={plan} done={done} go={go} />}
          {step && (
            <>
              <div className="mb-3 flex items-end justify-between gap-3 border-b-2 pb-2" style={{ borderColor: V.navy }}>
                <h1 className="text-[20px] font-extrabold">{at + 1} · {step.en}</h1>
                <Ar className="text-[15px] font-bold" style={{ color: V.red }}>{step.ar}</Ar>
              </div>
              {step.key === 'words' && (plan.kind === 'review'
                ? <Recall words={content.words} next={finish} />
                : content.phrases.length ? <Phrases phrases={content.phrases} next={finish} /> : <Words words={content.words} next={finish} />)}
              {step.key === 'listen' && <Listen talk={content.listen} questions={plan.questions} next={finish} />}
              {step.key === 'shadow' && <Shadow talk={content.shadow} next={finish} />}
              {step.key === 'video' && <VideoShadow videos={videosOf(plan.day)} next={finish} />}
              {step.key === 'challenge' && <VideoChallenge plan={plan} student={student} next={finish} />}
            </>
          )}
          {at === steps.length && <Done plan={plan} progress={progress} today={today} unlocked={unlocked} again={() => go(-1)} />}
        </>
      )}
    </Page>
  )
}

function Locked({ before }: { before: number }) {
  return (
    <div className={`${card} text-center`} style={{ borderColor: V.line }}>
      <Lock size={28} className="mx-auto" color={V.navy} />
      <Ar className="mt-2 text-center text-[15px] font-bold leading-[1.8]">{`أكمل اليوم ${before} أولا. يوم واحد كل مرة.`}</Ar>
      <Link href={`/challenge/${before}`} className="mt-3 block px-4 py-2.5 text-[14px] font-extrabold" style={{ background: V.saff, color: V.navy }}>Go to day {before}</Link>
    </div>
  )
}

function Start({ plan, done, go }: { plan: DayPlan; done: number; go: (i: number) => void }) {
  const steps = stepsOf(plan)
  const next = done >= steps.length ? 0 : done
  return (
    <>
      <div className="p-4 text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.red}` }}>
        <div className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>
          {plan.kind === 'review' ? 'SPEAKING REVIEW' : `LA KAART · LESSON ${plan.lessons[0]}`} · ABOUT {steps.reduce((sum, s) => sum + s.min, 0)} MINUTES
        </div>
        <h1 className="mt-1 text-[28px] font-extrabold leading-tight" style={{ color: '#fff' }}>{plan.title}</h1>
        <Ar className="mt-1 text-[14px] font-bold text-white/85">{plan.goal}</Ar>
        <Button tone="saff" onClick={() => go(next)} className="mt-4 w-full">
          <Play size={17} /> {done === 0 ? `Start day ${plan.day}` : done >= steps.length ? 'Do it again' : `Continue · ${steps[next].en}`}
        </Button>
      </div>

      <ol className="mt-3 space-y-1.5">
        {steps.map((s, i) => {
          const open = i <= done
          const Icon = ICONS[s.key]
          return (
            <li key={s.key}>
              <button disabled={!open} onClick={() => go(i)} className={`${card} flex w-full items-center gap-3 text-left disabled:opacity-55`} style={{ borderColor: V.line }}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center" style={{ background: i < done ? V.green : V.navy, color: '#fff' }}>{i < done ? <Check size={18} /> : <Icon size={17} />}</span>
                <span className="flex-1"><span className="block text-[14.5px] font-extrabold">{s.en}</span><Ar as="span" className="block text-left text-[12px] font-semibold" style={{ color: V.grey }}>{s.ar}</Ar></span>
                <span className="text-[12px] font-bold" style={{ color: V.grey }}>{open ? `${s.min} min` : <Lock size={15} />}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </>
  )
}

function Words({ words, next }: { words: Word[]; next: () => void }) {
  return (
    <>
      <Hint>اضغط كل كلمة، اسمعها، ثم قلها بصوت مرتفع مرتين.</Hint>
      <div className="grid grid-cols-2 gap-2">
        {words.map(w => (
          <div key={w.en} className={`${card} min-w-0 text-center`} style={{ borderColor: V.line }}>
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

function Phrases({ phrases, next }: { phrases: string[]; next: () => void }) {
  return (
    <>
      <Hint>اضغط كل جملة، اسمعها، ثم قلها بصوت مرتفع مرتين.</Hint>
      <div className="space-y-1.5">
        {phrases.map(p => (
          <div key={p} className="border-l-4 bg-white px-3 py-2.5" style={{ borderColor: V.saff }}>
            <Say text={p} className="text-[16px] font-extrabold" />
          </div>
        ))}
      </div>
      <Next onClick={next} />
    </>
  )
}

/** Review days: the Arabic is shown, the English is said first and only then opened. */
function Recall({ words, next }: { words: Word[]; next: () => void }) {
  const [open, setOpen] = useState<string[]>([])
  const { play } = useAudio()
  return (
    <>
      <Hint>قل الكلمة بالإنجليزية بصوت مرتفع أولا، ثم اضغط لتتأكد وتسمعها.</Hint>
      <div className="grid grid-cols-2 gap-2">
        {words.map(w => {
          const shown = open.includes(w.en)
          return (
            <button key={w.en} onClick={() => { setOpen(o => (o.includes(w.en) ? o : [...o, w.en])); play(w.en) }} className={`${card} min-w-0 text-center`} style={{ borderColor: shown ? V.green : V.line }}>
              <Ar as="span" className="block text-center text-[15px] font-extrabold">{w.ar}</Ar>
              <span className="mt-1 block text-[14px] font-extrabold" style={{ color: shown ? V.green : V.grey }}>{shown ? w.en : '?'}</span>
            </button>
          )
        })}
      </div>
      <Next onClick={next} disabled={open.length < words.length}>{open.length < words.length ? `Say them all · ${open.length}/${words.length}` : 'Next step'}</Next>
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

function Listen({ talk, questions, next }: { talk: Talk; questions: ListenQuestion[]; next: () => void }) {
  const { line, start, halt } = useRunner()
  const [picked, setPicked] = useState<Record<number, number>>({})
  const [show, setShow] = useState(false)
  const right = questions.every((q, i) => picked[i] === q.answer)
  return (
    <>
      <Hint>استمع مرتين دون قراءة النص، ثم أجب. النص يظهر بعد الأجوبة الصحيحة.</Hint>
      <Button onClick={() => (line >= 0 ? halt() : start(talk.lines.map(l => l.text)))} className="w-full">
        {line >= 0
          ? <><Pause size={17} /> Stop{talk.lines.length > 1 && ` · line ${line + 1} of ${talk.lines.length}`}</>
          : <><Volume2 size={17} /> Play {talk.lines.length > 1 ? 'the conversation' : 'the story'}</>}
      </Button>
      <div className="mt-3 space-y-2">
        {questions.map((q, i) => (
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
      {mode === 3 && cast.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] font-bold">I am:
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

function Done({ plan, progress, today, unlocked, again }: { plan: DayPlan; progress: Record<number, number>; today: number; unlocked: (day: number) => boolean; again: () => void }) {
  const last = plan.day === TOTAL_DAYS
  return (
    <>
      <div className="p-5 text-center text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.saff}` }}>
        <Check size={34} className="mx-auto" color={V.saff} strokeWidth={3} />
        <h1 className="mt-2 text-[26px] font-extrabold" style={{ color: '#fff' }}>{last ? 'Challenge complete' : `Day ${plan.day} done`}</h1>
        <Ar className="text-center text-[14px] font-bold text-white/85">
          {last ? 'ثلاثون يوما من الكلام. شاهد فيديو اليوم الأول ثم الأخير: هذا أنت بالإنجليزية.' : `أحسنت. موعدنا غدا مع اليوم ${plan.day + 1}.`}
        </Ar>
      </div>
      <Days progress={progress} today={today} unlocked={unlocked} />
      {!last && isDone(progress, plan.day) && (
        <Link href={`/challenge/${plan.day + 1}`} className="mt-3 block px-4 py-2.5 text-center text-[14px] font-extrabold" style={{ background: V.saff, color: V.navy }}>
          Go to day {plan.day + 1}
        </Link>
      )}
      <Button tone="line" onClick={again} className="mt-3 w-full">Back to the day</Button>
    </>
  )
}
