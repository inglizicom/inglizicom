// leveltest/timing.ts — beats of "Level test", in seconds into
// public/voice-test.wav (the founder's WhatsApp voice note, cleaned by
// scripts/clean-voice.mjs: declipped, click-free splices). From word
// timestamps cross-checked against the pauses.
export const DURATION_S = 51.5;

export const T = {
  // "أخيب وأصعب حاجة يمكن ليك تديرها وانت باغي تبدا تتعلم الإنجليزية"
  hook: 0.05,
  // "هو أنك تديرها عشوائي"
  random: 6.7, randomWord: 7.9,
  // "وانت ما عارفش شنو هو المستوى ديالك، وشنو خاصك تقرا وشنو ما خاصكش تقرا"
  unknown: 8.9, level: 9.0, should: 11.2, shouldNot: 12.1,
  // "فمع منصة إنجليزي دوت كوم… تدير اختبار المستوى بطريقة ساهلة وبسيطة بزاف"
  platform: 13.4, test: 15.95, easy: 18.0, veryEasy: 19.5,
  // "فما عليك غير تدخل www.inglizi.com"
  site: 20.75, typeFrom: 21.9, typeTo: 24.4,
  // "غيطلع ليك فالأول اختبار المستوى"
  button: 26.3,
  // "ضغط عليه، ما غاديش ياخد ليك حتى 4 ولا 5 دقايق"
  press: 28.1, minutes: 30.1,
  // "ديك الساعة غتعرف شنو هو المستوى اللي كيناسبك، وشنو هي الدورة اللي غادية تناسبك"
  result: 32.35, levelShown: 33.8, course: 35.9,
  // "وإلا عجزتي تدخل وتكتب inglizi.com من راسك"
  cant: 38.9,
  // "خلي لينا كلمة إنجليزي فالكومونتير، وغادي يجيك الرابط فالبريفي"
  comment: 43.55, word: 44.2, dm: 46.75,
} as const;

export const TS = {
  hook: [0, T.random], random: [T.random, T.unknown], unknown: [T.unknown, T.platform],
  platform: [T.platform, T.site], site: [T.site, T.press], press: [T.press, T.result],
  result: [T.result, T.cant], cant: [T.cant, T.comment], comment: [T.comment, DURATION_S],
} as const;
