'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft, Eye, EyeOff, Gauge, Maximize, Mic, Minimize, Pause, Play, Shuffle } from 'lucide-react'
import { plain } from '@/data/mossafir-app'
import type { Review } from '@/data/viiza-speaking/reviews'
import type { Photo, Talk, Unit } from '@/data/viiza-speaking/types'
import { unitSheets } from '@/app/admin/viiza-speaking/_pages'
import { Ar, AudioProvider, Btn, Card, EN, Head, Ico, Pill, Say, useAudio, useFonts, useFullscreen, useProgress, useStageZoom, V } from '../../viiza/_app/kit'
import { Flashcards, MicCheck, type FlashCard } from '../../viiza/_app/Stop'
import { PagedBook, sentenceMap, type BookPage } from '../../viiza/_app/Book'
import { GamesPanel } from '../../viiza/_app/Games'

/**
 * One unit of MOSSAFIR interactive: the printed unit, made to be used. Opinions
 * and conversations are heard line by line, a student can take a role in any
 * conversation, words turn into flashcards, mistakes hide their correction,
 * discussion cards are drawn at random and the speaking tasks are ticked off.
 * Book view shows the unit's ten printed pages. No line has a recording yet,
 * so the browser's English voice reads them.
 */

type Section = 'start' | 'voices' | 'words' | 'say' | 'talk' | 'debate' | 'speak' | 'games'
const SECTIONS: [Section, string, string, string][] = [
  ['start', 'Flag', 'Start here', 'ابدأ هنا'],
  ['voices', 'Users', 'Four voices', 'أربعة آراء'],
  ['words', 'BookA', 'Words', 'الكلمات'],
  ['say', 'MessageCircle', 'Functional English', 'الإنجليزية الوظيفية'],
  ['talk', 'MessagesSquare', 'Conversations', 'المحادثات'],
  ['debate', 'Scale', 'Debate', 'المناقشة'],
  ['speak', 'Mic', 'Speak', 'تكلم'],
  ['games', 'Gamepad2', 'Games', 'الألعاب'],
]

const pad = (n: number) => String(n).padStart(2, '0')

interface Props { unit: Unit; review: Review | null; prev: number | null; next: number | null; sample: boolean; firstPage: number }

export function UnitApp(props: Props) {
  useFonts()
  return <AudioProvider clips={{}}><Player {...props} /></AudioProvider>
}

function pairsOf(u: Unit) {
  const cues = new Set<string>(), replies = new Set<string>()
  return u.talks.flatMap(t => t.lines.flatMap(([, text], i) => (plain(text).endsWith('?') && t.lines[i + 1] ? [[plain(text), plain(t.lines[i + 1][1])]] : [])))
    .filter(([q, a]) => { if (cues.has(q) || replies.has(a)) return false; cues.add(q); replies.add(a); return true })
    .slice(0, 6).map(([cue, reply], id) => ({ id, cue, reply }))
}

