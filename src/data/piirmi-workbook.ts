/**
 * The PIIRMI workbook as printed pages: one practice page a unit (the unit's
 * words with their drawings, the right reply, a sentence to put in order, the
 * reading questions), the four review pages the course book already has, and
 * an answer key. Everything is made from the unit data (EVERYDAY_UNITS,
 * EXTRAS), so the workbook, the course book and /piirmi teach the same words.
 * Exercises are numbered across the book, and the key names each by number.
 * Plain data, no React.
 */
import type { Block, Lesson } from './level1-book.ts'
import type { Page, ContentsEntry } from './level1-book-pages.ts'
import { EVERYDAY_UNITS, EXTRAS, REVIEWS, GENERIC, reviewBlocks, seeded, shuffle } from './everyday-book/index.ts'
import { piirmiUrl } from './piirmi-wordbook.ts'

const two = (n: number) => String(n).padStart(2, '0')

/** A review page as the workbook's cards need it: shorter lists (6 words, 3 replies, 3 sentences), the score line counted again. */
function tight(blocks: Block[]): Block[] {
  const keep = [6, 3, 3]
  let k = 0
  const cut = blocks.map(b => (b.t === 'exercise' ? { ...b, items: b.items.slice(0, keep[k++] ?? 3) } : b))
  const total = cut.reduce((n, b) => n + (b.t === 'exercise' ? b.items.length : 0), 0)
  return cut.map(b => (b.t === 'callout' ? { ...b, text: b.text.replace(/____ \/ \d+/, `____ / ${total}`).replace(/أقل من \d+ من \d+/, `أقل من ${Math.ceil(total * 0.7)} من ${total}`) } : b))
}

export function buildPiirmiWorkbookPages(prefix: string) {
  const pages: Page[] = []
  const exNo = new Map<Block, number>()
  const answers: { page: number; label: string; items: string[] }[] = []
  const add = (key: string, unit: number | undefined, sign: string, titleAr: string, titleEn: string, blocks: Block[], first: boolean) => {
    const no = pages.length + 1
    const lesson: Lesson = { n: unit ?? 0, tag: sign, titleAr, titleEn, blocks }
    pages.push({ key, lesson, pageNo: no, label: two(no), filename: `${prefix}-${two(no)}`, first, sign, unit, qr: unit ? piirmiUrl(unit) : undefined })
    for (const b of blocks) if (b.t === 'exercise') {
      exNo.set(b, exNo.size + 1)
      answers.push({ page: no, label: `Ex. ${exNo.size}`, items: b.items.map(it => it.a) })
    }
  }

  for (const u of EVERYDAY_UNITS) {
    const r = seeded(u.n * 131 + 7)
    const x = EXTRAS[u.n]
    const sign = `Unit ${two(u.n)}`
    const plainWord = ([, en]: [string, string, string]) => !en.includes('/') && en.split(' ').length <= 3
    const words = shuffle(u.vocab.filter(plainWord), r).slice(0, 6)
    const pool = u.expressions.filter(([q, a]) => q.endsWith('?') && !GENERIC.test(a) && a.length >= 12)
    const others = EVERYDAY_UNITS.filter(o => o.n !== u.n).flatMap(o => o.expressions.filter(([q, a]) => q.endsWith('?') && !GENERIC.test(a) && a.length >= 12).map(([, a]) => a))
    const replies = shuffle(pool, r).slice(0, 2).map(([q, a]) => {
      const options = shuffle([a, ...shuffle(others, r).slice(0, 2)], r)
      return { q, a: `${'abc'[options.indexOf(a)]}) ${a}`, options }
    })
    const order = shuffle(u.expressions.map(([, a]) => a).filter(a => /[.!?]$/.test(a) && !/[,.!?;:—]/.test(a.slice(0, -1)) && a.split(' ').length >= 4 && a.split(' ').length <= 7), r).slice(0, 2).map(sentence => {
      const parts = sentence.slice(0, -1).split(' ')
      let mixed = shuffle(parts, r)
      if (mixed.join(' ') === parts.join(' ')) mixed = [...parts.slice(1), parts[0]]
      const first = (w: string) => (w === parts[0] && !/^I\b/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w)
      return { q: mixed.map(first).join(' / '), a: sentence }
    })
    const blocks: Block[] = [
      { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: [u.icons[0], '✏️'] },
      { t: 'exercise', title: 'Words - الكلمات', instr: 'Look at the pictures. Write the English word. - انظر إلى الصور واكتب الكلمة بالإنجليزية.', cols: 2, size: 13.5,
        help: words.map(([icon, en, ar]) => [`${en} ${icon}`, ar] as [string, string]), items: words.map(([, en, ar]) => ({ q: `${ar} = ___`, a: en })) },
      { t: 'exercise', title: 'Choose the right reply - اختر الردّ المناسب', instr: 'Circle a, b or c. - ضع دائرة حول الجواب الصحيح.', size: 13.5, items: replies },
      { t: 'exercise', title: 'Put the words in order - رتّب الكلمات', instr: 'Write the sentence. - اكتب الجملة.', size: 13.5, lines: true, items: order },
      { t: 'exercise', title: 'Reading - القراءة', instr: `Answer about “${u.reading.title}”. - أجب عن نص الوحدة.`, size: 13.5, lines: true, items: x.questions.slice(0, 2).map((q, i) => ({ q, a: x.answers[i] ?? '' })) },
    ]
    add(`u-${u.n}`, u.n, sign, u.titleAr, `${sign} · ${u.titleEn}`, blocks, true)
    const rv = REVIEWS.findIndex(([, to]) => to === u.n)
    if (rv >= 0) add(`review-${rv + 1}`, undefined, `Review ${rv + 1}`, 'مراجعة', `Review ${rv + 1} · Units ${REVIEWS[rv][0]}–${REVIEWS[rv][1]}`, tight(reviewBlocks(REVIEWS[rv][0], REVIEWS[rv][1], rv + 1)), true)
  }

  // The key, a page for every ten exercises.
  for (let i = 0, k = 1; i < answers.length; i += 10, k++) {
    const part = answers.slice(i, i + 10)
    add(`answer-key-${k}`, undefined, 'Answer key', 'الأجوبة', 'Answer key', [
      { t: 'banner', title: 'Answer key - الأجوبة', icons: ['🔑', '✅'] },
      { t: 'key', items: part.map(a => ({ label: `${a.label} · p. ${a.page}`, answers: a.items })) },
    ], i === 0)
  }

  const contents: ContentsEntry[] = pages.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
  return { pages, contents, exNo }
}
