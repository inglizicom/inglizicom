// illus/timing.ts — beats of "Books · illustrated", in seconds into
// public/voice-real-v2.wav (the founder's recording, cleaned by
// scripts/clean-voice.mjs: click-free splices). Measured from word timestamps.
export const DURATION_S = 57.5;

export const I = {
  // 1 · tired of the phone… go back to reading from a book
  phone: 0, cafe: 4.3,
  // 2 · "ها هوما الكتب ديال منصة إنجليزي دوت كوم"
  books: 8.45, brand: 10.4,
  // 3 · three levels, from zero to B1 or fluency
  levels: 11.5, zero: 13.7, fluent: 15.7,
  // 4 · LA KAART: from zero, 19 lessons
  lakaart: 16.75, lkName: 17.95, lkZero: 19.8, lk19: 21.1,
  // 5 · PIIRMI: everyday situations — market, doctor, bakery
  piirmi: 21.95, daily: 24.5, souk: 26.1, doctor: 26.72, bakery: 27.9, daily2: 29.6,
  // 6 · VIIZA: after LA KAART and PIIRMI you take your visa… you can speak… no problems
  viiza: 30.7, pathLk: 33.0, pathPr: 33.68, pathVz: 35.1, talk: 36.5, speak: 37.0, noProblem: 40.2,
  // 7 · each level: student's book, workbook, vocabulary
  pack: 41.3, student: 43.42, workbook: 44.08, vocab: 45.38,
  // 8 · Arabic explanations; audio for every sentence by scanning the code
  audio: 46.5, arabic: 46.56, sound: 47.94, scan: 50.06,
  // 9 · what are you waiting for? order now on WhatsApp
  cta: 51.55, wait: 51.62, order: 53.12, whatsapp: 54.6, tap: 55.9,
} as const;

/** [start, end, kind of entrance]. Sections open through an arch; in-section cuts dissolve. */
export const ISCENES = {
  phone: [I.phone, I.cafe, "cut"], cafe: [I.cafe, I.books, "fade"],
  books: [I.books, I.levels, "arch"], levels: [I.levels, I.lakaart, "arch"],
  lakaart: [I.lakaart, I.piirmi, "arch"],
  souk: [I.piirmi, I.doctor - 0.05, "arch"], doctor: [I.doctor - 0.05, I.bakery - 0.05, "fade"], bakery: [I.bakery - 0.05, I.viiza, "fade"],
  airport: [I.viiza, I.talk, "arch"], talk: [I.talk, I.pack, "fade"],
  pack: [I.pack, I.audio, "arch"], audio: [I.audio, I.cta, "arch"], cta: [I.cta, DURATION_S, "arch"],
} as const;
