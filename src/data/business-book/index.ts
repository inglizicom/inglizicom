import type { Block } from '../level1-book.ts'
import { AVATARS, KIND_TONE, type EverydayKind } from '../everyday-book/tones.ts'
import { GENERIC, keyLines, markRegex, seeded, shuffle, split, type EverydayPage } from '../everyday-book/index.ts'
import type { BusinessUnit } from './types.ts'
import { BUSINESS_1_5 } from './units-1.ts'
import { BUSINESS_6_9 } from './units-2.ts'
import { BUSINESS_10_13 } from './units-3.ts'
import { BUSINESS_14_17 } from './units-4.ts'
import { BUSINESS_18_23 } from './units-5.ts'
import { BUSINESS_PLAN, PARTS } from './plan.ts'

/**
 * English for Work, laid out as pages for the Level 1 book's renderer (printed from /admin/business-book).
 * Each unit: vocabulary · useful expressions · conversation · reading + "Make it yours" · reading check.
 * A review follows every group of units (REVIEWS), then the answer key and the A-Z word list. The index it
 * follows, and the courses it was drawn from, are in plan.ts.
 */

export const BUSINESS_UNITS: BusinessUnit[] = [...BUSINESS_1_5, ...BUSINESS_6_9, ...BUSINESS_10_13, ...BUSINESS_14_17, ...BUSINESS_18_23]

/** A review after each part of the plan (the courses read put one after every three or four units). */
export const BUSINESS_REVIEWS: [number, number][] = [[1, 5], [6, 9], [10, 13], [14, 17], [18, 23]]

export const BUSINESS_AVATARS: Record<string, string> = { ...AVATARS, DUBOIS: '👨🏼', MANAGER: '🧑‍💼', BENANI: '👨🏾', RECEPTIONIST: '💁', SELLER: '🧑‍🌾' }

const pad = (n: number) => String(n).padStart(2, '0')
const WORDS_PER_PAGE = 44

export type BusinessPage = EverydayPage

/** Two short drills a unit, from its own content: Arabic -> English words, and words to put in order. */
function drills(u: BusinessUnit) {
  const r = seeded(u.n * 31 + 7)
  const words = shuffle(u.vocab.filter(([, en]) => !en.includes('/') && en.split(' ').length <= 3), r).slice(0, 6)
  const order = shuffle(u.expressions.flatMap(([q, a]) => [q, a]).filter(s => /[.!?]$/.test(s) && !/[,.!?;:—]/.test(s.slice(0, -1)) && s.split(' ').length >= 4 && s.split(' ').length <= 8), r).slice(0, 3)
    .map(sentence => {
      const parts = sentence.slice(0, -1).split(' ')
      let mixed = shuffle(parts, r)
      if (mixed.join(' ') === parts.join(' ')) mixed = [...parts.slice(1), parts[0]]
      const first = (w: string) => (w === parts[0] && !/^I/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w)
      return { q: mixed.map(first).join(' / '), a: sentence }
    })
  return { words, order }
}

function unitPages(u: BusinessUnit): BusinessPage[] {
  const page = (kind: EverydayKind, titleEn: string, blocks: Block[]): BusinessPage =>
    ({ n: u.n, tag: `Unit ${pad(u.n)}`, titleAr: u.titleAr, titleEn: `${u.titleEn} · ${titleEn}`, kind, unit: u.n, blocks })
  return [
    page('vocab', 'Vocabulary', [
      { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: u.icons, tone: 'vocab' },
      { t: 'callout', text: u.goal },
      { t: 'bar', title: 'Vocabulary - المفردات', icon: '📚', tone: 'vocab' },
      { t: 'tiles', items: u.vocab, cols: 4, start: 0 },
      { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Notice - لاحظ', size: 14, items: u.notice },
    ]),
    page('expressions', 'Useful expressions', [
      { t: 'bar', title: 'Useful expressions - عبارات مفيدة', icon: '💬', tone: 'expr' },
      { t: 'qacards', cols: 2, items: u.expressions.map(([q, a, qAr, aAr], i) => [`bz${pad(u.n)}-${i + 1}`, q, a, qAr, aAr] as [string, string, string, string, string]) },
      { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Practise - تدرّب 🎭', size: 14, items: [
        'Read each question aloud. Cover the answer and say it from memory. - اقرأ كل سؤال بصوت مرتفع. غطِّ الجواب وقله من ذاكرتك.',
        'Work with a partner: one asks, the other answers. Then change roles. - اعمل مع زميل: واحد يسأل والآخر يجيب. ثم بدّلا الأدوار.',
        'Now answer the same questions about your own work. - والآن أجب عن الأسئلة نفسها عن عملك أنت.',
      ] },
      { t: 'lines', n: 3, grow: true },
    ]),
    page('talk', 'Conversation', [
      { t: 'bar', title: 'Conversation - المحادثة', icon: '🗣️', tone: 'talk' },
      { t: 'script', lines: u.talk, avatars: BUSINESS_AVATARS, mark: markRegex(u), keys: keyLines(u) },
    ]),
    page('reading', 'Reading', [
      { t: 'bar', title: 'Reading - القراءة', icon: '📖', tone: 'reading' },
      { t: 'text', label: u.reading.title, body: u.reading.body.join('\n'), size: 16.5, plain: true, mark: markRegex(u) },
      { t: 'bar', title: 'Make it yours - اجعلها خاصة بك', icon: '✍️', tone: 'practice' },
      { t: 'bullets', items: u.yours, size: 14.5 },
      { t: 'lines', n: 2, grow: true },
    ]),
    page('check', 'Reading check', [
      { t: 'bar', title: 'Reading check - اختبر فهمك', icon: '✅', tone: 'reading' },
      { t: 'exercise', title: 'True or False? - صحيح أم خطأ؟', instr: 'Circle True or False. - ضع دائرة حول الجواب.', size: 14,
        items: u.tf.map(([q]) => ({ q: `☐ True   ☐ False   ·   ${q}`, a: '' })) },
      { t: 'exercise', title: 'Questions - أسئلة الفهم', instr: 'Answer in a full sentence. - أجب بجملة كاملة.', size: 14, lines: true, items: u.questions.map(([q]) => ({ q, a: '' })) },
      { t: 'exercise', title: 'Words - الكلمات', instr: 'Write the word in English. - اكتب الكلمة بالإنجليزية.', cols: 2, size: 14, items: drills(u).words.map(([, en, ar]) => ({ q: `${ar} = ___`, a: en })) },
      { t: 'exercise', title: 'Put the words in order - رتّب الكلمات', instr: 'Write the sentence. - اكتب الجملة.', size: 14, lines: true, items: drills(u).order },
    ]),
  ]
}

