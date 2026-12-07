/**
 * The Level 1 book cut into its printed pages, in order: the Starter, the
 * lessons with their tests, reviews and speaking pages, and the answer key,
 * with the numbering of pages, conversations and exercises. Plain data, no
 * React: /admin/level1-book prints these pages and /lakart (the interactive
 * book) shows the same ones, so a student sees the page the class is on.
 */
import { LEVEL1_LESSONS, type Block, type Lesson } from './level1-book.ts'
import { LEVEL1_V2_LESSONS } from './level1-book-v2.ts'
import { LEVEL1_REVIEWS, LEVEL1_STARTER, STARTER_REVIEW } from './level1-book-extra.ts'
import { LEVEL1_MORE_LESSONS, LEVEL1_MORE_REVIEWS } from './level1-book-more.ts'
import { LEVEL1_TALKS } from './level1-book-talks.ts'
import { LEVEL1_TESTS } from './level1-book-tests.ts'
import { BOOK_PICTURES } from './book-pictures.ts'

export interface ContentsEntry { sign: string; title: string; page: string }

/** One printed page. */
export interface Page { key: string; lesson: Lesson; pageNo: number; label: string; filename: string; qr?: string; first: boolean; sign: string
  /** A unit's title page: not numbered, so the pages after it keep their numbers. */
  divider?: { word: string; number: number; parts: string[]; /** Which of the series colours (PALETTE), cycling. */ colourAt: number
    /** Up to six of the unit's drawn words, for the title page's mosaic. */ pics: string[] }
  /** The unit the page belongs to: a lesson 1–25 or a Starter unit 101–109 (the answer key has none). */
  unit?: number }

const LOOSE_SKIP = new Set(['this', 'that', 'not', 'can', 'much', 'back', 'bad', 'top', 'stop', 'pop', 'rid', 'mat', 'log', 'net', 'lid', 'pin', 'bat', 'tape', 'rest', 'plan', 'goal', 'news', 'man', 'men', 'mild', 'own', 'kinds'])
/** The unit's own drawn words (its word cards, then its picture examples), first six, for the title page. */
function picsInside(l: Lesson): string[] {
  const keys: string[] = []
  for (const b of walk(l.blocks)) {
    if (b.t === 'cards') for (const it of b.items) keys.push(String(it[1]).normalize('NFD').replace(/[̀-ͯ]/g, '').split('—').pop()!.trim().toLowerCase())
    else if (b.t === 'shots') for (const it of b.items) if (it[0]) keys.push(it[0])
  }
  // A unit built from tables and sentences: any drawn word in its text, a function word never.
  const loose = (JSON.stringify(l.blocks).toLowerCase().match(/[a-z]{3,}/g) ?? []).filter(w => !LOOSE_SKIP.has(w))
  return [...new Set([...keys, ...loose].filter(k => BOOK_PICTURES.has(k)))].slice(0, 6)
}

/** What a unit holds, from its headings. */
const partsInside = (l: Lesson) => [...new Set(l.blocks.flatMap(b => (b.t === 'bar' ? [b.title] : [])))].slice(0, 6)

/** A lesson's printed pages: it splits at each `pageBreak` block. */
export function partsOf(l: Lesson): (Lesson & { extra?: boolean })[] {
  const parts: { blocks: Block[]; extra?: boolean }[] = [{ blocks: [] }]
  for (const b of l.blocks) {
    if (b.t === 'pageBreak') parts.push({ blocks: [], extra: b.extra })
    else {
      // A conversation has its own page (its scene across the top, the chat under it): it never shares one with other teaching.
      const cur = parts[parts.length - 1]
      const others = cur.blocks.filter(x => x.t !== 'banner' && x.t !== 'bar' && x.t !== 'sub')
      // (Two short conversations may share a page.)
      const together = others.length === 1 && others[0].t === 'talk' && others[0].lines.length <= 10 && b.t === 'talk' && b.lines.length <= 10
      if (b.t === 'talk' && others.length && !together) parts.push({ blocks: [], extra: true })
      parts[parts.length - 1].blocks.push(b)
    }
  }
  return parts.filter(p => p.blocks.length).map(p => ({ ...l, blocks: p.blocks, extra: p.extra }))
}

/**
 * The printed book carries no exercises: they are built separately. A page that
 * is a practice page goes; an exercise block goes from whatever page it sat on.
 */
const isPractice = (p: Lesson) => p.blocks.some(b => b.t === 'banner' && /^(Practice|Test \d|Review \d|Starter Review)/.test(b.title))
const withoutExercises = <T extends Lesson>(parts: T[]): T[] =>
  parts.filter(p => !isPractice(p)).map(p => ({ ...p, blocks: p.blocks.filter(b => b.t !== 'exercise') })).filter(p => p.blocks.length)

/** Every block of a page, rows included, in reading order. */
export function* walk(blocks: Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b
    if (b.t === 'row') for (const col of b.blocks) yield* walk(col)
  }
}

