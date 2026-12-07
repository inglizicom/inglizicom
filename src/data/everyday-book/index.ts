import type { Block, Lesson } from '../level1-book.ts'
import type { EverydayUnit } from './types.ts'
import { UNITS_1_7 } from './units-1.ts'
import { UNITS_8_13 } from './units-2.ts'
import { UNITS_14_19 } from './units-3.ts'
import { PATTERNS } from './context.ts'
import { ROUND2 } from './round2-data.ts'
import { plannerPages, type PlannerConfig } from '../study-planner.ts'

/**
 * The textbook «الإنجليزية للمواقف اليومية» laid out as pages for the Level 1
 * book's renderer (app/admin/level1-book/_blocks.tsx), printed from
 * /admin/everyday-book.
 *
 * Each unit runs: opener (its goals, key phrase and tip; drawn by the admin
 * page) · vocabulary (a photograph per word, at most twelve a page) · useful
 * expressions (two pages of cards, with «Notice», extra words, «Tip» and
 * «Your turn») · conversation (a script: one column up to 30 lines, two
 * columns up to 38, past that split evenly over two pages with «Before you
 * read» under the first half and a role-play box under the second) · reading (the Level 1 layout, with «Notice» and
 * «Questions») + «Make it yours». The welcome, how-to-use, contents and progress pages come first,
 * the A–Z word list last; the cover, the «why this book» page, the
 * thank-you page, the certificate, the closing call to action and the back
 * cover are drawn by the admin page itself.
 */

export type { EverydayUnit } from './types.ts'
export { OPENERS, type UnitOpener } from './openers.ts'
export { EXTRAS, type UnitExtras } from './extras.ts'
import { EXTRAS } from './extras.ts'
/** Round two: the new conversations and four more words a unit, over the units' first version. */
export const EVERYDAY_UNITS: EverydayUnit[] = [...UNITS_1_7, ...UNITS_8_13, ...UNITS_14_19].map(u => {
  const r = ROUND2[u.n]
  return r ? { ...u, talk: r.talk, vocab: [...u.vocab, ...r.vocabAdd] } : u
})

export { TONES, KIND_TONE, sortKey, photoSlug, photoOf, extraPhotoOf, unitCover, unitDrawings, AVATARS, type Tone, type EverydayKind } from './tones.ts'
import { sortKey, photoOf, extraPhotoOf, AVATARS, type EverydayKind } from './tones.ts'

/** One line of the word list: the word, its meaning, and every unit it is taught in. */
export type WordEntry = { en: string; ar: string; units: number[] }
export type EverydayPage = Lesson & { kind: EverydayKind; unit?: number; words?: WordEntry[] }

const pad = (n: number) => String(n).padStart(2, '0')

/** Cut a list into the fewest parts of at most `max`, as even as possible. */
export function split<T>(list: T[], max: number): T[][] {
  const parts = Math.max(1, Math.ceil(list.length / max))
  const size = Math.ceil(list.length / parts)
  return Array.from({ length: parts }, (_, i) => list.slice(i * size, (i + 1) * size)).filter(p => p.length)
}

/* Page capacities, measured on the rendered A4 page (one page reads at zoom ≥ 0.9). */
/** Sixteen words on the unit's one vocabulary page, four by four: the page the unit stands on. */
export const VOCAB_PER_PAGE = 16
export const LINES_PER_PAGE = 38
/** A conversation on one page reads in one column up to this many lines, in two columns above it. */
export const ONE_COLUMN_LINES = 30

/**
 * Words added so every vocabulary page holds nine photographs, whose
 * pictures the author is still to drop in (as public/everyday-book/vocab/
 * uNN/<word>.png); until then their card shows the word's picture sign.
 */
export const AWAITING_PHOTOS: string[] = []   // all drawn


/** Under the first half of a conversation that runs over two pages: the pre-reading step, where the page has room. */
const BEFORE_YOU_READ: Block = { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Before you read - قبل القراءة 🔍', size: 13, items: [
  'Where are the speakers? Who are they? - أين المتحدّثون؟ ومن هم؟',
  'What does each person want? - ماذا يريد كل واحد منهم؟',
  'Find three expressions from this unit in the conversation. - ابحث في المحادثة عن ثلاث عبارات من هذه الوحدة.',
] }