/** A review's three mini quizzes, from its units' own content (the same method as the PIIRMI book). */
function reviewBlocks(from: number, to: number, no: number): Block[] {
  const units = BUSINESS_UNITS.filter(u => u.n >= from && u.n <= to)
  const r = seeded(from * 97 + to)
  const per = units.length > 6 ? 1 : 2
  const words = units.flatMap(u => shuffle(u.vocab.filter(([, en]) => !en.includes('/') && en.split(' ').length <= 3), r).slice(0, per))
  const pool = units.flatMap(u => u.expressions.map(([q, a]) => ({ u: u.n, q, a })))
    .filter(e => e.q.endsWith('?') && !GENERIC.test(e.a) && e.a.length >= 12)
  const replies = units.flatMap(u => shuffle(pool.filter(e => e.u === u.n), r).slice(0, 1)).map(p => {
    const wrong = shuffle(pool.filter(e => e.u !== p.u), r).slice(0, 2).map(e => e.a)
    const options = shuffle([p.a, ...wrong], r)
    return { q: p.q, a: `${'abc'[options.indexOf(p.a)]}) ${p.a}`, options }
  })
  const total = words.length + replies.length
  return [
    { t: 'banner', title: `Review ${no} · Units ${from}–${to} - مراجعة`, icons: ['🔁', '⭐'], tone: 'practice' },
    { t: 'callout', text: `أجب دون أن تنظر إلى الوحدات، ثم صحّح أجوبتك في مفتاح الأجوبة في آخر الكتاب. نتيجتك: ____ / ${total}.` },
    { t: 'exercise', title: 'Words - الكلمات', instr: 'Write the word in English. - اكتب الكلمة بالإنجليزية.', cols: 2, size: 13.5, items: words.map(([, en, ar]) => ({ q: `${ar} = ___`, a: en })) },
    { t: 'exercise', title: 'Choose the right reply - اختر الردّ المناسب', instr: 'Circle a, b or c. - ضع دائرة حول الجواب الصحيح.', size: 13.5, items: replies },
    { t: 'callout', text: `أقل من ${Math.ceil(total * 0.7)} من ${total}؟ لا بأس: ارجع إلى الوحدات ${from}–${to}، ثم أعد المراجعة بعد يومين.` },
  ]
}

const front = (kind: EverydayKind, tag: string, titleEn: string, titleAr: string, blocks: Block[]): BusinessPage =>
  ({ n: 0, tag, titleEn, titleAr, kind, blocks })

