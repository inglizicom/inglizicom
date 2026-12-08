/**
 * The LA KAART vocabulary book's extra words, sentences and questions as app data, audio and game packs: read from
 * lakart-vocab-*.ts, the same file the printed vocabulary book uses, so a word on a page is the word in the lesson,
 * the games and the audio. Plain data, no React.
 */
import { LAKART_UNITS } from './lakart-app.ts'
import { KPLUS } from './lakart-vocab-plus.ts'
import { BOOK_PICTURES } from './book-pictures.ts'
import { speakable, clipBase, type Clip, type Voice, type AudioSection } from './level1-audio/index.ts'
import type { GameWord, WordPack } from './game-words.ts'

const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const pic = (key: string) => (BOOK_PICTURES.has(key) ? `/books/lakaart/pictures/${key}.webp` : undefined)

export interface KVocabWord { en: string; ar: string; ex?: string; pic?: string }
export interface KVocabGroup { en: string; ar: string; words: KVocabWord[] }
export interface KUnitVocab {
  groups: KVocabGroup[]
  sentences: { en: string; ar: string; pic?: string }[]
  qa: { q: string; a: string; qAr: string; aAr: string; pic?: string }[]
  partners: [string, string][]
  mistakes: [string, string, string][]
}

/** A unit's extra vocabulary in the order the printed pages show it, or null when it has none. */
export function kaartUnitVocab(n: number): KUnitVocab | null {
  const u = KPLUS[n]
  if (!u) return null
  const word = ([en, ar, ex]: [string, string, string?]): KVocabWord => ({ en, ar, ...(ex ? { ex } : {}), pic: pic(keyOf(en)) })
  return {
    groups: [
      { en: 'More picture words', ar: 'المزيد من الكلمات', words: u.g1.map(word) },
      { en: 'Words you will meet', ar: 'كلمات ستقابلها', words: u.g2.map(word) },
      { en: 'Useful words', ar: 'كلمات مفيدة', words: u.g3.map(word) },
      { en: 'Even more words', ar: 'كلمات أخرى', words: u.more.map(word) },
    ],
    sentences: u.talk.map(([en, ar], i) => ({ en, ar, pic: pic(`kv${n}-${i + 1}`) })),
    qa: u.qa.map(([q, a, qAr, aAr], i) => ({ q, a, qAr, aAr, pic: pic(`kq${n}-${i + 1}`) })),
    partners: u.partners,
    mistakes: u.mistakes,
  }
}

const coral = (en: string, ar?: string): Clip => ({ en: speakable(en), ...(ar ? { ar } : {}), voice: 'coral' as Voice })

/** A unit's extra vocabulary as sections of clips. */
export function kaartExtraSections(n: number): AudioSection[] {
  const v = kaartUnitVocab(n)
  if (!v) return []
  const sections: AudioSection[] = [
    ...v.groups.map((g): AudioSection => ({ kind: 'words', title: g.en, titleAr: g.ar, clips: g.words.map(w => coral(w.en, w.ar)) })),
    { kind: 'phrases', title: 'Examples', titleAr: 'أمثلة', clips: v.groups[0].words.filter(w => w.ex).map(w => coral(w.ex!)) },
    { kind: 'phrases', title: 'Useful sentences', titleAr: 'جمل مفيدة', clips: v.sentences.map(s => coral(s.en, s.ar)) },
    { kind: 'phrases', title: 'Questions and answers', titleAr: 'أسئلة وأجوبة', clips: v.qa.flatMap(c => [coral(c.q, c.qAr), coral(c.a, c.aAr)]) },
    { kind: 'words', title: 'Word partners', titleAr: 'كلمات تتلازم', clips: v.partners.map(([en, ar]) => coral(en, ar)) },
    { kind: 'phrases', title: 'Say it right', titleAr: 'قلها صحيحة', clips: v.mistakes.map(([, right, why]) => coral(right, why)) },
  ]
  return sections.filter(s => s.clips.length)
}

/** Every extra clip of every unit, each once (by file). */
export function kaartExtraClips(): Clip[] {
  const byFile = new Map<string, Clip>()
  for (const u of LAKART_UNITS) for (const s of kaartExtraSections(u.n)) for (const c of s.clips) if (c.en) byFile.set(clipBase(c), c)
  return [...byFile.values()]
}

/** A unit's sentence → file, for the app (it asks for the text it shows). */
export function kaartExtraClipMap(n: number): Record<string, string> {
  const map: Record<string, string> = {}
  for (const s of kaartExtraSections(n)) for (const c of s.clips) map[c.en] ??= clipBase(c)
  return map
}

export interface KaartExtraPack extends WordPack { sentences: GameWord[]; unit: number }

/** One game pack per unit: its drawn extra words and its sentences. */
export function kaartExtraPacks(): KaartExtraPack[] {
  const out: KaartExtraPack[] = []
  for (const u of LAKART_UNITS) {
    const v = kaartUnitVocab(u.n)
    if (!v) continue
    const words: GameWord[] = []
    for (const g of v.groups) for (const w of g.words) {
      const en = w.en.toLowerCase()
      if (w.pic && /[؀-ۿ]/.test(w.ar) && !words.some(x => x.en === en)) words.push({ en, ar: w.ar.replace(/\s*\(.*?\)\s*/g, '').trim() || w.ar, pic: w.pic })
    }
    const sentences: GameWord[] = v.sentences.filter(s => s.en.split(' ').length >= 3 && s.en.split(' ').length <= 9 && /[.?!]$/.test(s.en)).map(s => ({ en: s.en, ar: s.ar }))
    if (words.length >= 6 || sentences.length >= 4) out.push({ id: `kx${u.n}`, unit: u.n, level: 'A1', words: words.slice(0, 16), sentences, en: u.label, ar: u.titleAr })
  }
  return out
}
