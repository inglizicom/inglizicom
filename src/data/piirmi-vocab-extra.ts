/**
 * The vocabulary book's own words and sentences: what the Student's Book does not teach. Per unit, three groups
 * of extra words (the first with an example sentence for each word) and two groups of useful sentences, with
 * Arabic. A test checks that no word repeats the Student's Book, LA KAART or another unit.
 */
import { EXTRA_1 } from './piirmi-vocab-extra-1.ts'
import { EXTRA_2 } from './piirmi-vocab-extra-2.ts'
import { EXTRA_3 } from './piirmi-vocab-extra-3.ts'

export interface WordGroup {
  en: string
  ar: string
  /** [English, Arabic, example sentence (optional)] */
  items: [string, string, string?][]
}
export interface ExtraVocab {
  words: WordGroup[]
  talk: WordGroup[]
}

export const EXTRA_VOCAB: Record<number, ExtraVocab> = { ...EXTRA_1, ...EXTRA_2, ...EXTRA_3 }
