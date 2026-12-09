/**
 * LA KAART interactive (/lakart): what each unit of the app holds, taken
 * from the Level 1 book's own printed pages (level1-book-pages.ts), so the
 * app and the paper book never drift apart. A unit is a Starter unit or a
 * lesson; its words, questions and answers, conversations, readings and
 * exercises are read off the pages the book prints for it, with the book's
 * exercise numbers. Lessons 1–19 also carry the book's recorded audio.
 * Server side: a unit's content is sent only to a student who may open it.
 */

import type { Block } from './level1-book.ts'
import { buildLevel1Pages, walk, type Page } from './level1-book-pages.ts'
import { LEVEL1_STARTER } from './level1-book-extra.ts'
import { LEVEL1_MORE_LESSONS } from './level1-book-more.ts'
import { CARD_LESSONS } from './level1-cards/index.ts'
import { bookSections, clipBase, numberWords, speakable } from './level1-audio/index.ts'

export interface LakartUnit { n: number; slug: string; label: string; titleEn: string; titleAr: string; icon: string }

const LESSON_ICONS = ['👋', '🔢', '🌍', '🤝', '👨‍👩‍👧', '❓', '📖', '🏫', '🧩', '🏠', '⏰', '📅', '🍽️', '🥤', '🚌', '🗺️', '🏘️', '🛠️', '🎨', '🤒', '👕', '📱', '🌦️', '💼', '🎉']
const STARTER_ICONS = ['🔤', '🧱', '📆', '🗓️', '🌤️', '🖍️', '👁️', '🧍']

export const LAKART_UNITS: LakartUnit[] = [
  ...LEVEL1_STARTER.map((l, i): LakartUnit => ({ n: l.n, slug: `s${i + 1}`, label: `Starter ${i + 1}`, titleEn: l.titleEn!, titleAr: l.titleAr, icon: STARTER_ICONS[i] })),
  ...CARD_LESSONS.map((l): LakartUnit => ({ n: l.n, slug: String(l.n), label: `Lesson ${l.n}`, titleEn: l.titleEn, titleAr: l.titleAr, icon: LESSON_ICONS[l.n - 1] })),
  ...LEVEL1_MORE_LESSONS.map((l): LakartUnit => ({ n: l.n, slug: String(l.n), label: `Lesson ${l.n}`, titleEn: l.titleEn!, titleAr: l.titleAr, icon: LESSON_ICONS[l.n - 1] })),
]

export const unitBySlug = (slug: string) => LAKART_UNITS.find(u => u.slug === slug.toLowerCase())

/** The review checks: one after every five lessons, as the book's speaking pages are. */
export const LAKART_PARTS: [from: number, to: number][] = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 25]]

export type Exercise = Extract<Block, { t: 'exercise' }>
export interface Word { icon: string; en: string; ar: string }
export interface Exchange { q: string; a: string; qAr: string; aAr: string }
export interface Talk { title: string; lines: { who: string; text: string }[] }
export interface Reading { title: string; body: string[] }
/** One printed page's practice: the lesson's own, a review or a test, with the text it asks about. */
export interface PracticeSet { from: string; passage?: Reading; exercises: { no: number; block: Exercise }[]; about: string[] }

/** One section of the printed book (a title bar and what follows it, up to the next bar): the interactive board shows these in the book's order, under the book's names. */
export interface BookSection {
  title: string; ar: string
  words: Word[]; lines: { en: string; ar: string }[]; exchanges: Exchange[]; talks: Talk[]; readings: Reading[]
  /** The book's tip boxes of the section (Arabic). */
  notes: string[]
}

export interface UnitContent {
  /** The book's sections, in the book's order. */
  sections: BookSection[]
  words: Word[]
  exchanges: Exchange[]
  sentences: { en: string; ar: string }[]
  talks: Talk[]
  readings: Reading[]
  practice: PracticeSet[]
  /** Sentence → its recorded clip's path in the "audio" bucket (without speed). */
  clips: Record<string, string>
}