function Player({ unit: u, review, prev, next, sample, firstPage }: Props) {
  const [sec, setSec] = useState<Section>('start')
  const [book, setBook] = useState(false)
  const { progress, markSeen, markDone, setBest } = useProgress('mossafir')
  const { slow, setSlow, stop } = useAudio()
  const fs = useFullscreen()
  const zoom = useStageZoom(fs.on)
  const at = SECTIONS.findIndex(s => s[0] === sec)
  const seen = progress.seen[u.n] ?? []
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1)
      if (h === 'book') setBook(true)
      else if (SECTIONS.some(s => s[0] === h)) setSec(h as Section)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])
  useEffect(() => {
    markSeen(u.n, sec)
    stop()
    strip.current?.querySelector(`[data-sec="${sec}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [sec, u.n, markSeen, stop])

  const go = (k: Section) => {
    setSec(k)
    window.history.replaceState(window.history.state, '', `#${k}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const bookPages: BookPage[] = useMemo(() => {
    const labels = ['Start here', 'Four voices', 'Words', 'Functional English', ...u.talks.map((_, i) => `Conversation ${i + 1}`), 'Debate', 'Speak']
    return unitSheets(u, firstPage).map((node, i) => ({ label: labels[i], node }))
  }, [u, firstPage])
  const known = useMemo(() => sentenceMap([
    ...u.voices.map(v => plain(v.text)), ...u.talks.flatMap(t => t.lines.map(l => plain(l[1]))),
    ...u.words.flatMap(g => g.items.flatMap(([en, , ex]) => [en, ex])),
    ...u.functions.flatMap(f => [f.informal, f.neutral, f.formal]),
  ]), [u])
  const pairs = useMemo(() => pairsOf(u), [u])
  const gameWords = useMemo(() => u.words.flatMap(g => g.items.map(([en, ar]) => ({ shown: en, answer: en, ar }))).filter(w => /^[A-Za-z][A-Za-z' -]*$/.test(w.answer)), [u])

  const openBook = () => { stop(); setBook(true); window.history.replaceState(window.history.state, '', '#book') }
  const closeBook = () => { stop(); setBook(false); window.history.replaceState(window.history.state, '', `#${sec}`) }
  const [, icon, en, ar] = SECTIONS[at]

  return (
    <>
      {book && <PagedBook badge={`UNIT ${pad(u.n)}`} pages={bookPages} known={known} start={0} onExit={closeBook}
        prev={prev ? { href: `/mossafir/${prev}#book`, label: `Unit ${prev}` } : null} next={next ? { href: `/mossafir/${next}#book`, label: `Unit ${next}` } : null} />}
      <div className="min-h-screen" style={{ background: V.paper, color: V.ink, fontFamily: EN, zoom }}>
        <header className="sticky top-0 z-30" style={{ background: V.navy }}>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:flex-nowrap px-3 py-2.5 sm:px-5" dir="ltr">
            <Link href="/mossafir" className="flex shrink-0 items-center gap-1 px-2 py-1.5 text-[12px] font-bold text-white/90 hover:bg-white/10"><ChevronLeft size={16} /> Units</Link>
            <span className="shrink-0 px-2 py-1 text-[12px] font-extrabold text-white" style={{ background: V.red }}>UNIT {pad(u.n)}</span>
            <span className="order-last w-full min-w-0 truncate text-[15px] font-extrabold text-white sm:order-none sm:w-auto sm:flex-1 sm:text-[16px]">{u.title}</span>
            <span className="flex-1 sm:hidden" />
            <button onClick={() => setSlow(!slow)} title="Slow audio" className="flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-extrabold"
              style={slow ? { background: V.saff, color: V.navy } : { color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}>
              <Gauge size={14} /> <span className="hidden sm:inline">{slow ? 'Slow' : 'Normal'}</span>
            </button>
            <button onClick={openBook} title="Book view: the printed pages" className="flex shrink-0 items-center gap-1.5 bg-white px-3 py-1.5 text-[12px] font-extrabold" style={{ color: V.navy }}><BookOpen size={14} /> Book</button>
            {fs.can && (
              <button onClick={fs.toggle} title={fs.on ? 'Exit full screen' : 'Full screen'} className="hidden shrink-0 items-center px-2.5 py-1.5 text-white min-[400px]:flex" style={{ border: '1px solid rgba(255,255,255,0.35)' }}>
                {fs.on ? <Minimize size={15} /> : <Maximize size={15} />}
              </button>
            )}
          </div>
          <div ref={strip} className="no-scrollbar mx-auto flex max-w-5xl gap-1.5 overflow-x-auto px-3 pb-2.5 sm:px-5" dir="ltr">
            {SECTIONS.map(([k, ic, label], i) => {
              const on = k === sec, was = seen.includes(k)
              return (
                <button key={k} data-sec={k} onClick={() => go(k)} className="flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-extrabold transition"
                  style={on ? { background: V.saff, color: V.navy } : { background: 'rgba(255,255,255,0.1)', color: was ? '#fff' : 'rgba(255,255,255,0.7)' }}>
                  {was && !on ? <Check size={13} strokeWidth={3} color={V.saff} /> : <Ico name={ic} size={14} />}
                  <span>{i + 1} · {label}</span>
                </button>
              )
            })}
          </div>
        </header>

        <div style={{ background: V.navy2, borderBottom: `4px solid ${V.red}` }}>
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-4 sm:px-6" dir="ltr">
            <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center" style={{ background: V.red }}><Ico name={icon} size={22} color="#fff" stroke={2.3} /></span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[10.5px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>UNIT {u.n} · {at + 1} OF {SECTIONS.length}</div>
              <div className="text-[17px] font-extrabold uppercase leading-tight tracking-[0.02em] text-white sm:text-[24px]">{en}</div>
            </div>
            <Ar as="span" className="shrink-0 text-[18px] font-extrabold sm:text-[22px]" style={{ color: V.saff }}>{ar}</Ar>
          </div>
        </div>

        <main className="mx-auto max-w-5xl px-3 pb-28 pt-5 sm:px-6">
          {sample && !fs.on && <Ar className="mb-4 px-4 py-2.5 text-[13.5px] font-bold" style={{ background: V.saffS, color: V.saffD }}>هذه الوحدة عيّنة مجانية. ادخل رمزك في الصفحة الرئيسية لتفتح الكتاب كاملًا.</Ar>}
          {sec === 'start' && <Start u={u} />}
          {sec === 'voices' && <Voices u={u} />}
          {sec === 'words' && <Words u={u} />}
          {sec === 'say' && <Functions u={u} />}
          {sec === 'talk' && <Talks u={u} review={review} />}
          {sec === 'debate' && <Debate u={u} />}
          {sec === 'speak' && <Speak u={u} done={progress.done.includes(u.n)} onFinish={() => markDone(u.n)} />}
          {sec === 'games' && <GamesPanel id={u.n} best={progress.best} onScore={(k, v) => setBest(`${u.n}:${k}`, v)} cueLabel="THEY ASK" replyLabel="YOU ANSWER" pairs={pairs} words={gameWords} />}
        </main>

        <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 backdrop-blur" style={{ borderColor: V.line, zoom }}>
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6" dir="ltr">
            {at > 0
              ? <button onClick={() => go(SECTIONS[at - 1][0])} className="flex min-w-0 items-center gap-1.5 px-3 py-2 text-[13px] font-extrabold" style={{ color: V.navy }}><ArrowLeft size={16} /> <span className="truncate">{SECTIONS[at - 1][2]}</span></button>
              : prev ? <Link href={`/mossafir/${prev}`} className="flex items-center gap-1.5 px-3 py-2 text-[13px] font-extrabold" style={{ color: V.grey }}><ArrowLeft size={16} /> Unit {prev}</Link> : <span />}
            {at < SECTIONS.length - 1
              ? <button onClick={() => go(SECTIONS[at + 1][0])} className="flex min-w-0 items-center gap-1.5 px-4 py-2 text-[13px] font-extrabold text-white" style={{ background: V.navy }}><span className="truncate">{SECTIONS[at + 1][2]}</span> <ArrowRight size={16} /></button>
              : next ? <Link href={`/mossafir/${next}`} className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-extrabold" style={{ background: V.saff, color: V.navy }}>Next · Unit {next} <ArrowRight size={16} /></Link> : <Link href="/mossafir" className="px-4 py-2 text-[13px] font-extrabold text-white" style={{ background: V.navy }}>Units</Link>}
          </div>
        </nav>
      </div>
    </>
  )
}

/* ── Shared small pieces ────────────────────────────────────────────── */

/** A scene picture, whole: the box has the picture's shape and is narrowed, not cut, on wide screens. */
function Shot({ photo, className = '' }: { photo: Photo; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-[680px] overflow-hidden ${className}`} style={{ aspectRatio: photo.ratio ?? 16 / 9 }}>
      <Image src={photo.src} alt="" fill sizes="(max-width: 720px) 100vw, 680px" className="object-cover" />
    </div>
  )
}

/** A sentence with its functional language underlined; tap to hear it. */
function Spoken({ text, className }: { text: string; className: string }) {
  return (
    <Say text={plain(text)} className={className}>
      {text.split(/(\{[^}]+\})/).map((p, i) => (p.startsWith('{')
        ? <span key={i} className="font-extrabold" style={{ boxShadow: 'inset 0 -0.38em 0 #FBE3A1' }}>{p.slice(1, -1)}</span>
        : <Fragment key={i}>{p}</Fragment>))}
    </Say>
  )
}

/** Things to say or do, ticked as they are done. */
function Todo({ items }: { items: ReactNode[] }) {
  const [ticked, setTicked] = useState<number[]>([])
  return (
    <div className="space-y-2" dir="ltr">
      {items.map((t, i) => {
        const on = ticked.includes(i)
        return (
          <button key={i} onClick={() => setTicked(x => (on ? x.filter(k => k !== i) : [...x, i]))} aria-pressed={on} className="flex w-full items-start gap-2.5 p-2.5 text-left" style={{ border: `1px solid ${on ? V.green : V.line}`, background: on ? V.greenS : '#fff' }}>
            <span className="mt-[1px] flex h-[20px] w-[20px] shrink-0 items-center justify-center border" style={{ borderColor: on ? V.green : V.navy }}>{on && <Check size={14} strokeWidth={3} color={V.green} />}</span>
            <span className="min-w-0 flex-1 text-[14.5px] font-semibold">{t}</span>
          </button>
        )
      })}
    </div>
  )
}

/* ── 1. Start here ──────────────────────────────────────────────────── */

function Start({ u }: { u: Unit }) {
  const [marks, setMarks] = useState<Record<number, number>>({})
  return (
    <div className="space-y-4">
      {u.photo && <Shot photo={u.photo} />}
      <Card>
        <Head icon="Flag" en="You will be able to" ar="ستستطيع" />
        <Ar className="mb-3 text-[14px] font-bold">{u.promise}</Ar>
        <div className="grid gap-2 sm:grid-cols-2" dir="ltr">
          {u.outcomes.map(([en, ar]) => (
            <div key={en} className="p-3" style={{ border: `1px solid ${V.line}` }}>
              <div className="text-[14.5px] font-bold">{en}</div>
              <Ar className="text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{ar}</Ar>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Head icon="SlidersHorizontal" en="Where do you stand?" ar="ما موقفك؟" />
        <Ar className="mb-3 text-[13px] font-semibold" style={{ color: V.grey }}>1 = لا أوافق أبدا · 5 = أوافق تماما. ثم قل لماذا بصوت عال.</Ar>
        <div className="space-y-2.5" dir="ltr">
          {u.stand.map((s, i) => (
            <div key={s} className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: V.line }}>
              <Say text={s} className="text-[14.5px] font-bold" />
              <span className="flex gap-1">{[1, 2, 3, 4, 5].map(n => (
                <button key={n} onClick={() => setMarks(m => ({ ...m, [i]: n }))} aria-label={`${n} for: ${s}`} aria-pressed={marks[i] === n} className="h-[32px] w-[32px] text-[13px] font-extrabold" style={marks[i] === n ? { background: V.navy, color: '#fff' } : { border: `1px solid ${V.navy}` }}>{n}</button>
              ))}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Head icon="MessageCircle" en="Talk first" ar="تحدثوا" />
        <Todo items={u.talkFirst} />
      </Card>
    </div>
  )
}

/* ── 2. Four voices ─────────────────────────────────────────────────── */

function Voices({ u }: { u: Unit }) {
  return (
    <div className="space-y-4">
      {u.voices.map((v, i) => (
        <div key={v.name} className="flex flex-col bg-white sm:flex-row" style={{ borderLeft: `5px solid ${i % 2 ? V.red : V.navy}` }} dir="ltr">
          {v.photo && <div className="relative mx-auto aspect-square w-full max-w-[300px] shrink-0 self-center sm:mx-0 sm:w-[190px]"><Image src={v.photo.src} alt="" fill sizes="(max-width: 640px) 300px, 190px" className="object-cover" /></div>}
          <div className="min-w-0 flex-1 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[17px] font-extrabold">{v.name}</span>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: V.grey }}>{v.who}</span>
            </div>
            <Spoken text={v.text} className="mt-2 text-[16px] font-medium leading-[1.8]" />
          </div>
        </div>
      ))}
      <Card><Head icon="Reply" en="Answer them" ar="رد عليهم" /><Todo items={u.voiceTasks} /></Card>
      <Card><Head icon="Users" en="Ask three people" ar="اسأل ثلاثة أشخاص" /><Todo items={u.survey} /></Card>
    </div>
  )
}

/* ── 3. Words ───────────────────────────────────────────────────────── */

function Words({ u }: { u: Unit }) {
  const [mode, setMode] = useState<'list' | 'cards'>('list')
  const deck: FlashCard[] = u.words.flatMap(g => g.items.map(([en, ar, ex]) => ({ en, ar, ex, kind: g.group })))
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        <Pill on={mode === 'list'} onClick={() => setMode('list')}><Ico name="LayoutGrid" size={14} /> All words</Pill>
        <Pill on={mode === 'cards'} onClick={() => setMode('cards')}><Ico name="Layers" size={14} /> Flashcards · {deck.length}</Pill>
        <Ar as="span" className="ml-auto text-[12.5px] font-semibold" style={{ color: V.grey }}>اضغط أي كلمة لتسمعها</Ar>
      </div>
      {mode === 'cards' ? <Flashcards deck={deck} /> : (
        <>
          {u.words.map(g => (
            <Card key={g.group}>
              <Head icon="BookA" en={g.group} ar={g.groupAr} />
              <div dir="ltr">
                {g.items.map(([en, ar, ex]) => (
                  <div key={en} className="grid gap-x-3 border-b py-2 sm:grid-cols-[180px_160px_1fr] sm:items-center" style={{ borderColor: V.line }}>
                    <Say text={en} className="text-[15px] font-extrabold" />
                    <Ar className="text-left text-[13px] font-semibold" style={{ color: V.grey }}>{ar}</Ar>
                    <Say text={ex} className="text-[14px] font-medium" />
                  </div>
                ))}
              </div>
            </Card>
          ))}
          <Card>
            <Head icon="Link2" en="Words that go together" ar="كلمات تأتي معا" />
            <div className="grid gap-2 sm:grid-cols-3" dir="ltr">
              {u.collocations.map(([en, ar]) => (
                <div key={en} className="p-2.5" style={{ border: `1px solid ${V.line}` }}>
                  <Say text={en} className="text-[14.5px] font-bold" />
                  <Ar className="text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{ar}</Ar>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

/* ── 4. Functional English ──────────────────────────────────────────── */

const WAYS = [['informal', 'WITH FRIENDS'], ['neutral', 'EVERYDAY'], ['formal', 'FORMAL · POLITE']] as const

function Functions({ u }: { u: Unit }) {
  const [shown, setShown] = useState<number[]>([])
  return (
    <div className="space-y-4">
      <Card>
        <Head icon="MessageCircle" en="Say it three ways" ar="ثلاث طرق للتعبير" />
        <div className="space-y-3" dir="ltr">
          {u.functions.map(f => (
            <div key={f.act} style={{ border: `1px solid ${V.line}` }}>
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 text-white" style={{ background: V.navy }}>
                <span className="text-[13px] font-extrabold">{f.act}</span>
                <Ar as="span" className="text-[12.5px] font-bold">{f.ar}</Ar>
              </div>
              <div className="grid sm:grid-cols-3">
                {WAYS.map(([k, label]) => (
                  <div key={k} className="border-b p-2.5 sm:border-b-0 sm:border-r" style={{ borderColor: V.line }}>
                    <div className="text-[10px] font-extrabold tracking-[0.12em]" style={{ color: V.red }}>{label}</div>
                    <Say text={f[k]} className="mt-0.5 text-[14.5px] font-semibold" />
                    <MicCheck model={f[k]} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Head icon="Link2" en="Join your ideas" ar="اربط أفكارك" />
        <div className="grid gap-2 sm:grid-cols-2" dir="ltr">
          {u.linkers.map(([p, ar, ex]) => (
            <div key={p} className="p-2.5" style={{ border: `1px solid ${V.line}` }}>
              <div className="flex items-baseline justify-between gap-2"><span className="text-[14.5px] font-extrabold">{p}</span><Ar as="span" className="text-[12.5px] font-semibold" style={{ color: V.grey }}>{ar}</Ar></div>
              <Say text={ex} className="mt-0.5 text-[14px] font-medium" />
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Head icon="TriangleAlert" en="Watch out" ar="انتبه" />
        <Ar className="mb-3 text-[13px] font-semibold" style={{ color: V.grey }}>صحّح الجملة بنفسك أولا، ثم اكشف الجواب.</Ar>
        <div className="space-y-2" dir="ltr">
          {u.mistakes.map(([wrong, right, why], i) => (
            <div key={wrong} className="p-2.5" style={{ border: `1px solid ${V.line}` }}>
              <div className="text-[14.5px] font-semibold line-through" style={{ color: V.red }}>{wrong}</div>
              {shown.includes(i)
                ? <><Say text={right} className="mt-1 text-[15px] font-extrabold" style={{ color: V.green }} /><Ar className="text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{why}</Ar></>
                : <button onClick={() => setShown(s => [...s, i])} className="mt-1 flex items-center gap-1.5 text-[13px] font-bold" style={{ color: V.navy }}><Eye size={15} /> Show the right sentence</button>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

/* ── 5. Conversations ───────────────────────────────────────────────── */

type Conversation = Pick<Talk, 'title' | 'titleAr' | 'setting' | 'lines'> & Partial<Pick<Talk, 'photo' | 'notes' | 'reply' | 'after'>> & { tab: string; find?: string[] }

function Talks({ u, review }: { u: Unit; review: Review | null }) {
  const all: Conversation[] = [
    ...u.talks.map((t, i) => ({ ...t, tab: String(i + 1) })),
    ...(review ? [{ title: review.title, titleAr: review.titleAr, setting: review.setting, lines: review.lines, find: review.find, tab: `Review ${review.part}` }] : []),
  ]
  const [i, setI] = useState(0)
  const { stop } = useAudio()
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" dir="ltr">
        {all.map((t, k) => <Pill key={t.tab} on={k === i} onClick={() => { stop(); setI(k) }}>{t.tab.startsWith('Review') ? t.tab : `Conversation ${t.tab}`}</Pill>)}
      </div>
      <TalkCard key={i} talk={all[i]} />
    </div>
  )
}

function TalkCard({ talk }: { talk: Conversation }) {
  const { play, stop, playing } = useAudio()
  const cast = useMemo(() => [...new Set(talk.lines.map(l => l[0]))], [talk])
  const [me, setMe] = useState<string | null>(null)
  const [revealed, setRevealed] = useState<number[]>([])
  const [notes, setNotes] = useState(true)
  const [running, setRunning] = useState(false)
  const [cue, setCue] = useState<number | null>(null)
  const runId = useRef(0)
  useEffect(() => () => { runId.current++ }, [])

  const run = async () => {
    if (running) { runId.current++; stop(); setRunning(false); setCue(null); return }
    const id = ++runId.current
    setRunning(true)
    for (let i = 0; i < talk.lines.length; i++) {
      if (runId.current !== id) return
      const [who, text] = talk.lines[i]
      if (me && who === me) { setCue(i); await new Promise(r => setTimeout(r, 1600 + text.length * 70)); setCue(null) }
      else await play(plain(text))
      await new Promise(r => setTimeout(r, 300))
    }
    if (runId.current === id) setRunning(false)
  }

  return (
    <div className="space-y-4">
      <Card>
        <Head icon="MessagesSquare" en={talk.title} ar={talk.titleAr} />
        {talk.photo && <Shot photo={talk.photo} className="mb-3" />}
        <Ar className="mb-3 px-3 py-2 text-[13.5px] font-semibold" style={{ background: V.navyS }}>{talk.setting}</Ar>
        <div className="mb-4 flex flex-wrap items-center gap-2" dir="ltr">
          <Btn tone={running ? 'red' : 'navy'} onClick={run}>{running ? <><Pause size={16} /> Stop</> : <><Play size={16} /> {me ? `Act it out as ${me}` : 'Play'}</>}</Btn>
          <span className="ml-1 flex items-center gap-1 text-[12px] font-bold" style={{ color: V.grey }}><Mic size={13} /> My role:</span>
          {cast.map(who => <Pill key={who} on={me === who} onClick={() => { setMe(me === who ? null : who); setRevealed([]) }}>{who}</Pill>)}
          {talk.notes && <Pill on={notes} onClick={() => setNotes(n => !n)}>{notes ? <EyeOff size={14} /> : <Eye size={14} />} Notes</Pill>}
        </div>
        <div dir="ltr" style={{ borderTop: `1.5px solid ${V.navy}` }}>
          {talk.lines.map(([who, text], i) => {
            const mine = me === who, hide = mine && !revealed.includes(i)
            const note = notes ? talk.notes?.find(n => n.line === i) : undefined
            return (
              <div key={i} className="grid gap-x-3 border-b py-2 sm:grid-cols-[84px_1fr_220px]" style={{ borderColor: V.line, outline: cue === i || playing === plain(text) ? `2px solid ${V.saff}` : 'none' }}>
                <span className="pt-0.5 text-[11px] font-extrabold uppercase tracking-[0.08em]" style={{ color: who === cast[0] ? V.red : V.navy }}>{who}</span>
                <div className="min-w-0">
                  {hide ? (
                    <>
                      <button onClick={() => setRevealed(r => [...r, i])} className="flex items-center gap-2 text-[13.5px] font-bold" style={{ color: V.red }}><Eye size={15} /> {cue === i ? 'Your turn: speak!' : 'Say your line, then tap to check'}</button>
                      <MicCheck model={plain(text)} />
                    </>
                  ) : <Spoken text={text} className="text-[15.5px] font-medium leading-[1.7]" />}
                </div>
                {note && (
                  <div className="mt-1 px-2.5 py-1 text-[12px] leading-snug sm:mt-0" style={{ background: V.cream, borderLeft: `2px solid ${V.red}` }}>
                    <div className="font-extrabold" style={{ color: V.red }}>{note.head}</div>
                    <div className="font-medium" style={{ color: V.grey }}>{note.text}</div>
                    {note.ar && <Ar className="text-left font-bold">{note.ar}</Ar>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>
      {talk.reply && (
        <Card>
          <Head icon="Reply" en="Answer back" ar="أجب بأسلوبك" />
          <div className="grid gap-2 sm:grid-cols-3" dir="ltr">
            {talk.reply.map(([says, start]) => (
              <div key={says} className="p-3" style={{ border: `1px solid ${V.navy}` }}>
                <Say text={says} className="text-[14.5px] font-bold" />
                <div className="mt-2 text-[13px] font-extrabold" style={{ color: V.red }}>{start}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
      {talk.after && <Card><Head icon="Mic" en="Now you" ar="دورك" /><Todo items={talk.after} /></Card>}
      {talk.find && <Card><Head icon="Search" en="Find it in the conversation" ar="استخرج من المحادثة" /><Todo items={talk.find} /></Card>}
    </div>
  )
}

/* ── 6. Debate and discussion ───────────────────────────────────────── */

function Debate({ u }: { u: Unit }) {
  const d = u.debate
  const [card, setCard] = useState<number | null>(null)
  const draw = () => setCard(c => {
    let n = Math.floor(Math.random() * u.cards.length)
    if (n === c) n = (n + 1) % u.cards.length
    return n
  })
  return (
    <div className="space-y-4">
      <div className="p-4 text-center text-white" style={{ background: V.navy }} dir="ltr">
        <div className="text-[20px] font-extrabold">“{d.motion}”</div>
        <Ar className="mt-1 text-center text-[13.5px] font-bold" style={{ color: V.saff }}>{d.motionAr}</Ar>
      </div>
      <div className="grid gap-3 sm:grid-cols-2" dir="ltr">
        {[d.a, d.b].map((c, i) => (
          <div key={c.role} className="bg-white p-4" style={{ border: `1.5px solid ${i ? V.navy : V.red}` }}>
            <div className="text-[13px] font-extrabold uppercase tracking-[0.06em]" style={{ color: i ? V.navy : V.red }}>Student {c.role}</div>
            <div className="mt-1 text-[13.5px] font-medium" style={{ color: V.grey }}>{c.brief}</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] font-semibold">{c.points.map(p => <li key={p}>{p}</li>)}</ul>
            <div className="mt-3 border-t pt-2" style={{ borderColor: V.line }}>
              {c.useful.map(s => <div key={s}><Say text={s} className="text-[14px] font-bold" /></div>)}
            </div>
          </div>
        ))}
      </div>
      <Card><Head icon="Gavel" en="The third student judges" ar="الطالب الثالث هو الحكم" /><Todo items={u.judge.map(j => `A and B each: ${j}`)} /></Card>
      <Card>
        <Head icon="Layers" en="Discussion cards" ar="بطاقات النقاش" />
        <div className="flex flex-col items-center gap-3 py-3 text-center" dir="ltr">
          <div className="flex min-h-[110px] w-full max-w-md flex-col items-center justify-center p-4" style={{ border: `1.5px dashed ${V.navy}` }}>
            {card === null ? <span className="text-[14px] font-bold" style={{ color: V.grey }}>Draw a card and speak for one minute.</span>
              : <><span className="text-[13px] font-extrabold" style={{ color: V.red }}>CARD {card + 1}</span><Say text={u.cards[card]} className="mt-1 text-[17px] font-bold" /></>}
          </div>
          <Btn tone="red" onClick={draw}><Shuffle size={16} /> Draw a card</Btn>
        </div>
      </Card>
    </div>
  )
}

/* ── 7. Decide, react, speak ────────────────────────────────────────── */

function Speak({ u, done, onFinish }: { u: Unit; done: boolean; onFinish: () => void }) {
  return (
    <div className="space-y-4">
      <Card>
        <Head icon="ListOrdered" en="Decide together" ar="قرروا معا" />
        <div className="text-[15px] font-bold" dir="ltr">{u.decide.task}</div>
        <Ar className="mb-3 text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{u.decide.taskAr}</Ar>
        <Todo items={u.decide.items} />
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-[13.5px] font-semibold" dir="ltr" style={{ color: V.grey }}>{u.decide.steps.map(s => <li key={s}>{s}</li>)}</ol>
      </Card>
      <Card>
        <Head icon="Users" en="A real situation" ar="موقف حقيقي" />
        <div className="text-[15px] font-bold" dir="ltr">{u.roleplay.situation}</div>
        <Ar className="mb-3 text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{u.roleplay.situationAr}</Ar>
        <div className="grid gap-2 sm:grid-cols-2" dir="ltr">
          {[u.roleplay.a, u.roleplay.b].map((side, i) => (
            <div key={side} className="p-3 text-[14px] font-medium" style={{ border: `1.5px solid ${i ? V.navy : V.red}` }}><b className="mr-1" style={{ color: i ? V.navy : V.red }}>{i ? 'B' : 'A'}</b>{side}</div>
          ))}
        </div>
        <div className="mt-2 text-[13.5px] font-extrabold" dir="ltr">{u.roleplay.goal}</div>
      </Card>
      <Card><Head icon="Timer" en="React in ten seconds" ar="رد في عشر ثوان" /><Todo items={u.react.map(s => <Say key={s} text={s} className="text-[14.5px] font-semibold" icon={false} />)} /></Card>
      <div className="p-4 text-white" style={{ background: V.navy }} dir="ltr">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: V.saff }}>Speaking mission · record one minute</div>
        <div className="mt-1.5 text-[18px] font-extrabold">{u.mission.question}</div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] font-medium">{u.mission.points.map(p => <li key={p}>{p}</li>)}</ol>
      </div>
      <Card><Head icon="CircleCheck" en="Check yourself" ar="قيم نفسك" /><Todo items={u.check} /></Card>
      <button onClick={onFinish} disabled={done} className="flex w-full items-center justify-center gap-3 p-4 text-[16px] font-extrabold" style={done ? { background: V.saffS, color: V.saffD } : { background: V.saff, color: V.navy }}>
        <Check size={20} strokeWidth={3} /> {done ? 'Unit finished' : 'Finish the unit'} <Ar as="span">{done ? 'أنهيت الوحدة' : 'أنه الوحدة'}</Ar>
      </button>
    </div>
  )
}
