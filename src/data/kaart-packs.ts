/**
 * The LA KAART book's drawn words and example sentences as game packs: one pack
 * per unit (Starter and Lessons 1–25), built from the same book data the printed
 * pages use, so a word the student met on a page is the word the game shows,
 * with the same drawing (public/books/lakaart/pictures). Plain data, no React.
 */
import { LAKART_UNITS, unitContent } from './lakart-app.ts'
import { BOOK_PICTURES } from './book-pictures.ts'
import type { WordPack, GameWord } from './game-words.ts'

export interface KaartPack extends WordPack { sentences: GameWord[]; unit: number }

const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').split('—').pop()!.trim().toLowerCase().replace(/ /g, '-')
export const kaartPicture = (key: string) => `/books/lakaart/pictures/${key}.webp`

/** Words whose drawing says little as a unit's picture (a verb, a function word, a greeting). */
const WEAK_COVER = new Set(['because', 'start', 'see', 'five', 'red', 'good-morning', 'reading', 'wake-up', 'swim', 'wi-fi', 'sick', 'head', 'foggy', 'jeans'])
let covers: Record<number, string> | undefined
/** One drawing per unit for the app's home: the unit's first word that has one, from the same book data. Built once. */
export function unitCovers(): Record<number, string> {
  if (covers) return covers
  covers = {}
  for (const u of LAKART_UNITS) {
    for (const w of unitContent(u.n).words) {
      const key = keyOf(w.en)
      if (key && !WEAK_COVER.has(key) && BOOK_PICTURES.has(key) && /^[a-z-]{3,}$/.test(key)) { covers[u.n] = kaartPicture(key); break }
    }
  }
  return covers
}

/** One pack per unit that has at least six drawn words; built on demand (it walks the whole book). */
export function kaartPacks(): KaartPack[] {
  const out: KaartPack[] = []
  for (const u of LAKART_UNITS) {
    const c = unitContent(u.n)
    const words: GameWord[] = []
    for (const w of c.words) {
      const key = keyOf(w.en)
      if (BOOK_PICTURES.has(key) && /^[a-z-]+$/.test(key) && /[؀-ۿ]/.test(w.ar) && !words.some(x => x.en === w.en.toLowerCase()))
        words.push({ en: w.en.toLowerCase(), ar: w.ar.replace(/\s*\(.*?\)\s*/g, '').trim() || w.ar, pic: kaartPicture(key) })
    }
    const sentences = c.sentences.filter(x => x.ar && /[؀-ۿ]/.test(x.ar) && x.en.split(' ').length >= 3 && x.en.split(' ').length <= 9 && /[.?!]$/.test(x.en)).slice(0, 12)
    if (words.length >= 6 || sentences.length >= 5) out.push({ id: `k${u.n}`, unit: u.n, level: 'A1', words: words.slice(0, 16), sentences, en: u.label, ar: u.titleAr })
  }
  return out
}
