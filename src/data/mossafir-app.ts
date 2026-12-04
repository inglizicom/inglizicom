/**
 * MOSSAFIR interactive (/mossafir): the units of the app are the units of the
 * printed Student's Book (data/viiza-speaking), so the two never drift apart.
 * The home page gets only titles; a unit's content is sent by the server only
 * to a student who may open it.
 */

import { UNITS } from './viiza-speaking/index.ts'
import { NAME, PARTS } from './viiza-speaking/plan.ts'
import { REVIEWS, type Review } from './viiza-speaking/reviews.ts'
import type { Unit } from './viiza-speaking/types.ts'

export { NAME }

export interface MossafirUnit { n: number; titleEn: string; titleAr: string; photo: string | null }
export interface MossafirPart { n: number; title: string; titleAr: string; units: number[] }

export const MOSSAFIR_UNITS: MossafirUnit[] = UNITS.map(u => ({ n: u.n, titleEn: u.title, titleAr: u.titleAr, photo: u.photo?.src ?? null }))
export const MOSSAFIR_PARTS: MossafirPart[] = PARTS.map(p => ({ n: p.n, title: p.title, titleAr: p.titleAr, units: p.units }))

export const unitBySlug = (slug: string) => (/^\d+$/.test(slug) ? UNITS.find(u => u.n === Number(slug)) : undefined)

/** A part's long review conversation is practised with the part's last unit. */
export const reviewOfUnit = (n: number): Review | null => {
  const p = PARTS.find(x => x.units.at(-1) === n)
  return (p && REVIEWS.find(r => r.part === p.n)) || null
}

/** The functional language is marked with {braces}; this is the sentence without them. */
export const plain = (s: string) => s.replace(/[{}]/g, '')

/** What a part's review check asks about: its conversations' questions and answers, its words and its lines. */
export function partPool(units: Unit[]) {
  const replies = units.flatMap(u => u.talks.flatMap(t => t.lines.flatMap(([, text], i) =>
    (plain(text).endsWith('?') && t.lines[i + 1] ? [{ cue: plain(text), cueAr: '', reply: plain(t.lines[i + 1][1]), replyAr: '', stop: u.n }] : []))))
  const words = units.flatMap(u => u.words.flatMap(g => g.items.map(([en, ar]) => ({ en, ar, stop: u.n }))))
  const lines = units.flatMap(u => u.talks.flatMap(t => t.lines.map(([, text]) => ({ en: plain(text), ar: '', stop: u.n }))))
  return { replies, words, lines }
}
