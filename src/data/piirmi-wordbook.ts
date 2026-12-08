/**
 * The PIIRMI vocabulary book as printed pages. It completes the Student's Book instead of repeating it: nothing
 * here is a word or an expression the Student's Book teaches (a unit test checks, and also against LA KAART and
 * the other units). Every unit: thirty extra words in three groups and ten more, all with drawings, the first group
 * with each word in a sentence; useful sentences in two groups, each with its scene; the first units add a page of
 * questions and answers; and the word partners (drawn), with the common mistakes Arabic speakers make as a table. Before the units: how to use the book and
 * a progress tracker; after them an A–Z index of the extra words. The content is in piirmi-vocab-extra*.ts and
 * piirmi-vocab-notes.ts; plain data, no React: /admin/piirmi-wordbook prints it.
 */
import type { Block, Lesson } from './level1-book.ts'
import type { Page, ContentsEntry } from './level1-book-pages.ts'
import { EVERYDAY_UNITS } from './everyday-book/index.ts'
import { EXTRA_VOCAB, type WordGroup } from './piirmi-vocab-extra.ts'
import { BOOK_PICTURES } from './book-pictures.ts'
import { VOCAB_NOTES } from './piirmi-vocab-notes.ts'
import { MORE_WORDS } from './piirmi-vocab-more.ts'
import { PLUS } from './piirmi-vocab-plus.ts'

const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const two = (n: number) => String(n).padStart(2, '0')
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const headword = (en: string) => en.replace(/^(a|an|the|to|some) /i, '')

/** Key words fill a page of 4 × 4 cards; the unit's extra words share the next page with its word partners. */
const INDEX_PER_PAGE = 24
/** The QR code of a page: the unit's audio (public, no sign-in), or the audio library's home. */
export const piirmiUrl = (unit?: number) => `https://www.inglizi.com/audio${unit ? `/piirmi-vocab/${unit}` : ''}`

/** Word partners as a list with an arrow before each pair (units without pictures for them yet). */
const partnerBlocks = (items: [string, string][]): Block[] => [
  { t: 'bar', title: 'Word partners - كلمات تتلازم', icon: '🔗', tone: 'conversation' },
  { t: 'pairs', cols: 2, size: 13.5, items: items.map(([en, ar]) => [`➜  ${en}`, ar] as [string, string]) },
]
/** Word partners with a scene each (public/books/lakaart/pictures/p01-1 …), three to a row. */
const partnerPictures = (items: [string, string][], unit: number): Block[] => [
  { t: 'bar', title: 'Word partners - كلمات تتلازم', icon: '🔗', tone: 'conversation' },
  { t: 'shots', cols: 6, items: items.map(([en, ar], i) => [`p${two(unit)}-${i + 1}`, en, ar] as [string, string, string]) },
]
/** The common mistakes as a table: wrong, right, why. */
const mistakeTable = (items: [string, string, string][]): Block => ({
  t: 'grid',
  rows: [
    { dark: true, cells: ['✗  Wrong', '✓  Right', 'لماذا؟'], span: [4, 4, 5], size: 13 },
    ...items.map(([wrong, right, why]) => ({ cells: [wrong, right, `‏${why}`], span: [4, 4, 5], size: 13.5 })),
  ],
})