/** The book's «Speak» step, closing a conversation that runs over two pages. */
const ROLE_PLAY: Block = { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Role-play - مثّل الدور 🎭', size: 13, items: [
  'Read the conversation with a partner. - اقرأ المحادثة مع شريك.',
  'Swap roles and read it again. - تبادلا الأدوار واقرآها مرة أخرى.',
  'Act it out without reading, and change some details: names, prices, times. - مثّلاها دون قراءة، وغيّرا بعض التفاصيل: الأسماء، الأسعار، الأوقات.',
] }

/* Under a vocabulary page of three rows there is room left: the photos do not grow to fill it, so a short practice does. */
const LOOK_SAY: Block = { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Look, say, cover - انظر، قل، غطِّ 👁️', size: 13, items: [
  'Look at each photo and say the word out loud. - انظر إلى كل صورة وقل الكلمة بصوت مرتفع.',
  'Cover the words, look at the photos and remember them. - غطِّ الكلمات، انظر إلى الصور وتذكّرها.',
] }
const USE_WORDS: Block = { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Use the words - استعمل الكلمات ✏️', size: 13, items: [
  'Choose three words and write a sentence about your day with each one. - اختر ثلاث كلمات واكتب بكل واحدة جملة عن يومك.',
] }

/** The drawing key of a unit's expression: x01-1 … x19-8 (public/books/lakaart/pictures). */
export const exprKey = (unit: number, i: number) => `x${String(unit).padStart(2, '0')}-${i + 1}`

export function unitPages(u: EverydayUnit): EverydayPage[] {
  const page = (kind: EverydayKind, titleEn: string, blocks: Block[]): EverydayPage =>
    ({ n: u.n, tag: `Unit ${pad(u.n)}`, titleAr: u.titleAr, titleEn: `${u.titleEn} · ${titleEn}`, kind, unit: u.n, blocks })
  const more = (i: number) => (i ? ' (continued)' : '')
  const x = EXTRAS[u.n]

  return [
    page('opener', 'Opener', []),
    // The unit's one vocabulary page: sixteen strong words, then the twelve extra words in two rows.
    page('vocab', 'Vocabulary', [
      { t: 'banner', title: `${u.titleEn} - ${u.titleAr}`, icons: u.icons, tone: 'vocab' },
      { t: 'bar', title: 'Vocabulary - المفردات', icon: '📚', tone: 'vocab' },
      { t: 'tiles', items: u.vocab, cols: 4, start: 0, photos: u.vocab.map(([, en]) => photoOf(u.n, en)) },
      { t: 'bar', title: 'Extra words - كلمات إضافية', icon: '➕', tone: 'practice' },
      { t: 'tiles', items: x.extra, cols: 6, photos: x.extra.map(([, en]) => extraPhotoOf(u.n, en)) },
    ]),
    // Vocabulary in context: one sentence, three of its slots, and the other words that fit the same slot.
    page('context', 'Vocabulary in context', [
      { t: 'bar', title: 'Vocabulary in context - المفردات في سياقها', icon: '🧩', tone: 'vocab' },
      { t: 'patterns', items: PATTERNS[u.n] },
    ]),
    // Eight expressions, each with its own picture: what to say, and the answer you will hear.
    page('expressions', 'Useful expressions', [
      { t: 'bar', title: 'Useful expressions - عبارات مفيدة', icon: '💬', tone: 'expr' },
      { t: 'qacards', cols: 2, items: u.expressions.map(([q, a, qAr, aAr], i) => [exprKey(u.n, i), q, a, qAr, aAr] as [string, string, string, string, string]) },
    ]),
    // One conversation, one page: the scene across the top, the lines as a chat under it.
    page('talk', 'Conversation', [
      { t: 'bar', title: 'Conversation - المحادثة', icon: '🗣️', tone: 'talk' },
      { t: 'script', lines: u.talk, avatars: AVATARS, mark: markRegex(u), keys: keyLines(u) },
    ]),
    // The Level 1 book's reading page: the text in one box, then «Notice» and «Questions» side by side.
    page('reading', 'Reading', [
      { t: 'bar', title: 'Reading - القراءة', icon: '📖', tone: 'reading' },
      { t: 'text', label: u.reading.title, body: u.reading.body.join('\n'), size: 16.5, plain: true, mark: markRegex(u) },
      { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'Notice - لاحظ', size: 14, items: x.readNotice },
      { t: 'bar', title: 'Make it yours - اجعلها خاصة بك', icon: '✍️', tone: 'practice' },
      { t: 'bullets', items: u.yours, size: 14.5 },
      { t: 'lines', n: 2, grow: true },
    ]),
    // Reading check: True or False with a justification, the comprehension questions, and what some words of the text refer to.
    ...(ROUND2[u.n] ? [page('check', 'Reading check', [
      { t: 'bar', title: 'Reading check - اختبر فهمك', icon: '✅', tone: 'reading' },
      { t: 'exercise', title: 'True or False? Justify - صحيح أم خطأ؟ برّر', instr: 'Circle True or False, then copy the words from the text that prove it. - ضع دائرة حول الجواب، ثم انقل من النص ما يثبته.', size: 14, lines: true,
        items: ROUND2[u.n].tf.map(([q]) => ({ q: `☐ True   ☐ False   ·   ${q}`, a: '' })) },
      { t: 'exercise', title: 'Comprehension questions - أسئلة الفهم', instr: 'Answer in a full sentence. - أجب بجملة كاملة.', size: 14, lines: true, items: x.questions.map(q => ({ q, a: '' })) },
      { t: 'exercise', title: 'What do the words refer to? - إلى ماذا تشير الكلمات؟', instr: 'Look back at the text and write what each word means here. - عُد إلى النص واكتب إلى ماذا تشير كل كلمة.', size: 14, lines: true, items: ROUND2[u.n].refs.map(([w]) => ({ q: w, a: '' })) },
    ])] : []),
  ]
}

