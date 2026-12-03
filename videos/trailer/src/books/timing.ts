// books/timing.ts — beats of the books video, in seconds into
// public/voice-books.wav (Darija; script in voice-scripts/books.txt). Measured
// from word timestamps of the processed voice (pauses tightened, ×1.12).
// Cuts sit at line boundaries so no wipe covers a spoken word.
export const DURATION_S = 31;

export const BCUE = {
  // 1 · "بغيتي تتعلم الإنجليزية من الكتاب؟ ها هوما الكتب ديال إنجليزي دوت كوم!"
  ask: 0.05, here: 2.6, cut1: 4.85,
  // 2 · "تلاتة ديال المستويات، من الصفر حتى بي وان."
  three: 4.95, range: 6.3, cut2: 7.85,
  // 3 · "LA KAART English: كتبدا من الصفر، تسعطاش ديال الدرس."
  lakaart: 7.95, lkA: 9.6, lkB: 10.15, cut3: 11.5,
  // 4 · "PIIRMI English: المواقف اليومية، فالسوق، عند الطبيب، وفالسفر."
  piirmi: 11.6, prA: 14.4, prB: 15.0, prC: 15.85, cut4: 16.32,
  // 5 · "VIIZA English: تهضر وتكتب بدقة."
  viiza: 16.42, vzA: 17.45, vzB: 17.9, cut5: 18.62,
  // 6 · "كل مستوى فيه كتاب الطالب، كتاب التمارين، وكتاب المفردات."
  pack: 18.7, student: 19.9, workbook: 20.8, vocab: 21.7, cut6: 22.7,
  // 7 · "الشرح بالعربية، والصوت ديال كل جملة غير بسكان ديال الكود."
  arabic: 22.75, sound: 23.88, scan: 25.7, cut7: 26.65,
  // 8 · "طلب الكتب ديالك دابا على الواتساب!"
  browse: 26.75, whatsapp: 28.0, tap: 29.5,
} as const;

/** After the vocabulary book lands: the fan flips to PIIRMI, then VIIZA. */
export const PACK_FLIPS = [BCUE.vocab + 0.3, BCUE.vocab + 0.55];

export const BSCENES = {
  hook: [0, BCUE.cut1], levels: [BCUE.cut1, BCUE.cut2],
  lakaart: [BCUE.cut2, BCUE.cut3], piirmi: [BCUE.cut3, BCUE.cut4], viiza: [BCUE.cut4, BCUE.cut5],
  pack: [BCUE.cut5, BCUE.cut6], audio: [BCUE.cut6, BCUE.cut7], cta: [BCUE.cut7, DURATION_S],
} as const;

/** Ink wipes; the level-to-level cuts are whip pans inside the scenes instead. */
export const BWIPES = [BCUE.cut1, BCUE.cut2, BCUE.cut5, BCUE.cut6, BCUE.cut7];

export const BSHAKES: [number, number][] = [
  [BCUE.here + 0.1, 14], [BCUE.lakaart + 0.15, 12], [BCUE.piirmi + 0.15, 12], [BCUE.viiza + 0.15, 12],
  [BCUE.vocab + 0.3, 14], [BCUE.whatsapp + 0.1, 14], [BCUE.tap, 8],
];

export const LEVELS = {
  lakaart: { name: "LA KAART", colour: "#2B36C9", level: "Level 1 · A0 → A1", tag: "خرّج لاكارط ديالك… بالإنجليزية!" },
  piirmi: { name: "PIIRMI", colour: "#0E6B4E", level: "Level 2 · A1 → A2", tag: "دوّز البيرمي… بالإنجليزية!" },
  viiza: { name: "VIIZA", colour: "#A3262A", level: "Level 3 · A2 → B1", tag: "خود الفيزا… بالإنجليزية!" },
} as const;
export type LevelId = keyof typeof LEVELS;
