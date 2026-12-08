/**
 * The LA KAART vocabulary book as printed pages: every unit's words (the Starter
 * and Lessons 1–25) laid out as picture cards with the book's own drawings, the
 * words without a drawing listed under them, then the unit's example sentences
 * as picture cards, and an A–Z index at the back. The words and sentences are
 * the ones the course book and the app teach (unitContent), so the three never
 * drift apart. Plain data, no React: /admin/level1-wordbook prints it with the
 * course book's renderer and look.
 */
import type { Block, Lesson } from './level1-book.ts'
import type { Page, ContentsEntry } from './level1-book-pages.ts'
import { kaartUrl } from './level1-book-pages.ts'
import { LAKART_UNITS, unitContent } from './lakart-app.ts'
import { BOOK_PICTURES } from './book-pictures.ts'
import { KPLUS, type KItem } from './lakart-vocab-plus.ts'

const two = (n: number) => String(n).padStart(2, '0')
/** Lesson 3's country cards show the real flag (a drawn flag per country: public/books/lakaart/pictures/flag-xx), never a landmark. */
const FLAGS: Record<string, string> = { morocco: 'ma', uk: 'gb', usa: 'us', france: 'fr', spain: 'es', germany: 'de', turkey: 'tr', egypt: 'eg', china: 'cn', 'saudi arabia': 'sa', italy: 'it', tunisia: 'tn', algeria: 'dz' }
const flagKey = (en: string) => {
  const m = /^(?:the )?([A-Za-z ]+?)\.\s+[A-Z][a-z]+\.?$/.exec(en.trim())
  const code = m && FLAGS[m[1].toLowerCase()]
  return code ? `flag-${code}` : ''
}