const front = (kind: EverydayKind, tag: string, titleEn: string, titleAr: string, blocks: Block[]): EverydayPage =>
  ({ n: 0, tag, titleEn, titleAr, kind, blocks })

export const WELCOME: EverydayPage = front('welcome', 'Welcome', 'Welcome', 'مرحبًا بك', [
  { t: 'banner', title: 'Welcome - مرحبًا بك', icons: ['👋', '📘'] },
  { t: 'callout', text: 'هذا الكتاب صُمّم ليساعدك على استعمال الإنجليزية في مواقف الحياة اليومية بثقة أكبر. لن تكتفي بحفظ الكلمات، بل ستتعلّم كيف تفهم، وكيف تردّ، وكيف تتكلّم الإنجليزية بشكل طبيعي في مواقف حقيقية.' },
  { t: 'bar', title: 'Your learning path - طريقك في التعلّم', icon: '🧭' },
  { t: 'boxes', cols: 1, items: [
    { title: '1 · LEARN - تعلّم', lines: ['تعلّم الكلمات والعبارات التي تحتاجها في حياتك اليومية.'] },
    { title: '2 · LISTEN - استمع', lines: ['انتبه إلى طريقة نطق الجمل وكيف تبدو الإنجليزية الطبيعية.'] },
    { title: '3 · PRACTICE - طبّق', lines: ['استعمل ما تعلّمته في محادثات ومواقف بسيطة.'] },
    { title: '4 · SPEAK - تكلّم', lines: ['تدرّب على الكلام واستعمل العبارات في محادثات حقيقية.'] },
    { title: '5 · MAKE IT YOURS - اجعلها خاصة بك', lines: ['غيّر الأمثلة وتحدّث عن حياتك وروتينك وخططك وتجاربك.'] },
  ] },
  { t: 'bar', title: 'A suggested plan - خطة مقترحة', icon: '🗓️' },
  { t: 'cards', cols: 4, stack: true, items: [
    ['📚', 'Day 1 · Vocabulary', 'اليوم 1: المفردات'],
    ['💬', 'Day 2 · Expressions', 'اليوم 2: العبارات'],
    ['🗣️', 'Day 3 · Conversation', 'اليوم 3: المحادثة'],
    ['📖', 'Day 4 · Reading', 'اليوم 4: القراءة'],
  ] },
  { t: 'callout', text: 'وحدة واحدة في الأسبوع، ربع ساعة في اليوم: بعد 19 أسبوعًا تتكلّم في 19 موقفًا من حياتك اليومية.' },
  { t: 'bar', title: 'Your goal - هدفك', icon: '🎯' },
  { t: 'bullets', size: 14, items: ["Don't just understand English. Know what to say and when to say it. - لا تكتفِ بفهم الإنجليزية، تعلّم ماذا تقول ومتى تقوله."] },
])

