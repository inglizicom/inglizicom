/**
 * The PIIRMI book's colour key and the word list's sort, on their own so the
 * printed pages can be drawn in the browser (PIIRMI interactive's book view)
 * without the book's index, and with it every unit.
 */

import { BOOK_PICTURES } from '../book-pictures.ts'

export type EverydayKind = 'welcome' | 'howto' | 'contents' | 'planner' | 'progress' | 'opener' | 'vocab' | 'context' | 'expressions' | 'talk' | 'reading' | 'check' | 'blank' | 'review' | 'key' | 'wordlist'

/**
 * The book's colour key: one colour per kind of section, the same in every
 * unit, so a student always knows where they are — vocabulary blue,
 * expressions green, conversation violet, reading orange, every practice box
 * teal — and the book's own gold for openers, front and back matter.
 */
export const TONES = {
  // two colours, the deep red and the cream: each kind of section its own shade of red on its own tint of cream
  vocab: { m: '#1F2A5C', s: '#EDDCC9' },
  expr: { m: '#1F2A5C', s: '#EFE0C6' },
  talk: { m: '#141C42', s: '#E8D3BE' },
  reading: { m: '#34437F', s: '#EFDCCB' },
  practice: { m: '#1F2A5C', s: '#EDDCC9' },
  brand: { m: '#1F2A5C', s: '#F5EFE3' },
} as const
export type Tone = keyof typeof TONES
/** The colour of a page (its frame, and any section without a tone of its own). */
export const KIND_TONE: Record<EverydayKind, Tone> = {
  welcome: 'brand', howto: 'brand', contents: 'brand', planner: 'brand', progress: 'brand', opener: 'brand', wordlist: 'brand', key: 'brand',
  vocab: 'vocab', context: 'vocab', expressions: 'expr', talk: 'talk', reading: 'reading', check: 'reading', blank: 'brand', review: 'practice',
}

/* The word list's alphabetical key: "a missed call" files under M, "to go" under G. */
export const sortKey = (en: string) => en.toLowerCase().replace(/^(a|an|the|to)\s+/, '').replace(/[^a-z0-9 ]/g, '')

const pad = (n: number) => String(n).padStart(2, '0')
/** A word's file name: "Wi-Fi password" → wi-fi-password, "for here / to go" → for-here-to-go. */
export const photoSlug = (en: string) => en.toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** The picture file a word is drawn in (the LA KAART key rule: lowercase, a/an dropped, signs to "-"). */
const drawingKey = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').split('—').pop()!.trim().toLowerCase()
  .replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const drawn = (en: string) => { const k = drawingKey(en); return BOOK_PICTURES.has(k) ? `/books/lakaart/pictures/${k}.webp` : null }
/** The word's drawing (the academy's own, shared with LA KAART), else the author's course photograph (public/everyday-book/vocab). */
export const photoOf = (unit: number, en: string) => drawn(en) ?? `/everyday-book/vocab/u${pad(unit)}/${photoSlug(en)}.webp`
/** An extra word's drawing, else its photograph (public/everyday-book/extra); without either, the card shows the word's picture sign. */
export const extraPhotoOf = (unit: number, en: string) => drawn(en) ?? `/everyday-book/extra/u${pad(unit)}/${photoSlug(en)}.webp`

/** The word whose drawing fronts a unit, where its first word does not say what the unit is. */
const COVER: Record<number, string> = { 3: 'check the fridge', 11: 'haircut', 13: 'doctor', 15: 'taxi', 16: 'traffic lights', 17: 'key card', 18: 'ATM' }
/** A unit's cover drawing: the picked word, else the first word that is drawn; null when none is. */
export const unitCover = (unit: number, vocab: [string, string, string][]): string | null =>
  [COVER[unit], ...vocab.map(([, en]) => en)].filter(Boolean).map(en => drawn(en)).find(Boolean) ?? null

/** Up to `count` different drawings of a unit's words, its cover first, for the opener page. */
export const unitDrawings = (unit: number, vocab: [string, string, string][], count: number): string[] => {
  const all = [unitCover(unit, vocab), ...vocab.map(([, en]) => drawn(en))].filter((p, i, l): p is string => !!p && l.indexOf(p) === i)
  return all.slice(0, count)
}

/** Each speaker's face in the conversations. */
export const AVATARS: Record<string, string> = {
  // The two people of a conversation must look different at a glance: hijab or not, beard or not, skin tones apart.
  SAMI: '👨🏻', AMINE: '👨🏽', OMAR: '🧔🏻', KARIM: '👨🏾',
  NOUR: '🧕', LINA: '🧕🏽', HODA: '🧕🏻', SALMA: '🧕🏾', NADIA: '👩🏽', RANIA: '👩🏻', LAYLA: '👩🏼', SARA: '👩🏾',
  STAFF: '🧑‍💼', FARID: '🧑‍💼', WAITER: '🤵', CASHIER: '🧑‍💼', BAKER: '🧑‍🍳', ASSISTANT: '💁', PHARMACIST: '🧑‍⚕️',
  RECEPTIONIST: '💁', DOCTOR: '🧑‍⚕️', SELLER: '🧑‍🌾', DRIVER: '🧔🏽', 'BUS DRIVER': '🧑🏾', CLERK: '🧑‍💼', PASSENGER: '🧑',
}
