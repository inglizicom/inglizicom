'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft, Eye, EyeOff, Gauge, Maximize, Mic, Minimize, Pause, Play, X } from 'lucide-react'
import type { BookSection, Exercise, LakartUnit, PracticeSet, Talk, UnitContent } from '@/data/lakart-app'
import { walk, type Page } from '@/data/level1-book-pages'
import type { Block } from '@/data/level1-book'
import { autoPic, DEFAULT_INFO, DividerPage, KAART_LOOK, KAART_PALETTE, kaartTone, LessonPage, readingPicture, talkPicture } from '@/app/admin/level1-book/_blocks'
import { BOOK_PICTURES } from '@/data/book-pictures'
import { Ar, AudioProvider, Btn, Card, EN, Head, Ico, Pill, Say, same, useAudio, useFonts, useFullscreen, useProgress, useStageZoom, V } from '../../viiza/_app/kit'
import { Flashcards, MicCheck, type FlashCard } from '../../viiza/_app/Stop'
import { PagedBook, sentenceMap, type BookPage } from '../../viiza/_app/Book'
import { GamesPanel } from '../../viiza/_app/Games'
import type { KUnitVocab } from '@/data/lakart-vocab-app'
import { fromJson } from '../../piirmi/_app/serial'
import { L } from './theme'
import { Studio } from './Studio'
import { kaartUrl } from '@/data/level1-book-pages'

/**
 * One unit of LA KAART interactive: the printed lesson, made to be used.
 * Words play and turn into flashcards; questions hide their answers for
 * practice and check them with the microphone; a conversation plays through
 * or leaves a role to you; a reading plays line by line; the book's
 * exercises (with their numbers, the lesson's review and test included)
 * check themselves, showing an answer only after the student's own. A unit
 * shows only the tabs it has something for. Book view shows its printed
 * pages, the same ones as the paper book.
 */

/** 'b0', 'b1'… are the book's own sections, in the book's order; the rest are the practice tabs. */
type Section = string
const SECTIONS: [string, string, string, string][] = [
  ['words', 'BookA', 'Vocabulary', 'المفردات'],
  ['expressions', 'MessageCircle', 'Expressions', 'العبارات'],
  ['talk', 'MessagesSquare', 'Conversation', 'المحادثة'],
  ['reading', 'BookOpenText', 'Reading', 'القراءة'],
  ['practice', 'PenLine', 'Exercises', 'التمارين'],
  ['games', 'Gamepad2', 'Games', 'الألعاب'],
  // The vocabulary book's extra words live apart, so the first tabs follow the student's book exactly.
  ['extras', 'Sparkles', 'More words', 'كلمات إضافية'],
]

