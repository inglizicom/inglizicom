/**
 * The speech of every day is the same one: "About me". The student trains to talk about themselves, so the speech
 * is built as ten slots in a fixed order (how I feel, learning, languages, family, my day, what I like, the
 * weekend, tomorrow, my dream, a closing message) that GROW in two ways: later days include more slots (3 on day 1,
 * 10 on day 30: about 20 seconds becomes a minute and more) and later days use a richer version of each slot
 * (days 1-10 short present sentences, 11-20 with connectors, 21-30 with past and future). Because the story stays
 * the same and only grows, each day the student says the old sentences faster and adds a few new ones: that
 * repetition is the training. {name} and {city} are replaced with what the student typed.
 * Rows are "English|Arabic". Arabic is written to suit a man or a woman.
 */

export const OPENING = 'Hello, my name is {name}, and I’m from {city}.|مرحبًا، اسمي {name} وأنا من {city}.'
export const CLOSING = 'Thank you for listening!|شكرًا على استماعكم!'

/** Each slot has three versions: days 1-10, 11-20, 21-30. */
const SLOTS: [string, string, string][] = [
  ['I’m happy to be here today.|يسعدني أن أكون هنا اليوم.', 'I’m really happy to be here today.|يسعدني جدًا أن أكون هنا اليوم.', 'I’m very happy to be here today, and a little nervous.|يسعدني كثيرًا أن أكون هنا اليوم وأشعر ببعض التوتر.'],
  ['I’m learning English for thirty days.|أتعلّم الإنجليزية ثلاثين يومًا.', 'I’m learning English every day, and I practise a little.|أتعلّم الإنجليزية كل يوم وأتدرّب قليلًا.', 'I’m learning English every day, and it’s getting easier.|أتعلّم الإنجليزية كل يوم وتصبح أسهل.'],
  ['I speak Arabic, and now a little English.|أتكلّم العربية والآن قليلًا من الإنجليزية.', 'I speak Arabic and some French, and now I’m adding English.|أتكلّم العربية وبعض الفرنسية والآن أضيف الإنجليزية.', 'I speak Arabic and some French, and English is my new language.|أتكلّم العربية وبعض الفرنسية والإنجليزية لغتي الجديدة.'],
  ['I have a family, and I love them.|عندي عائلة وأحبهم.', 'I have a small family, and I love them very much.|عندي عائلة صغيرة وأحبهم كثيرًا.', 'My family is the most important thing in my life.|عائلتي أهم شيء في حياتي.'],
  ['I wake up early every day.|أستيقظ باكرًا كل يوم.', 'I wake up early, have breakfast, and start my day.|أستيقظ باكرًا وأفطر وأبدأ يومي.', 'I wake up early, have breakfast with my family, and start my day with energy.|أستيقظ باكرًا وأفطر مع عائلتي وأبدأ يومي بنشاط.'],
  ['I like coffee, music, and my friends.|أحب القهوة والموسيقى وأصدقائي.', 'I like coffee and music, and I love spending time with friends.|أحب القهوة والموسيقى وقضاء الوقت مع الأصدقاء.', 'I like coffee, music, and good food, but I love my friends the most.|أحب القهوة والموسيقى والأكل الجيد لكنني أحب أصدقائي أكثر.'],
  ['On weekends, I meet my friends.|في عطلة الأسبوع ألتقي بأصدقائي.', 'On weekends, I meet my friends at a café, and we talk for hours.|في عطلة الأسبوع ألتقي بأصدقائي في مقهى ونتحدث لساعات.', 'Last weekend, I met my friends at a café, and we talked for hours.|في عطلة الأسبوع الماضية التقيت بأصدقائي في مقهى وتحدثنا لساعات.'],
  ['Tomorrow, I will practise again.|غدًا سأتدرّب مرة أخرى.', 'Tomorrow, I will practise again and learn new words.|غدًا سأتدرّب مرة أخرى وأتعلّم كلمات جديدة.', 'Tomorrow, I’m going to practise again, and next year I want to travel.|غدًا سأتدرّب مرة أخرى والسنة القادمة أريد أن أسافر.'],
  ['My dream is to speak English.|حلمي أن أتكلّم الإنجليزية.', 'My dream is to speak English with confidence.|حلمي أن أتكلّم الإنجليزية بثقة.', 'My dream is to speak English with confidence and meet people from many countries.|حلمي أن أتكلّم الإنجليزية بثقة وأقابل ناسًا من بلدان كثيرة.'],
  ['I’m proud of myself, and you can do it too!|أشعر بالفخر بنفسي وأنت أيضًا تستطيع!', 'I’m proud of myself, because I don’t stop. You can do it too!|أشعر بالفخر بنفسي لأنني لا أتوقف. وأنت أيضًا تستطيع!', 'My English isn’t perfect, but it’s getting better, and I’m proud of myself. You can do it too!|إنجليزيتي ليست مثالية لكنها تتحسّن وأشعر بالفخر بنفسي. وأنت أيضًا تستطيع!'],
]

/** How many slots a day says: 3 on day 1 up to all 10 on day 30. */
export const slotsOn = (day: number) => 3 + Math.round(((day - 1) * 7) / 29)
const tierOf = (day: number) => (day <= 10 ? 0 : day <= 20 ? 1 : 2)

/** The "About me" part of the speech: its title for a day, by week. */
const TOPICS: [string, string][] = [['About me: who I am', 'عنّي: من أنا'], ['About me: my day', 'عنّي: يومي'], ['About me: my life', 'عنّي: حياتي'], ['About me: my story', 'عنّي: قصّتي'], ['About me: my future', 'عنّي: مستقبلي']]
export const speechTopic = (week: number) => TOPICS[Math.min(week, TOPICS.length - 1)]

export const speechOf = (day: number, name: string, city: string) =>
  [OPENING, ...SLOTS.slice(0, slotsOn(day)).map(s => s[tierOf(day)]), CLOSING].map(row => {
    const [en, ar] = row.split('|')
    const fill = (t: string) => t.replace(/\{name\}/g, name || 'Sara').replace(/\{city\}/g, city || 'Casablanca')
    return { en: fill(en), ar: fill(ar) }
  })

/**
 * What the student writes by hand from the speech in the day's last step (step 10). Writing the whole speech every
 * day would grow to twelve lines on top of the conversation, so they write it whole only on day 1 and on the review
 * days (every sixth day, as in days.ts), and on other days only the lines that are new since yesterday (often none:
 * the speech gains a slot every few days and is reworded on days 11 and 21).
 */
export const speechToWrite = (day: number, name: string, city: string) => {
  const now = speechOf(day, name, city)
  const whole = day === 1 || day % 6 === 0
  if (whole) return { whole, lines: now }
  const before = new Set(speechOf(day - 1, name, city).map(l => l.en))
  return { whole, lines: now.filter(l => !before.has(l.en)) }
}