const keyOf = (en: string) => en.toLowerCase().replace(/^(a|an) /, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
/** A word as the index lists it: phonics "A — apple" is "apple", and no article leads. */
const headword = (en: string) => en.split('—').pop()!.trim().replace(/^(a|an|the) /i, '')
const clean = (ar: string) => ar.replace(/\s*\(.*?\)\s*/g, '').trim() || ar

/** Drawn words per picture page: four rows of four. */
const PER_PAGE = 16
/** Index entries per page (three columns). */
const INDEX_PER_PAGE = 36


/** The extra vocabulary of a unit (lakart-vocab-*.ts): the same four pages in every unit, like the PIIRMI vocabulary book. */
const kKey = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const kMistakes = (items: [string, string, string][]): Block => ({
  t: 'grid',
  rows: [
    { dark: true, cells: ['✗  Wrong', '✓  Right', 'لماذا؟'], span: [4, 4, 5], size: 13 },
    ...items.map(([wrong, right, why]) => ({ cells: [wrong, right, `‏${why}`], span: [4, 4, 5], size: 13.5 })),
  ],
})
/** Words as drawn cards (or, with sentences, picture sentences); the ones without a drawing as plain lines under them. */
function kWords(items: KItem[], title: string, icon: string, examples: boolean, cols: number): Block[] {
  const drawn = items.filter(([en]) => BOOK_PICTURES.has(kKey(en)))
  const plain = items.filter(([en]) => !BOOK_PICTURES.has(kKey(en)))
  const out: Block[] = [{ t: 'bar', title, icon, tone: 'vocab' }]
  if (drawn.length) out.push(examples
    ? { t: 'shots', cols, items: drawn.map(([en, ar, ex]) => [kKey(en), ex || cap(en), `${en} · ${ar}`] as [string, string, string]) }
    : { t: 'cards', cols, items: drawn.map(([en, ar]) => ['', cap(en), ar] as [string, string, string]) })
  if (plain.length) out.push({ t: 'pairs', cols: 2, size: 13.5, items: plain.map(([en, ar]) => [cap(en), ar] as [string, string]) })
  return out
}

export function buildWordbookPages(prefix: string) {
  const pages: Page[] = []
  const entries: { en: string; ar: string; unit: string }[] = []
  let no = 0
  const push = (key: string, unit: number | undefined, sign: string, titleAr: string, titleEn: string, blocks: Block[], first: boolean, label?: string) => {
    no += 1
    const lesson: Lesson = { n: unit ?? 0, tag: sign, titleAr, titleEn, blocks }
    pages.push({ key, lesson, pageNo: no, label: label ?? two(no), filename: `${prefix}-${two(no)}`, first, sign, unit })
  }

  /** The extra vocabulary of a unit: two pages (thirty words, then sentences, questions and mistakes). */
  const addExtras = (u: (typeof LAKART_UNITS)[number], first = false) => {
    const kp = KPLUS[u.n]
    if (!kp) return
    const sign = u.label
    {
      const banner = (icon: string): Block => ({ t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icon, icon] })
      for (const it of [...kp.g1, ...kp.g2, ...kp.g3, ...kp.more]) entries.push({ en: cap(headword(it[0])), ar: clean(it[1]), unit: u.label.replace('Lesson ', 'L').replace('Starter ', 'S') })
      const t = `${u.label} · ${u.titleEn}`
      // Two pages: thirty words in three sections of ten (five in a row), then the sentences, questions and mistakes.
      const all = [...kp.g1, ...kp.g2, ...kp.g3, ...kp.more].map(([en, ar]): KItem => [en, ar])
      const sections: [string, string, KItem[]][] = [
        ['More words - المزيد من الكلمات', '🖼️', all.slice(0, 10)],
        ['Words you will meet - كلمات ستقابلها', '🧩', all.slice(10, 20)],
        ['Useful words - كلمات مفيدة', '📝', all.slice(20, 30)],
      ]
      push(`kx-${u.n}`, u.n, sign, u.titleAr, t, [banner('🔤'), ...sections.flatMap(([title, icon, items]) => kWords(items, title, icon, false, 5))], first)
      push(`kq-${u.n}`, u.n, sign, u.titleAr, t, [
        banner('💬'),
        { t: 'bar', title: 'Useful sentences - جمل مفيدة', icon: '💬', tone: 'expressions' },
        { t: 'shots', cols: 6, items: kp.talk.map(([en, ar], i) => [`kv${u.n}-${i + 1}`, en, ar] as [string, string, string]) },
        { t: 'bar', title: 'Questions and answers - أسئلة وأجوبة', icon: '❓', tone: 'conversation' },
        { t: 'qacards', cols: 3, items: kp.qa.map(([q, a, qAr, aAr], i) => [`kq${u.n}-${i + 1}`, q, a, qAr, aAr] as [string, string, string, string, string]) },
        { t: 'bar', title: 'Say it right - قلها صحيحة', icon: '⚠️', tone: 'answers' },
        kMistakes(kp.mistakes),
      ], false)
    }
  }

  for (const u of LAKART_UNITS) {
    const c = unitContent(u.n)
    const seen = new Set<string>()
    const words = c.words.filter(w => /[A-Za-z]/.test(w.en) && !seen.has(w.en.toLowerCase()) && !!seen.add(w.en.toLowerCase()))
    if (words.length < 4) { addExtras(u, true); continue }
    const drawn = words.filter(w => BOOK_PICTURES.has(keyOf(w.en)))
    const plain = words.filter(w => !BOOK_PICTURES.has(keyOf(w.en)))
    const sign = u.label
    for (const w of words) entries.push({ en: cap(headword(w.en)), ar: clean(w.ar), unit: u.label.replace('Lesson ', 'L').replace('Starter ', 'S') })

    const chunks: typeof drawn[] = []
    // Even pages: 18 words make two pages of nine, not sixteen and two.
    const size = Math.ceil(drawn.length / Math.max(1, Math.ceil(drawn.length / PER_PAGE)))
    for (let i = 0; i < drawn.length; i += size) chunks.push(drawn.slice(i, i + size))
    if (!chunks.length) chunks.push([])
    chunks.forEach((chunk, k) => {
      const last = k === chunks.length - 1
      const blocks: Block[] = [
        { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icon, '🔤'] },
        { t: 'bar', title: k ? `Picture words ${k + 1} - كلمات بالصور` : 'Picture words - كلمات بالصور', icon: '🖼️' },
      ]
      if (chunk.length) blocks.push({ t: 'cards', cols: 4, items: chunk.map(w => ['', cap(w.en), clean(w.ar)] as [string, string, string]) })
      if (last && plain.length) {
        blocks.push({ t: 'bar', title: 'More words - كلمات أخرى', icon: '📝' })
        blocks.push({ t: 'pairs', cols: 3, size: 12.5, items: plain.map(w => [cap(w.en), clean(w.ar)] as [string, string]) })
      }
      push(`w-${u.n}-${k}`, u.n, sign, u.titleAr, `${u.label} · ${u.titleEn}`, blocks, k === 0)
    })

    const sentences = c.sentences.slice(0, 9)
    if (sentences.length >= 4) {
      push(`s-${u.n}`, u.n, sign, u.titleAr, `${u.label} · ${u.titleEn}`, [
        { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icon, '💬'] },
        { t: 'bar', title: 'In a sentence - في جملة', icon: '💬' },
        { t: 'shots', cols: 3, items: sentences.map(s => [flagKey(s.en), s.en, s.ar] as [string, string, string?]) },
      ], false)
    }

    addExtras(u)
  }

  // The A–Z index: every word once, with the unit it comes from.
  const byWord = new Map<string, { en: string; ar: string; unit: string }>()
  for (const e of entries) if (!byWord.has(e.en.toLowerCase())) byWord.set(e.en.toLowerCase(), e)
  const sorted = [...byWord.values()].sort((a, b) => a.en.localeCompare(b.en))
  for (let i = 0, k = 0; i < sorted.length; i += INDEX_PER_PAGE, k++) {
    const part = sorted.slice(i, i + INDEX_PER_PAGE)
    push(`index-${k}`, undefined, 'Index', 'الفهرس الأبجدي', 'A–Z Index', [
      { t: 'banner', title: `A–Z Index - الفهرس الأبجدي`, icons: ['🔎', '🔤'] },
      { t: 'bar', title: `${part[0].en.charAt(0)} – ${part[part.length - 1].en.charAt(0)}`, icon: '🔤' },
      { t: 'pairs', cols: 2, size: 12.5, side: true, items: part.map(e => [e.en, `${clean(e.ar)}  ·  ${e.unit}`] as [string, string]) },
    ], k === 0)
  }

  const contents: ContentsEntry[] = pages.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
  for (const p of pages) p.qr = kaartUrl(p.unit)
  return { pages, contents }
}