const ARABIC = /[؀-ۿ]/
const sentences = (p: string) => p.split(/(?<=[.!?])\s+(?=[A-Z"“'])/).filter(Boolean)
/** A line reads the way its first letter does: an English question with an Arabic hint stays left to right. */
const isArabic = (s: string) => ARABIC.test(s.match(/\p{L}/u)?.[0] ?? '')

/** Question → answer pairs for the games: the lesson's exchanges, then a conversation's questions with their replies. */
function pairsOf(c: UnitContent) {
  const all = [
    ...c.exchanges.map(e => [e.q, e.a]),
    ...c.talks.flatMap(t => t.lines.flatMap((l, i) => (l.text.endsWith('?') && t.lines[i + 1] ? [[l.text, t.lines[i + 1].text]] : []))),
  ]
  const cues = new Set<string>(), replies = new Set<string>()
  return all.filter(([q, a]) => {
    if (cues.has(q) || replies.has(a)) return false
    cues.add(q); replies.add(a); return true
  }).slice(0, 6).map(([cue, reply], id) => ({ id, cue, reply }))
}
const gameWords = (c: UnitContent) => c.words
  .map(w => ({ shown: w.en, answer: w.en.replace(/[.!?]$/, ''), ar: w.ar }))
  .filter(w => /^[A-Za-z][A-Za-z' -]*$/.test(w.answer) && ARABIC.test(w.ar))

interface Props {
  unit: LakartUnit; content: UnitContent; prev: LakartUnit | null; next: LakartUnit | null; sample: boolean
  pagesJson: string; talkNos: number[]; exNos: number[]
  /** The vocabulary book's extra words, sentences and questions of the unit, and their clips. */
  vocab: KUnitVocab | null; extraClips: Record<string, string>
}

export function UnitApp(props: Props) {
  useFonts()
  return <AudioProvider clips={{ ...props.content.clips, ...props.extraClips }}><Player {...props} /></AudioProvider>
}

const PAGE_VARS = { '--ar-up': '1px' } as CSSProperties
const BOOK_INFO = { ...DEFAULT_INFO, ...KAART_LOOK }

function Player({ unit: u, content: c, prev, next, sample, pagesJson, talkNos, exNos, vocab }: Props) {
  const pairs = useMemo(() => pairsOf(c), [c])
  const words = useMemo(() => gameWords(c), [c])
  const tabs = useMemo((): [Section, string, string, string][] => {
    const ok: Record<string, boolean> = {
      words: c.words.length > 0, expressions: c.exchanges.length + c.sentences.length > 0, talk: c.talks.length > 0, reading: c.readings.length > 0,
      practice: c.practice.length > 0, games: pairs.length >= 3 && words.length >= 3, extras: !!vocab && vocab.groups.some(g => g.words.length > 0),
    }
    // The book's sections lead, under the book's own names; then the exercises, the games and the vocabulary book's extras.
    const book: [Section, string, string, string][] = c.sections.length
      ? c.sections.map((x, i) => [`b${i}`, x.talks.length ? 'MessagesSquare' : x.readings.length ? 'BookOpenText' : x.exchanges.length ? 'MessageCircle' : 'BookA', x.title, x.ar])
      : SECTIONS.filter(([k]) => ['words', 'expressions', 'talk', 'reading'].includes(k) && ok[k])
    return [...book, ...SECTIONS.filter(([k]) => ['practice', 'games', 'extras'].includes(k) && ok[k])]
  }, [c, pairs, words, vocab])
  const [sec, setSec] = useState<Section>(tabs[0][0])
  const [book, setBook] = useState(false)
  const { progress, markSeen, markDone, setBest } = useProgress('lakart')
  const { slow, setSlow, stop } = useAudio()
  const fs = useFullscreen()
  const stageZoom = useStageZoom(fs.on)
  const [uz, setUz] = useState(1)
  const zoom = +(stageZoom * (fs.on ? uz : 1)).toFixed(3)
  const at = Math.max(0, tabs.findIndex(s => s[0] === sec))
  const seen = progress.seen[u.n] ?? []
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1)
      if (h === 'book') setBook(true)
      else if (tabs.some(s => s[0] === h)) setSec(h as Section)
    }
    fromHash()
    // The book's own pages are the default: same content, same order, same numbering as the paper book. The tabs are the practice view.
    if (!window.location.hash) { try { if (localStorage.getItem('lakart.mode') === 'book') setBook(true) } catch {} }
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [tabs])
  useEffect(() => {
    markSeen(u.n, sec)
    stop()
    strip.current?.querySelector(`[data-sec="${sec}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [sec, u.n, markSeen, stop])

  const go = useCallback((k: Section) => {
    setSec(k)
    window.history.replaceState(window.history.state, '', `#${k}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Book view: the unit's printed pages, numbered as in the paper book.
  const bookPages: BookPage[] = useMemo(() => {
    const pages = fromJson<Page[]>(pagesJson)
    const talkNo = new Map<Block, number>(), exNo = new Map<Block, number>()
    let t = 0, e = 0
    for (const p of pages) for (const b of walk(p.lesson.blocks)) {
      if (b.t === 'talk') { const n = talkNos[t++]; if (n) talkNo.set(b, n) }
      if (b.t === 'exercise') exNo.set(b, exNos[e++])
    }
    return pages.map(p => ({
      label: p.divider ? 'Title' : p.sign,
      node: (
        <div style={PAGE_VARS}>
          {p.divider
            ? <DividerPage info={BOOK_INFO} {...p.divider} colour={KAART_PALETTE[0]} titleAr={p.lesson.titleAr} filename={p.filename} />
            : <LessonPage info={BOOK_INFO} lesson={p.lesson} pageNo={p.pageNo} pageLabel={p.label} talkNo={talkNo} exNo={exNo} filename={p.filename} qr={p.qr ?? kaartUrl(p.unit)} toneOf={kaartTone} stackCards spread workbook />}
        </div>
      ),
    }))
  }, [pagesJson, talkNos, exNos])
  const known = useMemo(() => sentenceMap([
    ...c.words.map(w => w.en), ...c.exchanges.flatMap(e => [e.q, e.a]), ...c.sentences.map(s => s.en),
    ...c.talks.flatMap(t => t.lines.map(l => l.text)), ...c.readings.flatMap(r => r.body.flatMap(sentences)),
  ]), [c])
  const openBook = () => { stop(); setBook(true); window.history.replaceState(window.history.state, '', '#book'); try { localStorage.setItem('lakart.mode', 'book') } catch {} }
  const closeBook = () => {
    stop(); setBook(false)
    window.history.replaceState(window.history.state, '', `#${sec}`)
    try { localStorage.setItem('lakart.mode', 'app') } catch {}
  }
  const [, icon, en, ar] = tabs[at]

  return (
    <>
      {book && <PagedBook badge={u.label.toUpperCase()} pages={bookPages} known={known} start={0} onExit={closeBook}
        prev={prev && { href: `/lakart/${prev.slug}#book`, label: prev.label }} next={next && { href: `/lakart/${next.slug}#book`, label: next.label }} />}
      <div className="min-h-screen" style={{ background: L.paper, color: V.ink, fontFamily: EN, zoom }}>
        <header hidden={fs.on} className="sticky top-0 z-30 shadow-[0_2px_16px_rgba(0,0,0,0.18)]" style={{ background: L.blue }}>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:flex-nowrap px-3 py-2.5 sm:px-5" dir="ltr">
            <Link href="/lakart" className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-bold text-white/90 hover:bg-white/10"><ChevronLeft size={16} /> Units</Link>
            <span className="shrink-0 rounded-lg px-2 py-1 text-[12px] font-extrabold" style={{ background: V.saff, color: V.navy }}>{u.label.toUpperCase()}</span>
            <span className="order-last w-full min-w-0 truncate text-[15px] font-extrabold text-white sm:order-none sm:w-auto sm:flex-1 sm:text-[16px]">{u.icon} {u.titleEn}</span>
            <span className="flex-1 sm:hidden" />
            <button onClick={() => setSlow(!slow)} title="Slow audio" className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-extrabold"
              style={slow ? { background: V.saff, color: V.navy } : { color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}>
              <Gauge size={14} /> <span className="hidden sm:inline">{slow ? 'Slow' : 'Normal'}</span>
            </button>
            <button onClick={openBook} title="Book view: the printed pages" className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-extrabold" style={{ background: '#fff', color: L.blue }}>
              <BookOpen size={14} /> Book
            </button>
            {fs.can && (
              <button onClick={fs.toggle} title={fs.on ? 'Exit full screen' : 'Full screen'} className="hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-extrabold text-white min-[400px]:flex" style={{ border: '1px solid rgba(255,255,255,0.35)' }}>
                {fs.on ? <Minimize size={15} /> : <Maximize size={15} />}<span className="hidden md:inline">{fs.on ? 'Exit' : 'Full screen'}</span>
              </button>
            )}
          </div>
          <div ref={strip} className="no-scrollbar mx-auto flex max-w-5xl gap-1.5 overflow-x-auto px-3 pb-2.5 sm:px-5" dir="ltr">
            {tabs.map(([k, ic, label], i) => {
              const on = k === sec, was = seen.includes(k)
              return (
                <button key={k} data-sec={k} onClick={() => go(k)} className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-extrabold transition"
                  style={on ? { background: V.saff, color: V.navy } : { background: 'rgba(255,255,255,0.12)', color: was ? '#fff' : 'rgba(255,255,255,0.7)' }}>
                  {was && !on ? <Check size={13} strokeWidth={3} color={V.saff} /> : <Ico name={ic} size={14} />}
                  <span>{i + 1} · {label}</span>
                </button>
              )
            })}
          </div>
        </header>

        <div hidden={fs.on} style={{ background: `linear-gradient(90deg, ${L.blueD}, ${L.blue})` }}>
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-4 sm:px-6" dir="ltr">
            <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl" style={{ background: V.saff }}><Ico name={icon} size={22} color={V.navy} stroke={2.3} /></span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[10.5px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>{u.label.toUpperCase()} · {at + 1} OF {tabs.length}</div>
              <div className="text-[17px] font-extrabold uppercase leading-tight tracking-[0.02em] text-white sm:text-[26px]">{en}</div>
            </div>
            <Ar as="span" className="shrink-0 text-[20px] font-extrabold sm:text-[24px]" style={{ color: V.saff }}>{ar}</Ar>
          </div>
        </div>

        <main className={`mx-auto max-w-5xl px-3 sm:px-6 ${fs.on ? 'pb-24 pt-6' : 'pb-28 pt-5'}`}>
          {sample && !fs.on && <Ar className="mb-4 rounded-xl px-4 py-2.5 text-[13.5px] font-bold" style={{ background: V.saffS, color: V.saffD }}>هذا الدرس عيّنة مجانية. ادخل رمزك في الصفحة الرئيسية لتفتح الكتاب كاملًا.</Ar>}
          {/^b\d+$/.test(sec) && c.sections[+sec.slice(1)] && <BoardSection s={c.sections[+sec.slice(1)]} />}
          {sec === 'words' && <Words c={c} vocab={null} />}
          {sec === 'extras' && vocab && <Words c={{ ...c, words: [] }} vocab={vocab} />}
          {sec === 'expressions' && <Expressions c={c} />}
          {sec === 'talk' && <div className="space-y-6">{c.talks.map((t, i) => <TalkCard key={i} talk={t} no={i + 1} />)}</div>}
          {sec === 'reading' && <Reading c={c} />}
          {sec === 'practice' && <Practice sets={c.practice} done={progress.done.includes(u.n)} onFinish={() => markDone(u.n)} icon={u.icon} />}
          {sec === 'games' && <GamesPanel id={u.n} best={progress.best} onScore={(k, v) => setBest(`${u.n}:${k}`, v)} cueLabel="THEY ASK" replyLabel="YOU ANSWER" pairs={pairs} words={words} />}
        </main>

        <nav hidden={fs.on} className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 backdrop-blur" style={{ borderColor: V.line, zoom }}>
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6" dir="ltr">
            {at > 0
              ? <button onClick={() => go(tabs[at - 1][0])} className="flex min-w-0 items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-extrabold" style={{ color: L.blue }}><ArrowLeft size={16} /> <span className="truncate">{tabs[at - 1][2]}</span></button>
              : prev ? <Link href={`/lakart/${prev.slug}`} className="flex min-w-0 items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-extrabold" style={{ color: V.grey }}><ArrowLeft size={16} /> <span className="truncate">{prev.label}</span></Link> : <span />}
            <span className="hidden items-center gap-1 sm:flex">{tabs.map(([k], i) => <span key={k} className="h-[7px] rounded-full transition-all" style={{ width: i === at ? 22 : 7, background: i === at ? L.blue : seen.includes(k) ? V.navy : V.line }} />)}</span>
            {at < tabs.length - 1
              ? <button onClick={() => go(tabs[at + 1][0])} className="flex min-w-0 items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-extrabold text-white" style={{ background: L.blue }}><span className="truncate">{tabs[at + 1][2]}</span> <ArrowRight size={16} /></button>
              : next ? <Link href={`/lakart/${next.slug}`} className="flex min-w-0 items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-extrabold" style={{ background: V.saff, color: V.navy }}><span className="truncate">Next · {next.label}</span> <ArrowRight size={16} /></Link> : <Link href="/lakart" className="rounded-xl px-4 py-2 text-[13px] font-extrabold text-white" style={{ background: L.blue }}>Units</Link>}
          </div>
        </nav>
      </div>
      {fs.on && <Studio zoom={uz} setZoom={setUz} onExit={fs.toggle}
        onPrev={at > 0 ? () => go(tabs[at - 1][0]) : null} onNext={at < tabs.length - 1 ? () => go(tabs[at + 1][0]) : null}
        prevLabel={at > 0 ? tabs[at - 1][2] : undefined} nextLabel={at < tabs.length - 1 ? tabs[at + 1][2] : undefined} />}
    </>
  )
}

/* ── 1. Vocabulary ──────────────────────────────────────────────────── */

/** The book's own drawing for a word (public/books/lakaart/pictures), or '' when it has none (the emoji stays). */
const wordPic = (en: string) => {
  // the same key the printed book uses: accents dropped (café → cafe), "e — egg" is the egg, "write → writing" is write
  const head = en.normalize('NFD').replace(/[̀-ͯ]/g, '').split('—').pop()!.split('→')[0]
  const k = head.toLowerCase().trim().replace(/^(a|an) /, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return BOOK_PICTURES.has(k) ? `/books/lakaart/pictures/${k}.webp` : ''
}

function Words({ c, vocab }: { c: UnitContent; vocab: KUnitVocab | null }) {
  const [mode, setMode] = useState<'list' | 'cards'>('list')
  const deck: FlashCard[] = [
    ...c.words.map(w => ({ en: w.en, ar: w.ar, kind: 'Word', img: wordPic(w.en) || undefined })),
    ...(vocab?.groups.flatMap(g => g.words.map(w => ({ en: w.en, ar: w.ar, kind: g.en, img: w.pic }))) ?? []),
  ]
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        <Pill on={mode === 'list'} onClick={() => setMode('list')}><Ico name="LayoutGrid" size={14} /> All words</Pill>
        <Pill on={mode === 'cards'} onClick={() => setMode('cards')}><Ico name="Layers" size={14} /> Flashcards · {deck.length}</Pill>
        <Ar as="span" className="ml-auto text-[12.5px] font-semibold" style={{ color: V.grey }}>اضغط أي كلمة لتسمعها</Ar>
      </div>
      {mode === 'cards' ? <Flashcards deck={deck} /> : c.words.length > 0 && (
        <Card>
          <Head icon="BookA" en="Vocabulary" ar="المفردات" color={L.blue} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" dir="ltr">
            {c.words.map(w => (
              <div key={w.en} className="flex flex-col items-center rounded-2xl p-3 text-center" style={{ border: `1px solid ${V.line}` }}>
                {wordPic(w.en) ? <img src={wordPic(w.en)} alt="" loading="lazy" className="mb-1.5 aspect-square w-full max-w-[120px] object-cover" style={{ border: `2px solid ${V.navy}` }} />
                  : w.icon && <span className="mb-1 text-[34px] leading-none">{w.icon}</span>}
                <Say text={w.en} className="text-[15px] font-extrabold" style={{ color: L.blue }} />
                <Ar className="text-[13px] font-bold" style={{ color: V.grey }}>{w.ar}</Ar>
              </div>
            ))}
          </div>
        </Card>
      )}
      {mode === 'list' && vocab?.groups.map((g, gi) => g.words.length > 0 && (
        <Card key={g.en}>
          <Head icon={gi === vocab.groups.length - 1 ? 'Sparkles' : 'BookA'} en={g.en} ar={g.ar} color={L.blue} />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4" dir="ltr">
            {g.words.map(w => (
              <div key={w.en} className="text-center">
                {w.pic ? <img src={w.pic} alt="" loading="lazy" className="aspect-square w-full object-cover" style={{ border: `2px solid ${V.navy}` }} /> : <div className="aspect-square w-full" style={{ background: V.line }} />}
                <Say text={w.en} icon={false} className="mt-1.5 text-[13px] font-extrabold" />
                <Ar className="text-[11.5px] font-semibold" style={{ color: V.grey }}>{w.ar}</Ar>
                {w.ex && <Say text={w.ex} icon={false} className="mt-1 text-[11.5px] italic" style={{ color: V.grey }} />}
              </div>
            ))}
          </div>
        </Card>
      ))}
      {mode === 'list' && vocab && (
        <>
          <Card>
            <Head icon="MessageCircle" en="Useful sentences" ar="جمل مفيدة" color={L.blue} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" dir="ltr">
              {vocab.sentences.map(s => (
                <div key={s.en} className="flex items-center gap-3 p-2" style={{ border: `1px solid ${V.line}` }}>
                  {s.pic && <img src={s.pic} alt="" loading="lazy" className="h-16 w-20 shrink-0 object-cover" />}
                  <div><Say text={s.en} className="text-[14px] font-bold" /><Ar className="text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{s.ar}</Ar></div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <Head icon="HelpCircle" en="Questions and answers" ar="أسئلة وأجوبة" color={L.blue} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" dir="ltr">
              {vocab.qa.map(c2 => (
                <div key={c2.q} className="p-2.5" style={{ border: `1px solid ${V.line}` }}>
                  <Say text={c2.q} className="text-[14px] font-extrabold" style={{ color: L.blue }} />
                  <Ar className="text-left text-[12px] font-semibold" style={{ color: V.grey }}>{c2.qAr}</Ar>
                  <Say text={c2.a} className="mt-1.5 text-[14px] font-bold" />
                  <Ar className="text-left text-[12px] font-semibold" style={{ color: V.grey }}>{c2.aAr}</Ar>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <Head icon="AlertTriangle" en="Say it right" ar="قلها صحيحة" color={L.blue} />
            <div className="space-y-2" dir="ltr">
              {vocab.mistakes.map(([wrong, right, why]) => (
                <div key={wrong} className="grid grid-cols-1 gap-1 p-2.5 sm:grid-cols-3" style={{ border: `1px solid ${V.line}` }}>
                  <div className="text-[13.5px] font-bold text-[#A3262A] line-through">✗ {wrong}</div>
                  <Say text={right} className="text-[13.5px] font-extrabold" />
                  <Ar className="text-left text-[12px] font-semibold" style={{ color: V.grey }}>{why}</Ar>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

/* ── The book's own sections: every word, sentence and exchange on its own card, in the book's order ── */

function BoardSection({ s }: { s: BookSection }) {
  return (
    <div className="space-y-4">
      {s.words.length === 0 && s.lines.length === 0 && s.exchanges.length === 0 && s.talks.length === 0 && s.readings.length === 0 && <Head icon="BookA" en={s.title} ar={s.ar || 'من الكتاب'} color={L.blue} />}
      {s.words.length > 0 && (
        <Card>
          <Head icon="BookA" en={s.title} ar={s.ar || 'من الكتاب'} color={L.blue} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" dir="ltr">
            {s.words.map(w => (
              <div key={w.en} className="flex flex-col items-center rounded-2xl p-4 text-center" style={{ border: `1px solid ${V.line}` }}>
                {wordPic(w.en) ? <img src={wordPic(w.en)} alt="" loading="lazy" className="mb-2 aspect-square w-full max-w-[150px] object-cover" style={{ border: `2px solid ${V.navy}` }} />
                  : w.icon && <span className="mb-1.5 text-[44px] leading-none">{w.icon}</span>}
                <Say text={w.en} className="text-[19px] font-extrabold" style={{ color: L.blue }} />
                <Ar className="text-[15px] font-bold" style={{ color: V.grey }}>{w.ar}</Ar>
              </div>
            ))}
          </div>
        </Card>
      )}
      {s.lines.length > 0 && (
        <Card>
          <Head icon="MessageCircle" en={s.words.length ? 'Sentences' : s.title} ar={s.words.length ? 'جمل' : s.ar || 'من الكتاب'} color={L.blue} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" dir="ltr">
            {s.lines.map(l => (
              <div key={l.en} className="rounded-2xl p-3.5" style={{ border: `1px solid ${V.line}` }}>
                <Say text={l.en} className="text-[17px] font-extrabold" style={{ color: L.blue }} />
                {l.ar && <Ar className="text-left text-[13.5px] font-semibold" style={{ color: V.grey }}>{l.ar}</Ar>}
              </div>
            ))}
          </div>
        </Card>
      )}
      {s.exchanges.length > 0 && (
        <Card>
          <Head icon="HelpCircle" en={s.words.length || s.lines.length ? 'Questions and answers' : s.title} ar={s.words.length || s.lines.length ? 'أسئلة وأجوبة' : s.ar || 'من الكتاب'} color={L.blue} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" dir="ltr">
            {s.exchanges.map(e => (
              <div key={e.q + e.a} className="rounded-2xl p-3.5" style={{ border: `1px solid ${V.line}` }}>
                <Say text={e.q} className="text-[17px] font-extrabold" style={{ color: L.blue }} />
                {e.qAr && <Ar className="text-left text-[13px] font-semibold" style={{ color: V.grey }}>{e.qAr}</Ar>}
                <Say text={e.a} className="mt-2 text-[17px] font-bold" />
                {e.aAr && <Ar className="text-left text-[13px] font-semibold" style={{ color: V.grey }}>{e.aAr}</Ar>}
              </div>
            ))}
          </div>
        </Card>
      )}
      {s.notes.map((n, i) => <Ar key={i} className="rounded-xl px-4 py-3 text-[14.5px] font-bold" style={{ background: V.saffS, color: V.saffD }}>{n}</Ar>)}
      {s.talks.map((t, i) => <TalkCard key={i} talk={t} no={i + 1} />)}
      {s.readings.map((r, i) => (
        <Card key={i}>
          <Head icon="BookOpenText" en={r.title || s.title} ar="القراءة" color={L.blue} />
          <div className="space-y-3" dir="ltr">
            {r.body.flatMap(sentences).map((x, j) => <div key={j} className="rounded-2xl p-3.5" style={{ border: `1px solid ${V.line}` }}><Say text={x} className="text-[18px] font-bold" /></div>)}
          </div>
        </Card>
      ))}
    </div>
  )
}

/* ── 2. Expressions: they ask, you answer; then the lesson's sentences ── */

function Expressions({ c }: { c: UnitContent }) {
  const [practice, setPractice] = useState(false)
  const [shown, setShown] = useState<number[]>([])
  return (
    <div className="space-y-4">
      {c.exchanges.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-2 rounded-2xl p-3" dir="ltr" style={{ background: practice ? L.blueS : '#fff', border: `1.5px solid ${practice ? L.blue : V.line}` }}>
            <button onClick={() => { setPractice(p => !p); setShown([]) }} className="flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-extrabold text-white" style={{ background: practice ? L.blue : V.navy }}>
              {practice ? <EyeOff size={16} /> : <Eye size={16} />} Practice mode: {practice ? 'ON' : 'OFF'}
            </button>
            <Ar as="span" className="text-[13px] font-semibold" style={{ color: V.grey }}>{practice ? 'الأجوبة مخفية: أجب بصوت عالٍ، ثم اكشف الجواب لتتأكد.' : 'اقرأ السؤال وجوابه بصوت مرتفع، ثم شغّل وضع التدريب وأجب وحدك.'}</Ar>
          </div>
          <div className="space-y-3">
            {c.exchanges.map((e, i) => {
              const hide = practice && !shown.includes(i)
              return (
                <div key={i} className="grid gap-2 md:grid-cols-[1fr_28px_1fr] md:items-stretch" dir="ltr">
                  <div className="rounded-2xl rounded-tl-md p-3" style={{ background: V.navyS, borderLeft: `4px solid ${V.navy}` }}>
                    <div className="mb-1 text-[10px] font-extrabold tracking-[0.14em]" style={{ color: V.navy }}>THEY ASK</div>
                    <Say text={e.q} className="text-[15px] font-bold" />
                    {e.qAr && <Ar className="mt-0.5 text-left text-[13px] font-semibold" style={{ color: V.grey }}>{e.qAr}</Ar>}
                  </div>
                  <span className="hidden items-center justify-center md:flex"><ArrowRight size={18} color={V.grey} /></span>
                  <div className="rounded-2xl rounded-tr-md p-3" style={{ background: L.blueS, borderRight: `4px solid ${L.blue}` }}>
                    <div className="mb-1 text-[10px] font-extrabold tracking-[0.14em]" style={{ color: L.blue }}>YOU ANSWER</div>
                    {hide ? (
                      <button onClick={() => setShown(s => [...s, i])} className="flex w-full items-center gap-2 rounded-xl border-2 border-dashed px-3 py-2 text-[13px] font-bold" style={{ borderColor: L.blue, color: L.blue }}>
                        <Eye size={15} /> Your turn: say it, then tap to check
                      </button>
                    ) : <Say text={e.a} className="text-[15px] font-bold" />}
                    {e.aAr && <Ar className="mt-0.5 text-left text-[13px] font-semibold" style={{ color: V.grey }}>{e.aAr}</Ar>}
                    {practice && !hide && <MicCheck model={e.a} />}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
      {c.sentences.length > 0 && (
        <Card>
          <Head icon="MessageCircle" en="Sentences" ar="جمل الدرس" color={V.saffD} />
          <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2" dir="ltr">
            {c.sentences.map(s => (
              <div key={s.en} className="flex items-center gap-3 border-b pb-2" style={{ borderColor: V.line }}>
                {autoPic(s.en) && <img src={`/books/lakaart/pictures/${autoPic(s.en)}.webp`} alt="" loading="lazy" className="h-[58px] w-[58px] shrink-0 object-cover" style={{ border: `2px solid ${V.navy}` }} />}
                <div className="min-w-0">
                  <Say text={s.en} className="text-[14.5px] font-bold" />
                  {s.ar && <Ar className="text-left text-[13px] font-semibold" style={{ color: V.grey }}>{s.ar}</Ar>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

/* ── 3. Conversation: play it, or keep a role for yourself ──────────── */

function TalkCard({ talk, no }: { talk: Talk; no: number }) {
  const { play, stop, playing } = useAudio()
  const cast = useMemo(() => [...new Set(talk.lines.map(l => l.who).filter(Boolean))], [talk])
  const scene = useMemo(() => talkPicture(talk.lines.map(l => (l.who ? `${l.who}: ${l.text}` : l.text))), [talk])
  const [me, setMe] = useState<string | null>(null)
  const [revealed, setRevealed] = useState<number[]>([])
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
      const l = talk.lines[i]
      if (me && l.who === me) { setCue(i); await new Promise(r => setTimeout(r, 1600 + l.text.length * 70)); setCue(null) }
      else await play(l.text)
      await new Promise(r => setTimeout(r, 300))
    }
    if (runId.current === id) setRunning(false)
  }

  return (
    <Card>
      <Head icon="MessagesSquare" en={`${no} · ${talk.title}`} ar="المحادثة" color={L.blue} />
      {scene && <img src={`/books/lakaart/talks/${scene}.webp`} alt="" className="mb-4 block w-full" style={{ aspectRatio: '3 / 1', objectFit: 'cover', border: `2px solid ${V.navy}` }} />}
      <div className="mb-4 flex flex-wrap items-center gap-2" dir="ltr">
        <Btn tone={running ? 'red' : 'navy'} onClick={run}>{running ? <><Pause size={16} /> Stop</> : <><Play size={16} /> {me ? `Act it out as ${me}` : 'Play'}</>}</Btn>
        {cast.length > 1 && <span className="ml-1 flex items-center gap-1 text-[12px] font-bold" style={{ color: V.grey }}><Mic size={13} /> My role:</span>}
        {cast.length > 1 && cast.map(who => <Pill key={who} on={me === who} onClick={() => { setMe(me === who ? null : who); setRevealed([]) }}>{who}</Pill>)}
      </div>
      <div className="space-y-2.5">
        {talk.lines.map((l, i) => {
          const other = cast.indexOf(l.who) % 2 === 1
          const mine = me === l.who
          const hide = mine && !revealed.includes(i)
          return (
            <div key={i} className={`flex ${other ? 'justify-end' : 'justify-start'}`} dir="ltr">
              <div className="max-w-[88%] rounded-2xl p-3 transition sm:max-w-[72%]" style={{ background: other ? L.blueS : V.navyS, outline: cue === i || playing === l.text ? `3px solid ${V.saff}` : 'none' }}>
                {l.who && <div className="mb-0.5 text-[10.5px] font-extrabold tracking-[0.1em]" style={{ color: other ? L.blue : V.navy }}>{l.who.toUpperCase()}</div>}
                {hide ? (
                  <>
                    <button onClick={() => setRevealed(r => [...r, i])} className="flex items-center gap-2 text-[13px] font-bold" style={{ color: L.blue }}><Eye size={15} /> {cue === i ? 'Your turn: speak!' : 'Say your line, then tap to check'}</button>
                    <MicCheck model={l.text} />
                  </>
                ) : <Say text={l.text} className="text-[15px] font-bold" />}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

/* ── 4. Reading ─────────────────────────────────────────────────────── */

/** A text, a paragraph to a line; a recorded paragraph plays whole, otherwise sentence by sentence. */
function Passage({ body }: { body: string[] }) {
  const { play } = useAudio()
  return (
    <div className="space-y-3" dir="ltr">
      {body.map((p, i) => (
        <p key={i} className="text-[16px] font-semibold leading-[2]">
          {sentences(p).map(s => <button key={s} onClick={() => play(s)} className="mr-1 rounded text-left hover:bg-[#FFF5D6]">{s}</button>)}
        </p>
      ))}
    </div>
  )
}

const readingPic = (r: { body: string[] }) => readingPicture(r.body.join(String.fromCharCode(10)))

function Reading({ c }: { c: UnitContent }) {
  return (
    <div className="space-y-4">
      <Ar className="text-[13px] font-semibold" style={{ color: V.grey }}>اقرأ أولًا وحدك، ثم اضغط أي جملة لتسمعها.</Ar>
      {c.readings.map((r, i) => (
        <Card key={i}>
          <Head icon="BookOpenText" en={r.title} ar="القراءة" color={L.blue} />
          {readingPic(r) && <img src={`/books/lakaart/readings/${readingPic(r)}.webp`} alt="" loading="lazy" className="mb-4 block aspect-[3/1] w-full object-cover" style={{ border: `2px solid ${V.navy}` }} />}
          <Passage body={r.body} />
        </Card>
      ))}
    </div>
  )
}

/* ── 5. Exercises: answer first, then see ───────────────────────────── */

function Question({ item, no }: { item: Exercise['items'][number]; no: number }) {
  const [typed, setTyped] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const right = item.options ? picked === item.a : same(typed, item.a) && !ARABIC.test(item.a)
  const done = item.options ? picked !== null : checked
  return (
    <div className="rounded-2xl border-2 p-3" style={{ borderColor: done ? (right ? V.green : V.saff) : V.line }}>
      <div className="flex items-start gap-2" dir={isArabic(item.q) ? 'rtl' : 'ltr'}>
        <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold" style={{ background: L.blueS, color: L.blue }}>{no}</span>
        {isArabic(item.q) ? <Ar className="flex-1 text-[15px] font-bold">{item.q}</Ar> : <div className="flex-1 text-[15px] font-bold" dir="ltr">{item.q}</div>}
      </div>
      {item.options ? (
        <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
          {item.options.map(o => (
            <button key={o} disabled={picked !== null} onClick={() => setPicked(o)} className="rounded-xl border-2 px-3 py-1.5 text-[14px] font-bold"
              style={picked === null ? { borderColor: V.line } : o === item.a ? { borderColor: V.green, background: V.greenS } : o === picked ? { borderColor: V.red, background: V.redS } : { borderColor: V.line, opacity: 0.5 }}>{o}</button>
          ))}
        </div>
      ) : (
        <>
          <form className="mt-2 flex gap-2" dir="ltr" onSubmit={e => { e.preventDefault(); if (typed.trim()) setChecked(true) }}>
            <input value={typed} onChange={e => { setTyped(e.target.value); setChecked(false) }} dir="auto" aria-label={`Answer ${no}`} placeholder="Write your answer" autoComplete="off" spellCheck={false}
              className="min-w-0 flex-1 rounded-xl border-2 px-3 py-2 text-[14.5px] font-bold outline-none focus:border-[#0E1240]" style={{ borderColor: V.line }} />
            <button type="submit" disabled={!typed.trim()} className="rounded-xl px-4 text-[13px] font-extrabold text-white disabled:opacity-40" style={{ background: L.blue }}>Check</button>
          </form>
          {checked && (right
            ? <div className="mt-2 flex items-center gap-1.5 text-[13px] font-extrabold" style={{ color: V.green }}><Check size={15} strokeWidth={3} /> Correct!</div>
            : <div className="mt-2 rounded-xl px-3 py-2" dir="ltr" style={{ background: V.saffS }}>
                <div className="text-[10.5px] font-extrabold tracking-[0.1em]" style={{ color: V.saffD }}>COMPARE WITH THE MODEL ANSWER · قارن</div>
                <div className="text-[14.5px] font-bold" dir="auto">{item.a}</div>
              </div>)}
        </>
      )}
      {item.options && picked !== null && picked !== item.a && <div className="mt-1.5 flex items-center gap-1 text-[12.5px] font-bold" dir="ltr" style={{ color: V.red }}><X size={14} /> The answer is: {item.a}</div>}
    </div>
  )
}

function ExerciseBox({ no, block: b }: { no: number; block: Exercise }) {
  return (
    <Card>
      <Head icon="PenLine" en={`Exercise ${no}`} ar="تمرين" color={L.blue} />
      <div className="mb-2 text-[15px] font-extrabold" dir="auto">{b.title}</div>
      {b.instr && <Ar className="mb-3 rounded-xl px-3 py-2 text-[13.5px] font-bold" style={{ background: V.navyS }}>{b.instr}</Ar>}
      {b.help && (
        <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-3" dir="ltr">
          {b.help.map(([en, ar]) => (
            <div key={en} className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-bold" style={{ background: V.saffS }}>
              <bdi>{en}</bdi><Ar as="span">{ar}</Ar>
            </div>
          ))}
        </div>
      )}
      {b.bank && (
        <div className="mb-3 flex flex-wrap gap-2" dir="ltr">
          {b.bank.map((w, k) => <span key={k} className="rounded-lg px-2.5 py-1 text-[13.5px] font-bold" style={{ background: L.blueS }}>{b.lettered && `${'abcdefghijkl'[k]}) `}{w}</span>)}
        </div>
      )}
      <div className="grid gap-2.5">{b.items.map((it, i) => <Question key={i} item={it} no={i + 1} />)}</div>
    </Card>
  )
}

function Practice({ sets, done, onFinish, icon }: { sets: PracticeSet[]; done: boolean; onFinish: () => void; icon: string }) {
  return (
    <div className="space-y-4">
      <Ar className="text-[13px] font-semibold" style={{ color: V.grey }}>اكتب جوابك أولًا، ثم صحّح. في الأسئلة المفتوحة قد يصحّ جواب غير النموذج.</Ar>
      {sets.map((s, i) => (
        <div key={i} className="space-y-4">
          {s.from !== 'Practice' && <h3 className="pt-2 text-[17px] font-extrabold" dir="ltr" style={{ color: L.blue }}>{s.from}</h3>}
          {s.passage && (
            <Card>
              <Head icon="BookOpenText" en={s.passage.title} ar="اقرأ" color={V.saffD} />
              <Passage body={s.passage.body} />
            </Card>
          )}
          {s.exercises.map(e => <ExerciseBox key={e.no} no={e.no} block={e.block} />)}
          {s.about.length > 0 && (
            <Card>
              <Head icon="User" en="About you" ar="عنك" color={V.saffD} />
              <div className="space-y-3" dir="ltr">
                {s.about.map(q => (
                  <label key={q} className="block">
                    <span className="text-[14.5px] font-bold">{q}</span>
                    <input dir="auto" className="mt-1 w-full border-b-2 border-dashed bg-transparent py-1 text-[14.5px] font-semibold outline-none" style={{ borderColor: V.line }} />
                  </label>
                ))}
              </div>
            </Card>
          )}
        </div>
      ))}
      <button onClick={onFinish} disabled={done} className="flex w-full items-center justify-center gap-3 rounded-2xl p-4 text-[16px] font-extrabold transition active:scale-[0.99]"
        style={done ? { background: V.saffS, color: V.saffD } : { background: V.saff, color: V.navy }}>
        <span className="text-[30px] leading-none">{icon}</span>
        {done ? 'Sticker in your album!' : 'Stick the sticker'} <Ar as="span">{done ? 'الملصق في ألبومك' : 'ألصق الملصق'}</Ar>
      </button>
    </div>
  )
}
