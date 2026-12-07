/**
 * The PIIRMI vocabulary book as printed pages: every unit's words and extra
 * words (24 a unit) as picture cards with the academy's drawings, the unit's
 * useful answers as picture sentences, and an A–Z index at the back. The
 * words come from the everyday book (EVERYDAY_UNITS, EXTRAS), so the book,
 * the app and this vocabulary book never drift apart. Plain data, no React:
 * /admin/piirmi-wordbook prints it with the course book's renderer and look
 * (the LA KAART layout in PIIRMI's red, orange and cream).
 */
import type { Block, Lesson } from './level1-book.ts'
import type { Page, ContentsEntry } from './level1-book-pages.ts'
import { EVERYDAY_UNITS } from './everyday-book/index.ts'
import { EXTRAS } from './everyday-book/extras.ts'
import { BOOK_PICTURES } from './book-pictures.ts'

const two = (n: number) => String(n).padStart(2, '0')
const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const headword = (en: string) => en.replace(/^(a|an|the|to|some) /i, '')

/** Drawn words per picture page: three rows of four. */
const PER_PAGE = 12
const INDEX_PER_PAGE = 24
export const piirmiUrl = (unit?: number) => `https://www.inglizi.com/piirmi${unit ? `/${unit}` : ''}`

export function buildPiirmiWordbookPages(prefix: string) {
  const pages: Page[] = []
  const entries: { en: string; ar: string; unit: string }[] = []
  let no = 0
  const push = (key: string, unit: number | undefined, sign: string, titleAr: string, titleEn: string, blocks: Block[], first: boolean) => {
    no += 1
    const lesson: Lesson = { n: unit ?? 0, tag: sign, titleAr, titleEn, blocks }
    pages.push({ key, lesson, pageNo: no, label: two(no), filename: `${prefix}-${two(no)}`, first, sign, unit })
  }

  for (const u of EVERYDAY_UNITS) {
    const seen = new Set<string>()
    const words = [...u.vocab, ...(EXTRAS[u.n]?.extra ?? [])].map(([, en, ar]) => ({ en, ar }))
      .filter(w => !seen.has(w.en.toLowerCase()) && !!seen.add(w.en.toLowerCase()))
    const drawn = words.filter(w => BOOK_PICTURES.has(keyOf(w.en)))
    const plain = words.filter(w => !BOOK_PICTURES.has(keyOf(w.en)))
    const sign = `Unit ${two(u.n)}`
    for (const w of words) entries.push({ en: cap(headword(w.en)), ar: w.ar, unit: `U${two(u.n)}` })

    const size = Math.ceil(drawn.length / Math.max(1, Math.ceil(drawn.length / PER_PAGE)))
    const chunks: typeof drawn[] = []
    for (let i = 0; i < drawn.length; i += size) chunks.push(drawn.slice(i, i + size))
    if (!chunks.length) chunks.push([])
    chunks.forEach((chunk, k) => {
      const last = k === chunks.length - 1
      const blocks: Block[] = [
        { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icons[0], '🔤'] },
        { t: 'bar', title: k ? `Picture words ${k + 1} - كلمات بالصور` : 'Picture words - كلمات بالصور', icon: '🖼️' },
      ]
      if (chunk.length) blocks.push({ t: 'cards', cols: 4, items: chunk.map(w => ['', cap(w.en), w.ar] as [string, string, string]) })
      if (last && plain.length) {
        blocks.push({ t: 'bar', title: 'More words - كلمات أخرى', icon: '📝' })
        blocks.push({ t: 'pairs', cols: 3, size: 12.5, items: plain.map(w => [cap(w.en), w.ar] as [string, string]) })
      }
      push(`w-${u.n}-${k}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, blocks, k === 0)
    })

    // The unit's answers, as sentences: "I usually wake up at seven." with its Arabic.
    const sentences = u.expressions.slice(0, 9).map(([, a, , aAr]) => [a, aAr] as [string, string])
    if (sentences.length >= 4) {
      push(`s-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [
        { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icons[0], '💬'] },
        { t: 'bar', title: 'In a sentence - في جملة', icon: '💬' },
        { t: 'shots', cols: 3, items: sentences.map(([en, ar]) => ['', en, ar] as [string, string, string?]) },
      ], false)
    }
  }

  const byWord = new Map<string, { en: string; ar: string; unit: string }>()
  for (const e of entries) if (!byWord.has(e.en.toLowerCase())) byWord.set(e.en.toLowerCase(), e)
  const sorted = [...byWord.values()].sort((a, b) => a.en.localeCompare(b.en))
  for (let i = 0, k = 0; i < sorted.length; i += INDEX_PER_PAGE, k++) {
    const part = sorted.slice(i, i + INDEX_PER_PAGE)
    push(`index-${k}`, undefined, 'Index', 'الفهرس الأبجدي', 'A–Z Index', [
      { t: 'banner', title: `A–Z Index - الفهرس الأبجدي`, icons: ['🔎', '🔤'] },
      { t: 'bar', title: `${part[0].en.charAt(0)} – ${part[part.length - 1].en.charAt(0)}`, icon: '🔤' },
      { t: 'grid', rows: [{ dark: true, cells: ['English', 'العربية', 'Unit'], span: [5, 5, 1], size: 13 }, ...part.map(e => ({ cells: [e.en, e.ar, e.unit.slice(1)], span: [5, 5, 1], size: 15 }))] },
    ], k === 0)
  }

  const contents: ContentsEntry[] = pages.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
  for (const p of pages) p.qr = piirmiUrl(p.unit)
  return { pages, contents }
}