export function buildBusinessBook() {
  const units = BUSINESS_UNITS.map(u => ({ u, pages: unitPages(u) }))
  const reviews = BUSINESS_REVIEWS.map(([from, to], i): BusinessPage =>
    ({ n: 0, tag: `Review ${i + 1}`, titleEn: `Review ${i + 1} · Units ${from}–${to}`, titleAr: 'مراجعة', kind: 'review', blocks: reviewBlocks(from, to, i + 1) }))
  const body: BusinessPage[] = units.flatMap(({ u, pages }) => {
    const r = BUSINESS_REVIEWS.findIndex(([, to]) => to === u.n)
    return r < 0 ? pages : [...pages, reviews[r]]
  })
  const firstUnitPage = 3   // contents, blank, then Unit 1 on a right-hand page
  const at = (p: BusinessPage) => firstUnitPage + body.indexOf(p)
  const startOf = new Map(units.map(({ u, pages }) => [u.n, at(pages[0])]))

  const exNo = new Map<Block, number>()
  for (const p of reviews) for (const b of p.blocks) if (b.t === 'exercise') exNo.set(b, exNo.size + 1)

  const keyPages: BusinessPage[] = [
    ...split(units, 8).map((group, i) => front('key', 'Answer key', `Answer key · Reading ${i + 1}`, 'الأجوبة', [
      ...(i === 0 ? [{ t: 'banner', title: 'Answer key - الأجوبة', icons: ['🔑', '✅'] } as Block] : []),
      { t: 'bar', title: `Reading check - اختبر فهمك (Units ${group[0].u.n}–${group[group.length - 1].u.n})`, icon: '📖' },
      { t: 'key', items: group.map(({ u, pages }) => ({
        label: `Unit ${pad(u.n)} · p. ${at(pages.find(p => p.kind === 'check')!)}`,
        answers: [...u.tf.map(([q, ok], k) => `${k + 1}. ${ok ? 'True' : 'False'} — ${q}`), ...u.questions.map(([, a], k) => `${u.tf.length + k + 1}. ${a}`), `Words: ${drills(u).words.map(([, en]) => en).join(', ')}`, ...drills(u).order.map(o => `Order: ${o.a}`)],
      })) },
    ])),
    front('key', 'Answer key', 'Answer key · Reviews', 'الأجوبة', [
      { t: 'bar', title: 'Reviews - المراجعات', icon: '🔁' },
      { t: 'key', items: reviews.flatMap(p => p.blocks.flatMap(b => (b.t === 'exercise' ? [{ label: `Ex. ${exNo.get(b)} · p. ${at(p)}`, answers: b.items.map(it => it.a) }] : []))) },
    ]),
  ]
  const keyAt = firstUnitPage + body.length
  const wordsAt = keyAt + keyPages.length

  const seen = new Set<string>()
  const list = BUSINESS_UNITS.flatMap(u => u.vocab.map(([, en, ar]) => ({ en: en.replace(/^./, c => c), ar, n: u.n })))
    .filter(w => { const k = w.en.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true })
    .sort((a, b) => a.en.toLowerCase().localeCompare(b.en.toLowerCase()))
  const words = split(list, WORDS_PER_PAGE).map((part, i) => front('wordlist', 'Word list', `Word list A–Z${i ? ' (continued)' : ''}`, 'قائمة الكلمات', [
    ...(i === 0 ? [{ t: 'banner', title: 'Word list A–Z - قائمة الكلمات', icons: ['🔤', '📚'] } as Block] : []),
    { t: 'pairs', cols: 2, size: 12.5, side: true, items: part.map(w => [w.en, `${w.ar}  ·  U${pad(w.n)}`] as [string, string]) },
  ]))

  const span = [0.9, 3.4, 3.4, 0.9]
  const contents = front('contents', 'Contents', 'Contents', 'محتويات الكتاب', [
    { t: 'banner', title: 'Contents - محتويات الكتاب', icons: ['💼', '🗺️'] },
    { t: 'grid', rows: [
      { dark: true, span, cells: ['Unit', 'Situation', 'الموقف', 'Page'] },
      ...PARTS.flatMap((part, pi) => [
        { plain: true, span, size: 12, cells: ['', part.split(' - ')[0], part.split(' - ')[1]?.split(':')[0] ?? '', ''] },
        ...BUSINESS_PLAN.filter(p => p.part === pi + 1).map(p => {
          const u = BUSINESS_UNITS[p.n - 1]
          return { span, size: 13, cells: [pad(u.n), `${u.icons[0]}  ${u.titleEn}`, u.titleAr, String(startOf.get(u.n))] }
        }),
      ]),
      { plain: true, span, size: 13, cells: ['', '🔁  Reviews 1–5', 'المراجعات', reviews.map(at).join(' · ')] },
      { plain: true, span, size: 13, cells: ['', '🔑  Answer key', 'الأجوبة', String(keyAt)] },
      { plain: true, span, size: 13, cells: ['', '🔤  Word list A–Z', 'قائمة الكلمات', String(wordsAt)] },
    ] },
  ])
  const blank = front('blank', 'Blank', 'Blank page', '', [])
  const pages: BusinessPage[] = [contents, blank, ...body, ...keyPages, ...words]
  return {
    pages,
    exNo,
    pageNo: (p: BusinessPage) => pages.indexOf(p) + 1,
    stats: {
      units: BUSINESS_UNITS.length,
      words: list.length,
      expressions: BUSINESS_UNITS.reduce((s, u) => s + u.expressions.length, 0),
      lines: BUSINESS_UNITS.reduce((s, u) => s + u.talk.length, 0),
    },
  }
}

export { KIND_TONE }
