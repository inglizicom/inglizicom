import { speakable, type AudioSection, type Clip, type Voice, clipBase } from '../level1-audio/index.ts'
import { EVERYDAY_UNITS, EXTRAS, OPENERS } from '../everyday-book/index.ts'
import { EXTRA_VOCAB } from '../piirmi-vocab-extra.ts'
import { MORE_WORDS } from '../piirmi-vocab-more.ts'
import { PLUS } from '../piirmi-vocab-plus.ts'
import { VOCAB_NOTES } from '../piirmi-vocab-notes.ts'

/**
 * The audio of PIIRMI (A1 → A2): the Student's Book's units (opener, words, extra words, expressions, conversation,
 * reading, questions) and the vocabulary book's (picture words with their examples, more words, sentences,
 * questions and answers, word partners, the right way to say it).
 *
 * Voices: the author's cloned voice, "Hamza" (ElevenLabs), reads every word, phrase and text and the men of a
 * conversation; the women of a conversation have a second voice and a second man a third (ElevenLabs stock
 * voices, named in .env.local). scripts/gen-level1-audio.mjs --only=piirmi records them into the same public
 * bucket and the same file naming as the other books, so the /audio pages and the app play them alike.
 */

const WOMEN = new Set(['nour', 'leila', 'mum', 'sara', 'rita', 'salma', 'nadia', 'receptionist', 'hind', 'sofia', 'layla', 'assistant', 'tourist'])
const nameOf = (s: string) => s.trim()
const hamza = (en: string, ar?: string): Clip => ({ en: speakable(en), ...(ar ? { ar } : {}), voice: 'hamza' as Voice })
const sentences = (p: string) => p.split(/(?<=[.!?])\s+(?=[A-Z"“'])/).filter(Boolean)
const ARABIC = /[؀-ۿ]/
/** "English - العربية" → the English half. */
const englishOf = (s: string) => { const i = s.lastIndexOf(' - '); return i > 0 && ARABIC.test(s.slice(i)) && !ARABIC.test(s.slice(0, i)) ? s.slice(0, i).trim() : ARABIC.test(s) ? '' : s }
const pad = (n: number) => String(n).padStart(2, '0')

/** Each speaker keeps one voice: women the second, the first man Hamza, any other man the third. */
function cast(names: string[]): Map<string, Voice> {
  const out = new Map<string, Voice>()
  let men = 0
  for (const who of names) {
    if (out.has(who)) continue
    if (WOMEN.has(who.toLowerCase())) out.set(who, 'female')
    else out.set(who, men++ === 0 ? 'hamza' : 'male')
  }
  return out
}

/** A unit of the Student's Book: the same sentences, one by one, that the PIIRMI app and the printed pages say. */
export function piirmiSections(n: number): AudioSection[] {
  const u = EVERYDAY_UNITS.find(x => x.n === n)
  if (!u) return []
  const o = OPENERS[n], x = EXTRAS[n]
  const lines = u.talk.map(l => { const m = l.match(/^([^:]+):\s*(.*)$/); return m ? { who: nameOf(m[1]), text: m[2].trim() } : { who: '', text: l } })
  const voices = cast(lines.map(l => l.who))
  const sections: AudioSection[] = [
    { kind: 'phrases', title: 'I can…', titleAr: 'أستطيع أن…', clips: [...o.canDo.map(([en, ar]) => hamza(`I can ${en}`, ar)), hamza(o.tip.en, o.tip.ar)] },
    { kind: 'words', title: 'Words', titleAr: 'الكلمات', clips: u.vocab.map(([, en, ar]) => hamza(en, ar)) },
    { kind: 'words', title: 'Extra words', titleAr: 'كلمات إضافية', clips: x.extra.map(([, en, ar]) => hamza(en, ar)) },
    { kind: 'phrases', title: 'Useful expressions', titleAr: 'عبارات مفيدة', clips: u.expressions.flatMap(([q, a, qAr, aAr]) => [hamza(q, qAr), hamza(a, aAr)]) },
    { kind: 'talk', title: 'Conversation', titleAr: 'المحادثة', clips: lines.map(l => ({ en: speakable(l.text), voice: voices.get(l.who) ?? 'hamza', ...(l.who ? { speaker: l.who } : {}) })) },
    { kind: 'reading', title: u.reading.title, titleAr: 'القراءة', clips: u.reading.body.flatMap(sentences).map(s => hamza(s)) },
    { kind: 'phrases', title: 'Questions', titleAr: 'أسئلة', clips: [...x.questions, ...x.yourTurn].map(q => hamza(q)) },
    { kind: 'phrases', title: 'Notice', titleAr: 'لاحظ', clips: [...x.notice, ...x.tip, ...x.readNotice].map(englishOf).filter(Boolean).map(s => hamza(s)) },
  ]
  return sections.map(s => ({ ...s, clips: s.clips.filter(c => c.en) }))
}

/** A unit of the vocabulary book. */
export function piirmiVocabSections(n: number): AudioSection[] {
  const base = EXTRA_VOCAB[n]
  if (!base) return []
  const plus = PLUS[n], notes = VOCAB_NOTES[n]
  const groups = base.words.map((g, i) => ({ ...g, items: [...g.items, ...(plus?.words[i] ?? [])] }))
  const talk = base.talk.map((g, i) => ({ ...g, items: [...g.items, ...(plus ? [plus.talk[i]] : [])] }))
  const withExample = groups[0].items.filter(i => i[2])
  const sections: AudioSection[] = [
    ...groups.map((g): AudioSection => ({ kind: 'words', title: g.en, titleAr: g.ar, clips: g.items.map(([en, ar]) => hamza(en, ar)) })),
    { kind: 'phrases', title: 'Examples', titleAr: 'أمثلة', clips: withExample.map(([, , ex]) => hamza(ex!)) },
    { kind: 'words', title: 'Ten more words', titleAr: 'عشر كلمات أخرى', clips: (MORE_WORDS[n] ?? []).map(([en, ar]) => hamza(en, ar)) },
    ...talk.map((g): AudioSection => ({ kind: 'phrases', title: g.en, titleAr: g.ar, clips: g.items.map(([en, ar]) => hamza(en, ar)) })),
    { kind: 'phrases', title: 'Questions and answers', titleAr: 'أسئلة وأجوبة', clips: (plus?.qa ?? []).flatMap(([q, a, qAr, aAr]) => [hamza(q, qAr), hamza(a, aAr)]) },
    { kind: 'words', title: 'Word partners', titleAr: 'كلمات تتلازم', clips: notes.partners.map(([en, ar]) => hamza(en, ar)) },
    { kind: 'phrases', title: 'Say it right', titleAr: 'قلها صحيحة', clips: notes.mistakes.map(([, right, why]) => hamza(right, why)) },
  ]
  return sections.filter(s => s.clips.length)
}

/** Every PIIRMI clip, each once (by file). */
export function piirmiClips(): Clip[] {
  const all = EVERYDAY_UNITS.flatMap(u => [...piirmiSections(u.n), ...piirmiVocabSections(u.n)]).flatMap(s => s.clips)
  const byFile = new Map<string, Clip>()
  for (const c of all) if (c.en) byFile.set(clipBase(c), c)
  return [...byFile.values()]
}

/** A unit's sentence → file, for the PIIRMI app (it asks for the text it shows). */
export function piirmiClipMap(n: number): Record<string, string> {
  const map: Record<string, string> = {}
  for (const s of [...piirmiSections(n), ...piirmiVocabSections(n)]) for (const c of s.clips) map[c.en] ??= clipBase(c)
  return map
}
export const piirmiCode = (n: number) => `P${pad(n)}`
