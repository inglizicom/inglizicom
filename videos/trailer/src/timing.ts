// timing.ts — every beat, in seconds into voice.wav (Gemini "Puck", Darija).
// Measured from word timestamps + the pauses between lines. Scene cuts sit
// inside the voice's pauses so a wipe never covers a spoken word.
export const FPS = 30;
export const DURATION_S = 30;

export const CUE = {
  // 1 · Hook — "شحال من مرة بغيتي تهضر بالإنجليزية… وحبسك الخوف؟"
  line1: 0.62, line2: 1.6, bubble1: 0.9, bubble2: 1.45, bubble3: 2.0, fear: 2.95,
  cut1: 3.9,
  // 2 · Brand — "مع إنجليزي دوت كوم، الإنجليزية ولات ساهلة، وبشرح بالعربية."
  logo: 4.45, easy: 5.69, arabic: 7.22,
  cut2: 8.55,
  // 3 · Level test — "دوز اختبار المستوى فابور، ونقترحو عليك الطريق المناسب ليك."
  test: 8.95, answer: 9.75, level: 9.95, free: 10.25, path: 10.9,
  cut3: 12.9,
  // 4 · Lessons — "دروس قصيرة من 5 حتى 8 دقايق، وتمارين من بعد كل درس."
  lessons: 13.2, minutes: 14.25, exercises: 15.8,
  cut4: 17.4,
  // 5 · Voice correction — "صيفط التسجيل ديالك، والأستاذ يصحح ليك النطق ويتابعك."
  voiceNote: 17.75, teacher: 19.1, reply: 19.8, followUp: 20.9,
  cut5: 21.5,
  // 6 · Path — "من الصفر… حتى الطلاقة."
  zero: 21.85, fluent: 22.7, b2: 23.1,
  cut6: 23.85,
  // 7 · CTA — "إنجليزي دوت كوم… أكاديمية إنجليزي الدولية. بدا اليوم!"
  brand: 24.1, academy: 25.45, cta: 27.35, tap: 28.15,
} as const;

export const SCENES = {
  hook: [0, CUE.cut1],
  brand: [CUE.cut1, CUE.cut2],
  test: [CUE.cut2, CUE.cut3],
  lessons: [CUE.cut3, CUE.cut4],
  voice: [CUE.cut4, CUE.cut5],
  path: [CUE.cut5, CUE.cut6],
  cta: [CUE.cut6, DURATION_S],
} as const;

export const CUTS = [CUE.cut1, CUE.cut2, CUE.cut3, CUE.cut4, CUE.cut5, CUE.cut6];

/** Camera shakes: [second, strength in px]. */
export const SHAKES: [number, number][] = [
  [CUE.fear, 10], [CUE.logo + 0.1, 26], [CUE.free + 0.1, 16],
  [CUE.b2 + 0.05, 18], [CUE.cta + 0.1, 16], [CUE.tap, 8],
];