export function buildPiirmiWordbookPages(prefix: string) {
  const pages: Page[] = []
  const entries: { en: string; ar: string; unit: string }[] = []
  let no = 0
  const push = (key: string, unit: number | undefined, sign: string, titleAr: string, titleEn: string, blocks: Block[], first: boolean) => {
    no += 1
    const lesson: Lesson = { n: unit ?? 0, tag: sign, titleAr, titleEn, blocks }
    pages.push({ key, lesson, pageNo: no, label: two(no), filename: `${prefix}-${two(no)}`, first, sign, unit })
  }

  // Before the units: how the book is used, and a tracker the student ticks as each page is done.
  push('how', undefined, 'Start', 'كيف تستعمل هذا الكتاب', 'How to use this book', [
    { t: 'banner', title: 'How to use this book - كيف تستعمل هذا الكتاب', icons: ['📘', '🔤'] },
    { t: 'callout', text: 'Everything in this book is new. None of these words or sentences are in the Student’s Book: this is the extra vocabulary that lets you say more. - كل ما في هذا الكتاب جديد: لا توجد هذه الكلمات والجمل في كتاب الطالب، فهي المفردات الإضافية التي تجعلك تقول أكثر.' },
    { t: 'bar', title: 'Four pages for every unit - أربع صفحات لكل وحدة', icon: '🧭' },
    { t: 'steps', items: [['Picture words', 'كلمات بالصور', 'vocab'], ['More words', 'كلمات وتلازمات', 'vocab'], ['Useful sentences', 'جمل مفيدة', 'expressions'], ['Say it right', 'قلها صحيحة', 'answers']] },
    { t: 'bar', title: 'Ten minutes a day - عشر دقائق في اليوم', icon: '⏱️' },
    { t: 'bullets', cols: 1, size: 15, items: [
      'First study the unit in the Student’s Book. Then use this book to go further. - ادرس الوحدة أولًا في كتاب الطالب، ثم استعمل هذا الكتاب لتذهب أبعد.',
      'Day 1: the picture words. Look at the drawing, say the word and read the example aloud. - اليوم الأول: الكلمات بالصور، انظر إلى الرسم وانطق الكلمة واقرأ المثال بصوت عالٍ.',
      'Day 2: more words and word partners. Learn the pairs, not single words. - اليوم الثاني: كلمات أخرى وكلمات تتلازم؛ تعلّم الثنائيات لا الكلمات المفردة.',
      'Day 3: the useful sentences. Learn the ones you would really say, not all of them. - اليوم الثالث: الجمل المفيدة، احفظ ما ستقوله فعلًا لا كل شيء.',
      'Day 4: say it right. Cover the red column and correct each mistake yourself. - اليوم الرابع: غطِّ العمود الأحمر وصحّح كل خطأ بنفسك.',
    ] },
    { t: 'callout', text: 'A word you can only recognise is not yet yours. When you can use it in a sentence of your own, it is yours. - الكلمة التي تتعرّف عليها فقط ليست ملكك بعد؛ تصبح ملكك حين تستعملها في جملة من عندك.' },
  ], true)
  push('track', undefined, 'Start', 'سجل التقدّم', 'Progress tracker', [
    { t: 'banner', title: 'Progress tracker - سجل التقدّم', icons: ['✅', '🔤'] },
    { t: 'bar', title: 'Tick each page when you can use its words - ضع علامة عند كل صفحة أتقنتها', icon: '✅' },
    { t: 'grid', rows: [
      { dark: true, cells: ['Unit', 'Pictures', 'More words', 'Sentences', 'Say it right'], span: [4, 2, 2, 2, 2], size: 12 },
      ...EVERYDAY_UNITS.map(u => ({ cells: [`${two(u.n)} · ${u.titleEn}`, '☐', '☐', '☐', '☐'], span: [4, 2, 2, 2, 2], size: 13 })),
    ] },
  ], false)

  for (const u of EVERYDAY_UNITS) {
    const plus = PLUS[u.n]
    const base = EXTRA_VOCAB[u.n]
    const extra = { words: base.words.map((g, i) => ({ ...g, items: [...g.items, ...(plus?.words[i] ?? [])] })), talk: base.talk }
    const notes = VOCAB_NOTES[u.n]
    const sign = `Unit ${two(u.n)}`
    for (const g of extra.words) for (const [en, ar] of g.items) entries.push({ en: cap(headword(en)), ar, unit: `U${two(u.n)}` })
    for (const [en, ar] of MORE_WORDS[u.n]) entries.push({ en: cap(headword(en)), ar, unit: `U${two(u.n)}` })
    const banner = (icon: string): Block => ({ t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icons[0], icon] })
    const heading = (g: { en: string; ar: string }, icon: string, tone: string): Block => ({ t: 'bar', title: `${g.en} - ${g.ar}`, icon, tone })
    /** A group of words: the drawn ones as picture cards (or, with examples, picture sentences); the rest as plain lines. */
    const section = (g: WordGroup, examples: boolean): Block[] => {
      const drawn = g.items.filter(([en]) => BOOK_PICTURES.has(keyOf(en)))
      const plain = g.items.filter(([en]) => !BOOK_PICTURES.has(keyOf(en)))
      const out: Block[] = [heading(g, '🖼️', 'vocab')]
      if (drawn.length) out.push(examples
        ? { t: 'shots', cols: 4, items: drawn.map(([en, ar, ex]) => [keyOf(en), ex || cap(en), `${en} · ${ar}`] as [string, string, string]) }
        : { t: 'cards', cols: 5, items: drawn.map(([en, ar]) => ['', cap(en), ar] as [string, string, string]) })
      if (plain.length) out.push(examples
        ? { t: 'wordList', cols: 2, items: plain.map(([en, ar, ex]) => [en, ar, ex ?? ''] as [string, string, string]) }
        : { t: 'pairs', cols: 2, size: 13.5, items: plain.map(([en, ar]) => [cap(en), ar] as [string, string]) })
      return out
    }

    push(`w-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [banner('🔤'), ...section(extra.words[0], true), ...section(extra.words[1], false)], true)
    push(`m-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [
      banner('📝'), ...section(extra.words[2], false),
      ...section({ en: 'Ten more words', ar: 'عشر كلمات أخرى', items: MORE_WORDS[u.n] }, false),
          ], false)
    let si = 0
    /** A group of sentences: each with its own scene when drawn (`v01-3`; the added ones `v01-x1`), otherwise as plain lines. */
    const sentences = (g: WordGroup, gi: number): Block[] => {
      const rows = g.items.map(([en, ar]) => { si += 1; return { key: `v${two(u.n)}-${si}`, en, ar } })
      const add = plus?.talk[gi]
      if (add) rows.push({ key: `v${two(u.n)}-x${gi + 1}`, en: add[0], ar: add[1] })
      const drawn = rows.filter(r => BOOK_PICTURES.has(r.key)), plain = rows.filter(r => !BOOK_PICTURES.has(r.key))
      const out: Block[] = [heading(g, '💬', 'expressions')]
      if (drawn.length) out.push({ t: 'shots', cols: 3, items: drawn.map(r => [r.key, r.en, r.ar] as [string, string, string]) })
      if (plain.length) out.push({ t: 'pairs', cols: 1, size: 15, items: plain.map(r => [r.en, r.ar] as [string, string]) })
      return out
    }
    push(`s-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [banner('💬'), ...extra.talk.flatMap(sentences)], false)
    // One page for the questions, the word partners (drawn, six in a row) and the common mistakes.
    if (plus) push(`q-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [
      banner('❓'),
      { t: 'bar', title: 'Questions and answers - أسئلة وأجوبة', icon: '❓', tone: 'conversation' },
      { t: 'qacards', cols: 3, items: plus.qa.map(([q, a, qAr, aAr], i) => [`q${two(u.n)}-${i + 1}`, q, a, qAr, aAr] as [string, string, string, string, string]) },
      ...partnerPictures(notes.partners, u.n),
      { t: 'bar', title: 'Say it right - قلها صحيحة', icon: '⚠️', tone: 'answers' },
      mistakeTable(notes.mistakes),
    ], false)
    else push(`r-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, [
      banner('⚠️'), ...partnerBlocks(notes.partners),
      { t: 'bar', title: 'Say it right - قلها صحيحة', icon: '⚠️', tone: 'answers' },
      mistakeTable(notes.mistakes),
    ], false)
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
