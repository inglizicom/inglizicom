/**
 * The PIIRMI vocabulary book as app data: every unit's words (with their drawings), example sentences and
 * questions-and-answers, read from the same files the printed book uses so a word on a page is the word in the
 * lesson and in the games. Plain data, no React: the interactive unit and the student space's games use it.
 */
import { EVERYDAY_UNITS } from './everyday-book/index.ts'
import { EXTRA_VOCAB } from './piirmi-vocab-extra.ts'
import { MORE_WORDS } from './piirmi-vocab-more.ts'
import { PLUS } from './piirmi-vocab-plus.ts'
import { BOOK_PICTURES } from './book-pictures.ts'
import type { GameWord, WordPack } from './game-words.ts'

const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const two = (n: number) => String(n).padStart(2, '0')
const pic = (key: string) => (BOOK_PICTURES.has(key) ? `/books/lakaart/pictures/${key}.webp` : undefined)

export interface VocabWord { en: string; ar: string; /** An example sentence, for the first group. */ ex?: string; pic?: string }
export interface VocabGroup { en: string; ar: string; words: VocabWord[] }
export interface VocabSentence { en: string; ar: string; pic?: string }
export interface UnitVocab {
  groups: VocabGroup[]
  sentences: { en: string; ar: string; items: VocabSentence[] }[]
  qa: { q: string; a: string; qAr: string; aAr: string; pic?: string }[]
}

/** One unit's vocabulary-book content, in the order the printed pages show it. */
export function piirmiUnitVocab(n: number): UnitVocab | null {
  const base = EXTRA_VOCAB[n]
  if (!base) return null
  const plus = PLUS[n]
  const word = ([en, ar, ex]: [string, string, string?]): VocabWord => ({ en, ar, ...(ex ? { ex } : {}), pic: pic(keyOf(en)) })
  const groups: VocabGroup[] = base.words.map((g, i) => ({ en: g.en, ar: g.ar, words: [...g.items, ...(plus?.words[i] ?? [])].map(word) }))
  groups.push({ en: 'Ten more words', ar: 'عشر كلمات أخرى', words: (MORE_WORDS[n] ?? []).map(w => word(w)) })
  let si = 0
  const sentences = base.talk.map((g, gi) => {
    const items: VocabSentence[] = g.items.map(([en, ar]) => { si += 1; return { en, ar, pic: pic(`v${two(n)}-${si}`) } })
    const add = plus?.talk[gi]
    if (add) items.push({ en: add[0], ar: add[1], pic: pic(`v${two(n)}-x${gi + 1}`) })
    return { en: g.en, ar: g.ar, items }
  })
  const qa = (plus?.qa ?? []).map(([q, a, qAr, aAr], i) => ({ q, a, qAr, aAr, pic: pic(`q${two(n)}-${i + 1}`) }))
  return { groups, sentences, qa }
}

export interface PiirmiPack extends WordPack { sentences: GameWord[]; unit: number }

/** One game pack per unit: its drawn words (as many as fit a game) and its example sentences. */
export function piirmiPacks(): PiirmiPack[] {
  const out: PiirmiPack[] = []
  for (const u of EVERYDAY_UNITS) {
    const v = piirmiUnitVocab(u.n)
    if (!v) continue
    const words: GameWord[] = []
    for (const g of v.groups) for (const w of g.words) {
      const en = w.en.toLowerCase()
      if (w.pic && /[؀-ۿ]/.test(w.ar) && !words.some(x => x.en === en)) words.push({ en, ar: w.ar.replace(/\s*\(.*?\)\s*/g, '').trim() || w.ar, pic: w.pic })
    }
    const sentences: GameWord[] = v.sentences.flatMap(g => g.items)
      .filter(s => s.en.split(' ').length >= 3 && s.en.split(' ').length <= 9 && /[.?!]$/.test(s.en))
      .map(s => ({ en: s.en, ar: s.ar }))
    if (words.length >= 6 || sentences.length >= 5) out.push({ id: `p${u.n}`, unit: u.n, level: 'A2', words: words.slice(0, 16), sentences: sentences.slice(0, 12), en: u.titleEn, ar: u.titleAr })
  }
  return out
}