/** The answer key cut into pages, by the lines each exercise's answers will take. */
function keyPages<T extends { answers: string[] }>(items: T[]): T[][] {
  const out: T[][] = []
  let used = Infinity
  for (const it of items) {
    const rows = Math.ceil(it.answers.reduce((sum, a) => sum + a.length + 5, 0) / 85)
    if (used + rows > 46) { out.push([]); used = 0 }
    out[out.length - 1].push(it)
    used += rows
  }
  return out
}

const two = (n: number) => String(n).padStart(2, '0')
/** Front-matter numbering for the Starter (i, ii, iii…): "S07" read as "507" in the footer font. */
const roman = (n: number) => [['x', 10], ['ix', 9], ['v', 5], ['iv', 4], ['i', 1]].reduce((s, [r, v]) => {
  let out = s
  while (n >= (v as number)) { out += r; n -= v as number }
  return out
}, '')

/** A unit's page in the interactive book: the code on a La Kaart page that has no recorded audio. */
export const kaartUrl = (unit?: number) =>
  `https://www.inglizi.com/lakart${unit ? `/${unit > 100 ? `s${Math.min(unit - 100, 8)}` : unit}` : ''}`

/** `prefix` starts each page's file name; `audioUrl` is the link behind a lesson's QR code. */
export function buildLevel1Pages(edition: 1 | 2, prefix: string, audioUrl: (lesson: number) => string, opts: { exercises?: boolean } = {}) {
  // The second edition's printed book leaves its exercises out; the interactive book keeps them.
  const exercises = edition === 1 || (opts.exercises ?? true)
  const parts = (l: Lesson) => (exercises ? partsOf(l) : withoutExercises(partsOf(l)))
  const out: Page[] = []
  const sign = (l: Lesson) => l.tag ?? `الدرس ${l.n}`
  let dividers = 0
  const divide = (l: Lesson, word: string, number: number, key: string, colourAt: number) => {
    dividers += 1
    out.push({ key, lesson: { ...l, blocks: [] }, pageNo: 0, label: '—', filename: `${prefix}-${word.toLowerCase()}-${two(number)}-title`, first: false, sign: sign(l),
      divider: { word, number, parts: partsInside(l), colourAt, pics: picsInside(l) }, unit: l.n })
  }
  if (edition === 2) {
    ;(exercises ? [...LEVEL1_STARTER, STARTER_REVIEW] : LEVEL1_STARTER).forEach((l, i) => {
      if (i < LEVEL1_STARTER.length) divide(l, 'Starter', i + 1, `s-title-${l.n}`, out.length - dividers)
      parts(l).forEach((p, k) => {
        const s = out.length - dividers + 1
        out.push({ key: `s-${l.n}-${k}`, lesson: p, pageNo: s, label: roman(s), filename: `${prefix}-starter-${two(s)}`, first: k === 0, sign: sign(l), unit: l.n })
      })
    })
  }
  const startMain = out.length
  const starterDividers = dividers
  // Tests and speaking pages sit among the lessons but are not counted in their numbering.
  let talkPages = 0, testPages = 0
  let extraCount = 0, run = 0   // run: added pages in a row (b, c, d)
  const nextMain = () => out.length - startMain - talkPages - testPages - extraCount - (dividers - starterDividers) + 1
  // The new edition runs on past the recorded nineteen with Lessons 20–24 and Reviews 5–6.
  const book = edition === 2 ? [...LEVEL1_V2_LESSONS, ...LEVEL1_MORE_LESSONS] : LEVEL1_LESSONS
  const reviews = [...LEVEL1_REVIEWS, ...LEVEL1_MORE_REVIEWS]
  const addMain = (l: Lesson, qr: string | undefined, file: string, unit: number) => parts(l).forEach((p, k) => {
    if (p.extra) {
      // An added page keeps the page it follows as its number, with a letter, so the recorded lessons' numbers stay.
      extraCount += 1; run += 1
      out.push({ key: `${file}-${k}`, lesson: p, pageNo: nextMain(), label: `${two(nextMain())}${String.fromCharCode(97 + run)}`, filename: `${prefix}-${file}-${k + 1}`, qr, first: false, sign: sign(l), unit })
      return
    }
    run = 0
    const n = nextMain()
    out.push({ key: `${file}-${k}`, lesson: p, pageNo: n, label: two(n), filename: `${prefix}-${file}${k ? `-${k + 1}` : ''}`, qr, first: k === 0, sign: sign(l), unit })
  })
  for (const l of book) {
    if (edition === 2) divide(l, 'Lesson', l.n, `title-${l.n}`, nextMain() - 1)
    // Audio is recorded for Lessons 1–19 only: no QR code (a dead link) on the later ones yet.
    addMain(l, edition === 2 && l.n <= 19 ? audioUrl(l.n) : undefined, `lesson-${two(l.n)}`, l.n)
    if (edition === 2 && exercises) for (const t of LEVEL1_TESTS.filter(x => x.after === l.n)) {
      testPages += 1
      out.push({ key: `test-${t.after}`, lesson: t.lesson, pageNo: testPages, label: `T${testPages}`, filename: `${prefix}-test-${two(testPages)}`, first: false, sign: sign(t.lesson), unit: l.n })
    }
    if (edition === 2 && exercises) for (const r of reviews.filter(x => x.after === l.n)) addMain(r.lesson, undefined, `review-${r.lesson.n - 200}`, l.n)
    if (edition === 2) for (const t of LEVEL1_TALKS.filter(x => x.after === l.n)) partsOf(t.lesson).forEach((p, k) => {
      talkPages += 1
      out.push({ key: `speaking-${t.after}-${k}`, lesson: p, pageNo: talkPages, label: `C${talkPages}`, filename: `${prefix}-speaking-${two(talkPages)}`, first: k === 0, sign: sign(t.lesson), unit: l.n })
    })
  }

  // Conversations and exercises are numbered across the book, in reading order.
  const talkNo = new Map<Block, number>()
  const exNo = new Map<Block, number>()
  const keyItems: { label: string; answers: string[] }[] = []
  for (const p of out) for (const b of walk(p.lesson.blocks)) {
    if (b.t === 'talk' && !b.full) talkNo.set(b, talkNo.size + 1)
    if (b.t === 'exercise') {
      exNo.set(b, exNo.size + 1)
      keyItems.push({ label: `Ex. ${exNo.size} · p. ${p.label}`, answers: b.items.map(i => i.a) })
    }
  }
  // The key runs over as many pages as its answers need.
  const keys: Page[] = (exercises ? keyPages(keyItems) : []).map((items, k) => {
    const n = nextMain() + k
    return {
      key: `answer-key-${k}`, pageNo: n, label: two(n), filename: `${prefix}-answer-key-${k + 1}`, first: k === 0, sign: 'Answer Key',
      lesson: { n: 300 + k, tag: 'Answer Key', titleAr: 'الأجوبة', blocks: [
        { t: 'banner', title: 'Answer Key - الأجوبة', icons: ['🔑', '✅'] },
        ...(k === 0 ? [{ t: 'callout', text: 'حاول أولًا، ثم صحّح. في الأسئلة المفتوحة الجواب المكتوب هنا مثال، وقد يصحّ غيره.' } as Block] : []),
        { t: 'key', items },
      ] },
    }
  })

  const all = [...out, ...keys]
  const contents: ContentsEntry[] = all.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
  return { pages: all, contents, talkNo, exNo }
}

