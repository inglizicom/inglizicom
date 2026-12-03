// real/timing.ts — beats of "Books · real", in seconds into public/voice-real.wav
// (the founder's own Darija recording; Auphonic watermark cut, long pauses
// tightened, no speed change). Measured from word timestamps.
export const DURATION_S = 56;

export const R = {
  // 1 · "واش عييتي… من التيليفون… ما نفعكش؟ … ترجع… وتقرا من الكتاب؟"
  phone: 0, headache: 2.65, reading: 5.3, cut1: 8.05,
  // 2 · "ها هوما الكتب ديال منصة إنجليزي دوت كوم"
  books: 8.1, brand: 10.3, cut2: 11.25,
  // 3 · "تلاتة ديال المستويات، من الصفر حتى B1، ولا حتى الطلاقة"
  three: 11.3, zero: 13.86, b1: 15.06, fluent: 16.0, cut3: 16.95,
  // 4 · "الكتاب الأول هو لاكارط إنگليش، كتبدا فيه من زيرو، وفيه 19 درس"
  lk: 17.0, lkZero: 19.76, lk19: 20.76, cut4: 21.65,
  // 5 · "بيرمي إنگليش… المواقف اليومية، فالسوق، فالطبيب، فالخبازة…"
  pr: 21.7, daily: 24.2, market: 25.35, doctor: 26.55, bakery: 27.95, blue: 29.0, cut5: 30.5,
  // 6 · "فيزا إنگليش: من بعد ما كتاخد لاكارط، البيرمي، الفيزا ديالك… كتولي قادر تهضر… بلا مشاكل"
  vz: 30.56, pathLk: 32.36, pathPr: 33.56, pathVz: 34.36, checkin: 33.4, smile: 36.4, speak: 36.75,
  plane: 38.6, noProblem: 39.15, cut6: 40.1,
  // 7 · "كل مستوى فيه كتاب الطالب، كتاب التمارين، وكتاب المفردات"
  pack: 40.16, student: 42.38, workbook: 43.0, vocab: 44.3, cut7: 45.2,
  // 8 · "الشرح بالعربية، والصوت ديال الجملة غير بسكاني واحد لهاد الكود"
  arabic: 45.26, sound: 46.5, scan: 48.46, cut8: 50.0,
  // 9 · "واش كتسنى مازال؟ طلب الكتب ديالك دابا عبر الواتساب"
  wait: 50.04, order: 51.26, whatsapp: 53.0, tap: 54.3,
} as const;

export const RSCENES = {
  hook: [0, R.cut1], books: [R.cut1, R.cut2], levels: [R.cut2, R.cut3], lakaart: [R.cut3, R.cut4],
  piirmi: [R.cut4, R.cut5], viiza: [R.cut5, R.cut6], pack: [R.cut6, R.cut7], audio: [R.cut7, R.cut8],
  cta: [R.cut8, DURATION_S],
} as const;
