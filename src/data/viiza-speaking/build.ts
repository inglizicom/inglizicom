import type { Talk, Unit } from './types.ts'

/**
 * Units are written as plain text blocks, one item per line and parts split by
 * "|", so that 24 units stay readable and no apostrophe needs escaping. This
 * turns a written unit into the typed Unit the pages draw, and throws on a line
 * with the wrong number of parts.
 *
 * Each unit's opening picture is public/viiza-b1/unit-NN/uNN-opener.jpg (16:9).
 *
 * In a conversation, "Name: words" is a spoken line and a following
 * "@ head | note | Arabic (optional)" is the margin note beside it.
 */

const rows = (block: string) => block.split('\n').map(l => l.trim()).filter(Boolean)

function cut(line: string, n: number): string[] {
  const parts = line.split('|').map(p => p.trim())
  if (parts.length !== n || parts.some(p => !p)) throw new Error(`expected ${n} parts: ${line}`)
  return parts
}

export interface TalkSource {
  /** "Title | العنوان" */
  head: string
  setting: string
  lines: string
  after: string
  /** "What they say | how to start the answer" */
  reply: string
}

export interface UnitSource {
  n: number
  /** "Title | العنوان" */
  head: string
  promise: string
  outcomes: string
  stand: string
  talkFirst: string
  /** "Name, age | job · City | what they think" */
  voices: string
  voiceTasks: string
  survey: string
  /** Each block: "Group | العنوان", then "word | Arabic | example". */
  words: string[]
  collocations: string
  /** "act | Arabic | with friends | everyday | formal" */
  functions: string
  linkers: string
  /** "wrong | right | why, in Arabic" */
  mistakes: string
  talks: TalkSource[]
  debate: { motion: string; a: DebateSide; b: DebateSide }
  cards: string
  /** situation: "English | Arabic" */
  roleplay: { situation: string; a: string; b: string; goal: string }
  /** task: "English | Arabic"; items split by "|" */
  decide: { task: string; items: string }
  react: string
  mission: { question: string; points: string }
  check: string
}

export interface DebateSide { role: string; brief: string; points: string; useful: string }

export const JUDGE = ['gave a clear opinion', 'gave a reason and an example', 'answered the other side’s point', 'disagreed politely', 'did not just repeat']
const STEPS = ['Alone: number them 1 to 6.', 'In pairs: agree on your top three. Give reasons.', 'In fours: agree on one. Everyone must speak.', 'Report to the class: “We decided … because …”']

export function talk(s: TalkSource): Talk {
  const [title, titleAr] = cut(s.head, 2)
  const lines: Talk['lines'] = []
  const notes: Talk['notes'] = []
  for (const row of rows(s.lines)) {
    if (row.startsWith('@')) {
      const [head, text, ar] = row.slice(1).split('|').map(p => p.trim())
      if (!head || !text || !lines.length) throw new Error(`bad note: ${row}`)
      notes.push({ line: lines.length - 1, head, text, ...(ar ? { ar } : {}) })
    } else {
      const at = row.indexOf(': ')
      if (at < 1) throw new Error(`no speaker: ${row}`)
      lines.push([row.slice(0, at), row.slice(at + 2)])
    }
  }
  return { title, titleAr, setting: s.setting, lines, notes, after: rows(s.after), reply: rows(s.reply).map(l => cut(l, 2) as [string, string]) }
}

export function unit(s: UnitSource): Unit {
  const [title, titleAr] = cut(s.head, 2)
  const triples = <T,>(block: string, n: number) => rows(block).map(l => cut(l, n) as unknown as T)
  const side = (d: DebateSide) => ({ role: d.role, brief: d.brief, points: rows(d.points), useful: rows(d.useful) })
  const [motion, motionAr] = cut(s.debate.motion, 2)
  const [situation, situationAr] = cut(s.roleplay.situation, 2)
  const [task, taskAr] = cut(s.decide.task, 2)
  const nn = String(s.n).padStart(2, '0')
  return {
    n: s.n, title, titleAr, promise: s.promise,
    photo: { src: `/viiza-b1/unit-${nn}/u${nn}-opener.jpg` },
    outcomes: triples<[string, string]>(s.outcomes, 2),
    stand: rows(s.stand),
    talkFirst: rows(s.talkFirst),
    voices: rows(s.voices).map(l => { const [name, who, text] = cut(l, 3); return { name, who, text } }),
    voiceTasks: rows(s.voiceTasks),
    survey: rows(s.survey),
    words: s.words.map(block => {
      const [first, ...rest] = rows(block)
      const [group, groupAr] = cut(first, 2)
      return { group, groupAr, items: rest.map(l => cut(l, 3) as [string, string, string]) }
    }),
    collocations: triples<[string, string]>(s.collocations, 2),
    functions: rows(s.functions).map(l => { const [act, ar, informal, neutral, formal] = cut(l, 5); return { act, ar, informal, neutral, formal } }),
    linkers: triples<[string, string, string]>(s.linkers, 3),
    mistakes: triples<[string, string, string]>(s.mistakes, 3),
    talks: s.talks.map(talk),
    debate: { motion, motionAr, a: side(s.debate.a), b: side(s.debate.b) },
    judge: JUDGE,
    cards: rows(s.cards),
    roleplay: { situation, situationAr, a: s.roleplay.a, b: s.roleplay.b, goal: s.roleplay.goal },
    decide: { task, taskAr, items: s.decide.items.split('|').map(x => x.trim()), steps: STEPS },
    react: rows(s.react),
    mission: { question: s.mission.question, points: rows(s.mission.points) },
    check: rows(s.check),
  }
}