/** One sheet side of the bound book. */
export type Slot =
  | { kind: 'cover-front' }
  | { kind: 'cover-back' }
  | { kind: 'blank' }
  | { kind: 'thanks'; /** The page behind the thank-you: copyright, ISBN. */ imprint?: boolean }
  | { kind: 'contents'; part: 1 | 2 }
  | { kind: 'page'; page: Page }

/** A page that must start a new leaf: a unit's title page, or the start of the answer key. */
const opensLeaf = (p: Page) => !!p.divider || p.key === 'answer-key-0'

/**
 * Where a sheet side (counted from 1) lies in the open book. It is bound on the
 * right and opens like an Arabic book, so a leaf's front is the left-hand page.
 */
export const sideOf = (no: number): 'right' | 'left' => (no % 2 ? 'left' : 'right')

/**
 * The book as it is bound, printed on both sides: the insides of both covers
 * stay blank, the contents face each other as one spread (the first on the
 * right), every unit opens on the front of a new leaf, and the whole comes out
 * in fours, as printers fold it.
 */
export function bindBook(pages: Page[], opts: { lean?: boolean; /** Lean binding with the thank-you and imprint pages in front of the contents. */ thanks?: boolean } = {}): Slot[] {
  // `lean` (the PIIRMI vocabulary book and workbook): no thank-you page and one contents page, facing the blank inside of the cover.
  const out: Slot[] = opts.lean
    ? [{ kind: 'cover-front' }, { kind: 'blank' }, ...(opts.thanks ? [{ kind: 'thanks' }, { kind: 'thanks', imprint: true }] as Slot[] : []), { kind: 'contents', part: 1 }]
    : [
      { kind: 'cover-front' }, { kind: 'blank' },
      { kind: 'thanks' }, { kind: 'contents', part: 1 }, { kind: 'contents', part: 2 }, { kind: 'blank' },
    ]
  for (const page of pages) {
    // The next side is out.length + 1: even means the back of a leaf.
    if (opensLeaf(page) && out.length % 2 === 1) out.push({ kind: 'blank' })
    out.push({ kind: 'page', page })
  }
  while ((out.length + 2) % 4 !== 0) out.push({ kind: 'blank' })
  out.push({ kind: 'blank' }, { kind: 'cover-back' })
  return out
}