export const HOW_TO: EverydayPage = front('howto', 'How to use', 'How to use this book', 'كيف تستعمل الكتاب', [
  { t: 'banner', title: 'Inside every unit - داخل كل وحدة', icons: ['🗂️', '✨'] },
  { t: 'boxes', cols: 2, items: [
    { title: '📚 Vocabulary - المفردات', lines: ['أهم كلمات الموقف، كل كلمة مع صورتها وترجمتها.'] },
    { title: '💬 Useful expressions - عبارات مفيدة', lines: ['ماذا تقول في الموقف، وكيف تردّ بطريقة طبيعية.'] },
    { title: '🗣️ Conversation - المحادثة', lines: ['الكلمات والعبارات داخل محادثة حقيقية تقرؤها مع صديق.'] },
    { title: '📖 Reading - القراءة', lines: ['نصّ قصير يجمع كل ما تعلّمته في سياق طبيعي.'] },
  ] },
  { t: 'boxes', cols: 1, items: [
    { title: '✍️ Make it yours - اجعلها خاصة بك', lines: ['ثلاث مهام في آخر كل وحدة: تكلّم عن حياتك أنت، ثم اكتب جملك بنفسك.'] },
  ] },
  { t: 'bar', title: 'How to study a unit - كيف تدرس الوحدة', icon: '🧠' },
  { t: 'bullets', size: 13.5, items: [
    'Read each word out loud and look at its picture. - اقرأ كل كلمة بصوت مرتفع وانظر إلى صورتها.',
    'Cover the answers and try to reply alone. - غطِّ الأجوبة وحاول أن تردّ وحدك.',
    'Read the conversation with a friend, then swap roles. - اقرأ المحادثة مع صديق ثم تبادلا الأدوار.',
    'Speak without reading, and record yourself if you can. - تكلّم دون قراءة، وسجّل صوتك إن أمكن.',
    'Write your own sentences in the «Make it yours» lines. - اكتب جملك الخاصة في سطور «اجعلها خاصة بك».',
  ] },
  { t: 'bar', title: 'Look out for - انتبه إلى هذه الرموز', icon: '🔎' },
  { t: 'cards', cols: 4, stack: true, items: [
    ['📚', 'Vocabulary', 'المفردات'], ['💬', 'Expressions', 'عبارات مفيدة'], ['🗣️', 'Conversation', 'المحادثة'], ['📖', 'Reading', 'القراءة'],
    ['👀', 'Notice', 'لاحظ'], ['💡', 'Tip', 'نصيحة'], ['➕', 'Extra words', 'كلمات إضافية'], ['✍️', 'Your turn', 'دورك'],
  ] },
  // A box, not a callout: "English - عربي" is printed as two lines, a callout would mix them on one.
  { t: 'bullets', box: true, size: 14, items: ["You don't need to memorize everything. Use it, repeat it, and make it yours. - لا تحتاج إلى حفظ كل شيء: استعمل ما تتعلّمه، كرّره، واجعله جزءًا من لغتك."] },
])


