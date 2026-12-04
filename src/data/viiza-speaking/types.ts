/**
 * VIIZA ENGLISH Student's Book (B1, conversation and functional English):
 * what a unit holds. Drawn by app/admin/viiza-speaking/_pages.tsx.
 *
 * In a conversation or an opinion, {braces} mark the functional language the
 * unit teaches, so a student notices it in use.
 */

export type Line = [who: string, text: string]

/**
 * A photograph in public/, always shown whole: its box takes the picture's own
 * shape. That is 16:9 for scenes (square for the voices' portraits); `ratio`
 * (width / height) is for a file of another shape. `height` is how tall a
 * conversation's picture prints.
 */
export interface Photo { src: string; ratio?: number; height?: number }

export interface Talk {
  photo?: Photo
  title: string
  titleAr: string
  /** Where we are and who is speaking, in Arabic. */
  setting: string
  lines: Line[]
  /** Short notes in the margin, beside a line (by its index). */
  notes: { line: number; head: string; text: string; ar?: string }[]
  /** Speaking tasks under the conversation. */
  after: string[]
  /** Something a person says; the student answers it aloud, starting as asked. */
  reply: [says: string, startWith: string][]
}

export interface RoleCard { role: string; brief: string; points: string[]; useful: string[] }

export interface Unit {
  n: number
  title: string
  titleAr: string
  /** The unit's promise, one line, in Arabic. */
  promise: string
  photo?: Photo
  outcomes: [en: string, ar: string][]
  /** Statements a student rates from 1 to 5, then defends. */
  stand: string[]
  talkFirst: string[]
  voices: { name: string; who: string; text: string; photo?: Photo }[]
  voiceTasks: string[]
  /** Questions to take round the class, noting who answers and why. */
  survey: string[]
  words: { group: string; groupAr: string; items: [en: string, ar: string, example: string][] }[]
  collocations: [en: string, ar: string][]
  /** One act, said three ways. */
  functions: { act: string; ar: string; informal: string; neutral: string; formal: string }[]
  linkers: [phrase: string, ar: string, example: string][]
  mistakes: [wrong: string, right: string, why: string][]
  talks: Talk[]
  debate: { motion: string; motionAr: string; a: RoleCard; b: RoleCard }
  /** What the third student listens for while A and B argue. */
  judge: string[]
  cards: string[]
  /** An everyday disagreement for two, each with their own side to protect. */
  roleplay: { situation: string; situationAr: string; a: string; b: string; goal: string }
  decide: { task: string; taskAr: string; items: string[]; steps: string[] }
  react: string[]
  mission: { question: string; points: string[] }
  check: string[]
}