let built: ReturnType<typeof buildLevel1Pages> | undefined
/** The second edition's pages (built once per server). */
export const lakartBook = () => (built ??= buildLevel1Pages(2, 'lakart', n => `https://www.inglizi.com/audio/book/${n}`))

/** The Starter's review (109) is practised with the last Starter unit. */
export const unitPages = (n: number): Page[] => lakartBook().pages.filter(p => p.unit === n || (n === 108 && p.unit === 109))

const AR = /[؀-ۿ]/
/** The English of a book string, or nothing when there is none. */
const english = (s: string) => { const t = speakable(s); return t && !AR.test(t) && /[A-Za-z]/.test(t) ? t : '' }
const arabicOf = (s: string) => { const rest = s.split(/\s+-\s+/).slice(1).join(' - '); return AR.test(rest) ? rest : '' }
const emojiOf = (s: string) => s.match(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*/u)?.[0] ?? ''
const isSentence = (s: string) => /[.?!]$/.test(s) || s.split(' ').length > 4
const lineOf = (l: string) => { const m = l.match(/^([^:]{1,24}):\s*(.*)$/); return { who: m ? m[1].trim() : '', text: speakable(m ? m[2] : l) } }

export function unitContent(n: number): UnitContent {
  const words: Word[] = [], exchanges: Exchange[] = [], sentences: UnitContent['sentences'] = []
  const talks: Talk[] = [], readings: Reading[] = [], practice: PracticeSet[] = []
  const seenWords = new Set<string>(), seenSentences = new Set<string>(), seenExchanges = new Set<string>()
  const sections: BookSection[] = []
  let cur = null as BookSection | null
  const local = new Set<string>()
  const startSection = (raw: string) => {
    const parts = speakable(raw).split(/\s[-–]\s/)
    const [t0, ...rest] = raw.split(/\s[-–]\s/)
    cur = { title: english(t0) || speakable(t0) || t0, ar: rest.join(' - ') || parts.slice(1).join(' - '), words: [], lines: [], exchanges: [], talks: [], readings: [], notes: [] }
    sections.push(cur); local.clear()
  }
  const once = (k: string) => { if (local.has(k)) return false; local.add(k); return true }

  const addSentence = (s: string, ar = '') => {
    const en = english(s)
    if (en && !s.includes('___') && cur && once('s:' + en)) cur.lines.push({ en, ar: ar || arabicOf(s) })
    if (en && !s.includes('___') && !seenSentences.has(en)) { seenSentences.add(en); sentences.push({ en, ar: ar || arabicOf(s) }) }
  }
  const addWord = (en0: string, ar: string, icon = '', noAr = false) => {
    const en = english(en0)
    if (!en) return
    if (isSentence(en)) { addSentence(en0, AR.test(ar) ? ar : ''); return }
    if (!ar && !noAr) return
    if (cur && once('w:' + en)) cur.words.push({ icon: icon || emojiOf(en0), en, ar })
    if (seenWords.has(en)) return
    seenWords.add(en); words.push({ icon: icon || emojiOf(en0), en, ar })
  }
  const addExchange = (q0: string, a0: string, qAr = '', aAr = '') => {
    const q = english(q0), a = english(a0)
    if (!q || !a || q0.includes('___') || a0.includes('___')) return
    if (cur && once(`e:${q}|${a}`)) cur.exchanges.push({ q, a, qAr, aAr })
    if (seenExchanges.has(`${q}|${a}`)) return
    seenExchanges.add(`${q}|${a}`); exchanges.push({ q, a, qAr, aAr })
  }

  const { exNo } = lakartBook()
  for (const page of unitPages(n)) {
    if (page.divider) continue
    const kind = page.key.startsWith('review-') || page.unit === 109 ? 'review' : page.key.startsWith('test-') ? 'test' : page.key.startsWith('speaking-') ? 'speaking' : 'lesson'
    const set: PracticeSet = { from: kind === 'lesson' ? 'Practice' : kind === 'review' ? 'Review' : 'Test', exercises: [], about: [] }
    let heading = ''
    if (kind === 'lesson' && !cur) startSection('Start')
    for (const b of walk(page.lesson.blocks)) {
      switch (b.t) {
        case 'callout': if (kind === 'lesson' && cur) cur.notes.push(b.text); break
        case 'bar': heading = speakable(b.title); if (kind === 'lesson') startSection(b.title); break
        case 'sub': heading = speakable(b.text); break
        case 'exercise': set.exercises.push({ no: exNo.get(b)!, block: b }); break
        case 'answers': set.about.push(...b.items); break
        case 'talk': { const t = { title: speakable(b.title ?? b.full ?? '') || 'Conversation', lines: b.lines.map(lineOf) }; talks.push(t); if (kind === 'lesson' && cur) cur.talks.push(t); break }
        case 'script': { const t = { title: heading || 'Conversation', lines: b.lines.map(lineOf) }; talks.push(t); if (kind === 'lesson' && cur) cur.talks.push(t); break }
        case 'text': {
          const reading = { title: speakable(b.label) || b.label, body: b.body.split('\n').map(p => p.trim()).filter(Boolean) }
          // A review's or a test's text stays with its questions; a lesson's own text is a reading.
          if (kind === 'lesson') { readings.push(reading); if (cur) cur.readings.push(reading) }
          else set.passage = reading
          break
        }
        default: break
      }
      // Words and sentences to learn come from the teaching pages only, not from tests and reviews.
      if (kind !== 'lesson') continue
      switch (b.t) {
        case 'cards': case 'tiles': b.items.forEach(([icon, en, ar]) => addWord(en, ar, icon)); break
        case 'pairs': b.items.forEach(([en, ar]) => addWord(en, ar)); break
        case 'family': (b.vocab ?? []).forEach(([en, ar]) => addWord(en, ar)); break
        case 'preps': b.items.forEach(([, en, ar]) => addWord(en, ar)); break
        case 'wordList': b.items.forEach(([en, ar]) => addWord(en, ar)); break
        case 'pointing': b.items.forEach(p => addSentence(`${p.en}.`, p.ar)); break
        case 'flags': b.items.forEach(f => addSentence(`${f.country}. ${f.nationality}.`)); break
        case 'numbers': for (let i = 1; i <= 20; i++) addWord(numberWords(i).replace(/^./, c => c.toUpperCase()), String(i), '🔢'); break
        case 'qa': case 'phrases': case 'chat': b.rows.forEach(([q, a, qAr, aAr]) => addExchange(q, a, qAr, aAr)); break
        case 'bullets': b.items.forEach(i => addSentence(i)); break
        case 'boxes': b.items.forEach(x => x.lines.forEach(l => addSentence(l))); break
        case 'chips': b.items.forEach(([label, ar]) => addWord(label.charAt(0) + label.slice(1).toLowerCase(), ar)); break
        case 'grid':
          // A row of English words with their Arabic in a row under it (a row of figures may sit between).
          b.rows.forEach((r, i) => {
            const next = b.rows[i + 1]
            const under = next && next.cells.every(c => !/[A-Za-z؀-ۿ]/.test(c)) ? b.rows[i + 2] : next
            const paired = !!under && under.cells.length === r.cells.length && under.cells.every(c => AR.test(c) && !/[A-Za-z]/.test(c))
            r.cells.forEach((c, k) => {
              const pic = /\p{Extended_Pictographic}/u.test(c)
              if (c.includes('–') && !pic) return // sounds spelled out: "c – a – t"
              if (paired) addWord(c, under.cells[k])
              else if (arabicOf(c)) addWord(c, arabicOf(c))
              else if (pic && /[A-Za-z]/.test(c)) addWord(c.replace(/\s[–-]\s/g, ''), '', '', true) // a picture word the book gives without Arabic
            })
          })
          break
        default: break
      }
    }
    if (set.exercises.length || set.about.length) practice.push(set)
  }

  const clips: Record<string, string> = {}
  if (n <= 19) for (const s of bookSections(n)) for (const c of s.clips) clips[c.en] ??= clipBase(c)

  return { sections: sections.filter(x => x.words.length + x.lines.length + x.exchanges.length + x.talks.length + x.readings.length + x.notes.length > 0), words, exchanges, sentences, talks, readings, practice, clips }
}