/** Every vocabulary word of the book, A to Z, a word taught twice listed once with both units. */
export function wordList(units: EverydayUnit[] = EVERYDAY_UNITS): WordEntry[] {
  const byWord = new Map<string, WordEntry>()
  for (const u of units) {
    for (const [, en, ar] of u.vocab) {
      const key = en.toLowerCase()
      const seen = byWord.get(key)
      if (!seen) byWord.set(key, { en, ar, units: [u.n] })
      else if (!seen.units.includes(u.n)) seen.units.push(u.n)
    }
  }
  return [...byWord.values()].sort((a, b) => sortKey(a.en).localeCompare(sortKey(b.en)) || a.en.localeCompare(b.en))
}
/** Word list lines per page (three columns; measured on the rendered page). */
export const WORDS_PER_PAGE = 24   // one word a row, in a table with room to read


/* ── Reviews ──────────────────────────────────────────────────────────── */

/** A review page after every few units: [first unit, last unit]. */
export const REVIEWS: [number, number][] = [[1, 5], [6, 10], [11, 15], [16, 19]]

/* A seeded shuffle, so a review is the same on every print. */
export function seeded(seed: number) {   // mulberry32: integer maths only, so it stays random (a float LCG loses its low bits)
  let s = seed >>> 0
  return () => {
    s = (s + 0x6D2B79F5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffle<T>(list: T[], r: () => number): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
/* A reply that would fit almost any question ("Yes, of course.") makes a poor quiz answer. */
export const GENERIC = /^(yes|no|sure|of course|ok|okay|certainly|great|thank|thanks|perfect|that's|you're welcome|not yet|here)\b/i

/**
 * A review's three mini quizzes, from its units' own content: words (Arabic →
 * English, two a unit), the right reply (one question a unit, the two wrong
 * replies taken from other units so only one fits), and words to put in
 * order (one short answer a unit). Answers go to the answer key.
 */
export function reviewBlocks(from: number, to: number, no: number): Block[] {
  const units = EVERYDAY_UNITS.filter(u => u.n >= from && u.n <= to)
  const r = seeded(from * 97 + to)
  const words = units.flatMap(u => shuffle(u.vocab.filter(([, en]) => !en.includes('/') && en.split(' ').length <= 3), r).slice(0, 2))
  const pool = units.flatMap(u => u.expressions.map(([q, a]) => ({ u: u.n, q, a })))
    .filter(e => e.q.endsWith('?') && !GENERIC.test(e.a) && e.a.length >= 12)
  const replies = units.flatMap(u => shuffle(pool.filter(e => e.u === u.n), r).slice(0, 1)).map(p => {
    const wrong = shuffle(pool.filter(e => e.u !== p.u), r).slice(0, 2).map(e => e.a)
    const options = shuffle([p.a, ...wrong], r)
    return { q: p.q, a: `${'abc'[options.indexOf(p.a)]}) ${p.a}`, options }
  })
  // One short sentence a unit, its words mixed; the key keeps its own full stop or question mark.
  const order = units.flatMap(u => shuffle(u.expressions.map(([, a]) => a)
    .filter(a => /[.!?]$/.test(a) && !/[,.!?;:—]/.test(a.slice(0, -1)) && a.split(' ').length >= 4 && a.split(' ').length <= 7), r).slice(0, 1))
    .map(sentence => {
      const parts = sentence.slice(0, -1).split(' ')
      let mixed = shuffle(parts, r)
      if (mixed.join(' ') === parts.join(' ')) mixed = [...parts.slice(1), parts[0]]
      // The first word loses its capital in the mix, unless it is "I" or "I'm", "I'd"…
      const first = (w: string) => (w === parts[0] && !/^I\b/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w)
      return { q: mixed.map(first).join(' / '), a: sentence }
    })
  const total = words.length + replies.length + order.length
  return [
    { t: 'banner', title: `Review ${no} · Units ${from}–${to} - مراجعة`, icons: ['🔁', '⭐'], tone: 'practice' },
    { t: 'callout', text: `أجب دون أن تنظر إلى الوحدات، ثم صحّح أجوبتك في مفتاح الأجوبة في آخر الكتاب. نتيجتك: ____ / ${total}.` },
    { t: 'exercise', title: 'Words - الكلمات', instr: 'Write the word in English. - اكتب الكلمة بالإنجليزية.', cols: 2, size: 13.5,
      items: words.map(([, en, ar]) => ({ q: `${ar} = ___`, a: en })) },
    { t: 'exercise', title: 'Choose the right reply - اختر الردّ المناسب', instr: 'Circle a, b or c. - ضع دائرة حول الجواب الصحيح.', size: 13.5, items: replies },
    { t: 'exercise', title: 'Put the words in order - رتّب الكلمات', instr: 'Write the sentence. - اكتب الجملة.', size: 13.5, lines: true, items: order },
    { t: 'callout', text: `أقل من ${Math.ceil(total * 0.7)} من ${total}؟ لا بأس: ارجع إلى الوحدات ${from}–${to}، ثم أعد المراجعة بعد يومين.` },
  ]
}

/* ── Marks in conversations and readings ─────────────────────────────── */

/* Vocabulary words with another everyday sense ("I'll call you back", "check the time") are not marked. */
const MANY_SENSES = new Set(['back', 'check', 'change', 'order', 'free', 'right', 'cut', 'style', 'top', 'wash', 'clean', 'ready', 'work', 'later', 'tonight', 'tomorrow', 'meet', 'busy', 'family', 'friend', 'piece', 'price', 'fresh', 'warm', 'near', 'far', 'outside'])

/**
 * The unit's vocabulary as one pattern, longest phrases first, each word
 * allowed its everyday endings (wake → wakes, waking; shirt → shirts): what a
 * conversation or a reading prints in the vocabulary colour, in bold.
 */
export function markRegex(u: EverydayUnit): RegExp {
  const forms = u.vocab.flatMap(([, en]) => en.split(' / '))
    .flatMap(p => [p, p.replace(/^(some|a|an|the)\s+/i, '')])
    .map(p => p.trim().toLowerCase())
    .filter(p => p.length > 2 && !MANY_SENSES.has(p))
  const unique = [...new Set(forms)].sort((a, b) => b.length - a.length)
  const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const body = unique.map(p => p.split(/\s+/).map(w => `${esc(w)}(?:'s|s|es|ed|d|ing)?`).join('\\s+')).join('|')
  return new RegExp(`\\b(?:${body})\\b`, 'gi')
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
/**
 * A key sentence: a conversation line that uses one of the unit's useful
 * expressions word for word (three words or more, not a stock reply).
 */
export function isKeyLine(u: EverydayUnit, line: string): boolean {
  const said = ` ${norm(line)} `
  return u.expressions.some(([q, a]) => [q, a].some(e => {
    const n = norm(e)
    return n.split(' ').length >= 3 && !GENERIC.test(e) && said.includes(` ${n} `)
  }))
}

/** At most this many key sentences a conversation: a few stars stand out, a page of them does not. */
export const KEY_LINES = 6
/** The conversation's key sentences (line numbers): the first use of each expression, up to KEY_LINES. */
export function keyLines(u: EverydayUnit): number[] {
  const used = new Set<number>(), out: number[] = []
  u.talk.forEach((l, i) => {
    if (out.length >= KEY_LINES) return
    const said = ` ${norm(l.replace(/^[^:]+:\s/, ''))} `
    const k = u.expressions.findIndex(([q, a], j) => !used.has(j) && [q, a].some(e => {
      const n = norm(e)
      return n.split(' ').length >= 3 && !GENERIC.test(e) && said.includes(` ${n} `)
    }))
    if (k >= 0) { used.add(k); out.push(i) }
  })
  return out
}

/** The book's week: one unit, six days of study and a day off (the study planner's rhythm). */
export const EVERYDAY_PLANNER: PlannerConfig = {
  units: EVERYDAY_UNITS.map(u => [u.n, u.titleEn]),
  reviewsAfter: REVIEWS.map(([, to]) => to),
  restAfter: [10],
  reviewMinutes: 150,
  certificate: true,
  week: [
    { what: 'Vocabulary with photos - المفردات بالصور', how: 'Look, listen and repeat each word. Then cover the words and say them from the photos. - انظر واستمع وردّد، ثم غطِّ الكلمات وقلها من الصور.', supports: ['book', 'audio'], minutes: 40 },
    { what: 'Useful expressions - العبارات المفيدة', how: 'Listen and repeat. Cover the answers and reply alone. - استمع وردّد، ثم غطِّ الأجوبة وأجب وحدك.', supports: ['audio', 'book'], minutes: 45 },
    { what: 'The conversation - المحادثة', how: 'Watch the unit video and listen. Then read it with a partner. - شاهد فيديو الوحدة واستمع، ثم اقرأها مع زميل.', supports: ['video', 'audio', 'book'], minutes: 45 },
    { what: 'Reading and Make it yours - القراءة واجعلها خاصة بك', how: 'Read and answer the questions, then write your own sentences. - اقرأ وأجب عن الأسئلة، ثم اكتب جملك الخاصة.', supports: ['book'], minutes: 40 },
    { what: 'Speaking with your teacher - المحادثة مع أستاذك', how: 'Live class: use the expressions in real conversations. - حصة مباشرة: تستعمل العبارات في محادثات حقيقية.', supports: ['teacher'], minutes: 60 },
    { what: 'Review the unit - راجع الوحدة', how: 'Say the words and expressions again. Send your sentences to your assistant. - ردّد الكلمات والعبارات، وأرسل جملك إلى المساعد.', supports: ['book', 'teacher'], minutes: 30 },
    { what: 'Day off - يوم راحة', how: 'Rest. If you want, listen to the conversation once. - استرح، وإن أردت فاستمع إلى المحادثة مرة واحدة.', supports: [], minutes: 0 },
  ],
}

/** The answer key of a unit's reading check: True or False with the proof, the questions, and the references. */
export function readingAnswers(n: number): string[] {
  const r = ROUND2[n]
  const x = EXTRAS[n]
  return r
    ? [...r.tf.map(([, v, why], i) => `${i + 1}. ${v ? 'True' : 'False'}: ${why}`), ...x.answers.map((a, i) => `Q${i + 1}. ${a}`), ...r.refs.map(([w, what]) => `${w} = ${what}`)]
    : x.answers
}

/** Every page in book order with its number (Welcome is page 1). */
export function buildEverydayBook() {
  const units = EVERYDAY_UNITS.map(u => ({ u, pages: unitPages(u) }))
  const reviews = REVIEWS.map(([from, to], i): EverydayPage =>
    ({ n: 0, tag: `Review ${i + 1}`, titleEn: `Review ${i + 1} · Units ${from}–${to}`, titleAr: 'مراجعة', kind: 'review', blocks: reviewBlocks(from, to, i + 1) }))
  // Units in order, a review after the last unit of each group.
  const body: EverydayPage[] = units.flatMap(({ u, pages }) => {
    const r = REVIEWS.findIndex(([, to]) => to === u.n)
    return r < 0 ? pages : [...pages, reviews[r]]
  })
  // The book opens on its contents, a blank page, then Unit 1 (no welcome, how-to, study plan or progress pages: the printed front matter is drawn by the admin page).
  const firstUnitPage = 3   // the contents is page 1 and the blank page after it page 2, so Unit 1 opens on a right-hand page
  const at = (p: EverydayPage) => firstUnitPage + body.indexOf(p)
  const startOf = new Map(units.map(({ u, pages }) => [u.n, at(pages[0])]))
  // Exercises are numbered across the reviews; the key names each by number and page.
  const exNo = new Map<Block, number>()
  for (const p of reviews) for (const b of p.blocks) if (b.t === 'exercise') exNo.set(b, exNo.size + 1)
  const keyPages: EverydayPage[] = [
    // The reading answers, seven units a page (True or False with its proof, the questions, the references).
    ...[[0, 7], [7, 13], [13, 19]].map(([from, to], i) => front('key', 'Answer key', `Answer key · Reading ${i + 1}`, 'الأجوبة', [
      ...(i === 0 ? [{ t: 'banner', title: 'Answer key - الأجوبة', icons: ['🔑', '✅'] } as Block] : []),
      { t: 'bar', title: `Reading check - اختبر فهمك (${from + 1}–${to})`, icon: '📖' },
      { t: 'key', items: units.slice(from, to).map(({ u, pages }) => ({ label: `Unit ${pad(u.n)} · p. ${at(pages.find(p => p.kind === 'check') ?? pages.find(p => p.kind === 'reading')!)}`, answers: readingAnswers(u.n) })) },
    ])),
    front('key', 'Answer key', 'Answer key · Reviews', 'الأجوبة', [
      { t: 'bar', title: 'Reviews - المراجعات', icon: '🔁' },
      { t: 'key', items: reviews.flatMap(p => p.blocks.flatMap(b => (b.t === 'exercise' ? [{ label: `Ex. ${exNo.get(b)} · p. ${at(p)}`, answers: b.items.map(it => it.a) }] : []))) },
      { t: 'callout', text: 'في «كلمات»: كل كلمة صحيحة بنقطة. في «رتّب»: الجملة كاملة وبترتيب صحيح بنقطة.' },
      { t: 'bullets', box: true, section: true, tone: 'practice', heading: 'How did you do? - كيف كان أداؤك؟ 📊', size: 13, items: [
        'Most answers right: well done! Go on to the next units. - أغلب الأجوبة صحيحة: أحسنت! انتقل إلى الوحدات التالية.',
        'About half right: read the expressions and the conversations again. - نصف الأجوبة تقريبًا: أعد قراءة العبارات والمحادثات.',
        'Less than half: study the units again, then do the review once more in two days. - أقل من النصف: راجع الوحدات، ثم أعد المراجعة بعد يومين.',
      ] },
    ]),
  ]
  const keyAt = firstUnitPage + body.length
  const wordsAt = keyAt + keyPages.length
  const words = split(wordList(), WORDS_PER_PAGE).map((list, i) =>
    ({ ...front('wordlist', 'Word list', `Word list A–Z${i ? ' (continued)' : ''}`, 'قائمة الكلمات', []), words: list }))
  const span = [1.1, 3.4, 3.4, 0.9]
  const contents = front('contents', 'Contents', 'Contents', 'محتويات الكتاب', [
    { t: 'banner', title: 'Contents - محتويات الكتاب', icons: ['📚', '🗺️'] },
    { t: 'grid', rows: [
      { dark: true, span, cells: ['Unit', 'Situation', 'الموقف', 'Page'] },
      ...EVERYDAY_UNITS.map(u => ({ span, size: 13.5, cells: [pad(u.n), `${u.icons[0]}  ${u.titleEn}`, u.titleAr, String(startOf.get(u.n))] })),
      { plain: true, span, size: 13.5, cells: ['', '🔁  Reviews 1–4', 'المراجعات', reviews.map(at).join(' · ')], },
      { plain: true, span, size: 13.5, cells: ['', '🔑  Answer key', 'الأجوبة', String(keyAt)] },
      { plain: true, span, size: 13.5, cells: ['', '🔤  Word list A–Z', 'قائمة الكلمات', String(wordsAt)] },
    ] },
  ])
  const blank = front('blank', 'Blank', 'Blank page', '', [])
  const pages: EverydayPage[] = [contents, blank, ...body, ...keyPages, ...words]
  return {
    pages,
    exNo,
    pageNo: (p: EverydayPage) => pages.indexOf(p) + 1,
    /** The unit's first page of each kind (for its opener's «in this unit»). */
    unitPage: (n: number, kind: EverydayKind) => pages.findIndex(p => p.unit === n && p.kind === kind) + 1,
    stats: {
      units: EVERYDAY_UNITS.length,
      // Different words, as the word list counts them: a word taught in two units is one word.
      words: wordList().length,
      expressions: EVERYDAY_UNITS.reduce((s, u) => s + u.expressions.length, 0),
      lines: EVERYDAY_UNITS.reduce((s, u) => s + u.talk.length, 0),
    },
  }
}
