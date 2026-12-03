// reel/timing.ts — "Level test" Instagram Reel. Seconds into
// public/voice-reel.wav: the founder's own recording (Downloads/jjjjjjjjjj.ogg),
// cleaned by scripts/clean-voice.mjs (declipped, click-free splices). No
// synthetic narration. VO_LINES is the timed script — the on-screen copy is
// taken verbatim from it; the two unclear spots are marked and not shown.
export const DURATION_S = 48;

export const VO_LINES: { from: number; to: number; text: string }[] = [
  { from: 0.0, to: 3.6, text: "إلا سولتك شنو هو المستوى ديالك فاللغة الإنجليزية؟" },
  { from: 3.79, to: 7.6, text: "غتقول ليا: أنا المستوى ديالي متوسط." },
  { from: 7.79, to: 10.8, text: "غنقول ليك: واش A2 ولا B1؟" },
  { from: 10.88, to: 14.7, text: "حيت الفرق ما بين A2 و B1 هو فرق كبير، وكبير بزاف." },
  { from: 14.88, to: 18.7, text: "وهاد الشي هو اللي كيحدد انتا منين خاصك تبدا." },
  { from: 18.94, to: 20.6, text: "مع منصة إنجليزي دوت كوم" },
  { from: 20.76, to: 28.0, text: "غتدخل، غتدير اختبار ديال المستوى، غيطرحو ليك بزاف ديال الأسئلة من المستوى الصفر حتى المستوى [unclear]" },
  { from: 28.3, to: 32.1, text: "وفالأخير غتعرف المستوى الحقيقي ديالك بالضبط." },
  { from: 33.16, to: 41.5, text: "إيوا، باش ما تبقاش تقرا دروس ساهلين بزاف ولا صعاب عليك، خاصك دير الاختبار، وهاد الاختبار غتلقاه فالمنصة ديالنا." },
  { from: 41.57, to: 42.7, text: "[unclear] كتسنى مازال؟" },
  { from: 42.99, to: 46.3, text: "دوز الاختبار ديالك وعرف بالضبط منين خاصك تبدا." },
];

export const R = {
  // hook + problem
  hook: 0.0, level: 1.9, answer: 3.85, average: 6.35,
  // contrast
  which: 7.85, a2: 8.7, b1: 10.1, diff: 10.9, big: 13.5, veryBig: 14.0,
  // the phone arrives inside the first third
  start: 14.9, phoneIn: 15.0, begin: 18.4, platform: 18.95,
  // product
  enter: 20.8, tapStart: 21.35, q1: 21.65, tapB: 22.55, tapCheck: 23.25, many: 23.1,
  progress: 24.15, levelA1: 25.0, fromZero: 25.3, q2: 25.85, tapSaw: 26.45, levelA2: 27.2,
  // result
  result: 28.3, real: 30.8, exact: 31.36,
  // benefit
  benefit: 33.16, easy: 34.7, hard: 36.4, scroll: 35.4, mustTest: 38.2, onPlatform: 39.7,
  // CTA
  ctaOut: 42.3, cta: 43.0,
} as const;
