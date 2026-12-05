/**
 * What one day of English Shortcut takes from LA KAART: words, the conversation
 * to hear, the one to shadow, and their recorded audio. Server only in practice
 * (it pulls in the whole book), so the day page passes the result down as props.
 */

import { unitContent, type Talk, type Word } from '@/data/lakart-app'
import { PHRASES, type DayPlan } from './days'

export interface DayContent {
  words: Word[]
  phrases: string[]
  listen: Talk
  shadow: Talk
  clips: Record<string, string>
}

const WORDS_PER_LESSON_DAY = 16
const WORDS_PER_REVIEWED_LESSON = 3

/** Words the conversation uses come first; the rest of the lesson fills the card grid. */
function dayWords(words: Word[], talk: Talk, count: number): Word[] {
  const heard = talk.lines.map(l => l.text).join(' ').toLowerCase()
  const used = (w: Word) => heard.includes(w.en.toLowerCase().replace(/^(a|an|the) /, ''))
  const pick = new Set([...words.filter(used), ...words.filter(w => !used(w))].slice(0, count))
  return words.filter(w => pick.has(w))
}

/** A review recalls words from across each lesson (not just its first ones: one, two, three). */
function spread(words: Word[], count: number): Word[] {
  if (words.length <= count) return words
  return Array.from({ length: count }, (_, k) => words[Math.floor(((k + 0.5) * words.length) / count)])
}

/**
 * Lesson 7 has no conversation, only the same text told as I, he and she. The
 * day listens to Salma's (recorded as one piece) and shadows Anas's "I" version
 * sentence by sentence.
 */
function lessonSeven(c: ReturnType<typeof unitContent>): { listen: Talk; shadow: Talk } {
  const text = (title: string) => c.readings.find(r => r.title === title)!.body.join(' ')
  return {
    listen: { title: 'Salma’s day', lines: [{ who: 'Salma', text: text('Subject She') }] },
    shadow: { title: 'Anas’s day', lines: (text('Subject I').match(/[^.!?]+[.!?]+/g) ?? []).map(s => ({ who: 'Anas', text: s.trim() })) },
  }
}

export function dayContent(plan: DayPlan): DayContent {
  const units = plan.lessons.map(n => unitContent(n))
  const [n, i] = plan.talk
  const unit = units[plan.lessons.indexOf(n)]
  const talk = unit.talks[i]
  const { listen, shadow } = talk ? { listen: talk, shadow: talk } : lessonSeven(unit)
  const review = plan.kind === 'review'
  const phrases = review ? [] : PHRASES[n] ?? []
  const words = review
    ? units.flatMap(u => spread(u.words, WORDS_PER_REVIEWED_LESSON))
    : phrases.length ? [] : dayWords(unit.words, listen, WORDS_PER_LESSON_DAY)

  // Only the clips the day can play travel to the browser.
  const said = [...words.map(w => w.en), ...phrases, ...listen.lines.map(l => l.text), ...shadow.lines.map(l => l.text)]
  const all: Record<string, string> = Object.assign({}, ...units.map(u => u.clips))
  const clips = Object.fromEntries(said.filter(s => all[s]).map(s => [s, all[s]]))

  return { words, phrases, listen, shadow, clips }
}
