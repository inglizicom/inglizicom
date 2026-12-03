/**
 * Voice-over for the Academy reels (the full cut and the 15 s cut).
 *
 * `say` is what the voice reads — with harakat where a word could be misread
 * (درستَ, زلتَ, نُطقَك), because TTS guesses vowels otherwise. `caption` is
 * what appears on screen, without harakat; leave it out when the scene's own
 * big text already says the line, or the screen reads the same words twice.
 *
 * Edit a line, then run `npm run vo:academy`: only changed lines are
 * re-synthesised (scripts/voiceover.mjs compares a hash of each).
 * Numbers match the home page (src/data/testimonials.ts STATS).
 */
export type VoLine = { say: string; caption?: string }

/** See scripts/voiceover.mjs for the trade-off between the two providers. */
export const PROVIDER: 'openai' | 'gemini' = 'openai'
export const VOICE = 'ash'
/** OpenAI speed multiplier; the default delivery is too slow for a reel. */
export const SPEED = 1.2
/** Delivery direction (OpenAI `instructions`; never spoken). */
export const STYLE =
  'Native Arabic speaker narrating a short social-media ad for an English academy, in clear Modern ' +
  'Standard Arabic with a natural Arab accent. Warm, confident and energetic, brisk upbeat pace, ' +
  'only a brief pause at each "...". Never robotic, never slow, no long pauses.'

/**
 * Short on purpose: the voice says the idea, the screen carries the detail
 * (the three ways to learn, the lesson length). This voice speaks about two
 * words a second, and the whole cut has to stay under 45 s.
 */
export const LINES: Record<string, VoLine> = {
  // full cut
  'hook': { say: 'درستَ الإنجليزية سنوات... وما زلتَ لا تتكلّم؟' },
  'not-you': {
    say: 'المشكلة ليست فيك... المدرسة علّمتكَ القواعد، لا الكلام.',
    caption: 'المدرسة علّمتك القواعد، لا الكلام.',
  },
  'brand': {
    say: 'مع أكاديمية إنجليزي، تتعلّم بشرحٍ عربي، خطوةً بخطوة.',
    caption: 'مع أكاديمية إنجليزي، تتعلّم بشرح عربي، خطوة بخطوة.',
  },
  'lessons': {
    say: 'دروسٌ قصيرة... من خمس إلى ثماني دقائق.',
    caption: 'دروس قصيرة... من 5 إلى 8 دقائق.',
  },
  'voice': {
    say: 'ترسل تسجيلك... والأستاذ حمزة يصحّح نُطقَك.',
    caption: 'ترسل تسجيلك... والأستاذ حمزة يصحّح نطقك.',
  },
  'ways': {
    say: 'ومتابعةٌ شخصية على واتساب... حتى لا تتوقف.',
    caption: 'ومتابعة شخصية على واتساب... حتى لا تتوقف.',
  },
  'levels': { say: 'من الصفر... إلى الطلاقة.' },
  'proof': {
    say: 'أكثر من ألفٍ ومئتي طالب، من اثنتين وعشرين دولة.',
    caption: 'أكثر من 1200 طالب، من 22 دولة.',
  },
  'cta': {
    say: 'اختبر مستواك مجانًا... الرابط في البايو.',
    caption: 'اختبر مستواك مجانًا... الرابط في البايو.',
  },

  // 15 s cut (opens on 'hook', closes on 'cta')
  'short-pitch': {
    say: 'دروسٌ قصيرة بشرحٍ عربي، تصحيحٌ لنُطقك، ومتابعةٌ على واتساب.',
    caption: 'دروس قصيرة بشرح عربي، تصحيح لنطقك، ومتابعة على واتساب.',
  },
}
