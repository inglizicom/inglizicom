'use client'

import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, createContext, useContext } from 'react'
import {
  Atom, BookOpen, Calculator, Compass, FlaskConical, Globe, GraduationCap, Lightbulb, Microscope, Music, NotebookPen,
  Palette, Paperclip, Pencil, Phone, QrCode, Ruler, Scissors, type LucideIcon,
  MessageCircle,
} from 'lucide-react'
import { BareSheet, THEMES } from '../games/_shared'
import type { Block, FamilyPeople, FlagId, Lesson } from '@/data/level1-book'
import { QrLink } from '@/components/QrLink'
import { MessagesSquare, Mic, BookText, Plus, PenLine, Type, Search, Target, LayoutGrid, KeyRound, CheckCheck } from 'lucide-react'
import { BOOK_PICTURES } from '@/data/book-pictures'
import { AmPm, ClockGuide, ConjTable, DemoGuide, FrequencyGuide, WeekGuide } from './_guides'

/**
 * The look of «الإنجليزية من الصفر (الدارجة)», a book meant to be sold.
 *
 * Open layouts rather than boxes: words, questions and readings run the full
 * width of the page, with colour and type doing the separating. Each section
 * of a lesson takes its own colour (the palette, in turn) and opens with a
 * heading in Baloo Bhaijaan 2 — a different face from the Mali body text —
 * so the sections read apart at a glance. Tips are pale-yellow notes, not
 * dark bars. Every page carries a slot for a QR / barcode (uploaded later,
 * one image for all pages). Emoji pictures are in colour, grey in the
 * black-and-white print. Pages are full-bleed A4 sheets (BareSheet), so print
 * and PNG behave like the workbook's.
 */

const FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&family=Mali:wght@500;600;700&family=Baloo+Bhaijaan+2:wght@500;600;700;800&family=Lalezar&family=Poppins:wght@400;500;600;700;800&family=Nunito:wght@500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&display=swap'
/** English: Bricolage Grotesque, the type of the series' covers (LA KAART, PIIRMI, VIIZA ENGLISH). */
export const EN = "'Bricolage Grotesque', 'Baloo Bhaijaan 2', sans-serif"
/* A book can set its own faces with CSS variables on a parent element
 * (--book-ar, --book-head, --book-display, --book-display-weight); without
 * them the Level 1 book's faces apply. */
export const AR = "var(--book-ar, 'Baloo Bhaijaan 2'), 'Tajawal', sans-serif"
/** Section headings and titles: a second face, so sections stand apart from the body. */
export const HEAD = "var(--book-head, 'Baloo Bhaijaan 2'), 'Mali', sans-serif"
export const AR_DISPLAY = "var(--book-display, 'Lalezar'), 'Baloo Bhaijaan 2', sans-serif"
/** Emoji pictures: full colour, or grey in the black-and-white print (--e). */
const EMOJI: CSSProperties = { filter: 'var(--e)' }
/** Cards: a ground, an edge in the section colour and a shadow, when the book sets --card-bg, --card-bw and --card-shadow (the soft tint alone otherwise). */
const CARD: CSSProperties = { background: 'var(--card-bg, var(--s))', border: 'var(--card-bw, 0px) solid var(--card-line, color-mix(in srgb, var(--m) 32%, white))', boxShadow: 'var(--card-shadow, none)' }
/** The English word a card teaches: its colour and size are the book's (--word, --word-size). */
const word = (size: number): CSSProperties => ({ color: 'var(--word, var(--m))', fontSize: `var(--word-size, ${size}px)` })
/** Arabic glosses and notes: near-black (slate-800), so they read as text, not as a faded caption. */
const GREY_TEXT = 'var(--ar-ink, #1F2937)'

/**
 * Colours come from CSS variables: --m a colour (headings, names, rules),
 * --s its soft tint (tiles), --k the dark ink, --tip the note colour, --e the
 * emoji filter. The page sets the lesson's colour; each section re-sets --m
 * and --s to the next colour of PALETTE. `mono` prints everything black.
 * Improved: higher contrast ink, stronger tint for readability.
 */
export const PALETTE = [
  // the series palette of the covers: La Kaart blue, Viiza red, Piirmi green, deep saffron, orange, navy
  { m: '#1E3A8A', s: '#DBEAFE' }, // blue - darker, higher contrast
  { m: '#991B1B', s: '#FEF2F2' }, // red - darker
  { m: '#065F46', s: '#D1FAE5' }, // green - darker
  { m: '#92400E', s: '#FEF3C7' }, // saffron - darker
  { m: '#9A3412', s: '#FFEDD5' }, // orange - darker
  { m: '#0F172A', s: '#E2E8F0' }, // navy - darker
]
const INK = '#0F172A', BRAND = '#1E3A8A'
function vars(mono: boolean, colour: { m: string; s: string }, ink = INK): CSSProperties {
  return (mono
    ? { '--m': '#000', '--s': '#F3F4F6', '--k': '#000', '--tip': '#F3F4F6', '--e': 'grayscale(1) contrast(1.15)', '--hl': '#000', '--key': '#000', '--key-s': '#E5E7EB' }
    : { '--m': colour.m, '--s': colour.s, '--k': ink, '--tip': '#FEF9C3', '--e': 'none', '--hl': colour.m, '--key': colour.m, '--key-s': colour.s }) as unknown as CSSProperties
}
/** A clean sans for books for adults. */
export const SANS = "'Poppins', 'Baloo Bhaijaan 2', sans-serif"
const colourVars = (mono: boolean, c: { m: string; s: string }): CSSProperties => (mono ? {} : { '--m': c.m, '--s': c.s } as CSSProperties)
/** The first palette (blue, rose, teal, violet, orange, green) and the Mali face, for books outside the series (the Bac pack). */
export const CLASSIC_PALETTE = [
  { m: '#2563EB', s: '#EFF5FF' }, { m: '#E11D48', s: '#FFF1F3' }, { m: '#0D9488', s: '#ECFBF8' },
  { m: '#7C3AED', s: '#F4F0FF' }, { m: '#EA580C', s: '#FFF4EC' }, { m: '#16A34A', s: '#EEFBF2' },
]
export const CLASSIC_EN = "'Mali', 'Baloo Bhaijaan 2', sans-serif"
const pick = (pal: { m: string; s: string }[], i: number) => pal[((i % pal.length) + pal.length) % pal.length]
export const lessonColour = (i: number) => pick(PALETTE, i)
const MONO = THEMES.find(t => t.id === 'mono') ?? THEMES[0]
const pad = (n: number) => String(n).padStart(2, '0')

export function useBookFonts() {
  useEffect(() => {
    if (!document.getElementById('kaart-arabic')) {
      const style = document.createElement('style')
      style.id = 'kaart-arabic'; style.textContent = KAART_ARABIC + KAART_CSS
      document.head.appendChild(style)
    }
    if (document.getElementById('level1-fonts')) return
    const link = document.createElement('link')
    link.id = 'level1-fonts'; link.rel = 'stylesheet'; link.crossOrigin = 'anonymous'; link.href = FONTS_HREF
    document.head.appendChild(link)
  }, [])
}

export interface BookInfo {
  title: string; level: string; teacher: string; teacherAr: string; phone: string; website: string
  /** Who this copy is for — the thank-you page and, if `stamp`, every footer. */
  buyer: string; buyerFemale: boolean; stamp: boolean
  /** Black-and-white print instead of colour. */
  mono: boolean
  /** The QR / barcode printed on every page (a data URL), and whether to show its slot. */
  code: string | null; showCode: boolean
  /** Optional brand: the dark ink (header bar, footer, names) and the English face. */
  ink?: string; fontEn?: string
  /** Section colours in turn (the series palette when absent). */
  palette?: { m: string; s: string }[]
  /** The LA KAART books' own identity: the cover's blue, saffron and cream, one face per script. */
  /** Soft headings: beige bands with brown text instead of solid dark blocks (PIIRMI). */
  soft?: boolean
  /** The series' name in the page head (default LA KAART English). */
  seriesName?: string
  series?: 'lakaart'
}

/* ── LA KAART identity ───────────────────────────────────────────────── */

/** The student space's identity (student-space/_style.tsx), which the cover wears too: navy, brick red and saffron on paper. */
/** The colours are variables with LA KAART's as the fallback, so another series (PIIRMI) repaints the same layout by setting --kk-* above the book. The drawing frame stays fixed: the drawings' own paper is baked in. */
const kk = (name: string, fallback: string) => `var(--kk-${name},${fallback})`
export const KAART = { mustard: kk('mustard', '#F2B705'), navy: kk('navy', '#0F1240'), red: kk('red', '#A3262A'), saffron: kk('saffron', '#F2B705'), saffronSoft: kk('soft', '#FDF1CC'), paper: kk('paper', '#F5EEE3'), drawing: '#F5EFE3', line: kk('line', '#E2DACB'), grey: kk('grey', '#4F5373'), beige: kk('beige', '#F5EEE3'), deep: kk('deep', '#A3262A') }
export const KAART_PALETTE = [{ m: KAART.navy, s: KAART.paper }, { m: KAART.red, s: '#F8EDEA' }, { m: KAART.navy, s: KAART.paper }]
export const KAART_LOOK = { series: 'lakaart' as const, ink: KAART.navy, palette: KAART_PALETTE }
/** The student space's shapes, on every page of the book: nearly square corners, a navy rule under each heading. */
const KAART_CSS = `.kaart [class*="rounded"]:not([class*="rounded-full"]){border-radius:3px !important}
.kaart .kh{border-bottom:2px solid ${KAART.navy};padding-bottom:5px}
.kaart .kh-rule{visibility:hidden}
.kaart .kh-title{color:${KAART.navy}}
.kaart .kh-badge{border-radius:3px}`
/**
 * Alexandria prints far larger than Bricolage at one size, so the Arabic
 * under a word outshouted the word. "Kaart Arabic" is the same face scaled
 * down (Arabic letters only), which settles every page at once.
 */
const KAART_ARABIC = `@font-face{font-family:'Kaart Arabic';src:url(https://fonts.gstatic.com/s/alexandria/v6/UMBXrPdDqW66y0Y2usFeaijdA4M5.woff2) format('woff2');font-weight:400 800;font-display:swap;size-adjust:80%;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFC}`
const KAART_FACE = "'Bricolage Grotesque', 'Kaart Arabic', sans-serif"
/** One face for English and one for Arabic through the whole book, and the cards' look. */
const KAART_FONTS = {
  '--book-head': KAART_FACE, '--book-ar': "'Kaart Arabic', 'Alexandria'", '--book-display': "'Alexandria'", '--book-display-weight': 700,
  '--ar-weight': 500, '--card-bg': '#fff', '--card-bw': '1px', '--card-line': KAART.line, '--card-shadow': 'none', '--word-size': '16px',
} as unknown as CSSProperties

/** Which side of the open book a printed page falls on; its spine is on the other edge. */
export const PageSide = createContext<'right' | 'left' | null>(null)
/** The extra room the binding takes, on the spine side only. */
const GUTTER = 28
const gutterVars = (side: 'right' | 'left' | null) => ({ '--gl': side === 'right' ? `${GUTTER}px` : '0px', '--gr': side === 'left' ? `${GUTTER}px` : '0px' }) as unknown as CSSProperties
/** Left and right insets of `px`, plus the binding's share. */
const inset = (px: number): CSSProperties => ({ left: `calc(${px}px + var(--gl, 0px))`, right: `calc(${px}px + var(--gr, 0px))` })

/**
 * The five parts of a guide lesson (Lessons 20 on, data/level1-book-more.ts)
 * keep one colour each through the book, so a student finds "Common Answers"
 * by its colour; the lessons without tones keep a new colour per section.
 */
const PART_COLOUR: Record<string, { m: string; s: string }> = {
  vocab: PALETTE[0], expressions: PALETTE[2], answers: PALETTE[3], conversation: PALETTE[1], reading: PALETTE[5],
}
export const partTone = (first: Block) => (first.t === 'bar' && first.tone ? PART_COLOUR[first.tone] : undefined)
/** The same five parts, in the La Kaart colours. */
const KAART_PART: Record<string, number> = { vocab: 0, expressions: 1, answers: 2, conversation: 0, reading: 2 }
export const kaartTone = (first: Block) => (first.t === 'bar' && first.tone ? KAART_PALETTE[KAART_PART[first.tone]] : undefined)

export const DEFAULT_INFO: BookInfo = {
  title: 'الإنجليزية من الصفر (الدارجة)', level: 'Level 1 - (A0 - A1)', teacher: 'Hamza El Qasraoui', teacherAr: 'حمزة القصراوي',
  phone: '0707902091', website: 'www.inglizi.com', buyer: '', buyerFemale: false, stamp: true, mono: false,
  code: null, showCode: true,
}

const intl = (phone: string) => (phone.startsWith('0') ? `+212${phone.slice(1)}` : phone)

/* ── Text direction helpers ──────────────────────────────────────────── */

