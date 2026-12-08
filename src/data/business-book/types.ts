/**
 * English for Work: one unit as data (see plan.ts for the index it follows and the sources).
 *
 * Each unit: twelve words, six expressions (what to say, what you hear), a conversation, a short reading, three
 * "Make it yours" tasks and a reading check (true or false, questions). Level A0 -> A2: present simple, can,
 * there is/are, past simple only in the last units. The setting is Morocco and the Moroccan workplace
 * (dirhams, Casablanca, Marrakech, small shops, offices, workshops, call centres), because that is where the
 * students work; the names are the PIIRMI cast (see everyday-book/tones.ts AVATARS).
 */

export interface BusinessUnit {
  n: number
  titleEn: string
  titleAr: string
  goal: string
  icons: [string, string]
  /** [picture, English, Arabic] */
  vocab: [string, string, string][]
  /** [question, answer, question in Arabic, answer in Arabic] */
  expressions: [string, string, string, string][]
  /** "NAME: line" */
  talk: string[]
  reading: { title: string; body: string[] }
  /** "English task. - المهمة بالعربية" */
  yours: string[]
  /** What the unit's language does, in two short lines. */
  notice: string[]
  /** [statement, is it true?] */
  tf: [string, boolean][]
  /** [question, answer] */
  questions: [string, string][]
}

export const words = (s: string): [string, string, string][] => s.split('|').map(x => {
  const [left, ar] = x.split('=')
  const t = left.trim()
  const space = t.search(/\s/)
  return [t.slice(0, space), t.slice(space + 1).trim(), (ar ?? '').trim()]
})

export const script = (s: string): string[] => s.split('\n').map(l => l.trim()).filter(Boolean)