/** English with Arabic runs isolated, so mixed lines keep their order. */
export function Mixed({ text }: { text: string }) {
  // A ")" or quote that only closes what the English opened stays outside the Arabic run (it would print mirrored: "((فوق").
  const parts = text.split(/([؀-ۿ][؀-ۿ\s،؟.()\-–/«»"]*)/).filter(Boolean).flatMap(p => {
    if (!/^[؀-ۿ]/.test(p)) return [p]
    const count = (c: string) => p.split(c).length - 1
    const m = p.match(/^(.*?)([)"][\s.)"]*)$/)
    return m && (m[2][0] === ')' ? count(')') > count('(') : count('"') % 2 === 1) ? [m[1], m[2]] : [p]
  })
  return <>{parts.map((p, i) => (/[؀-ۿ]/.test(p) ? <bdi key={i} dir="rtl" className="mx-[0.15em]" style={{ fontFamily: AR }}>{p.trim()}</bdi> : <Fragment key={i}>{p}</Fragment>))}</>
}
/** Arabic text quoting English ("مرافق + There is / are"): each English run isolated. */
function RtlMixed({ text }: { text: string }) {
  const parts = text.split(/([A-Za-z][A-Za-z0-9\s/'’.,?!…–\-+=()✓✗→]*[A-Za-z0-9?.)!…✓✗]|[A-Za-z])/).filter(Boolean)
  return <>{parts.map((p, i) => (/[A-Za-z]/.test(p) ? <bdi key={i} dir="ltr">{p}</bdi> : <Fragment key={i}>{p}</Fragment>))}</>
}
/**
 * English with the words `re` matches (a unit's vocabulary) in bold, in the
 * highlight colour (--hl: the book sets it; black in black-and-white).
 */
function Marked({ text, re, color = 'var(--hl, var(--m))' }: { text: string; re?: RegExp; color?: string }) {
  if (!re) return <Mixed text={text} />
  const out: ReactNode[] = []
  let at = 0
  for (const m of text.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`))) {
    if (m.index! > at) out.push(<Mixed key={`t${at}`} text={text.slice(at, m.index)} />)
    out.push(<b key={`m${m.index}`} className="font-extrabold" style={{ color }}>{m[0]}</b>)
    at = m.index! + m[0].length
  }
  if (at < text.length) out.push(<Mixed key={`t${at}`} text={text.slice(at)} />)
  return <>{out}</>
}
/** Text whose first letter is Arabic reads right to left, whatever it quotes in English. */
const isAr = (s: string) => /^[^A-Za-z؀-ۿ]*[؀-ۿ]/.test(s)
const Txt = ({ s }: { s: string }) => (isAr(s) ? <span dir="rtl" style={{ fontFamily: AR }}><RtlMixed text={s} /></span> : <Mixed text={s} />)
/** "English sentence. - ترجمتها": split, so the Arabic sits on its own line under the English. */
const EN_AR = /^(.*?[A-Za-z0-9?.!'"”)…])\s+-\s+([؀-ۿ].*)$/
function EnAr({ s, size }: { s: string; size: number }) {
  const m = s.match(EN_AR)
  if (!m) return <Mixed text={s} />
  return <><span>{m[1]}</span><Gloss s={m[2]} size={size - 1} /></>
}

/** A question whose "___" become writing blanks. */
function QuestionText({ text, clues }: { text: string; clues?: boolean }) {
  // An Arabic sentence to translate: one right-to-left run, so its ! and ؟ stay at its end.
  if (!text.includes('___') && /^[؀-ۿ]/.test(text)) return <bdi dir="rtl" style={{ fontFamily: AR }}>{text}</bdi>
  const parts = text.split('___')
  const said = (p: string) => (!clues ? <Mixed text={p} /> : p.split(CLUE).map((x, k) => (CLUES[x] && BOOK_PICTURES.has(CLUES[x])
    ? <Drawing key={k} word={CLUES[x]} className="inline-block align-middle w-[40px] h-[35px] mx-0.5" />
    : <Mixed key={k} text={x} />)))
  return <>{parts.map((p, i) => <Fragment key={i}>{i > 0 && <span className="inline-block w-[92px] mx-1 border-b-[1.5px] border-[#64748B] translate-y-[2px]" />}{said(p)}</Fragment>)}</>
}

/** An Arabic gloss under an English word, aligned with it. */
/**
 * Arabic reads smaller than Latin at the same size. A book can set --ar-up
 * (e.g. 1px) on a parent to print every Arabic gloss that much larger; the
 * denser books leave it unset and keep their layout.
 */
export const Gloss = ({ s, size = 12.5, className = '' }: { s: string; size?: number; className?: string }) => (
  <div dir="rtl" className={`text-left leading-snug ${className}`} style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, fontSize: `calc(${size}px + var(--ar-up, 0px))`, color: GREY_TEXT }}><RtlMixed text={s} /></div>
)

/* ── Page frame ──────────────────────────────────────────────────────── */

export function Frame({ info, label, filename, colour = { m: BRAND, s: '#EEF1FB' }, children }: {
  info: BookInfo; label: string; filename: string; colour?: { m: string; s: string }; children: ReactNode
}) {
  useBookFonts()
  const side = useContext(PageSide)
  const kaart = info.series === 'lakaart'
  const tone = kaart && colour.m === BRAND ? KAART_PALETTE[0] : colour
  return (
    <BareSheet theme={MONO} label={label} filename={filename}>
      {/* crm-raw: the CRM repaints black as navy (tailwind.config.js); the book sets its own colours. */}
      <div className={`crm-raw absolute inset-0 bg-white text-[var(--k)] overflow-hidden ${kaart ? 'kaart' : ''}`} style={{ fontFamily: info.fontEn ?? EN, ...vars(info.mono, tone, info.ink), ...(kaart ? KAART_FONTS : {}), ...gutterVars(side), ...(kaart && !info.mono ? { '--tip': KAART.saffronSoft, '--ar-ink': KAART.grey, '--word': KAART.navy } : {}), ['--en' as string]: info.fontEn ?? EN }}>{children}</div>
    </BareSheet>
  )
}

/** The QR / barcode: the lesson's audio (`url`, a real QR code), the uploaded image, or a dashed slot keeping its place. */
export function CodeSlot({ info, size, url }: { info: BookInfo; size: number; url?: string }) {
  if (url) return <span className="shrink-0 rounded-md bg-white p-[2px]"><QrLink url={url} size={size - 12} color="#111111" label={url.includes('/lakart') || url.includes('/piirmi') ? 'Open' : 'Listen'} /></span>
  if (!info.showCode) return null
  if (info.code) return <img src={info.code} alt="code" className="shrink-0 bg-white rounded-md" style={{ width: size, height: size, objectFit: 'contain' }} />
  return (
    <div className="shrink-0 rounded-lg border-2 border-dashed border-[var(--m)] bg-white text-[var(--m)] flex flex-col items-center justify-center opacity-70" style={{ width: size, height: size }}>
      <QrCode size={size * 0.46} strokeWidth={1.6} />
      <span className="text-[8px] font-extrabold tracking-wider" style={{ fontFamily: HEAD }}>QR / CODE</span>
    </div>
  )
}

/**
 * La Kaart's page head: a saffron band, the one coloured thing at the top of
 * a page, so it never reads as a section title. A navy block says which unit
 * this is, then the book's name and level, and a code to scan: the lesson's
 * audio where it is recorded, otherwise the unit in the interactive book.
 */
function KaartHeader({ info, n, tag, qr }: { info: BookInfo; n: number; tag?: string; qr?: string }) {
  const label = tag ?? `Lesson ${pad(n)}`
  const [, word, number] = label.match(/^(.*?)\s+(\d+)$/) ?? label.match(/^(\S+)\s+(.+)$/) ?? ['', label, '']
  const big = /^\d+$/.test(number)
  const on = info.mono ? { band: '#E5E7EB', ground: '#000', word: '#fff', ink: '#000', red: '#000' } : info.soft ? { band: KAART.navy, ground: KAART.mustard, word: KAART.navy, ink: '#fff', red: KAART.mustard } : { band: KAART.saffron, ground: KAART.navy, word: KAART.saffron, ink: KAART.navy, red: KAART.red }
  return (
    <div className="absolute top-[8px] h-[66px] flex items-stretch gap-3 overflow-hidden" style={{ ...inset(24), background: on.band, color: on.ink, borderBottom: `3px solid ${on.red}` }} dir="ltr">
      <div className="w-[88px] shrink-0 flex flex-col items-center justify-center text-white leading-none" style={{ background: on.ground, fontFamily: HEAD, color: info.soft ? KAART.navy : undefined }}>
        <span className={`${big || !number ? 'text-[10.5px] tracking-[0.18em]' : 'text-[12px] tracking-[0.1em]'} font-extrabold uppercase text-center`} style={{ color: on.word }}>{word}</span>
        {number && <span className={`${big ? 'text-[26px]' : 'text-[13px] uppercase tracking-[0.06em]'} mt-[3px] font-extrabold`}>{number}</span>}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="text-[10.5px] font-extrabold uppercase tracking-[0.2em]" style={{ fontFamily: HEAD }}>{info.seriesName ?? 'LA KAART English'}</div>
        <div className="text-[19px] font-extrabold leading-tight text-left" style={{ fontFamily: AR }}><bdi dir="rtl">{info.title}</bdi></div>
      </div>
      <div className="shrink-0 flex flex-col items-end justify-center">
        <div className="text-[13px] font-extrabold whitespace-nowrap" style={{ fontFamily: HEAD }}>{info.level}</div>
        <div className="text-[11px] font-bold whitespace-nowrap">{info.teacher}</div>
      </div>
      <div className="shrink-0 w-[66px] flex items-center justify-center bg-white"><CodeSlot info={info} size={62} url={qr} /></div>
    </div>
  )
}

export function LessonHeader({ info, n, tag, qr }: { info: BookInfo; n: number; tag?: string; qr?: string }) {
  if (info.series === 'lakaart') return <KaartHeader info={info} n={n} tag={tag} qr={qr} />
  return (
    <div className="absolute top-[10px] h-[62px] flex items-center gap-3" style={inset(22)} dir="ltr">
      <div className="w-[146px] shrink-0 text-center">
        <div className="bg-[var(--m)] text-white rounded-lg font-extrabold leading-[34px] whitespace-nowrap" style={{ fontFamily: HEAD, fontSize: (tag ?? '').length > 10 ? 16 : 20 }}>{tag ?? `Lesson ${pad(n)}`}</div>
        <div className="text-[11.5px] font-bold tracking-[0.14em] mt-0.5 whitespace-nowrap">{info.teacher}</div>
      </div>
      <div className="flex-1 h-[46px] bg-[var(--k)] text-white rounded-lg flex items-center justify-center gap-2 text-[19px] font-extrabold" style={{ fontFamily: AR }} dir="rtl">
        <span>{info.title}</span><Lightbulb size={18} />
      </div>
      <div className="w-[158px] shrink-0 text-center">
        <div className="bg-[var(--m)] text-white rounded-lg text-[16px] font-extrabold leading-[34px] whitespace-nowrap" style={{ fontFamily: HEAD }}>{info.level}</div>
        <div className="flex justify-between text-[11px] font-bold mt-0.5">
          <span>{info.phone}</span><span dir="rtl" style={{ fontFamily: AR }}>لطلب الكتاب</span>
        </div>
      </div>
      <CodeSlot info={info} size={62} url={qr} />
    </div>
  )
}

export function Footer({ info, page }: { info: BookInfo; page: string }) {
  const side = useContext(PageSide)
  // La Kaart: the page number sits on the outer corner, where a thumb finds it.
  if (info.series === 'lakaart') {
    const number = <span className="h-full min-w-[84px] px-3 flex items-center justify-center text-[12px] font-extrabold" style={info.mono ? { background: '#000', color: '#fff' } : { background: KAART.saffron, color: KAART.navy }}>{page}</span>
    return (
      <div className={`lb-foot absolute bottom-[10px] h-[22px] bg-[var(--k)] text-white flex items-center justify-between gap-3 text-[11px] font-bold ${side === 'left' ? 'flex-row-reverse' : ''}`} style={inset(22)} dir="ltr">
        <span className="px-3">{info.website} · {info.phone}</span>
        {info.stamp && info.buyer.trim() ? <span className="opacity-90" style={{ fontFamily: AR }}>{info.buyer.trim()}</span> : <span />}
        {number}
      </div>
    )
  }
  return (
    <div className="lb-foot absolute bottom-[10px] h-[22px] bg-[var(--k)] text-white rounded-md flex items-center justify-between px-3 text-[11px] font-bold" style={inset(22)} dir="ltr">
      <span>{info.website}</span>
      <span>{page}{info.stamp && info.buyer.trim() ? <span className="opacity-90" style={{ fontFamily: AR }}> · {info.buyer.trim()}</span> : null}</span>
      <span>{info.phone}</span>
    </div>
  )
}

/**
 * Grows a lesson to fill its page, like the Canva originals: the content is
 * zoomed (up to MAX_ZOOM), then stepped back until it fits. A zoomed box
 * keeps its 100% width, so the content re-flows across the full page width.
 * Runs once the fonts are in.
 */
const MAX_ZOOM = 1.45, MIN_ZOOM = 0.75
/**
 * With `spread`, what zooming cannot fill (photographs keep their size at any
 * zoom, and zoom stops at MAX_ZOOM) is shared out between the sections, so a
 * page never ends crowded at the top and empty at the bottom.
 * Improved: better gap distribution, respects minimum section heights.
 */
function useFillPage(deps: unknown[], spread = false, fitWords = false, maxZoom = MAX_ZOOM) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let cancelled = false
    const fit = () => {
      const body = bodyRef.current, inner = innerRef.current
      if (cancelled || !body || !inner) return
      const apply = (z: number) => { inner.style.zoom = String(z) }
      // A viewer may show the whole page scaled (the /lakart book view): measure in the page's own pixels.
      const shown = body.getBoundingClientRect().height / body.offsetHeight || 1
      const height = () => inner.getBoundingClientRect().height / shown
      inner.style.rowGap = ''
      const talks = [...inner.querySelectorAll<HTMLElement>('[data-talk]')]
      talks.forEach(t => { t.style.zoom = '' })
      const notes = inner.querySelector<HTMLElement>(':scope > [data-notes]')
      if (notes) notes.style.display = 'none'
      const grow = inner.querySelector<HTMLElement>('[data-grow]')
      const base = grow ? Number(grow.dataset.grow) : 0
      if (grow) grow.style.height = `${base}px`
      apply(1)
      const avail = body.clientHeight, natural = height()
      let z = 1
      // A chat page keeps its small type: it may be rounded up a little, never blown up.
      const cap = inner.querySelector('[data-chat]') ? 1.1 : maxZoom
      if (natural < avail * 0.88 || natural > avail) {
        // Too short: grow. Too long: shrink (never below MIN_ZOOM).
        z = Math.max(MIN_ZOOM, Math.min(cap, (avail * 0.96) / natural))
        apply(z)
        while (z > MIN_ZOOM && height() > avail) { z = Math.max(MIN_ZOOM, z - 0.015); apply(z) }
      }
      // Zooming narrows the columns: step back while any word runs out of its card or cell.
      const boxes = fitWords ? textBoxes(inner) : []
      const spills = () => boxes.some(e => e.scrollWidth > e.clientWidth + 1)
      if (spills()) {
        const before = z
        while (z > MIN_ZOOM && spills()) { z = Math.max(MIN_ZOOM, z - 0.02); apply(z) }
        // Something that no zoom can fit (a drawing, not a word): keep the page full.
        if (spills()) { z = before; apply(z) }
      }
      // A conversation is the page's reading: with room left it grows (never past 1.35x) rather than leaving a gap.
      if (talks.length && avail - height() > 30) {
        let t = 1
        while (t < 1.35) {
          t += 0.04; talks.forEach(e => { e.style.zoom = String(t) })
          if (height() > avail - 2) { t -= 0.04; talks.forEach(e => { e.style.zoom = String(t) }); break }
        }
      }
      if (!spread) return
      // Writing lines take the room first, a whole line at a time; the gaps between sections take the rest.
      if (grow) {
        const extra = Math.floor((avail - height() - 2) / z / 24) * 24
        if (extra > 0) grow.style.height = `${base + extra}px`
      }
      let left = avail - height() - 2
      // Real room left: rule it for the student's own notes, so no page stops half way.
      if (notes && left > 110) {
        notes.style.display = 'flex'
        notes.style.height = `${(left - 4) / z - 15}px`
        for (let k = 0; k < 20 && height() > avail; k++) notes.style.height = `${notes.offsetHeight - 6}px`
        return
      }
      const gaps = inner.children.length - (notes ? 2 : 1)
      if (gaps > 0 && left > 0) inner.style.rowGap = `${15 + Math.min(80, left / z / gaps)}px`
    }
    void document.fonts?.ready.then(fit)
    fit()
    // Once more when the photos have settled (a missing one swaps to its picture sign).
    const later = setTimeout(fit, 1500)
    return () => { cancelled = true; clearTimeout(later) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return { bodyRef, innerRef }
}

/** The boxes holding text: each text node's nearest non-inline ancestor. */
function textBoxes(root: HTMLElement): HTMLElement[] {
  const out = new Set<HTMLElement>()
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue
    let el = node.parentElement
    while (el && el !== root && /^(inline|contents)$/.test(getComputedStyle(el).display)) el = el.parentElement
    if (el) out.add(el)
  }
  return [...out]
}

type Exercise = Extract<Block, { t: 'exercise' }>

/** A word-order or choose-the-odd-one question: its words, each in its own box. */
const wordChips = (q: string) => {
  if (/[\u0600-\u06FF_→:?]\s|___|→/.test(q)) return null
  const parts = q.includes(' · ') ? q.split(' · ') : q.split(' / ').length > 2 ? q.split(' / ') : []
  return parts.length > 2 ? parts : null
}

/**
 * An exercise as a worksheet card, in the student space's manner: a paper
 * head with the number and name, the instruction read from the right, the
 * helping words with their drawings, then the questions, each on its own
 * ruled row. Words to arrange or to choose among stand in their own boxes.
 */
function ExerciseCard({ b, no, level, kaart }: { b: Exercise; no?: number; level?: number; kaart?: boolean }) {
  const [, title = b.title, titleAr] = b.title.match(EN_AR) ?? []
  const note: CSSProperties = { fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }
  const line = '1px solid var(--card-line, #E2DACB)'
  const instrAr = b.instr ? isAr(b.instr) : false
  const helpWidth = b.help ? Math.max(...b.help.map(([en, ar]) => Math.max(bare(en).length, ar.length))) * 8 + 58 : 0
  return (
    <div className="rounded-[3px] [&:not(:first-child)]:mt-1" style={{ border: line }}>
      <div className="flex items-center gap-3 px-3 py-1.5" style={{ background: 'var(--s)', borderBottom: line }}>
        <span className="shrink-0 w-[34px] h-[34px] rounded-[3px] bg-[var(--m)] text-white flex items-center justify-center text-[16px] font-extrabold" style={{ fontFamily: HEAD }}>{no ?? '•'}</span>
        <span className="text-[16px] font-extrabold leading-tight text-[var(--k)]" style={{ fontFamily: HEAD }}><Mixed text={title} /></span>
        {level && <span className="flex gap-[3px]" title="level">{[1, 2, 3].map(k => <i key={k} className="w-[8px] h-[8px]" style={{ background: k <= level ? '#F2B705' : '#fff', border: '1px solid #F2B705' }} />)}</span>}
        {titleAr && <bdi dir="rtl" className="ml-auto text-[14.5px] leading-tight text-right" style={note}>{titleAr}</bdi>}
      </div>
      <div className="flex flex-col px-3 pt-1.5 pb-1">
        {b.instr && <div dir={instrAr ? 'rtl' : 'ltr'} className="font-semibold leading-snug" style={{ fontSize: instrAr ? 14.5 : 13 }}><Txt s={b.instr} /></div>}
        {b.help && (
          <div className="grid gap-1.5 mt-1.5" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${helpWidth}px, 1fr))` }}>
            {b.help.map(([en, ar], k) => (
              <div key={k} className="flex items-center gap-1.5 p-[3px] whitespace-nowrap" style={{ border: line }}>
                {kaart && isDrawn(bare(en)) ? <Drawing word={bare(en)} className="w-[34px] h-[31px] shrink-0" /> : hasEmoji(en) ? <span className="w-[34px] text-center text-[20px]" style={EMOJI}>{en.slice(bare(en).length).trim()}</span> : null}
                <span className="min-w-0 leading-tight">
                  <bdi dir="ltr" className="block text-[12.5px] font-extrabold">{bare(en)}</bdi>
                  <bdi dir="rtl" className="block text-left text-[12px]" style={note}>{ar}</bdi>
                </span>
              </div>
            ))}
          </div>
        )}
        {b.bank && (
          <div dir="ltr" className="flex flex-wrap gap-1.5 mt-1.5">
            {b.bank.map((w, k) => <span key={k} className="px-2 py-[1px] text-[13px] font-bold" style={{ border: '1px solid var(--m)' }}>{b.lettered && <b className="text-[var(--m)]">{'abcdefghijkl'[k]}) </b>}<Mixed text={w} /></span>)}
          </div>
        )}
        <div className="grid gap-x-8 mt-0.5" style={{ gridTemplateColumns: `repeat(${b.cols ?? 1}, minmax(0, 1fr))` }}>
          {b.items.map((it, i) => {
            // A sentence to translate is read from the right, number first.
            const arabic = !it.q.includes('___') && /^[\u0600-\u06FF]/.test(it.q)
            const chips = wordChips(it.q)
            return (
              <div key={i} dir={arabic ? 'rtl' : 'ltr'} className="flex gap-2 pt-1 font-semibold leading-snug" style={{ fontSize: 14.5 }}>
                <span className="shrink-0 w-[20px] h-[20px] rounded-[3px] flex items-center justify-center text-[11.5px] font-extrabold text-[var(--m)]" style={{ background: 'var(--s)' }}>{i + 1}</span>
                <div className="flex-1 min-w-0" dir="ltr">
                  {chips ? (
                    <div className="flex flex-wrap gap-1.5">
                      {chips.map((w, k) => <span key={k} className="px-2 text-[13.5px] font-bold leading-[20px]" style={{ border: '1px solid var(--m)' }}><Mixed text={w} /></span>)}
                    </div>
                  ) : arabic ? (
                    <div className="text-right" style={{ fontSize: 16.5 }}><QuestionText text={it.q} /></div>
                  ) : <QuestionText text={it.q} clues={kaart} />}
                  {it.options && (
                    <div className={`mt-0.5 mb-0.5 text-[length:calc(13px_+_var(--ar-up,0px))] ${it.options.every(o => o.length <= 22) ? 'grid grid-cols-3 gap-2' : 'flex flex-col gap-1'}`}>
                      {it.options.map((o, k) => (
                        <span key={k} className="flex items-center gap-2 px-2 py-[2px]" style={{ border: line }}>
                          <i className="w-[13px] h-[13px] shrink-0 rounded-full border-[1.5px] border-[var(--m)]" />
                          <b className="text-[var(--m)]">{'abcd'[k]}</b> <Mixed text={o} />
                        </span>
                      ))}
                    </div>
                  )}
                  {b.lines && <div className="h-[24px] border-b-[1.5px] border-dotted border-[#9AA3BC]" />}
                  {!b.lines && !it.options && <div className="h-[4px]" />}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/** A lesson's sections: a new one starts at each heading, conversation or title. */
function sectionsOf(blocks: Block[]): Block[][] {
  const out: Block[][] = []
  for (const b of blocks) {
    if (!out.length || b.t === 'bar' || b.t === 'talk' || b.t === 'banner' || ('section' in b && b.section)) out.push([])
    out[out.length - 1].push(b)
  }
  return out
}

export function LessonPage({ info, lesson, pageNo, pageLabel, talkNo, exNo = new Map(), filename, colour, toneOf, spread, qr, stackCards, workbook }: {
  info: BookInfo; lesson: Lesson; pageNo: number; talkNo: Map<Block, number>; exNo?: Map<Block, number>; filename: string
  /** The printed page number when it isn't just `pageNo` ("S03" in the Starter). */
  pageLabel?: string
  /** The lesson's audio page: a real QR code in the header. */
  qr?: string
  /** One colour for the whole page (a unit's colour) instead of a new colour per section. */
  colour?: { m: string; s: string }
  /** A section's colour from its first block (its `tone`), so a kind of section keeps one colour through a book; the frame keeps `colour`. */
  toneOf?: (first: Block) => { m: string; s: string } | undefined
  /** Share the room left on the page between the sections (see useFillPage). */
  spread?: boolean
  /** Keep words whole in their boxes: cards of four or more columns put the picture above the word, and the page never zooms past the width its longest word needs. */
  stackCards?: boolean
  /** The Level 1 book's pages: exercises as framed cards. */
  workbook?: boolean
}) {
  // A page of exercises keeps the size its questions are set in (the room left is for the student's answers).
  const exercisePage = !!workbook && lesson.blocks.filter(b => b.t === 'exercise').length >= 2
  const { bodyRef, innerRef } = useFillPage([lesson, info.title, info.level, info.showCode, info.fontEn], spread, stackCards, exercisePage ? 1.04 : MAX_ZOOM)
  const sections = sectionsOf(lesson.blocks)
  // Exercises climb: the first on a page is one star, the third and later three.
  const levels = new Map<Block, number>()
  if (spread) lesson.blocks.filter(b => b.t === 'exercise').forEach((b, i) => levels.set(b, Math.min(3, i + 1)))
  // Headings are numbered within the lesson: ① Greetings, ② Goodbye…
  const barNo = new Map<Block, number>()
  sections.forEach(s => { if (s[0].t === 'bar') barNo.set(s[0], barNo.size + 1) })
  const base = pageNo - 1
  return (
    <Frame info={info} colour={colour ?? pick(info.palette ?? PALETTE, base)} label={`${lesson.tag ?? `الدرس ${lesson.n}`} — ${lesson.titleAr} · صفحة ${pageLabel ?? pageNo}`} filename={filename}>
      <LessonHeader info={info} n={lesson.n} tag={lesson.tag} qr={qr} />
      <div ref={bodyRef} className="lb-body absolute overflow-hidden" style={{ top: 78, bottom: 44, ...inset(24) }} dir="ltr">
        <div ref={innerRef} className="flex flex-col gap-[15px]">
          <Kaart.Provider value={info.series === 'lakaart'}>
          {sections.map((sec, k) => (
            <section key={k} className="flex flex-col gap-[9px]" style={colourVars(info.mono, toneOf?.(sec[0]) ?? colour ?? pick(info.palette ?? PALETTE, base + k))}>
              {sec.map((b, i) => <BlockView key={i} b={b} ctx={{ talkNo, barNo, exNo, toneOf, mono: info.mono, stackCards, levels, workbook, kaart: info.series === 'lakaart', soft: info.soft }} />)}
            </section>
          ))}
          </Kaart.Provider>
          {spread && !info.soft && (
            <div data-notes className="hidden flex-col min-h-0 overflow-hidden rounded-xl border-[1.5px] border-dashed border-[#B8C2D3] px-3 py-1.5">
              <div className="text-[13px] font-extrabold text-[#64748B]" style={{ fontFamily: HEAD }}>✏️ <Mixed text="My notes - ملاحظاتي" /></div>
              <div className="flex-1" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 25px, #D5DCE8 25px 26px)' }} />
            </div>
          )}
        </div>
      </div>
      <Footer info={info} page={`Page ${pageLabel ?? pad(pageNo)}`} />
    </Frame>
  )
}

/**
 * A word's photograph on a soft tinted card, as the Level 1 cards: the word in
 * colour, its meaning in grey (the photo grey in black-and-white). The file
 * may be .webp, .png or .jpg — each is tried in turn, so a picture dropped in
 * under the word's name shows up as it is. Until one exists, the card keeps
 * its size and shows the word's picture sign instead.
 */
const PHOTO_EXTS = ['webp', 'png', 'jpg']
function PhotoCard({ src, icon, en, ar, small }: { src: string; icon: string; en: string; ar: string; small?: boolean }) {
  const [tryNo, setTryNo] = useState(0)
  const missing = tryNo >= PHOTO_EXTS.length
  return (
    <div className={`rounded-2xl bg-[var(--s)] flex flex-col ${small ? 'p-1 pb-1.5' : 'p-1.5 pb-2'}`}>
      <div className={`relative w-full aspect-[3/2] overflow-hidden flex items-center justify-center ${small ? 'rounded-lg' : 'rounded-xl'} ${missing ? '' : 'bg-white'}`}>
        {missing
          ? <span className={small ? 'text-[34px] leading-none' : 'text-[58px] leading-none'} style={EMOJI}>{icon}</span>
          : <img src={src.replace(/\.webp$/, `.${PHOTO_EXTS[tryNo]}`)} alt={en} loading="eager" decoding="sync" onError={() => setTryNo(n => n + 1)}
              className="absolute inset-0 w-full h-full object-cover" style={EMOJI} />}
      </div>
      <div className={`px-1 text-center ${small ? 'pt-1' : 'pt-1.5'}`}>
        <div className={`font-extrabold leading-tight text-[var(--m)] ${small ? 'text-[12px]' : 'text-[15px]'}`}>{en}</div>
        <div dir="rtl" className={`mt-0.5 font-bold leading-tight ${small ? 'text-[length:calc(11px_+_var(--ar-up,0px))]' : 'text-[length:calc(13px_+_var(--ar-up,0px))]'}`} style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
      </div>
    </div>
  )
}

/* ── La Kaart's drawings ─────────────────────────────────────────────── */

/**
 * The words that have a drawing, in the student space's style (made in
 * videos/trailer/character/book). A block prints drawings only when every one
 * of its words has one, so no page mixes drawings with emoji while the book is
 * being illustrated unit by unit.
 */
const pictureKey = (en: string) => en.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split('—').pop()!.trim().toLowerCase()
  .replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** A word without the emoji written after it: "next month 📅" → "next month". */
const bare = (s: string) => s.replace(/\s*(?:\p{Extended_Pictographic}|[0-9]\uFE0F?\u20E3|🔟).*$/u, '')
const hasEmoji = (s: string) => /\p{Extended_Pictographic}|\u20E3|🔟/u.test(s)
/** A table cell's word, syllables joined: "ta – ble 🍽️" → "table". */
const cellWord = (c: string) => bare(c).replace(/ – /g, '')
/** The picture clues exercises use, as drawings. */
const CLUES: Record<string, string> = {
  '🛍️': 'shop', '🍲': 'soup', '🕒': 'clock', '🦷': 'tooth', '🪥': 'brush-my-teeth', '🪑': 'chair', '✈️': 'plane', '🚴': 'ride-a-bike', '📝': 'notebook',
  '📼': 'tape', '🌲': 'pine', '🦸': 'cape', '🥪': 'sandwich', '☂️': 'umbrella', '🛒': 'market', '🍅': 'tomato', '☀️': 'sun', '🌙': 'good-night',
  '👋': 'goodbye-bye', '📞': 'telephone', '🍳': 'cooking', '💍': 'ring', '👨': 'face-man', '👧': 'face-girl', '📏': 'ruler', '😄': 'funny', '✏️': 'pencil',
  '🛏️': 'bed', '🧊': 'fridge', '🍞': 'bread', '🐟': 'fish', '🙂': 'how-are-you', '🙁': 'sad', '🍵': 'mint-tea', '🥛': 'milk', '🚲': 'bicycle',
  '💊': 'medicine', '⬅️': 'turn-left', '📚': 'reading', '🌳': 'tree', '🏊': 'swim', '🎨': 'draw', '🎣': 'fishing',
}
const CLUE = new RegExp(`(${Object.keys(CLUES).join('|')})`, 'u')
/** The large picture beside a conversation. */
const ART: Record<string, string> = {
  '☎️': 'telephone', '🏫': 'school', '🔑': 'key', '🍕': 'pizza', '🍹': 'juice-bar', '🏺': 'vase', '🗺️': 'map-city', '🏘️': 'houses', '🎸': 'guitar',
  '🎣': 'fishing-rod', '📅': 'calendar', '🧑‍🤝‍🧑': 'friends',
}
/** A family member's portrait, by who they are. */
const FACE_OF: Record<string, string> = {
  Grandfather: 'face-grandfather', Grandmother: 'face-grandmother', Father: 'face-man', Mother: 'face-woman', Brother: 'face-young-man',
  Me: 'face-young-man', 'My wife': 'face-young-woman', Sister: 'face-young-woman', 'Sister-in-law': 'face-young-woman', 'Brother-in-law': 'face-man-2',
  Son: 'face-boy', Nephew: 'face-boy', Daughter: 'face-girl', Niece: 'face-girl',
}
const faceOf = (role: string, emoji: string, name: string) => FACE_OF[role]
  ?? (role === 'Cousin' ? (emoji.startsWith('👧') ? 'face-girl' : 'face-boy')
    : role === 'Uncle' ? (name === 'Karim' ? 'face-man' : 'face-man-2')
      : role === 'Aunt' ? (name === 'Souad' ? 'face-woman-2' : 'face-woman') : 'face-man')
/** True on La Kaart's pages, for the pictures drawn deep inside a block. */
const Kaart = createContext(false)
const isDrawn = (w: string) => BOOK_PICTURES.has(pictureKey(w))
const allDrawn = (words: string[]) => words.length > 0 && words.every(isDrawn)
const Drawing = ({ word, className, whole }: { word: string; className: string; whole?: boolean }) => (
  <img src={`/books/lakaart/pictures/${pictureKey(word)}.webp`} alt="" width={360} height={320} loading="eager" decoding="sync"
    className={`${whole ? 'object-contain' : 'object-cover'} ${className}`} style={{ ...EMOJI, background: KAART.drawing }} />
)

/**
 * A conversation's speakers, each in a colour of their own (La Kaart): the dot, the name and
 * the line's tint, so a reader sees who is talking before reading the name.
 */
const SPEAKER = [
  { c: KAART.navy, t: '#E9EAF4' }, { c: kk('sp2', KAART.red), t: '#F8E6E4' }, { c: '#2E6B4F', t: '#E3F0E8' }, { c: '#9A6A00', t: KAART.saffronSoft },
]
const speakersOf = (lines: string[]) => {
  const out = new Map<string, (typeof SPEAKER)[number]>()
  for (const l of lines) {
    const who = l.match(/^([^:]{1,20}):\s/)?.[1]
    if (who && !out.has(who)) out.set(who, SPEAKER[out.size % SPEAKER.length])
  }
  return out
}
/** One spoken line: coloured dot with the speaker's initial, the name, the words. */
function SpeakerLine({ who, tone, children, mono }: { who: string; tone: (typeof SPEAKER)[number]; children: ReactNode; mono?: boolean }) {
  return (
    <div dir="ltr" className="flex items-start gap-2 rounded-[3px] px-2 py-[1.5px] leading-snug" style={{ background: mono ? '#F1F1F1' : kk('linebg', tone.t), borderLeft: `3px solid ${mono ? '#000' : tone.c}` }}>
      <span className="shrink-0 w-[17px] h-[17px] mt-[1px] rounded-full flex items-center justify-center text-[10px] font-extrabold text-white leading-none" style={{ background: mono ? '#000' : tone.c, fontFamily: HEAD }}>{who.charAt(0)}</span>
      <span className="min-w-0"><b className="font-extrabold" style={{ color: mono ? '#000' : tone.c }}>{who}:</b> {children}</span>
    </div>
  )
}

/** A reading's wide picture (public/books/lakaart/readings), found from who the text is about, so the text and the scene meet. */
const READING_PICTURES: [RegExp, string][] = [
  [/^Hi! My name is Nadia/, 'nadia'], [/^This is my brother, Hamid/, 'hamid'], [/^(My|His) name is Anas/, 'anas'], [/^Her name is Salma/, 'salma'],
  [/^Amine is twelve/, 'doctor'], [/^Next week is Eid/, 'eid-shop'], [/^My grandfather Hassan/, 'grandpa'], [/^Morocco has many kinds/, 'morocco'],
  [/^Youssef is twenty-four/, 'youssef'], [/^On the morning of Eid/, 'eid-home'],
  // PIIRMI's readings (p01 … p19), found from their first words
  [/^Most people start the day when the ala/, 'p01'],
  [/^Cafés are part of everyday life. Peopl/, 'p02'],
  [/^In most homes, the kitchen is the busi/, 'p03'],
  [/^A good bathroom has a few important th/, 'p04'],
  [/^Doing the laundry is a weekly job in m/, 'p05'],
  [/^Eating out is a pleasure in many citie/, 'p06'],
  [/^A supermarket has many aisles, and eve/, 'p07'],
  [/^A bakery opens very early, because peo/, 'p08'],
  [/^Buying clothes is easier when you know/, 'p09'],
  [/^Friends are important, but busy lives /, 'p10'],
  [/^A good haircut starts with an appointm/, 'p11'],
  [/^The pharmacy is the first place many p/, 'p12'],
  [/^When you are not feeling well, the fir/, 'p13'],
  [/^The traditional market is full of colo/, 'p14'],
  [/^Cities have many ways to travel. A tax/, 'p15'],
  [/^Asking for directions is easy when you/, 'p16'],
  [/^At a hotel, the stay starts at the rec/, 'p17'],
  [/^Most people have an account at a bank./, 'p18'],
  [/^Phones are the main way to stay in tou/, 'p19'],
]
/**
 * A conversation's wide picture (public/books/lakaart/talks): the scene the two people are in, drawn
 * for exactly this exchange. Found from the first two lines, in book order (t01 … t34).
 */
const TALK_PICTURES: [RegExp, string][] = [
  [/^Samir: Hi! Good morning/, 't01'], [/^Receptionist: Good afternoon/, 't02'], [/^Coach: Welcome to the gym/, 't03'], [/^Ali: Hi, I'm Ali\. Where are you from/, 't04'],
  [/^Karima: Hi! Is this the English class/, 't05'], [/^Meryem: Hi! Are you new here/, 't06'], [/^Hajar: What a nice photo/, 't07'], [/^Rachid: Hello! Are you the new neighbour/, 't08'],
  [/^Teacher: Good morning, everyone/, 't09'], [/^Yasmine: Hi Mum/, 't10'], [/^Rayan: Mum, where are my keys/, 't11'], [/^Lina: Oh no! Where is my pen/, 't12'],
  [/^Zineb: Hi, Naima! Come in/, 't13'], [/^Host: Hello, Khadija/, 't14'], [/^Salim: What do you do on Friday/, 't15'], [/^Dad: What do you want for dinner/, 't16'],
  [/^Waiter: Hello! What would you like to drink/, 't17'], [/^Emily: Excuse me, what's this/, 't18'], [/^Reda: You look tired/, 't19'], [/^Waiter: Good afternoon\. What would you like/, 't20'],
  [/^Leila: Excuse me, is there a post office/, 't21'], [/^Kamal: Do you like your new neighbourhood/, 't22'], [/^Rayan: Can you play the guitar/, 't23'], [/^Malak: What do you like doing in your free time/, 't24'],
  [/^Yassine: Good morning\. Can you help me/, 't25'], [/^Ilyas: Excuse me, can you help me/, 't26'], [/^Basma: Hi, Taha\. Where are you/, 't27'], [/^Karim: Hello! I'm looking for jeans/, 't28'],
  [/^Mum: Hello, Adam! Can you see me/, 't29'], [/^Ali: Let's go to Chefchaouen/, 't30'], [/^Manager: Good morning\. Please sit down\.\nSara:/, 't31'], [/^Salma: Hi Nora/, 't32'],
  [/^Hamza: Hi, Ikram/, 't33'], [/^Manager: Good morning\. Please sit down\.\nYounes:/, 't34'],
  // PIIRMI's conversations (p01 … p19), found from the first line
  [/^Nour: Morning, Sami! You look wide awake/, 'p01'],
  [/^Leila: Good morning. Can I see the menu,/, 'p02'],
  [/^Mum: Hi, Yassine. I'm making lunch. Can /, 'p03'],
  [/^Ali: Morning! Where's my toothbrush?/, 'p04'],
  [/^Clerk: Good afternoon. How can I help yo/, 'p05'],
  [/^Waiter: Good evening! How many people?/, 'p06'],
  [/^Hamza: Excuse me, where are the baskets?/, 'p07'],
  [/^Baker: Good morning. What can I get you?/, 'p08'],
  [/^Assistant: Hello. Can I help you?/, 'p09'],
  [/^Omar: Hey, Yassir! It's good to see you./, 'p10'],
  [/^Barber: Hello. Do you have an appointmen/, 'p11'],
  [/^Pharmacist: Good morning. How can I help/, 'p12'],
  [/^Receptionist: Good morning. How can I he/, 'p13'],
  [/^Seller: Good morning! What can I get you/, 'p14'],
  [/^Driver: Hello. Where to?/, 'p15'],
  [/^Tourist: Excuse me, I'm lost. Can you help m/, 'p16'],
  [/^Layla: Hello. I'd like to check in, plea/, 'p17'],
  [/^Clerk: Good morning. How can I help you?/, 'p18'],
  [/^Nabil: Hi, is this Sara?/, 'p19'],
]
export const talkPicture = (lines: string[]) => { const head = lines.slice(0, 2).join('\n'); return TALK_PICTURES.find(([re]) => re.test(head))?.[1] }
/**
 * A conversation as a chat: one bubble per line, the speakers alternating left and right, each in
 * their own colour, in small type; a long one runs in two columns. Never zoomed up (`data-chat`).
 */
function Chat({ lines, mono, labels, soft }: { lines: string[]; mono?: boolean; labels?: Record<number, string>; soft?: boolean }) {
  const tones = speakersOf(lines)
  const order = [...tones.keys()]
  const two = lines.length > 16
  const size = soft ? 16.5 : lines.length <= 14 ? 13.5 : 12.5
  const half = two ? Math.ceil(lines.length / 2) : lines.length
  const bubble = (s: string, i: number) => {
    const m = s.match(/^([^:]{1,20}):\s(.*)$/)
    const who = m?.[1] ?? '', text = m ? m[2] : s
    const tone = tones.get(who) ?? SPEAKER[0]
    const right = order.indexOf(who) % 2 === 1
    return (
      <Fragment key={i}>
        {labels?.[i] && <div className="mt-1 mb-0.5 text-center"><span className="rounded-full px-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-white leading-[17px] inline-block" style={{ background: KAART.navy, fontFamily: HEAD }}>{labels[i]}</span></div>}
        <div dir="ltr" className={`flex items-end gap-1.5 ${right ? 'flex-row-reverse' : ''}`}>
          <span className={`shrink-0 ${soft ? 'w-[26px] h-[26px] text-[12px]' : 'w-[20px] h-[20px] text-[10.5px]'} rounded-full flex items-center justify-center font-extrabold leading-none`} style={{ background: mono ? '#000' : soft ? (right ? KAART.mustard : KAART.navy) : tone.c, color: soft && right ? KAART.navy : '#fff', fontFamily: HEAD }}>{who.charAt(0)}</span>
          <div className="max-w-[84%] px-2.5 py-[3px] leading-snug" style={soft ? { background: right ? '#F9E7B5' : '#FFFFFF', borderRadius: right ? '12px 12px 2px 12px' : '12px 12px 12px 2px', border: `1.5px solid ${right ? KAART.mustard : KAART.navy}`, color: KAART.navy, padding: '7px 14px' } : { background: mono ? '#F1F1F1' : tone.t, borderRadius: right ? '10px 10px 2px 10px' : '10px 10px 10px 2px', border: `1px solid ${mono ? '#000' : tone.c}33` }}>
            <b className="font-extrabold text-[10.5px] uppercase tracking-wide mr-1.5" style={{ color: mono ? '#000' : soft ? (right ? '#8A5A00' : KAART.navy) : tone.c }}>{who}</b><span className="font-semibold"><Mixed text={text} /></span>
          </div>
        </div>
      </Fragment>
    )
  }
  const col = (from: number, to: number) => <div className={`flex flex-col ${soft ? 'gap-[9px]' : 'gap-[4px]'}`}>{lines.slice(from, to).map((s, k) => bubble(s, from + k))}</div>
  return (
    <div data-chat className={two ? 'grid grid-cols-2 gap-x-4' : ''} style={{ fontSize: size }}>
      {two ? <>{col(0, half)}{col(half, lines.length)}</> : col(0, lines.length)}
    </div>
  )
}
/** The wide scene above a conversation; the conversation then runs in two compact columns under it. */
const TalkScene = ({ k }: { k: string }) => <img src={`/books/lakaart/talks/${k}.webp`} alt="" className="w-full block" style={{ aspectRatio: '3 / 1', objectFit: 'cover', border: `2px solid ${KAART.navy}` }} />
export const readingPicture = (body: string) => READING_PICTURES.find(([re]) => re.test(body))?.[1]

/**
 * The drawing for an example sentence, found from the words in it: the longest of the
 * book's drawn words (a function word never stands for the sentence). '' when none fits.
 */
const NOT_A_PICTURE = new Set(['this', 'that', 'not', 'can', 'always', 'usually', 'never', 'much', 'each-other', 'because', 'everyone', 'own', 'kinds', 'top', 'choose', 'stop', 'pop', 'rid', 'bad', 'mat', 'log', 'net', 'lid', 'pin', 'bat', 'tape', 'rest', 'plan', 'shows', 'starts', 'learns', 'checks', 'prepare', 'visit', 'goal', 'message', 'news', 'back', 'men', 'mild', 'nice-to-meet-you', 'a-lot-of'])
export function autoPic(sentence: string): string {
  const w = sentence.toLowerCase().replace(/[^a-z -]/g, '').split(/[\s-]+/).filter(Boolean)
  let best = ''
  for (let n = 3; n >= 1; n--) for (let i = 0; i + n <= w.length; i++) {
    const k = w.slice(i, i + n).join('-')
    if (BOOK_PICTURES.has(k) && !NOT_A_PICTURE.has(k) && k.length > best.length) best = k
  }
  return best
}
/** Example sentences as picture cards ('' picture: found from the sentence). */
function ShotsGrid({ items, cols }: { items: [pic: string, en: string, ar?: string][]; cols: number }) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map(([pic, en, ar], i) => {
        const key = pic || autoPic(en)
        // A sentence that says "can't", "don't", "isn't": its card is marked red with a cross.
        const no = /\b(can't|cannot|don't|doesn't|isn't|aren't|never)\b|\bno\b/i.test(en)
        return (
          <div key={i} className="relative flex flex-col min-w-0 p-1.5" style={no ? { ...CARD, borderColor: KAART.red, borderWidth: 2, borderStyle: 'solid', background: '#FBF0EE' } : CARD}>
            {no && <span className="absolute top-1 right-1 z-10 w-5 h-5 flex items-center justify-center rounded-full text-[12px] font-extrabold text-white" style={{ background: KAART.red }}>✕</span>}
            {key && isDrawn(key) && <Drawing word={key} whole className={`w-full ${cols <= 3 && items.length >= 6 ? 'aspect-[2/1]' : cols === 4 && items.length >= 8 ? 'aspect-[8/5]' : 'aspect-[3/2]'}`} />}
            <div className="mt-1 text-center font-extrabold leading-tight" style={word(cols >= 5 ? 12.5 : 13.5)}><Mixed text={en} /></div>
            {ar && <div dir="rtl" className="text-center text-[12px] leading-snug" style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{ar}</div>}
          </div>
        )
      })}
    </div>
  )
}

/** A page of many word cards gets lower drawing frames (the drawing whole, never cropped), so its text keeps its size. */
const cardFrame = (n: number) => (n >= 16 ? 'aspect-[2/1]' : n >= 8 ? 'aspect-[3/2]' : 'aspect-[9/8]')
const cardBox = (n: number) => (n >= 16 ? 'p-1.5' : 'p-2')

/* ── Blocks ──────────────────────────────────────────────────────────── */

type Ctx = { talkNo: Map<Block, number>; barNo: Map<Block, number>; exNo: Map<Block, number>
  /** For blocks that colour their items by part (`steps`): the page's toneOf, and black-and-white. */
  toneOf?: (first: Block) => { m: string; s: string } | undefined; mono?: boolean; stackCards?: boolean
  /** An exercise's difficulty on its page: one star for the first, up to three. */
  levels?: Map<Block, number>; workbook?: boolean
  /** La Kaart's own look and drawings. */
  kaart?: boolean
  soft?: boolean }

function Blocks({ blocks, ctx }: { blocks: Block[]; ctx: Ctx }) {
  return <div className="flex flex-col gap-[7px]">{blocks.map((b, i) => <BlockView key={i} b={b} ctx={ctx} />)}</div>
}

const Dot = () => <span className="mt-[0.5em] w-[6px] h-[6px] rounded-full bg-[var(--m)] shrink-0" />

function Bullet({ children, tick }: { children: ReactNode; tick?: boolean }) {
  return (
    <div className="flex gap-1.5 leading-snug">
      {tick ? <span className="shrink-0 text-[var(--m)] font-extrabold">✓</span> : <Dot />}
      <span className="min-w-0">{children}</span>
    </div>
  )
}

/** Column-major grid: the first column fills top to bottom, like the book. */
function Columns({ items, cols, render }: { items: string[]; cols: number; render: (s: string, i: number) => ReactNode }) {
  const rows = Math.ceil(items.length / cols)
  return (
    <div className="grid gap-x-5 gap-y-[3px]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, auto)`, gridAutoFlow: 'column' }}>
      {items.map((s, i) => <Fragment key={i}>{render(s, i)}</Fragment>)}
    </div>
  )
}

/** A section heading: a coloured badge (number or picture), the title in the heading face, a rule. */
/** PIIRMI's section icons: plain line icons instead of emoji (an emoji brings its own colours, the book has two). */
const LINE_ICONS: Record<string, LucideIcon> = { '📚': BookOpen, '💬': MessagesSquare, '🗣️': Mic, '📖': BookText, '➕': Plus, '✍️': PenLine, '🔤': Type, '🔎': Search, '🎯': Target, '🧩': LayoutGrid, '🔑': KeyRound, '✏️': Pencil, '✅': CheckCheck }
export const hasLineIcon = (e: string) => e in LINE_ICONS
export function LineIcon({ emoji, size = 18, color }: { emoji: string; size?: number; color?: string }) {
  const I = LINE_ICONS[emoji]
  return I ? <I size={size} strokeWidth={2.4} color={color} /> : <span style={EMOJI}>{emoji}</span>
}
export function SectionHead({ title, badge, soft, icon }: { title: string; badge: ReactNode; soft?: boolean; icon?: string }) {
  if (soft && icon && icon in LINE_ICONS) return (
    <div className="kh flex items-center gap-2.5">
      <span className="kh-badge shrink-0 h-[30px] w-[30px] flex items-center justify-center" style={{ background: KAART.mustard, color: KAART.navy, borderRadius: 2 }}><LineIcon emoji={icon} size={18} /></span>
      <span className="kh-title text-[21px] font-extrabold leading-tight text-[var(--m)]" style={{ fontFamily: HEAD }}><Mixed text={title} /></span>
      <span className="kh-rule flex-1 h-[3px]" style={{ background: KAART.mustard }} />
    </div>
  )
  return (
    <div className="kh flex items-center gap-2.5">
      <span className="kh-badge shrink-0 h-[30px] min-w-[30px] px-1.5 rounded-full bg-[var(--m)] text-white flex items-center justify-center text-[15px] font-extrabold" style={{ fontFamily: HEAD }}>{badge}</span>
      <span className="kh-title text-[21px] font-extrabold leading-tight text-[var(--m)]" style={{ fontFamily: HEAD }}><Mixed text={title} /></span>
      <span className="kh-rule flex-1 h-[3px] rounded-full bg-[var(--m)] opacity-25" />
    </div>
  )
}

const Chip = ({ children, size = 12.5, className = '' }: { children: ReactNode; size?: number; className?: string }) => (
  <div className={`bg-[var(--m)] text-white rounded-md px-2 py-[2px] text-center font-extrabold leading-tight ${className}`} style={{ fontSize: size }}>{children}</div>
)

function BlockView({ b, ctx }: { b: Block; ctx: Ctx }) {
  switch (b.t) {
    case 'note': return (
      <div className="flex justify-end text-[12.5px] font-bold"><Bullet>{b.text}</Bullet></div>
    )
    case 'gap': return <div style={{ height: b.h }} />
    case 'steps': return (
      // The lesson's map: each step in the colour its section will have, so the page reads as a guide.
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${b.items.length}, minmax(0, 1fr))` }}>
        {b.items.map(([en, ar, tone], i) => (
          // Number above the words: five steps share the width, and "Conversation" must fit its box.
          <div key={en} className="flex flex-col items-center text-center gap-0.5 rounded-xl bg-[var(--s)] px-1 py-1.5 border-[1.5px] border-[var(--m)]"
            style={colourVars(!!ctx.mono, ctx.toneOf?.({ t: 'bar', title: en, tone }) ?? { m: 'var(--m)', s: 'var(--s)' })}>
            <span className="w-[22px] h-[22px] rounded-full bg-[var(--m)] text-white flex items-center justify-center text-[12px] font-extrabold" style={{ fontFamily: HEAD }}>{i + 1}</span>
            <div className="text-[11.5px] font-extrabold leading-tight text-[var(--m)]" style={{ fontFamily: HEAD }}>{en}</div>
            <div dir="rtl" className="text-[11.5px] font-bold leading-tight" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
          </div>
        ))}
      </div>
    )
    case 'bar': return <SectionHead title={b.title} soft={ctx.soft} icon={b.icon} badge={b.icon ? <span style={EMOJI}>{b.icon}</span> : ctx.barNo.get(b) ?? '•'} />
    case 'banner': {
      const [, en = b.title, ar] = b.title.match(EN_AR) ?? []
      if (ctx.kaart) return (
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[var(--k)] text-white" style={{ borderBottom: `4px solid ${ctx.mono ? '#000' : ctx.soft ? KAART.mustard : KAART.red}` }}>
          <span className="text-[23px] font-extrabold leading-tight" style={{ fontFamily: HEAD }}><Mixed text={en} /></span>
          {ar && <bdi dir="rtl" className="text-[19px] font-bold leading-tight text-right" style={{ fontFamily: AR }}>{ar}</bdi>}
        </div>
      )
      return (
      <div className="flex items-center justify-center gap-3 rounded-2xl bg-[var(--s)] py-1.5">
        {b.icons?.[0] ? <span className="text-[30px] leading-none" style={EMOJI}>{b.icons[0]}</span> : null}
        <span className={`${ctx.stackCards && b.title.length > 36 ? 'text-[22px]' : 'text-[27px]'} font-extrabold leading-tight text-[var(--m)]`} style={{ fontFamily: HEAD }}><Mixed text={b.title} /></span>
        {b.icons?.[1] ? <span className="text-[30px] leading-none" style={EMOJI}>{b.icons[1]}</span> : null}
      </div>
    )
    }
    case 'callout': return (
      <div className={`flex items-start gap-2 px-3 py-1.5 ${ctx.soft ? 'text-[15px]' : 'text-[12.5px]'} font-bold leading-snug ${ctx.soft ? '' : 'rounded-xl bg-[var(--tip)]'}`} style={ctx.soft ? { borderInlineStart: `4px solid ${KAART.mustard}` } : undefined} dir={isAr(b.text) ? 'rtl' : 'ltr'}>
        <span className="shrink-0" style={EMOJI}>💡</span><span className="flex-1"><Txt s={b.text} /></span>
      </div>
    )
    case 'sub': return (
      <div className="flex items-center gap-2 text-[15px] font-extrabold text-[var(--m)]" style={{ fontFamily: HEAD }} dir={isAr(b.text) ? 'rtl' : 'ltr'}>
        {/* One span: bare mixed-script runs would each become a flex item and wrap apart. */}
        <span className="w-[4px] h-[17px] rounded-full bg-[var(--m)] shrink-0" /><span className="min-w-0"><Txt s={b.text} /></span>
      </div>
    )
    case 'bullets': {
      // La Kaart: a box of example sentences with their Arabic is shown as picture cards.
      const sentences = b.items.map(it => it.match(/^([^؀-ۿ]+?) - ([؀-ۿ].*)$/))
      if (ctx.kaart && b.box && !b.heading && b.items.length >= 4 && sentences.every(Boolean)
        // A box where most sentences have no drawing stays a list: bare cards look empty.
        && sentences.filter(m => autoPic(m![1])).length >= sentences.length * 0.7) {
        return <ShotsGrid items={sentences.map(m => ['', m![1].trim(), m![2]] as [string, string, string])} cols={b.items.length <= 6 ? 3 : 4} />
      }
      const body = (
        <div style={{ fontSize: b.size ?? 13 }} className="font-bold">
          {b.heading !== undefined && b.heading.trim() !== '' && <div className="text-[16px] font-extrabold text-[var(--m)] mb-1" style={{ fontFamily: HEAD }}><Mixed text={b.heading} /></div>}
          <Columns items={b.items} cols={b.cols ?? 1} render={s => isAr(s)
            ? <div dir="rtl" style={{ fontFamily: AR }}><Bullet tick={b.tick}><RtlMixed text={s} /></Bullet></div>
            : <Bullet tick={b.tick}><EnAr s={s} size={b.size ?? 13} /></Bullet>} />
        </div>
      )
      return b.box ? <div className="rounded-xl bg-[var(--s)] px-3.5 py-2" style={CARD}>{body}</div> : body
    }
    case 'talk': {
      const n = ctx.talkNo.get(b)
      const title = b.full ?? `Conversation ${pad(n ?? 0)}${b.title ? ` · ${b.title}` : ''}`
      const tones = speakersOf(b.lines)
      const scene = ctx.kaart ? talkPicture(b.lines) : undefined
      const list = (
        <div data-talk style={{ fontSize: scene ? 12.5 : b.size ?? 12.5 }} className="font-bold">
          <Columns items={b.lines} cols={scene ? 2 : b.cols ?? 1} render={s => {
            const m = s.match(/^([^:]{1,18}):\s(.*)$/)
            const tone = ctx.kaart && m ? tones.get(m[1]) : undefined
            if (tone && m) return <SpeakerLine who={m[1]} tone={tone} mono={ctx.mono}><Mixed text={m[2]} /></SpeakerLine>
            return <Bullet>{m ? <><span className="text-[var(--m)] font-extrabold">{m[1]}:</span> <Mixed text={m[2]} /></> : <Mixed text={s} />}</Bullet>
          }} />
        </div>
      )
      if (scene) return (
        <div className="flex flex-col gap-[6px]">
          <SectionHead title={title} badge={<MessageCircle size={16} />} />
          <TalkScene k={scene} />
          <Chat lines={b.lines} mono={ctx.mono} />
        </div>
      )
      const side = b.aside
        ? <div className="w-[230px]"><Blocks blocks={b.aside} ctx={ctx} /></div>
        : b.art ? (ctx.kaart && BOOK_PICTURES.has(pictureKey(ART[b.art] ?? b.art))
          ? <Drawing word={ART[b.art] ?? b.art} whole className={b.cols === 2 ? 'w-[128px] h-[114px]' : 'w-[190px] h-[169px]'} />
          : <span className="leading-none px-2" style={{ ...EMOJI, fontSize: b.cols === 2 ? 96 : 150 }}>{b.art}</span>) : null
      return (
        <div className="flex flex-col gap-[6px]">
          <SectionHead title={title} badge={ctx.kaart ? <MessageCircle size={16} /> : <span style={EMOJI}>💬</span>} />
          {side ? <div className="grid items-center gap-3" style={{ gridTemplateColumns: '1fr auto' }}>{list}{side}</div> : list}
        </div>
      )
    }
    case 'alphabet': return (
      <div className="rounded-xl bg-[var(--s)] px-4 py-1.5 flex items-center justify-between text-[21px] font-extrabold text-[var(--m)]" style={{ fontFamily: HEAD }}>
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => <span key={l}>{l}</span>)}
      </div>
    )
    case 'numbers': return <Numbers />
    case 'flags': return (
      <div className="grid grid-cols-3 gap-x-5 gap-y-2.5">
        {b.items.map(f => (
          <div key={f.flag} className="flex items-center gap-2.5 leading-tight">
            <Flag id={f.flag} />
            <div>
              <div className="text-[13.5px] font-extrabold">{f.country}</div>
              <div className="text-[12.5px] font-extrabold text-[var(--m)]">{f.nationality}</div>
            </div>
          </div>
        ))}
      </div>
    )
    case 'formula': return (
      <div>
        <div className="flex items-end gap-1.5 flex-wrap">
          {b.cols.map((col, i) => (
            <div key={i} className="flex flex-col items-stretch gap-[3px]">
              {b.over?.[i] ? <div className="text-[length:calc(10px_+_var(--ar-up,0px))] font-bold text-center leading-none" style={{ fontFamily: AR, color: GREY_TEXT }} dir="rtl">{b.over[i]}</div> : null}
              {col.map(c => <Chip key={c} size={col.length > 1 ? 12 : 14} className="whitespace-nowrap py-[3px]">{c}</Chip>)}
            </div>
          ))}
        </div>
        {b.note && <div className="text-[length:calc(11.5px_+_var(--ar-up,0px))] font-bold mt-1" style={{ fontFamily: AR, color: GREY_TEXT }} dir={isAr(b.note) ? 'rtl' : 'ltr'}><Txt s={b.note} /></div>}
      </div>
    )
    case 'row': return (
      <div className={`grid gap-[14px] ${b.stretch ? 'items-stretch' : 'items-start'}`} style={{ gridTemplateColumns: b.widths }}>
        {b.blocks.map((col, i) => (
          // Stretched: the column's blocks fill its height, and its last block (a box) takes what is left.
          <div key={i} className={b.stretch ? 'min-w-0 flex flex-col [&>div]:flex-1 [&>div>*:last-child]:flex-1' : 'min-w-0'}><Blocks blocks={col} ctx={ctx} /></div>
        ))}
      </div>
    )
    case 'cards': return ctx.kaart && allDrawn(b.items.map(([, en]) => en)) ? (
      // As the student space's word cards: the drawing across the top, the word and its meaning under it.
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${b.cols ?? 4}, minmax(0, 1fr))` }}>
        {b.items.map(([, en, ar], i) => (
          <div key={i} className={`flex flex-col items-center min-w-0 text-center ${cardBox(b.items.length)}`} style={CARD}>
            <Drawing word={en} whole className={`w-full ${(b.cols ?? 4) >= 5 ? 'aspect-[3/2]' : cardFrame(b.items.length)}`} />
            <div className="mt-1 font-extrabold leading-tight" style={{ ...word(15), ...((b.cols ?? 4) >= 5 ? { fontSize: 13.5 } : {}) }}>{en}</div>
            <div dir="rtl" className={`${(b.cols ?? 4) >= 5 ? 'text-[12px]' : 'text-[13px]'} leading-snug`} style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{ar}</div>
          </div>
        ))}
      </div>
    ) : (
      <div className="grid gap-x-3 gap-y-2" style={{ gridTemplateColumns: `repeat(${b.cols ?? 4}, minmax(0, 1fr))` }}>
        {b.items.map(([icon, en, ar], i) => b.stack || (ctx.stackCards && (b.cols ?? 4) >= 4) ? (
          <div key={i} className="flex flex-col items-center gap-0.5 min-w-0 rounded-xl px-1.5 py-2.5 text-center" style={CARD}>
            <span className="text-[34px] leading-none" style={EMOJI}>{icon}</span>
            <div className="mt-1 font-extrabold leading-tight" style={(b.cols ?? 4) >= 5 ? { ...word(13.5), fontSize: 13.5 } : word(13.5)}>{en}</div>
            <div dir="rtl" className="text-[length:calc(12.5px_+_var(--ar-up,0px))] leading-snug" style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{ar}</div>
          </div>
        ) : (
          <div key={i} className="flex items-center gap-2 min-w-0 rounded-xl px-2 py-2" style={CARD}>
            <span className="text-[30px] leading-none shrink-0 w-[36px] text-center" style={EMOJI}>{icon}</span>
            <div className="flex-1 min-w-0">
              <div className="font-extrabold leading-tight" style={word(14)}>{en}</div>
              <Gloss s={ar} size={12.5} />
            </div>
          </div>
        ))}
      </div>
    )
    case 'shots': return <ShotsGrid items={b.items} cols={b.cols ?? Math.min(4, b.items.length)} />
    case 'scene': {
      const tones = speakersOf(b.lines)
      return (
        <div className="grid items-center gap-3 p-2" style={{ gridTemplateColumns: '190px 1fr', ...CARD }}>
          <Drawing word={b.pic} whole className="w-full aspect-[4/3]" />
          <div className="flex flex-col gap-1" style={{ fontSize: 14 }}>
            {b.lines.map((s, i) => {
              const m = s.match(/^([^:]{1,20}):\s(.*)$/)
              const tone = m && tones.get(m[1])
              return tone && m ? <SpeakerLine key={i} who={m[1]} tone={tone} mono={ctx.mono}><b className="font-bold"><EnAr s={m[2]} size={14} /></b></SpeakerLine> : <Bullet key={i}><Mixed text={s} /></Bullet>
            })}
          </div>
        </div>
      )
    }
    case 'pairs': return (
      <div className="grid gap-x-5 gap-y-[3px]" style={{ gridTemplateColumns: `repeat(${b.cols}, minmax(0, 1fr))` }}>
        {b.items.map(([en, ar], i) => {
          const size = b.size ?? 12.5
          if (b.arTop) return (
            <div key={i} className="rounded-lg bg-[var(--s)] px-1.5 py-1 text-center">
              <div className="font-bold leading-tight text-[length:calc(11px_+_var(--ar-up,0px))]" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
              <div className="font-extrabold leading-tight text-[var(--m)]" style={{ fontSize: size }}>{en}</div>
            </div>
          )
          if (!ar) return <div key={i} style={{ fontSize: size }} className="font-bold"><Bullet>{en}</Bullet></div>
          if (b.side) return (
            <div key={i} className="flex items-baseline gap-2 border-b border-dotted border-[#CBD5E1] py-[2px]" style={{ fontSize: size }}>
              <span className="font-extrabold text-[var(--m)] whitespace-nowrap">{en}</span>
              <span className="flex-1" />
              <span className="font-bold text-right" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT, fontSize: 'calc(1em + var(--ar-up, 0px))' }}>{ar}</span>
            </div>
          )
          return (
            <div key={i} style={{ fontSize: size }}>
              <div className="font-extrabold text-[var(--m)] leading-snug">{en}</div>
              <Gloss s={ar} size={size - 0.5} />
            </div>
          )
        })}
      </div>
    )
    case 'order': {
      const KIND = { s: { c: KAART.navy, ink: '#fff', en: 'subject', ar: 'الفاعل' }, a: { c: KAART.red, ink: '#fff', en: 'adverb', ar: 'الظرف' }, v: { c: KAART.saffron, ink: KAART.navy, en: 'verb / rest', ar: 'الفعل / الباقي' } }
      return (
        <div className="flex flex-col gap-2">
          {b.rows.map(r => (
            <div key={r.title} className="p-2.5" style={CARD}>
              <div className="flex items-baseline justify-between mb-1.5"><span className="text-[14px] font-extrabold" style={{ color: KAART.navy }}>{r.title}</span><span dir="rtl" className="text-[13px] font-bold" style={{ fontFamily: AR, color: GREY_TEXT }}>{r.titleAr}</span></div>
              {r.parts.map((sentence, si) => (
                <div key={si} dir="ltr" className="flex items-start justify-center gap-1.5 mb-1.5 last:mb-0">
                  {sentence.map(([text, k], pi) => (
                    <div key={pi} className="flex flex-col items-center gap-[2px]">
                      <span className="px-3 py-[5px] text-[19px] font-extrabold leading-none whitespace-nowrap" style={{ background: KIND[k].c, color: KIND[k].ink, borderRadius: 3, fontFamily: HEAD }}>{text}</span>
                      {si === 0 && <span className="text-[10.5px] font-bold leading-none" style={{ color: KIND[k].c === KAART.saffron ? '#9A6A00' : KIND[k].c }}>{KIND[k].en} · <span dir="rtl" style={{ fontFamily: AR }}>{KIND[k].ar}</span></span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      )
    }
    case 'patterns': return (
      // One sentence on a big picture card, the changing part marked; under it the other words that fit the same place, as small cards.
      <div className="flex flex-col gap-[14px]">
        {b.items.map((it, i) => {
          const at = it.q.indexOf(it.slot)
          return (
            <div key={i} className="flex flex-col gap-[6px]">
              <div className="flex items-center gap-3 p-2" style={{ ...CARD, border: `2px solid ${KAART.navy}`, background: '#fff' }}>
                {isDrawn(it.pic) && <Drawing word={it.pic} whole className="w-[190px] shrink-0 aspect-[3/2]" />}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="text-[21px] font-extrabold leading-tight" style={{ color: KAART.navy }}>
                    {at < 0 ? it.q : <>{it.q.slice(0, at)}<span style={{ background: '#F9E7B5', borderBottom: `3px solid ${KAART.mustard}`, padding: '0 3px' }}>{it.slot}</span>{it.q.slice(at + it.slot.length)}</>}
                  </div>
                  <div dir="rtl" className="text-[14px] leading-snug" style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{it.qAr}</div>
                  {it.a && <div className="mt-0.5 px-2 py-0.5 text-[15px] font-bold" style={{ borderInlineStart: `3px solid ${KAART.mustard}`, color: KAART.navy }}>{it.a}</div>}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em]" style={{ color: KAART.navy, fontFamily: HEAD }}>
                <span className="px-2 leading-[18px]" style={{ background: KAART.mustard }}>Change the words</span>
                <span dir="rtl" style={{ fontFamily: AR, letterSpacing: 0, textTransform: 'none', fontSize: 13 }}>غيّر الكلمات</span>
                <span className="flex-1 h-[2px]" style={{ background: KAART.mustard }} />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {it.options.map(([en, ar, pic], k) => (
                  <div key={k} className="flex flex-col p-1" style={{ ...CARD, border: `1.5px solid ${KAART.navy}33`, background: '#fff' }}>
                    {isDrawn(pic) && <Drawing word={pic} whole className="w-full aspect-[3/2]" />}
                    <div className="mt-1 text-center text-[14px] font-extrabold leading-tight" style={{ color: KAART.navy }}>{en}</div>
                    <div dir="rtl" className="text-center text-[12px] leading-snug" style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{ar}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    )
    case 'qacards': return (
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${b.cols ?? 2}, minmax(0, 1fr))` }}>
        {b.items.map(([pic, q, a, qAr, aAr], i) => (
          <div key={i} className={`flex min-w-0 p-1.5 ${(b.cols ?? 2) === 1 ? 'flex-row items-center gap-3' : 'flex-col'}`} style={CARD}>
            {isDrawn(pic) && <Drawing word={pic} whole className={(b.cols ?? 2) === 1 ? 'w-[190px] shrink-0 aspect-[3/2]' : b.items.length >= 8 ? 'w-full aspect-[5/2]' : 'w-full aspect-[2/1]'} />}
            <div className={(b.cols ?? 2) === 1 ? 'flex-1 min-w-0 flex flex-col gap-1.5 text-[1.12em]' : 'contents'}>
              <div className={`leading-tight ${(b.cols ?? 2) === 1 ? 'flex-1 min-w-0' : 'mt-1'}`}>
                {ctx.soft && <span className="mr-1.5 inline-block px-1.5 py-[1px] align-middle text-[10px] font-extrabold tracking-wider text-white" style={{ background: KAART.navy }}>Q</span>}
                <div className={`${ctx.soft ? 'inline' : ''} ${(b.cols ?? 2) === 1 ? 'text-[16.5px]' : ctx.soft ? 'text-[15.5px]' : 'text-[13.5px]'} font-extrabold`} style={{ color: KAART.navy }}><Mixed text={q} /></div>
                {qAr && <div dir="rtl" className={`${(b.cols ?? 2) === 1 ? 'text-[14px]' : 'text-[12px]'} leading-snug`} style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{qAr}</div>}
              </div>
              <div className="mt-1 px-1.5 py-1 leading-tight" style={ctx.soft ? { background: '#F6ECD3', borderInlineStart: `4px solid ${KAART.mustard}` } : { background: '#FBF0EE', borderInlineStart: `3px solid ${KAART.red}` }}>
                {ctx.soft && <span className="mr-1.5 inline-block px-1.5 py-[1px] align-middle text-[10px] font-extrabold tracking-wider" style={{ background: KAART.mustard, color: KAART.navy }}>A</span>}
                <div className={`${ctx.soft ? 'inline font-semibold' : 'font-extrabold'} ${(b.cols ?? 2) === 1 ? 'text-[16.5px]' : ctx.soft ? 'text-[15.5px]' : 'text-[13.5px]'}`} style={{ color: ctx.soft ? KAART.navy : KAART.red }}><Mixed text={a} /></div>
                {aAr && <div dir="rtl" className={`${(b.cols ?? 2) === 1 ? 'text-[14px]' : 'text-[12px]'} leading-snug`} style={{ fontFamily: AR, fontWeight: 'var(--ar-weight, 700)' as unknown as number, color: GREY_TEXT }}>{aAr}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    )
    case 'qa': return (
      <div className="flex flex-col">
        {b.rows.map(([q, a, qAr, aAr], i) => (
          <div key={i} className="grid items-center gap-3 py-[4px] border-b border-dashed border-[#CBD5E1] last:border-0" style={{ gridTemplateColumns: '1fr 16px 1fr' }}>
            <div>
              <div className="text-[13px] font-bold leading-snug"><Mixed text={q} /></div>
              {qAr && <Gloss s={qAr} size={12} />}
            </div>
            <span className="text-[var(--m)] font-extrabold text-center">➜</span>
            <div>
              <div className="text-[13px] font-extrabold leading-snug text-[var(--m)]"><Mixed text={a} /></div>
              {aAr && <Gloss s={aAr} size={12} />}
            </div>
          </div>
        ))}
      </div>
    )
    case 'boxes': return ctx.kaart && b.items.every(x => x.lines.every(l => hasEmoji(l) && isDrawn(bare(l)))) ? (
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${b.cols}, minmax(0, 1fr))` }}>
        {b.items.map(x => (
          <div key={x.title} className="p-2" style={CARD}>
            <div className="mb-1 pb-0.5 border-b-2 border-[var(--k)] text-[16px] font-extrabold leading-tight text-[var(--m)]" style={{ fontFamily: HEAD }}>{x.title}</div>
            {x.lines.map(l => {
              const en = bare(l), ar = l.match(/[\u0600-\u06FF].*$/)?.[0]
              return (
                <div key={l} className="flex items-center gap-2 py-[2px]">
                  <Drawing word={en} className="w-[36px] h-[32px] shrink-0" />
                  <span className="text-[14px] font-extrabold">{en}</span>
                  <bdi dir="rtl" className="ml-auto text-[15px] text-right" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</bdi>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    ) : (
      <div className="grid gap-x-3 gap-y-2.5" style={{ gridTemplateColumns: `repeat(${b.cols}, minmax(0, 1fr))` }}>
        {b.items.map(x => (
          <div key={x.title} className="rounded-xl px-3 py-2 text-[13px] font-bold" style={CARD}>
            <div className="text-[16px] font-extrabold text-[var(--m)] leading-tight mb-0.5" style={{ fontFamily: HEAD }}>{x.title}</div>
            {/* An Arabic line glosses the title: right to left, no bullet (its full stop would land on the wrong side). */}
            {x.lines.map(l => (isAr(l) ? <Gloss key={l} s={l} size={13} /> : <Bullet key={l}>{l}</Bullet>))}
          </div>
        ))}
      </div>
    )
    case 'text': return (
      <div>
        <div className="text-[14.5px] font-extrabold text-[var(--m)] mb-0.5" style={{ fontFamily: HEAD }}><Mixed text={b.label} /></div>
        {ctx.kaart && readingPicture(b.body) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/books/lakaart/readings/${readingPicture(b.body)}.webp`} alt="" width={1536} height={512} loading="eager" decoding="sync" className="w-full aspect-[3/1] object-cover mb-1.5" />
        )}
        {b.body.includes('\n') && b.plain ? (
          // Paragraphs in the single-text look; weight and leading on each <p> (the site's global `p` rule sets 400 / 1.75).
          <div className={ctx.soft ? 'px-4 py-3 space-y-2.5 text-[#1F2A5C] bg-[#F6ECD3] border-l-[5px] border-[#E0A11A]' : 'rounded-r-xl bg-[var(--s)] border-l-[4px] border-[var(--m)] px-3.5 py-2 space-y-1.5'} style={{ fontSize: b.size ?? 13 }}>
            {b.body.split('\n').map((para, i) => <p key={i} className="font-bold leading-[1.6]"><Marked text={para} re={b.mark} /></p>)}
          </div>
        ) : b.body.includes('\n') ? (
          // Several paragraphs: numbered in the margin, so questions can point at "§2".
          <div className={`${ctx.soft ? 'pl-3 pr-4 py-3 bg-[#F6ECD3] border-l-[5px] border-[#E0A11A] text-[#1F2A5C]' : 'rounded-r-xl bg-[var(--s)] border-l-[4px] border-[var(--m)] pl-2 pr-3.5 py-2'} font-bold leading-[1.55] space-y-1`} style={{ fontSize: b.size ?? 13 }}>
            {b.body.split('\n').map((para, i) => (
              <p key={i} className="flex gap-1.5">
                <span className="shrink-0 w-4 text-right text-[10.5px] font-extrabold text-[var(--m)] pt-[2px]">{i + 1}</span>
                <span>{para}</span>
              </p>
            ))}
          </div>
        ) : (
          <p className={`${ctx.soft ? 'px-4 py-3 bg-[#F6ECD3] border-l-[5px] border-[#E0A11A] text-[#1F2A5C]' : 'rounded-r-xl bg-[var(--s)] border-l-[4px] border-[var(--m)] px-3.5 py-2'} font-bold leading-[1.6]`} style={{ fontSize: b.size ?? 13 }}>{b.mark ? <Marked text={b.body} re={b.mark} /> : b.body}</p>
        )}
      </div>
    )
    case 'grid': {
      const rows = b.rows.filter(r => !r.dark && r.cells.some(hasEmoji))
      const drawn = !!ctx.kaart && allDrawn(rows.flatMap(r => r.cells.filter(hasEmoji).map(cellWord)))
      const tall = rows.length === 1
      return (
      <div className="rounded-xl overflow-hidden border-[1.5px] border-[var(--m)]">
        {b.title && <div className="bg-[var(--m)] text-white text-center text-[13px] font-extrabold py-[3px]" style={{ fontFamily: HEAD }}><Txt s={b.title} /></div>}
        {b.rows.map((r, i) => (
          <div key={i} className={`grid ${r.dark ? 'bg-[var(--m)] text-white' : r.plain ? '' : 'bg-white'} ${i > 0 || b.title ? 'border-t border-[var(--s)]' : ''}`}
            style={{ gridTemplateColumns: (r.span ?? r.cells.map(() => 1)).map(s => `minmax(0, ${s}fr)`).join(' ') }}>
            {r.cells.map((c, j) => (
              <div key={j} className={`px-1.5 py-[3px] text-center font-extrabold leading-tight ${j > 0 ? (r.dark ? 'border-l border-white/25' : 'border-l border-[var(--s)]') : ''}`}
                style={{ fontSize: r.size ?? 12.5, color: r.dark ? undefined : r.plain ? GREY_TEXT : undefined }}>
                {drawn && !r.dark && hasEmoji(c) ? (
                  <span className={`flex items-center ${tall ? 'flex-col' : 'justify-center gap-2'}`}>
                    <Drawing word={cellWord(c)} className={tall ? 'w-full aspect-[9/8] mt-0.5' : 'w-[40px] h-[35px] shrink-0'} />
                    <span className={`${tall ? 'mt-1' : ''} text-[14px]`}>{bare(c)}</span>
                    {/[\u0600-\u06FF]/.test(c) && <bdi dir="rtl" className="text-[14px]" style={{ fontFamily: AR, color: GREY_TEXT }}>{c.match(/[\u0600-\u06FF].*$/)![0]}</bdi>}
                  </span>
                ) : EN_AR.test(c) && !r.dark ? <EnAr s={c} size={r.size ?? 12.5} /> : <Txt s={c} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    )
    }
    case 'chips': return (
      <div className="flex justify-between gap-2">
        {b.items.map(([label, above]) => (
          <div key={label} className="flex-1 flex flex-col items-stretch gap-[3px]">
            <div className="text-center text-[length:calc(11px_+_var(--ar-up,0px))] font-bold leading-none" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT }}>{above}</div>
            <Chip size={14} className="rounded-full">{label}</Chip>
          </div>
        ))}
      </div>
    )
    case 'art': return <div className="text-center leading-none" style={{ ...EMOJI, fontSize: b.size ?? 90 }}>{b.icon}</div>
    case 'sticky': return (
      <div className="mx-auto w-[160px] bg-[var(--tip)] rounded-xl px-3 py-3 text-center text-[19px] font-bold leading-snug -rotate-3 shadow-[3px_4px_0_rgba(30,42,92,0.18)]" dir="rtl" style={{ fontFamily: AR }}>
        <span style={EMOJI}>📌</span> {b.text}
      </div>
    )
    case 'exercise': return ctx.workbook ? <ExerciseCard b={b} no={ctx.exNo.get(b)} level={ctx.levels?.get(b)} kaart={ctx.kaart} /> : (
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          {ctx.exNo.has(b) && <span className="rounded-md bg-[var(--m)] text-white px-2 py-[1px] text-[12.5px] font-extrabold" style={{ fontFamily: HEAD }}>Exercise {ctx.exNo.get(b)}</span>}
          <span className="text-[14.5px] font-extrabold text-[var(--m)] leading-tight" style={{ fontFamily: HEAD }}><Mixed text={b.title} /></span>
          {ctx.levels?.has(b) && <span className="ml-auto text-[11px] leading-none" style={EMOJI} title="level">{'⭐'.repeat(ctx.levels.get(b)!)}</span>}
        </div>
        {b.instr && <div className="text-[12px] font-bold" style={{ color: GREY_TEXT }} dir={isAr(b.instr) ? 'rtl' : 'ltr'}><Txt s={b.instr} /></div>}
        {b.bank && (
          <div dir="ltr" className={`rounded-lg bg-[var(--s)] px-3 py-1.5 font-bold leading-snug ${b.lettered ? `grid ${b.bank.some(w => w.length > 36) ? 'grid-cols-1' : 'grid-cols-2'} gap-x-5 gap-y-[3px]` : 'flex flex-wrap gap-x-2 gap-y-1'}`} style={{ fontSize: (b.size ?? 13) - 0.5, ...CARD }}>
            {b.bank.map((w, k) => b.lettered
              ? <span key={k}><b className="text-[var(--m)]">{'abcdefghijkl'[k]})</b> <Mixed text={w} /></span>
              : <span key={k} className="rounded-md bg-white px-2 py-[1px]"><Mixed text={w} /></span>)}
          </div>
        )}
        <div className="grid gap-x-6 gap-y-[5px]" style={{ gridTemplateColumns: `repeat(${b.cols ?? 1}, minmax(0, 1fr))` }}>
          {b.items.map((it, i) => (
            <div key={i} className="flex gap-1.5 font-bold leading-snug" style={{ fontSize: b.size ?? 13 }}>
              <span className="shrink-0 min-w-[18px] text-right text-[var(--m)] font-extrabold">{i + 1}.</span>
              <div className="flex-1 min-w-0">
                <QuestionText text={it.q} />
                {it.options && (
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[length:calc(12px_+_var(--ar-up,0px))] mt-0.5" style={{ color: GREY_TEXT }}>
                    {it.options.map((o, k) => <span key={k}><b className="text-[var(--m)]">{'abcd'[k]})</b> {o}</span>)}
                  </div>
                )}
                {b.lines && <div className="h-[19px] border-b border-dashed border-[#94A3B8]" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
    case 'tiles': return ctx.kaart && allDrawn(b.items.map(([, en]) => en)) ? (
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${b.cols ?? 3}, minmax(0, 1fr))` }}>
        {b.items.map(([, en, ar]) => (
          <div key={en} className="flex flex-col items-center min-w-0 p-2 text-center" style={CARD}>
            <Drawing word={en} whole className={`w-full ${cardFrame(b.items.length)}`} />
            <div className="mt-1.5 text-[14.5px] font-extrabold leading-tight">{en}</div>
            <div dir="rtl" className="text-[13.5px] leading-snug" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
          </div>
        ))}
      </div>
    ) : (
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${b.cols ?? 3}, minmax(0, 1fr))` }}>
        {b.items.map(([icon, en, ar], i) => b.photos?.[i] ? (
          <PhotoCard key={`${i}:${b.photos[i]}`} src={b.photos[i]!} icon={icon} en={en} ar={ar} small={(b.cols ?? 3) >= 5} />
        ) : (b.cols ?? 3) >= 5 ? (
          // A small word card (the extra words), in the soft style of the Level 1 cards.
          <div key={i} className="rounded-2xl px-1.5 py-2 flex flex-col items-center text-center" style={CARD}>
            <span className="text-[30px] leading-none" style={EMOJI}>{icon}</span>
            <div className="mt-1 text-[13.5px] font-extrabold leading-tight" style={{ color: 'var(--word, var(--m))' }}>{en}</div>
            <div dir="rtl" className="mt-0.5 text-[length:calc(11.5px_+_var(--ar-up,0px))] font-bold leading-tight" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
          </div>
        ) : (
          <div key={i} className="rounded-2xl bg-white border-[1.5px] border-[var(--s)] shadow-[0_3px_0_var(--s)] overflow-hidden flex flex-col items-center text-center pb-2">
            <div className="relative w-full flex items-center justify-center py-2.5 bg-[var(--s)]">
              <span className="absolute left-2 top-1.5 text-[10px] font-extrabold text-[var(--m)]">{pad(i + 1)}</span>
              <span className="text-[38px] leading-none" style={EMOJI}>{icon}</span>
            </div>
            <div className="px-2 pt-1.5 text-[14px] font-extrabold leading-tight text-[var(--k)]">{en}</div>
            <div dir="rtl" className="px-2 mt-0.5 text-[length:calc(12.5px_+_var(--ar-up,0px))] font-bold leading-tight text-[var(--m)]" style={{ fontFamily: AR }}>{ar}</div>
          </div>
        ))}
      </div>
    )
    case 'chat': return (
      <div className="grid gap-x-4 gap-y-2.5" style={{ gridTemplateColumns: `repeat(${b.cols ?? 2}, minmax(0, 1fr))` }}>
        {b.rows.map(([q, a, qAr, aAr], i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="self-start max-w-[94%] rounded-2xl rounded-bl-[4px] bg-[#F3F0EA] px-3 py-1.5">
              <div className="text-[12.5px] font-bold leading-snug"><Mixed text={q} /></div>
              {qAr && <Gloss s={qAr} size={11.5} />}
            </div>
            <div className="self-end max-w-[94%] rounded-2xl rounded-br-[4px] bg-[var(--m)] px-3 py-1.5 text-white">
              <div className="text-[12.5px] font-extrabold leading-snug"><Mixed text={a} /></div>
              {aAr && <div dir="rtl" className="text-[length:calc(11.5px_+_var(--ar-up,0px))] font-bold leading-snug text-white" style={{ fontFamily: AR }}><RtlMixed text={aAr} /></div>}
            </div>
          </div>
        ))}
      </div>
    )
    case 'phrases': return (
      // One soft card per exchange, with room around it: what you say ➜ the reply, the Arabic under each.
      <div className="flex flex-col gap-2">
        {b.rows.map(([q, a, qAr, aAr], i) => (
          <div key={i} className="grid items-center gap-3 rounded-2xl bg-[var(--s)] px-3 py-2.5" style={{ gridTemplateColumns: '26px 1fr 20px 1fr', ...CARD }}>
            <span className="w-[26px] h-[26px] rounded-full bg-white text-[var(--m)] flex items-center justify-center text-[12px] font-extrabold" style={{ fontFamily: HEAD }}>{i + 1 + (b.start ?? 0)}</span>
            <div>
              <div className="text-[14px] font-bold leading-snug"><Mixed text={q} /></div>
              {qAr && <Gloss s={qAr} size={12.5} />}
            </div>
            <span className="text-[var(--m)] text-[15px] font-extrabold text-center">➜</span>
            <div>
              <div className="text-[14px] font-extrabold leading-snug text-[var(--m)]"><Mixed text={a} /></div>
              {aAr && <Gloss s={aAr} size={12.5} />}
            </div>
          </div>
        ))}
      </div>
    )
    case 'script': {
      // Two colours only: the first speaker (the student's part) in the section colour, everyone else in ink.
      const first = b.lines[0]?.match(/^([^:]{1,20}):/)?.[1]
      const tones = speakersOf(b.lines)
      const keys = new Set(b.keys ?? [])
      const line = (s: string, i: number, narrow: boolean) => {
        const m = s.match(/^([^:]{1,20}):\s(.*)$/)
        const who = m?.[1] ?? ''
        const face = b.avatars?.[who]
        const name = (
          <span className="inline-flex items-center gap-1 whitespace-nowrap align-middle">
            {b.badges && who && (
              // A plain circle with the initial: enough to tell the speakers apart.
              <span className="w-[22px] h-[22px] rounded-full inline-flex items-center justify-center text-[11px] font-extrabold text-white leading-none shrink-0"
                style={{ background: ctx.kaart && !ctx.mono && tones.get(who) ? tones.get(who)!.c : who === first ? 'var(--m)' : '#64748B', fontFamily: HEAD }}>{who.charAt(0)}</span>
            )}
            {face && (
              // Large enough to tell the faces apart; the first speaker (the student's part) ringed in the section colour.
              <span className="w-[26px] h-[26px] rounded-full bg-white inline-flex items-center justify-center text-[18px] leading-none shrink-0"
                style={{ ...EMOJI, border: `2px solid ${who === first ? 'var(--m)' : '#CBD5E1'}` }}>{face}</span>
            )}
            <span className="font-extrabold uppercase tracking-wide text-[0.78em]" style={{ color: ctx.kaart && !ctx.mono && tones.get(who) ? tones.get(who)!.c : who === first ? 'var(--m)' : 'var(--k)' }}>{who}</span>
          </span>
        )
        // A key sentence (one of the unit's expressions): starred, on the highlight tint, in bold.
        const key = keys.has(i)
        const words = <Marked text={m ? m[2] : s} re={b.mark} />
        const ground = key ? 'var(--key-s, var(--s))' : ctx.kaart && !ctx.mono && tones.get(who) ? tones.get(who)!.t : i % 2 ? 'transparent' : 'var(--s)'
        const edge = key ? { boxShadow: 'inset 3px 0 0 var(--key, var(--m))' } : {}
        // A step of the conversation starts here: a small label across the column.
        const label = b.labels?.[i] && (
          <div className="flex items-center gap-2 mt-1.5 mb-0.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--m)]" style={{ fontFamily: HEAD }}>
            <span className="rounded-full bg-[var(--m)] text-white px-2 leading-[18px]">{b.labels[i]}</span>
            <span className="flex-1 h-[1.5px] rounded-full bg-[var(--m)] opacity-25" />
          </div>
        )
        return narrow ? (
          // In a column: the name leads its line, as in the Level 1 book's conversations.
          <Fragment key={i}>{label}
            <div className="rounded-md px-2.5 py-[4px] leading-snug" style={{ background: ground, ...edge }}>
              {name}<span className={`ml-2 ${key ? 'font-bold' : 'font-semibold'}`}>{key && <span style={EMOJI}>⭐ </span>}{words}</span>
            </div>
          </Fragment>
        ) : (
          <Fragment key={i}>{label}
            <div className="grid items-center gap-2.5 rounded-md px-2 py-[1px]" style={{ gridTemplateColumns: '132px 1fr', background: ground, ...edge }}>
              <span className="text-right">{name}</span>
              <span className={`leading-snug ${key ? 'font-bold' : 'font-semibold'}`}>{key && <span style={EMOJI}>⭐ </span>}{words}</span>
            </div>
          </Fragment>
        )
      }
      const scene = ctx.kaart ? talkPicture(b.lines) : undefined
      if (b.cols === 2 || scene) {
        // Read down the first column, then the second; a rule between them.
        // (A conversation with its picture: the scene across the top, the lines in two columns below.)
        const half = Math.ceil(b.lines.length / 2)
        return (
          <div className="flex flex-col gap-[6px]">
            {scene && <TalkScene k={scene} />}
            {scene ? <Chat lines={b.lines} mono={ctx.mono} labels={b.labels} soft={ctx.soft} /> : <div data-talk className="grid grid-cols-2 gap-x-4" style={{ fontSize: b.size ?? 13 }}>
              <div className="flex flex-col pr-4 border-r-2 border-dashed border-[var(--s)]">{b.lines.slice(0, half).map((s, i) => line(s, i, true))}</div>
              <div className="flex flex-col">{b.lines.slice(half).map((s, i) => line(s, half + i, true))}</div>
            </div>}
          </div>
        )
      }
      return <div data-talk className="flex flex-col" style={{ fontSize: b.size ?? 13 }}>{b.lines.map((s, i) => line(s, i, false))}</div>
    }
    case 'wordList': return (
      <div className="grid gap-x-3 gap-y-2" style={{ gridTemplateColumns: `repeat(${b.cols ?? 2}, minmax(0, 1fr))` }}>
        {b.items.map(([en, ar, example], i) => {
          // The word in its example, bold: its phrase as written ("… any more" → "any more").
          const phrase = en.replace(/^(a|an|the|be|not)\s+|…/gi, '').trim()
          const re = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')}\\w*`, 'gi')
          return (
            <div key={i} className="rounded-xl bg-[var(--s)] px-3 py-1.5" style={CARD}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-extrabold leading-tight text-[var(--m)]">{en}</span>
                <span dir="rtl" className="text-[length:calc(13px_+_var(--ar-up,0px))] font-bold leading-tight text-right" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</span>
              </div>
              <div className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[var(--k)]"><Marked text={example} re={re} color="var(--m)" /></div>
            </div>
          )
        })}
      </div>
    )
    case 'gapText': return (
      // A model the student completes: each "___" a writing line, the text set for handwriting room.
      <div>
        <div className="text-[14.5px] font-extrabold text-[var(--m)] mb-0.5" style={{ fontFamily: HEAD }}><Mixed text={b.label} /></div>
        <div className="rounded-r-xl bg-[var(--s)] border-l-[4px] border-[var(--m)] px-3.5 py-2 space-y-2" style={{ fontSize: b.size ?? 14 }}>
          {b.body.split('\n').map((para, i) => (
            <p key={i} className="font-bold leading-[2.3]">
              {para.split('___').map((part, j, parts) => {
                // The one blank of a line, ending it, runs to its end: room to write a sentence, not a word.
                const last = parts.length === 2 && j === 1 && !part.trim()
                const width = last ? (parts.length === 2 && !parts[0].trim() ? 'w-[96%]' : 'w-[55%]') : 'min-w-[120px]'
                return <Fragment key={j}>{j > 0 && <span className={`inline-block ${width} mx-1 border-b-[1.5px] border-dashed border-[#64748B] translate-y-[3px]`} style={{ height: '1.1em' }} />}{part}</Fragment>
              })}
            </p>
          ))}
        </div>
      </div>
    )
    case 'mistakes': return (
      <div className="rounded-xl bg-[var(--s)] px-3.5 py-2" style={CARD}>
        <div className="text-[16px] font-extrabold text-[var(--m)] mb-1" style={{ fontFamily: HEAD }}>Common mistakes - <span style={{ fontFamily: AR }}>أخطاء شائعة</span> ⚠️</div>
        <div className="flex flex-col gap-1.5">
          {b.items.map(([wrong, right, why], i) => (
            <div key={i} className="grid items-baseline gap-x-3" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', fontSize: 13.5 }}>
              <span className="font-bold text-[#B91C1C]"><span className="mr-1">✗</span><span className="line-through decoration-[1.5px] opacity-80"><Mixed text={wrong} /></span></span>
              <span className="font-extrabold text-[#15803D]"><span className="mr-1">✓</span><Mixed text={right} /></span>
              {why && <div className="col-span-2"><Gloss s={why} size={12} /></div>}
            </div>
          ))}
        </div>
      </div>
    )
    case 'answers': return (
      <div className="flex flex-col gap-2">
        {b.items.map((q, i) => (
          <div key={i} className="font-bold" style={{ fontSize: ctx.workbook ? 16 : 13.5 }}>
            <Bullet><span className="text-[var(--k)]"><Mixed text={q} /></span></Bullet>
            <div className="ml-3 h-[26px] border-b-[1.5px] border-dashed border-[#94A3B8]" />
          </div>
        ))}
      </div>
    )
    case 'lines': return b.grow ? (
      // Ruled with a gradient, so the page can lengthen it by whole lines (data-grow, see useFillPage).
      <div data-grow={b.n * 26} style={{ height: b.n * 26, backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 25px, #B8C2D3 25px 26px)' }} />
    ) : (
      <div className="flex flex-col">
        {Array.from({ length: b.n }, (_, i) => <div key={i} className="h-[26px] border-b border-dashed border-[#94A3B8]" />)}
      </div>
    )
    case 'key': return (
      <div className="flex flex-col gap-[4px]">
        {b.items.map((k, i) => (
          <div key={i} className="flex gap-2 text-[11.5px] font-bold leading-snug">
            <span className="shrink-0 w-[96px] text-[var(--m)] font-extrabold whitespace-nowrap" style={{ fontFamily: HEAD }}>{k.label}</span>
            <span className="flex-1 min-w-0">
              {k.answers.map((a, j) => (
                <Fragment key={j}>{j > 0 && <span className="opacity-40"> · </span>}<b className="text-[var(--m)]">{j + 1}.</b> <Mixed text={a} /></Fragment>
              ))}
            </span>
          </div>
        ))}
      </div>
    )
    case 'family': return <FamilyTree vocab={b.vocab} people={b.people} />
    case 'preps': return <Prepositions items={b.items} />
    case 'clockGuide': return <ClockGuide />
    case 'ampm': return <AmPm />
    case 'week': return <WeekGuide />
    case 'frequency': return <FrequencyGuide />
    case 'demo': return <DemoGuide thing={b.thing} sing={b.sing} plural={b.plural} />
    case 'conj': return <ConjTable rows={b.rows} />
    case 'clocks': return (
      <div className="grid grid-cols-8 gap-2">
        {b.times.map(t => (
          <div key={t} className="flex flex-col items-center gap-0.5">
            <Clock time={t} />
            <span className="text-[12.5px] font-extrabold text-[var(--m)]">It&apos;s {t}</span>
          </div>
        ))}
      </div>
    )
    case 'pointing': return (
      <div className="grid grid-cols-4 gap-2.5">
        {b.items.map(p => (
          <div key={p.en} className="rounded-xl bg-[var(--s)] px-2 py-1.5">
            <div className="text-center text-[10.5px] font-bold leading-tight" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT }}><RtlMixed text={p.caption} /></div>
            <div className="flex items-center h-[40px] px-1" style={EMOJI}>
              {ctx.kaart ? <Drawing word="point-hand" className="w-[36px] h-[32px] shrink-0" /> : <span className="text-[24px]">👉</span>}
              <span className="flex-1" style={{ maxWidth: p.far ? 80 : 6 }} />
              {ctx.kaart
                ? <span className="flex gap-0.5">{Array.from({ length: p.many ? 3 : 1 }, (_, k) => <Drawing key={k} word="car" className={p.many ? 'w-[27px] h-[24px]' : 'w-[40px] h-[36px]'} />)}</span>
                : <span className="text-[21px] whitespace-nowrap">{p.many ? '🚗🚗🚗' : '🚗'}</span>}
            </div>
            <div className="text-center text-[12.5px] font-extrabold text-[var(--m)] leading-tight">{p.en}</div>
            <Gloss s={p.ar} size={11.5} className="!text-center" />
          </div>
        ))}
      </div>
    )
  }
}

/* ── One-off pictures ────────────────────────────────────────────────── */

const NUM_COLS: string[][] = [
  ['11 - Eleven', '12 - Twelve', '13 - Thirteen', '14 - Fourteen', '15 - Fifteen', '16 - Sixteen', '17 - Seventeen'],
  ['18 - Eighteen', '19 - Nineteen', '20 - Twenty', '21 - Twenty-One', '22 - Twenty-Two', '30 - Thirty', '31 - Thirty-One'],
  ['40 - Forty', '50 - Fifty', '60 - Sixty', '70 - Seventy', '80 - Eighty', '90 - Ninety', '100 - One hundred'],
  ['101 - One hundred one', '200 - Two hundred', '304 - Three hundred four', '400 - Four hundred', '505 - Five hundred five', '900 - Nine hundred', '914 - Nine hundred fourteen'],
]

/** "-teen" in blue and "-ty" in red, the way the book colours them. */
function NumberWord({ s }: { s: string }) {
  const parts = s.split(/(teen\b|ty\b)/)
  return <>{parts.map((p, i) => p === 'teen' ? <span key={i} className="text-[#1D4ED8]">{p}</span> : p === 'ty' ? <span key={i} className="text-[#DC2626]">{p}</span> : <Fragment key={i}>{p}</Fragment>)}</>
}

function Numbers() {
  const ten = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between px-1">
        {ten.map((w, i) => (
          <div key={w} className="flex flex-col items-center gap-0.5">
            <span className="w-[36px] h-[36px] rounded-full bg-[var(--m)] text-white flex items-center justify-center text-[17px] font-extrabold" style={{ fontFamily: HEAD }}>{i + 1}</span>
            <span className="text-[11.5px] font-bold">{w}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-x-4 text-[12px] font-bold">
        {NUM_COLS.map((col, i) => <div key={i} className="flex flex-col gap-[2px]">{col.map(s => <Bullet key={s}><NumberWord s={s} /></Bullet>)}</div>)}
      </div>
    </div>
  )
}

function Clock({ time }: { time: string }) {
  const [h, m] = time.split(':').map(Number)
  const mAngle = (m / 60) * 360
  const hAngle = ((h % 12) / 12) * 360 + (m / 60) * 30
  const hand = (angle: number, len: number, w: number) => {
    const r = (angle - 90) * (Math.PI / 180)
    return <line x1="30" y1="30" x2={30 + len * Math.cos(r)} y2={30 + len * Math.sin(r)} stroke="#1E2A5C" strokeWidth={w} strokeLinecap="round" />
  }
  return (
    <svg viewBox="0 0 60 60" width="62" height="62" aria-label={time}>
      <circle cx="30" cy="30" r="27" strokeWidth="3" style={{ fill: 'var(--s)', stroke: 'var(--m)' }} />
      {Array.from({ length: 12 }, (_, i) => {
        const r = (i * 30 - 90) * (Math.PI / 180)
        return <line key={i} x1={30 + 23 * Math.cos(r)} y1={30 + 23 * Math.sin(r)} x2={30 + 26 * Math.cos(r)} y2={30 + 26 * Math.sin(r)} stroke="#1E2A5C" strokeWidth={i % 3 ? 1 : 2} />
      })}
      {[12, 3, 6, 9].map((n, i) => {
        const r = (i * 90 - 90) * (Math.PI / 180)
        return <text key={n} x={30 + 17.5 * Math.cos(r)} y={30 + 17.5 * Math.sin(r) + 2.6} fontSize="7.5" fontWeight="700" textAnchor="middle" fontFamily="Mali, sans-serif" fill="#1E2A5C">{n}</text>
      })}
      {hand(hAngle, 11, 3)}
      {hand(mAngle, 18, 2)}
      <circle cx="30" cy="30" r="2" fill="#1E2A5C" />
    </svg>
  )
}

function Prepositions({ items }: { items: [kind: string, en: string, ar: string][] }) {
  const box = (style: CSSProperties) => <span className="absolute bg-[var(--m)] rounded-[4px]" style={{ width: 34, height: 32, ...style }} />
  const kaart = useContext(Kaart)
  const mouse = (style: CSSProperties, z = 1) => kaart && BOOK_PICTURES.has('mouse')
    ? <img src="/books/lakaart/pictures/mouse.webp" alt="" className="absolute w-[34px] h-[30px] object-cover mix-blend-multiply" style={{ ...EMOJI, zIndex: z, ...style }} />
    : <span className="absolute text-[26px] leading-none" style={{ ...EMOJI, zIndex: z, ...style }}>🐭</span>
  const scene = (kind: string) => {
    switch (kind) {
      case 'behind':  return <>{mouse({ left: 30, top: 6 }, 0)}{box({ left: 16, top: 22, zIndex: 1 })}</>
      case 'on':      return <>{box({ left: 22, top: 30 })}{mouse({ left: 26, top: 2 })}</>
      case 'between': return <>{box({ left: 0, top: 26, width: 26, height: 30 })}{mouse({ left: 28, top: 30 })}{box({ left: 58, top: 26, width: 26, height: 30 })}</>
      case 'under':   return <>{box({ left: 18, top: 0, width: 46, height: 28 })}{mouse({ left: 28, top: 30 })}</>
      case 'front':   return <>{box({ left: 30, top: 14, height: 30 })}{mouse({ left: 20, top: 30 }, 2)}</>
      default:        return <>{box({ left: 8, top: 24 })}{mouse({ left: 48, top: 28 })}</>
    }
  }
  return (
    <div className="grid grid-cols-6 gap-3">
      {items.map(([kind, en, ar]) => (
        <div key={en} className="flex flex-col items-center rounded-xl bg-[var(--s)] pt-1.5 pb-1">
          <div className="relative" style={{ width: 86, height: 60 }}>{scene(kind)}</div>
          <div className="text-[13.5px] font-extrabold text-[var(--m)] leading-tight">{en}</div>
          <div className="text-[12px] font-bold leading-tight" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</div>
        </div>
      ))}
    </div>
  )
}

/* ── Family tree (lesson 5) ──────────────────────────────────────────────
   Three generations, full width: grandparents → their three children with
   their spouses (the cousins under the uncles and aunts) → "my" parents'
   three children with their spouses → their children. The vocabulary sits
   underneath in three columns, then the notes. */

type P = [string, string, string]
function Person({ p: [face, role, name] }: { p: P }) {
  const kaart = useContext(Kaart)
  const portrait = faceOf(role, face, name)
  return (
    <div className="flex flex-col items-center w-[60px]">
      {kaart && BOOK_PICTURES.has(portrait)
        ? <Drawing word={portrait} className="w-[34px] h-[34px] rounded-full border-2 border-[var(--m)]" />
        : <span className="w-[36px] h-[36px] rounded-full bg-white border-2 border-[var(--m)] flex items-center justify-center text-[21px] leading-none" style={EMOJI}>{face}</span>}
      <span className="mt-[2px] text-[10.5px] font-extrabold leading-tight">{name}</span>
      <span className="text-[9px] font-extrabold leading-tight text-[var(--m)] whitespace-nowrap">{role}</span>
    </div>
  )
}
const Couple = ({ a, b }: { a: P; b: P }) => (
  <div className="flex items-start justify-center"><Person p={a} /><span className="mt-[12px] text-[13px] text-[var(--m)]">❤</span><Person p={b} /></div>
)
const Pair2 = ({ a, b }: { a: P; b: P }) => (
  <div className="flex items-start justify-center gap-1"><Person p={a} /><Person p={b} /></div>
)
/** A small definition note beside the grandparents. */
const TreeNote = ({ text }: { text: string }) => (
  <div className="mx-auto max-w-[200px] rounded-lg bg-[var(--tip)] px-2 py-1 text-center text-[10.5px] font-bold leading-snug" dir={isAr(text) ? 'rtl' : 'ltr'}><Txt s={text} /></div>
)

/** The bracket from a parent down to their children (three columns). */
const Bracket = () => (
  <div className="w-full grid grid-cols-3"><div className="col-span-3 mx-[16.6%] h-[11px] border-x-2 border-t-2 border-[var(--m)] rounded-t-md" /></div>
)

/** The first edition's family (the Canva book's). */
const FAMILY_V1: FamilyPeople = {
  grandpa: ['👴', 'Grandfather', 'Abdurrahman'], grandma: ['👵', 'Grandmother', 'Safiya'],
  aunt1: ['👩', 'Aunt', 'Salma'], uncle1: ['👨', 'Uncle', 'Samir'],
  father: ['👨‍🦱', 'Father', 'Ahmed'], mother: ['👩‍🦱', 'Mother', 'Khadija'],
  uncle2: ['🧔', 'Uncle', 'Youssef'], aunt2: ['👩‍🦰', 'Aunt', 'Zaynab'],
  cousins1: [['👧', 'Cousin', 'Hala'], ['👦', 'Cousin', 'Achraf']], cousins2: [['👧', 'Cousin', 'Abir'], ['👦', 'Cousin', 'Iyad']],
  left: [['👩', 'Sister-in-law', 'Iness'], ['👨', 'Brother', 'Zaid']],
  me: [['🧑', 'Husband (me)', 'Adil'], ['👩', 'Wife (me)', 'Maysoun']],
  right: [['👩‍🦱', 'Sister', 'Ihssane'], ['🧔', 'Brother-in-law', 'Omar']],
  kidsLeft: [['👦', 'Nephew', 'Yahya'], ['👧', 'Niece', 'Maram']], kidsMe: [['👦', 'Son', 'Fares'], ['👧', 'Daughter', 'Issrae']], kidsRight: [['👦', 'Nephew', 'Salim'], ['👧', 'Niece', 'Hiba']],
  notes: [
    'Grandfather + Grandmother = Grandparents', 'Father + Mother = Parents · Husband + Wife = Spouses',
    'Son + Daughter = Children - أبناء', 'زوجة العم أو الخال تسمى أيضًا Aunt', 'زوج العمة أو الخالة يسمى أيضًا Uncle',
  ],
}
const FAMILY_VOCAB_V1: [string, string][] = [
  ['Grandfather', 'الجد'], ['Grandmother', 'الجدة'], ['Father', 'الأب'], ['Mother', 'الأم'], ['Brother', 'الأخ'], ['Sister', 'الأخت'], ['Husband', 'الزوج'],
  ['Wife', 'الزوجة'], ['Son', 'الابن'], ['Daughter', 'الابنة'], ['Grandson', 'الحفيد'], ['Granddaughter', 'الحفيدة'], ['Aunt', 'العمة / الخالة'], ['Uncle', 'العم / الخال'],
  ['Cousins', 'أبناء العم / الخال'], ['Sister-in-law', 'زوجة الأخ'], ['Brother-in-law', 'زوج الأخت'], ['Nephew', 'ابن الأخ / الأخت'], ['Niece', 'بنت الأخ / الأخت'],
]

function FamilyTree({ vocab = FAMILY_VOCAB_V1, people: p = FAMILY_V1 }: { vocab?: [string, string][]; people?: FamilyPeople }) {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionHead title="The Family Tree - شجرة العائلة" badge={<span style={EMOJI}>🌳</span>} />
      <div className="rounded-[3px] bg-white px-3 pt-2 pb-2 flex flex-col items-center gap-[2px]" dir="ltr" style={{ border: '1px solid var(--card-line, #E2DACB)', borderTop: '3px solid var(--m)' }}>
        <div className="w-full grid grid-cols-3 items-center">
          <TreeNote text={p.notes[0]} />
          <Couple a={p.grandpa} b={p.grandma} />
          <TreeNote text={p.notes[1]} />
        </div>
        <Bracket />
        <div className="w-full grid grid-cols-3">
          <Couple a={p.aunt1} b={p.uncle1} />
          <Couple a={p.father} b={p.mother} />
          <Couple a={p.uncle2} b={p.aunt2} />
        </div>
        <div className="w-full grid grid-cols-3 items-start">
          <div className="flex flex-col items-center"><span className="w-[2px] h-[8px] bg-[var(--m)]" /><Pair2 a={p.cousins1[0]} b={p.cousins1[1]} /></div>
          <div className="flex flex-col items-center"><span className="w-[2px] h-[52px] bg-[var(--m)]" /></div>
          <div className="flex flex-col items-center"><span className="w-[2px] h-[8px] bg-[var(--m)]" /><Pair2 a={p.cousins2[0]} b={p.cousins2[1]} /></div>
        </div>
        <Bracket />
        <div className="w-full grid grid-cols-3">
          <Couple a={p.left[0]} b={p.left[1]} />
          <Couple a={p.me[0]} b={p.me[1]} />
          <Couple a={p.right[0]} b={p.right[1]} />
        </div>
        <div className="w-full grid grid-cols-3">
          {[p.kidsLeft, p.kidsMe, p.kidsRight].map((k, i) => (
            <div key={i} className="flex flex-col items-center"><span className="w-[2px] h-[8px] bg-[var(--m)]" /><Pair2 a={k[0]} b={k[1]} /></div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-x-4 gap-y-[1px]" style={{ gridAutoFlow: 'column', gridTemplateRows: `repeat(${Math.ceil(vocab.length / 4)}, auto)` }}>
        {vocab.map(([en, ar]) => (
          <div key={en} className="flex items-baseline gap-1.5 border-b border-dotted border-[#CBD5E1] py-[2px] text-[11.5px]">
            <span className="font-extrabold text-[var(--m)] whitespace-nowrap">{en}</span>
            <span className="flex-1" />
            <span className="font-bold text-right leading-tight" dir="rtl" style={{ fontFamily: AR, color: GREY_TEXT }}>{ar}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {p.notes.slice(2).map(n => (
          <div key={n} className="rounded-xl bg-[var(--tip)] px-2.5 py-1 text-[11px] font-bold leading-snug" dir={isAr(n) ? 'rtl' : 'ltr'}>
            <span style={EMOJI}>💡</span> <Txt s={n} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Flags (drawn, since Windows shows flag emoji as letters) ──────── */

function Flag({ id }: { id: FlagId }) {
  const uid = useId().replace(/:/g, '')
  const w = 60, h = 40
  const v3 = (a: string, b: string, c: string) => <><rect width="20" height="40" fill={a} /><rect x="20" width="20" height="40" fill={b} /><rect x="40" width="20" height="40" fill={c} /></>
  const star = (cx: number, cy: number, r: number, fill: string) => {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const a = (-90 + i * 36) * (Math.PI / 180), rr = i % 2 ? r * 0.4 : r
      return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`
    }).join(' ')
    return <polygon points={pts} fill={fill} />
  }
  let body: ReactNode
  switch (id) {
    case 'ma': body = <><rect width={w} height={h} fill="#C1272D" /><polygon points="30,10 35.88,28.09 20.49,16.91 39.51,16.91 24.12,28.09" fill="none" stroke="#006233" strokeWidth="1.8" strokeLinejoin="round" /></>; break
    case 'eg': body = <><rect width={w} height="13.4" fill="#CE1126" /><rect y="13.3" width={w} height="13.4" fill="#fff" /><rect y="26.6" width={w} height="13.4" fill="#000" /><circle cx="30" cy="20" r="3.4" fill="#C09300" /></>; break
    case 'fr': body = v3('#0055A4', '#fff', '#EF4135'); break
    case 'it': body = v3('#009246', '#fff', '#CE2B37'); break
    case 'es': body = <><rect width={w} height={h} fill="#AA151B" /><rect y="10" width={w} height="20" fill="#F1BF00" /></>; break
    case 'sa': body = <><rect width={w} height={h} fill="#006C35" /><rect x="16" y="13" width="28" height="7" rx="2" fill="#fff" opacity=".9" /><rect x="17" y="25" width="26" height="1.8" fill="#fff" /></>; break
    case 'dz': body = <><rect width="30" height={h} fill="#006233" /><rect x="30" width="30" height={h} fill="#fff" /><path d="M33.5 12.81 A8 8 0 1 0 33.5 27.19 A7.2 7.2 0 1 1 33.5 12.81 Z" fill="#D21034" />{star(35.4, 20, 3.2, '#D21034')}</>; break
    case 'tn': body = <><rect width={w} height={h} fill="#E70013" /><circle cx="30" cy="20" r="10" fill="#fff" /><path d="M32.6 13.6 A7 7 0 1 0 32.6 26.4 A5.6 5.6 0 1 1 32.6 13.6 Z" fill="#E70013" />{star(32.6, 20, 3, '#E70013')}</>; break
    case 'gb': body = <g transform="scale(1 1.3333)">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>; break
    case 'de': body = <><rect width={w} height="13.4" fill="#000" /><rect y="13.3" width={w} height="13.4" fill="#DD0000" /><rect y="26.6" width={w} height="13.4" fill="#FFCE00" /></>; break
    case 'tr': body = <><rect width={w} height={h} fill="#E30A17" /><circle cx="24" cy="20" r="10" fill="#fff" /><circle cx="26.5" cy="20" r="8" fill="#E30A17" />{star(37, 20, 4.2, '#fff')}</>; break
    case 'cn': body = <><rect width={w} height={h} fill="#DE2910" />{star(10, 10, 6, '#FFDE00')}{star(20, 4, 2, '#FFDE00')}{star(24, 8, 2, '#FFDE00')}{star(24, 14, 2, '#FFDE00')}{star(20, 18, 2, '#FFDE00')}</>; break
    case 'us': body = <>
      <rect width={w} height={h} fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * (40 / 6.5)} width={w} height={40 / 13} fill="#B22234" />)}
      <rect width="26" height="21.5" fill="#3C3B6E" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={4 + (i % 4) * 6} cy={4 + Math.floor(i / 4) * 6.5} r="1.1" fill="#fff" />)}
    </>; break
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="54" height="36" className="shrink-0 rounded-[4px] shadow-[0_0_0_1px_#E2E8F0]" aria-label={id}>
      <defs><clipPath id={`f${uid}`}><rect width={w} height={h} rx="3" /></clipPath></defs>
      <g clipPath={`url(#f${uid})`}>{body}</g>
    </svg>
  )
}

/* ── Cover, thank-you page, contents ─────────────────────────────────── */

/** Topographic contour lines, like the cover's background. */
function Contours() {
  const centres = [[120, 160, 9], [690, 260, 8], [160, 880, 10], [650, 980, 7], [420, 600, 6]] as const
  const paths: string[] = []
  centres.forEach(([cx, cy, rings], c) => {
    for (let k = 1; k <= rings; k++) {
      const r = k * 34
      const pts = Array.from({ length: 64 }, (_, i) => {
        const a = (i / 64) * Math.PI * 2
        const rr = r * (1 + 0.13 * Math.sin(3 * a + c + k * 0.4) + 0.06 * Math.sin(5 * a + c * 2))
        return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a) * 0.8).toFixed(1)}`
      })
      paths.push(`M${pts.join('L')}Z`)
    }
  })
  return (
    <svg className="absolute inset-0" width="794" height="1123" aria-hidden>
      {paths.map((d, i) => <path key={i} d={d} fill="none" stroke="#fff" strokeOpacity="0.09" strokeWidth="2" />)}
    </svg>
  )
}

function UnionJack() {
  return (
    <svg viewBox="15 0 30 30" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-label="UK">
      <rect x="0" y="0" width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}

export function CoverPage({ info, filename }: { info: BookInfo; filename: string }) {
  return (
    <Frame info={info} label="الغلاف" filename={filename}>
      <div className="absolute inset-0" style={{ background: '#2B3990', fontFamily: AR }} dir="rtl">
        <Contours />
        <div className="absolute inset-x-0 top-[44px] flex flex-col items-center text-white">
          <div className="text-[64px] font-extrabold leading-none tracking-tight" style={{ fontFamily: HEAD }} dir="ltr">Inglizi.com</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[13px] font-bold opacity-90">.كـــوم</span>
            <span className="bg-[#111] text-white px-3 py-[1px] text-[16px] font-bold">أكاديمية إنجليزي الدولية</span>
          </div>
          <div className="mt-6 bg-white text-[#1E2A6E] rounded-full px-9 py-1.5 text-[26px] font-extrabold shadow-[0_4px_0_rgba(0,0,0,0.25)]">المستوى الأول في 30 يومًا</div>
          <div className="mt-4 text-[34px] font-extrabold">إنجليزية بالممارسة - لا بالقواعد</div>
        </div>
        <div className="absolute rounded-full" style={{ width: 420, height: 420, left: 187, top: 300, background: 'rgba(255,255,255,0.12)' }} />
        <div className="absolute rounded-full" style={{ width: 340, height: 340, left: 227, top: 340, background: '#C9D3F2' }} />
        <div className="absolute rounded-full overflow-hidden border-[10px] border-white" style={{ width: 280, height: 280, left: 257, top: 370 }}><UnionJack /></div>
        <div className="absolute inset-x-0 top-[760px] text-center text-white text-[21px] font-bold leading-[1.8] px-20">
          لن أرسل لك الكتاب فقط وأتركك - سأبقى معك في متابعة خطوة بخطوة حتى تنهي المستوى الأول
        </div>
        <div className="absolute inset-x-0 top-[862px] flex justify-center gap-5">
          {['كتاب PDF', 'فيديوهات', 'متابعة يوميًا'].map(t => (
            <span key={t} className="bg-white text-[#1E2A6E] rounded-full px-8 py-2 text-[20px] font-extrabold">{t}</span>
          ))}
        </div>
        <div className="absolute rounded-[50%] bg-white" style={{ width: 1100, height: 400, left: -153, top: 965 }} />
        <div className="absolute inset-x-0 top-[1000px] text-center text-[#1E2A6E]">
          <div className="text-[21px] font-extrabold">الأستاذ : {info.teacherAr}</div>
          <div className="mt-1 flex items-center justify-center gap-2 text-[20px] font-extrabold">
            <span>واتساب : <bdi dir="ltr">{intl(info.phone)}</bdi></span>
            <span className="w-[30px] h-[30px] rounded-full bg-[#25D366] text-white flex items-center justify-center"><Phone size={16} strokeWidth={2.6} /></span>
          </div>
        </div>
        <div className="absolute left-[40px] bottom-[26px]" dir="ltr"><CodeSlot info={info} size={78} /></div>
      </div>
    </Frame>
  )
}

const DOODLES: LucideIcon[] = [BookOpen, Pencil, Ruler, FlaskConical, Globe, Lightbulb, GraduationCap, Calculator, Microscope, Palette, Music, Atom, NotebookPen, Paperclip, Scissors, Compass]

/** The school doodles behind the thank-you and contents pages. */
/** The page before a unit: its number large, its name, and what is inside, so no lesson runs into the next. */
export function DividerPage({ info, word, number, titleAr, parts, filename, colour, pics = [] }: {
  info: BookInfo; word: string; number: number; titleAr: string; parts: string[]; filename: string; colour: { m: string; s: string }; pics?: string[]
}) {
  // La Kaart: a unit opens like the cover, blue with its number in saffron.
  if (info.series === 'lakaart') {
    const on = info.mono ? { bg: '#fff', fg: '#000', hi: '#000' } : { bg: KAART.navy, fg: KAART.paper, hi: KAART.saffron }
    return (
      <Frame info={info} label={`${word} ${number} — ${titleAr}`} filename={filename}>
        <div className="absolute inset-x-0 top-0 h-[600px]" style={{ background: on.bg, color: on.fg }} dir="ltr">
          <div className="absolute top-[56px] flex items-baseline justify-between" style={inset(56)}>
            <span className="text-[20px] font-extrabold tracking-tight">LA KAART <span style={{ color: on.hi }}>ENGLISH</span></span>
            <span className="text-[13px] font-bold opacity-80">{info.level}</span>
          </div>
          {/* The unit's own drawings as paper tiles, tilted a little, and a ring of dots: the page says what is inside before it is read. */}
          {!info.mono && pics.length > 0 && (
            <div className="absolute right-[56px] top-[120px] grid grid-cols-3 gap-[14px] w-[330px]" aria-hidden>
              {pics.map((k, i) => (
                <div key={k} className="p-[5px] shadow-lg" style={{ background: KAART.paper, transform: `rotate(${[-4, 3, -2, 4, -3, 2][i % 6]}deg) translateY(${i % 3 === 1 ? 18 : 0}px)` }}>
                  <Drawing word={k} whole className="w-full aspect-square" />
                </div>
              ))}
            </div>
          )}
          <div className="absolute rounded-full" style={{ left: -70, top: 150, width: 230, height: 230, border: `22px solid ${on.hi}`, opacity: 0.16 }} aria-hidden />
          <div className="absolute bottom-[40px]" style={inset(56)}>
            <div className="text-[34px] font-extrabold uppercase tracking-[0.34em]">{word}</div>
            <div className="text-[290px] font-extrabold leading-[0.86] tracking-tight" style={{ color: on.hi }}>{pad(number)}</div>
          </div>
        </div>
        <div className="absolute top-[600px] h-[10px] inset-x-0" style={{ background: on.hi }} />
        <div className="absolute top-[650px] bottom-[52px] flex flex-col" style={inset(56)}>
          <div dir="rtl" className="text-[32px] font-extrabold leading-snug text-[var(--k)]" style={{ fontFamily: AR }}><RtlMixed text={titleAr} /></div>
          <div className="mt-6" dir="ltr">
            {parts.map((p, i) => (
              <div key={i} className="flex items-baseline gap-4 border-t py-[9px] text-[16px] font-bold text-[var(--k)]" style={{ borderColor: '#D9D6C8' }}>
                <span className="w-6 text-[13px] font-extrabold" style={{ color: info.mono ? '#000' : KAART.navy }}>{i + 1}</span><span className="flex-1 min-w-0"><Mixed text={p} /></span>
              </div>
            ))}
          </div>
        </div>
        <Footer info={info} page={`${word} ${pad(number)}`} />
      </Frame>
    )
  }
  return (
    <Frame info={info} colour={colour} label={`${word} ${number} — ${titleAr}`} filename={filename}>
      <Doodles />
      <div className="absolute inset-x-[50px] top-[110px] bottom-[80px] flex flex-col items-center justify-center gap-6 text-center" dir="ltr">
        <div className="rounded-3xl bg-[var(--m)] text-white px-16 py-7 flex flex-col items-center">
          <span className="text-[34px] font-extrabold uppercase tracking-[0.2em]" style={{ fontFamily: HEAD }}>{word}</span>
          <span className="text-[170px] font-extrabold leading-none" style={{ fontFamily: HEAD }}>{pad(number)}</span>
        </div>
        <div dir="rtl" className="text-[34px] font-extrabold leading-snug text-[var(--m)]" style={{ fontFamily: AR }}><RtlMixed text={titleAr} /></div>
        {parts.length > 0 && (
          <div className="w-full max-w-[560px] flex flex-col gap-2">
            {parts.map((p, i) => (
              <div key={i} className="rounded-xl bg-[var(--s)] px-4 py-2 text-[17px] font-bold text-[var(--k)]"><Mixed text={p} /></div>
            ))}
          </div>
        )}
      </div>
      <Footer info={info} page={`${word} ${pad(number)}`} />
    </Frame>
  )
}

function Doodles() {
  let seed = 7
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
  const items = Array.from({ length: 34 }, (_, i) => ({
    Icon: DOODLES[i % DOODLES.length], x: (i % 6) * 135 + rnd() * 60, y: Math.floor(i / 6) * 190 + rnd() * 90 + 20,
    size: 48 + rnd() * 34, rot: rnd() * 60 - 30,
  }))
  return (
    <div className="absolute inset-0" aria-hidden>
      {items.map((d, i) => <d.Icon key={i} className="absolute opacity-[0.14]" size={d.size} strokeWidth={1.4} style={{ left: d.x, top: d.y, transform: `rotate(${d.rot}deg)`, color: 'var(--m)' }} />)}
    </div>
  )
}

/** The sign hanging from two strings ("شكراً", "الفهرس"). */
function HangingSign({ text }: { text: string }) {
  return (
    <div className="relative mx-auto" style={{ width: 230, height: 120 }}>
      <svg className="absolute inset-0" width="230" height="40" aria-hidden><line x1="40" y1="0" x2="40" y2="40" stroke="#1E2A5C" strokeWidth="1.5" strokeDasharray="2 3" /><line x1="190" y1="0" x2="190" y2="40" stroke="#1E2A5C" strokeWidth="1.5" strokeDasharray="2 3" /></svg>
      <div className="absolute inset-x-0 top-[30px] bottom-0 bg-[var(--m)] text-white rounded-xl flex items-center justify-center -rotate-2">
        <div className="absolute inset-[6px] border-2 border-dashed border-white/50 rounded-lg" />
        <span className="text-[46px] leading-none pt-2" style={{ fontFamily: AR_DISPLAY, fontWeight: 'var(--book-display-weight, 400)' }}>{text}</span>
      </div>
    </div>
  )
}

/** The heading of La Kaart's own pages (thank you, contents). */
export function KaartTitle({ info, en, ar }: { info: BookInfo; en: string; ar: string }) {
  return (
    <div className="absolute top-[40px]" style={inset(48)} dir="rtl">
      <div className="flex items-end justify-between gap-4">
        <span className="text-[44px] font-extrabold leading-none" style={{ fontFamily: AR_DISPLAY, color: info.mono ? '#000' : KAART.navy }}>{ar}</span>
        <span dir="ltr" className="text-[22px] font-bold leading-none tracking-tight text-[var(--k)]">{en}</span>
      </div>
      <div className="mt-3 h-[8px]" style={{ background: info.mono ? '#000' : KAART.saffron }} />
    </div>
  )
}

/** The open book's two contents pages. */
const SIGN_AR = /^الدرس\s*(\d+)/
export function KaartContents({ info, entries, part, filename, all }: { info: BookInfo; entries: ContentsEntry[]; part: 1 | 2; filename: string; /** The whole list on one page. */ all?: boolean }) {
  // The second page starts at Lesson 13 (Unit 11 in the PIIRMI books).
  const cut = all ? -1 : entries.findIndex(e => /(?:Lesson\s*|الدرس\s*)0?13$|^Unit\s*0?11$/.test(e.sign))
  const list = cut < 0 ? (part === 1 ? entries : []) : part === 1 ? entries.slice(0, cut) : entries.slice(cut)
  return (
    <Frame info={info} label={`الفهرس ${part}`} filename={`${filename}-${part}`}>
      <KaartTitle info={info} en={part === 1 ? 'Contents' : 'Contents, 2'} ar="الفهرس" />
      <div className="absolute top-[122px] bottom-[48px] flex flex-col" style={inset(48)} dir="rtl">
        {list.map((e, i) => {
          const starter = e.sign.match(/^Starter\s*0?(\d+)$/)
          const lesson = e.sign.match(SIGN_AR) ?? e.sign.match(/^(?:Lesson|Unit)\s*0?(\d+)$/)
          const no = starter ? starter[1] : lesson ? pad(Number(lesson[1])) : ''
          // Reviews and speaking pages sit under the lessons they follow, smaller.
          const extra = !no
          return (
            <div key={`${e.sign}-${i}`} className={`flex items-center gap-3 ${extra ? 'h-[30px] pr-[52px]' : 'h-[40px] border-t'}`} style={{ borderColor: '#E3E0D2' }}>
              {!extra && <span dir="ltr" className="w-[40px] shrink-0 text-right text-[17px] font-extrabold" style={{ color: info.mono ? '#000' : starter && !info.soft ? KAART.red : KAART.navy }}>{starter && <small className="mr-[3px] text-[11px]">S</small>}{no}</span>}
              {extra && <span dir="ltr" className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: info.mono ? '#000' : info.soft ? KAART.navy : KAART.red }}>{e.sign}</span>}
              <span dir="rtl" className={`min-w-0 truncate text-[var(--k)] ${extra ? 'text-[14px] font-medium' : 'text-[17px] font-bold'}`} style={{ fontFamily: AR }}><RtlMixed text={e.title} /></span>
              <span className="flex-1 self-end mb-[10px] border-b border-dotted" style={{ borderColor: '#B9B6A6' }} />
              <span className={`w-[34px] shrink-0 text-right font-extrabold text-[var(--k)] ${extra ? 'text-[12px]' : 'text-[14px]'}`}>{e.page}</span>
            </div>
          )
        })}
      </div>
      <Footer info={info} page={part === 1 ? 'Contents' : 'Contents 2'} />
    </Frame>
  )
}

/**
 * The PIIRMI book's contents: one clear table, the unit number, the situation in English and in Arabic,
 * and the page, each on a line of its own with room to breathe; reviews, key and word list under the units.
 */
export interface TocRow { no?: string; en: string; ar: string; page: string }
export function PiirmiContents({ info, rows, filename }: { info: BookInfo; rows: TocRow[]; filename: string }) {
  return (
    <Frame info={info} label="الفهرس" filename={filename}>
      <KaartTitle info={info} en="Contents" ar="الفهرس" />
      <div dir="ltr" className="absolute top-[118px] bottom-[52px] flex flex-col" style={inset(44)}>
        <div className="grid items-end pb-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em]" style={{ gridTemplateColumns: '56px 1fr 1fr 120px', borderBottom: `3px solid ${KAART.navy}`, color: KAART.navy, fontFamily: HEAD }}>
          <span>Unit</span><span>Situation</span><span dir="rtl" className="text-right" style={{ fontFamily: AR, letterSpacing: 0 }}>الموقف</span><span className="text-right">Page</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className={`grid items-center ${r.no ? 'flex-1' : 'h-[34px]'}`} style={{ gridTemplateColumns: '56px 1fr 1fr 120px', borderBottom: r.no ? '1px solid #E4D7BC' : undefined, marginTop: !r.no && rows[i - 1]?.no ? 10 : 0 }}>
            <span className="text-[22px] font-extrabold leading-none" style={{ color: KAART.navy, fontFamily: HEAD }}>{r.no ?? ''}</span>
            <span className={`font-extrabold leading-tight ${r.no ? 'text-[17px]' : 'text-[15px]'}`} style={{ color: KAART.navy, fontFamily: HEAD }}>{r.en}</span>
            <span dir="rtl" className={`text-right leading-tight ${r.no ? 'text-[17px]' : 'text-[15px]'}`} style={{ fontFamily: AR, fontWeight: 700, color: KAART.navy }}>{r.ar}</span>
            <span className={`text-right font-extrabold whitespace-nowrap ${r.no ? 'text-[17px]' : 'text-[14px]'}`} style={{ color: KAART.navy, fontFamily: HEAD }}><span style={{ borderBottom: `3px solid ${KAART.mustard}` }}>{r.page}</span></span>
          </div>
        ))}
      </div>
      <Footer info={info} page="Contents" />
    </Frame>
  )
}

/** A page left empty on purpose, so the one after it falls on the right side. */
export function BlankPage({ filename }: { filename: string }) {
  return <BareSheet theme={MONO} label="صفحة بيضاء (مقصودة)" filename={filename}><span /></BareSheet>
}

/** `note` (a book's copyright notice) takes the bottom of the page, in place of the buyer's line. */
export function ThanksPage({ info, filename, note }: { info: BookInfo; filename: string; note?: ReactNode }) {
  const f = info.buyerFemale
  const name = info.buyer.trim()
  const lines = [
    `أشكرك على ثقتك باقتناء هذا الكتاب، وجعلِه جزءًا من رحلتك في تعلّم اللغة الإنجليزية.`,
    `شراؤك لهذا الكتاب ليس مجرد خطوة، بل هو بداية طريق جديد نحو تطوير نفسك واكتساب مهارة ستفتح لك آفاقًا واسعة.`,
    `${f ? 'تذكّري' : 'تذكّر'} أن كل كلمة وكل تمرين هنا هو لبنة ${f ? 'تبنين' : 'تبني'} بها مستقبلك، وأن التعلّم يحتاج صبرًا ومثابرة.`,
    `${f ? 'استمرّي' : 'استمرّ'} في التقدّم، فحتى أصغر الخطوات تقرّبك من هدفك.`,
    'أتمنى لك رحلة تعليمية ممتعة وناجحة.',
    'مع خالص التقدير.',
  ]
  return (
    <Frame info={info} label="صفحة الشكر" filename={filename}>
      {info.series === 'lakaart' ? <KaartTitle info={info} en="Thank you" ar="شكرًا" /> : <>
        <Doodles />
        <div className="absolute inset-x-0 top-0"><HangingSign text="شكرًا" /></div>
      </>}
      <div className="absolute inset-x-[70px] top-[170px] text-center text-[19px] font-bold leading-[1.9]" dir="rtl" style={{ fontFamily: AR }}>
        <p className="font-extrabold">شكرًا من القلب{name ? ` يا ${name}` : ''} ❤️</p>
        {lines.map(l => <p key={l}>{l}</p>)}
        <p className="mt-10 font-extrabold">- {info.teacherAr}</p>
      </div>
      {note ? <div className="absolute left-[34px] right-[134px] bottom-[34px]">{note}</div> : name && (
        <div className="absolute inset-x-0 bottom-[60px] flex justify-center" dir="rtl" style={{ fontFamily: AR }}>
          <span className="rounded-xl bg-[var(--s)] px-5 py-1.5 text-[16px] font-bold">هذه النسخة خاصة بـ: {name}</span>
        </div>
      )}
      <div className="absolute right-[34px] bottom-[34px]"><CodeSlot info={info} size={78} /></div>
    </Frame>
  )
}

/** One line of the contents: its sign ("الدرس 7", "Starter 1"), its title, its first page. */
export interface ContentsEntry { sign: string; title: string; page: string }

export function ContentsPage({ info, lessons, entries, filename }: { info: BookInfo; lessons?: Lesson[]; entries?: ContentsEntry[]; filename: string }) {
  const list: ContentsEntry[] = entries ?? (lessons ?? []).map((l, i) => ({ sign: `الدرس ${l.n}`, title: l.titleAr, page: pad(i + 1) }))
  // A long book (Starter + lessons + reviews) gets five smaller signs a row, so it still fits one page.
  const compact = list.length > 20
  // Past thirty entries the hanging signs run off the page: a two-column list instead, read right column first.
  if (list.length > 30) return (
    <Frame info={info} label="الفهرس" filename={filename}>
      <Doodles />
      <div className="absolute inset-x-0 top-0"><HangingSign text="الفهرس" /></div>
      <div className="absolute inset-x-[30px] top-[142px] bottom-[124px] grid grid-cols-2 gap-x-5 gap-y-[5px]" dir="rtl"
        style={{ gridTemplateRows: `repeat(${Math.ceil(list.length / 2)}, minmax(0, 1fr))`, gridAutoFlow: 'column' }}>
        {list.map((e, i) => (
          <div key={`${e.sign}-${i}`} className="flex items-center gap-2 min-w-0 rounded-lg bg-white border-[1.5px] border-[var(--s)] pr-1 pl-2"
            style={info.mono ? undefined : { '--m': lessonColour(i).m, '--s': lessonColour(i).s } as CSSProperties}>
            <span className="shrink-0 w-[86px] rounded-md bg-[var(--m)] text-white text-center text-[11.5px] leading-[22px] whitespace-nowrap" style={{ fontFamily: AR_DISPLAY }}>{e.sign}</span>
            <span className={`flex-1 min-w-0 font-bold leading-[1.2] ${e.title.length > 30 ? 'text-[11px]' : 'text-[12.5px]'}`} style={{ fontFamily: AR }}><RtlMixed text={e.title} /></span>
            <span className="shrink-0 min-w-[22px] text-left text-[13px] font-extrabold text-[var(--m)]" dir="ltr">{e.page}</span>
          </div>
        ))}
      </div>
      <div className="absolute left-[34px] bottom-[30px]"><CodeSlot info={info} size={78} /></div>
    </Frame>
  )
  return (
    <Frame info={info} label="الفهرس" filename={filename}>
      <Doodles />
      <div className="absolute inset-x-0 top-0"><HangingSign text="الفهرس" /></div>
      <div className={`absolute inset-x-[34px] top-[150px] grid ${compact ? 'grid-cols-5 gap-x-3 gap-y-3' : 'grid-cols-4 gap-x-4 gap-y-5'}`} dir="rtl">
        {list.map((e, i) => (
          <div key={`${e.sign}-${i}`} className="flex flex-col items-center" style={info.mono ? undefined : { '--m': lessonColour(i).m } as CSSProperties}>
            <svg width="44" height={compact ? 14 : 20} aria-hidden><circle cx="22" cy="4" r="3.5" fill="#1E2A5C" /><line x1="22" y1="4" x2="6" y2={compact ? 14 : 20} stroke="#1E2A5C" strokeWidth="2" /><line x1="22" y1="4" x2="38" y2={compact ? 14 : 20} stroke="#1E2A5C" strokeWidth="2" /></svg>
            <span className={`relative z-10 -mt-1 bg-white border-2 border-[var(--m)] rounded-full px-3 whitespace-nowrap ${compact ? 'text-[12.5px] leading-[20px]' : 'text-[15px] leading-[24px]'}`} style={{ fontFamily: AR_DISPLAY }}>{e.sign}</span>
            <div className={`-mt-2 w-full bg-[var(--m)] text-white rounded-xl px-2 pb-2 flex items-center justify-center text-center leading-[1.25] ${compact ? 'min-h-[54px] pt-3' : 'min-h-[64px] pt-3.5'}`}
              style={{ fontFamily: AR_DISPLAY, fontSize: compact ? (e.title.length > 22 ? 12.5 : 14) : (e.title.length > 24 ? 15 : 18), transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
              <span><RtlMixed text={e.title} /></span>
            </div>
            <span className="mt-1 text-[11px] font-bold" style={{ color: GREY_TEXT }} dir="ltr">Page {e.page}</span>
          </div>
        ))}
      </div>
      <div className="absolute left-[34px] bottom-[34px]"><CodeSlot info={info} size={78} /></div>
    </Frame>
  )
}
