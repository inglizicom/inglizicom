import type { Block, ExerciseItem, Lesson } from './level1-book.ts'
import { BOOK_PICTURES } from './book-pictures.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, Lessons 20–25 and Reviews 5–6:
 * the lessons that come after the nineteen recorded ones (level1-book-v2.ts).
 *
 * Every lesson here follows one guide, so a student always knows where they
 * are and a new lesson is written by filling the same five parts:
 *   1 Vocabulary          twelve picture words, then word groups
 *   2 Common Expressions  eight sentences to learn by heart, and the rule
 *   3 Common Answers      questions and the usual answers (Arabic under each)
 *   4 Full Conversation   one long conversation, in steps, to act out
 *   5 Reading             a passage using the words, its questions, practice
 * guideLesson() lays a lesson out on four pages in that order, then a fifth for practice. Each part
 * keeps one colour through the book (its bar's `tone`, see the book page's
 * toneOf), and the first page opens with a strip of the five steps.
 *
 * They build on what the book already teaches rather than repeat it: the
 * Starter has the seasons and basic weather (S5), Lessons 3 and 18 the jobs,
 * Lesson 15 this / that. Grammar stays within Level 1: present simple,
 * imperatives, can, and the present continuous (introduced in Lesson 22).
 * No audio is recorded for them yet, so they print without a QR code.
 */

type Word = [icon: string, en: string, ar: string]
type Answer = [q: string, a: string, qAr: string, aAr: string]

interface Guide {
  n: number; titleAr: string; titleEn: string; icons: [string, string]
  /** 1 · twelve picture words, then up to two groups of more words. */
  words: Word[]
  groups: { title: string; cols: number; items: [string, string][] }[]
  /** 2 · "English. - العربية", eight of them; the lesson's rule as [example, what it shows (Arabic)]. */
  expressions: string[]
  rule: [string, string][]
  /** 3 · question ➜ usual answer. */
  answers: Answer[]
  /** 4 · "Name: line"; `steps` labels the line where each part of the conversation starts. */
  talk: { title: string; lines: string; steps: Record<number, string> }
  /** 5 · the passage and questions that need a written answer; then a practice page (mistakes, a situation, translation) and questions about the student. */
  reading: { title: string; body: string; help: [en: string, ar: string][] }
  questions: ExerciseItem[]
  /** On their own page, away from the lesson's words and rule: nothing there to copy from. */
  drills: { title: string; instr: string; lines?: boolean; items: ExerciseItem[] }[]
  about: string[]
}

const lines = (s: string) => s.trim().split('\n').map(l => l.trim()).filter(Boolean)

/** The five steps, as printed at the top of every lesson, each with its part's tone. */
const STEPS: [string, string, string][] = [
  ['Vocabulary', 'المفردات', 'vocab'], ['Expressions', 'عبارات شائعة', 'expressions'], ['Answers', 'أجوبة شائعة', 'answers'],
  ['Conversation', 'محادثة كاملة', 'conversation'], ['Reading', 'نص للقراءة', 'reading'],
]

/** The lesson's words in bold in its reading ("a headache" → headache, "pay by card" as a phrase). */
const markOf = (words: Word[]) => new RegExp(`\\b(${words
  .map(([, en]) => en.replace(/^(a|an|the)\s+/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'))
  .sort((a, b) => b.length - a.length).join('|')})\\w*`, 'gi')

/** The drawing of each of a lesson's eight expressions (public/books/lakaart/pictures). */
const EXPR_PICS: Record<number, string[]> = {
  20: ['sick', 'headache', 'back-pain', 'doctor', 'medicine', 'water', 'stay-home-sick', 'get-well-soon'],
  21: ['jeans', 'try-on', 'shirt', 'shoes', 'too-big', 'smaller-size', 'buy', 'pay-card'],
  22: ['smartphone', 'send', 'battery', 'charge', 'wi-fi', 'video-call', 'photo', 'password'],
  23: ['it-s-sunny', 'it-s-rainy', 'degrees', 'foggy', 'umbrella', 'it-s-snowy', 'the-weather-forecast', 'it-s-warm'],
  24: ['bank', 'pilot', 'start-work', 'finish-work', 'plane', 'cv', 'day-off', 'job'],
  25: ['birthday', 'eid', 'ramadan', 'congratulate', 'invite', 'party', 'sorry-cant', 'invitation'],
}

/** The drawing for each of a lesson's five common answers (the scene the answer describes). */
const ANS_PICS: Record<number, string[]> = {
  20: ['headache', 'back-pain', 'tired', 'three-times-a-day', 'feeling-better'],
  21: ['jacket', 'medium-m', 'shirt', 'trainers', 'pay-card'],
  22: ['watching-video', 'reading', 'charge', 'whatsapp-number', 'video-call'],
  23: ['it-s-snowy', 'degrees', 'umbrella', 'stay-home-tea', 'go-to-the-beach'],
  24: ['receptionist', 'hotel', 'start-work', 'job', 'manager'],
  25: ['party', 'wedding', 'at-eight', 'eid', 'sorry-cant'],
}

/** The same key the book's pages use for a word's drawing. */
const keyOf = (en: string) => en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(a|an) (?!lot)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** A group of words: those with a drawing become picture cards, the rest (a phrase, an abstract word) stay a list. */
function groupBlocks(x: Guide['groups'][number]): Block[] {
  const drawn = x.items.filter(([en]) => BOOK_PICTURES.has(keyOf(en)))
  const rest = x.items.filter(([en]) => !BOOK_PICTURES.has(keyOf(en)))
  const head: Block = { t: 'sub', text: x.title }
  if (drawn.length < 4) return [head, { t: 'pairs', cols: x.cols, items: x.items }]
  return [head, { t: 'tiles', cols: drawn.length > 8 ? 5 : 4, items: drawn.map(([en, ar]) => ['', en, ar] as [string, string, string]) },
    ...(rest.length ? [{ t: 'pairs', cols: Math.min(x.cols, 4), items: rest } as Block] : [])]
}

function guideLesson(g: Guide): Lesson {
  const firstFits = !!g.groups[0] && g.groups[0].items.length <= 10 && g.groups[0].items.every(([en]) => BOOK_PICTURES.has(keyOf(en)))
  const later = g.groups.slice(firstFits ? 1 : 0)
  const blocks: Block[] = [
    // Page 1 — Vocabulary
    { t: 'banner', title: `${g.titleEn} - ${g.titleAr.split(' + ')[0]}`, icons: g.icons },
    { t: 'steps', items: STEPS },
    { t: 'bar', title: 'Vocabulary - المفردات', icon: '1', tone: 'vocab' },
    { t: 'tiles', cols: 4, items: g.words },
    // The first group stays on page 1 only when it is all drawn and short; the others take a page of their own.
    ...(firstFits ? groupBlocks(g.groups[0]) : []),
    ...(later.length ? [{ t: 'pageBreak' } as Block, ...later.flatMap(groupBlocks)] : []),
    { t: 'pageBreak' },
    // Page 2 — Common Expressions
    { t: 'bar', title: 'Common Expressions - عبارات شائعة', icon: '2', tone: 'expressions' },
    // Each expression with its drawing: the picture says what the sentence means before it is read.
    EXPR_PICS[g.n] ? { t: 'shots', cols: 4, items: g.expressions.map((e, i) => { const [en, ...ar] = e.split(' - '); return [EXPR_PICS[g.n][i], en, ar.join(' - ')] as [string, string, string] }) }
      : { t: 'bullets', box: true, cols: 2, size: 14, items: g.expressions },
    { t: 'sub', text: 'The rule - القاعدة' },
    { t: 'pairs', cols: 1, side: true, size: 14, items: g.rule },
    { t: 'pageBreak' },
    // Page 3 — Common Answers, Full Conversation
    { t: 'bar', title: 'Common Answers - أجوبة شائعة', icon: '3', tone: 'answers' },
    ANS_PICS[g.n] ? { t: 'qacards', cols: 1, items: g.answers.map(([q, a, qAr, aAr], i) => [ANS_PICS[g.n][i], q, a, qAr, aAr] as [string, string, string, string, string]) }
      : { t: 'phrases', rows: g.answers },
    // The conversation has its own page: the scene across the top, the lines in two columns below.
    { t: 'pageBreak' },
    { t: 'bar', title: 'Full Conversation - محادثة كاملة', icon: '4', tone: 'conversation' },
    { t: 'sub', text: g.talk.title },
    { t: 'script', badges: true, size: 14, lines: lines(g.talk.lines), labels: g.talk.steps },
    { t: 'callout', text: 'اقرأ المحادثة مع زميل، ثم مثّلها بدون كتاب، وغيّر الأسماء والتفاصيل لتتكلم عن نفسك.' },
    { t: 'pageBreak' },
    // Page 4 — Reading
    { t: 'bar', title: 'Reading - نص للقراءة', icon: '5', tone: 'reading' },
    { t: 'text', label: g.reading.title, plain: true, size: 14, body: g.reading.body, mark: markOf(g.words) },
    { t: 'exercise', title: 'Read, think, answer - اقرأ وفكّر وأجب', instr: 'أجب بجملة كاملة من عندك.', lines: true, items: g.questions, help: g.reading.help },
    { t: 'pageBreak' },
    // Page 5 — Practice, with the lesson out of sight
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    ...g.drills.map((d): Block => ({ t: 'exercise', ...d })),
    { t: 'bar', title: 'About you - عنك', icon: '✍️', tone: 'reading' },
    { t: 'answers', items: g.about },
  ]
  return { n: g.n, titleAr: g.titleAr, titleEn: g.titleEn, blocks }
}

const GUIDES: Guide[] = [
  /* ── 20 · Health ─────────────────────────────────────────────────── */
  {
    n: 20, titleAr: "الصحة + What's the matter?", titleEn: 'Health', icons: ['🤒', '💊'],
    words: [
      ['🤒', 'sick', 'مريض'], ['🤕', 'a headache', 'صداع (وجع الراس)'], ['🤧', 'a cold', 'زكام (رواح)'], ['🌡️', 'a fever', 'حمّى (سخانة)'],
      ['😷', 'a cough', 'سعال (كحّة)'], ['🦷', 'a toothache', 'ألم الأسنان'], ['🤢', 'a stomach ache', 'ألم البطن'], ['💊', 'medicine', 'دواء'],
      ['💉', 'an injection', 'حقنة (إبرة)'], ['🩹', 'a plaster', 'لصقة طبية'], ['🧑‍⚕️', 'a doctor', 'طبيب'], ['🏥', 'a clinic', 'مصحّة'],
    ],
    groups: [
      { title: 'The body - الجسم', cols: 5, items: [
        ['head', 'رأس'], ['throat', 'حلق'], ['stomach', 'بطن'], ['back', 'ظهر'], ['arm', 'ذراع'],
        ['leg', 'ساق (رجل)'], ['foot', 'قدم'], ['hand', 'يد'], ['ear', 'أذن'], ['eye', 'عين'],
      ] },
      { title: 'At the pharmacy - في الصيدلية', cols: 4, items: [
        ['a pharmacist', 'صيدلي'], ['tablets', 'أقراص (فنيد)'], ['syrup', 'شراب (دوا الكحة)'], ['cream', 'مرهم (بوماضة)'],
        ['drops', 'قطرات'], ['before meals', 'قبل الأكل'], ['after meals', 'بعد الأكل'], ['three times a day', 'ثلاث مرات في اليوم'],
      ] },
    ],
    expressions: [
      "I don't feel well. - لست على ما يرام.", 'I have a headache. - عندي صداع.',
      'My back hurts. - ظهري يؤلمني.', 'I need a doctor. - أحتاج إلى طبيب.',
      'Take this medicine. - خذ هذا الدواء.', 'Drink a lot of water. - اشرب الكثير من الماء.',
      "Don't go to work today. - لا تذهب إلى العمل اليوم.", 'Get well soon! - شفاك الله!',
    ],
    rule: [['I have a cold.', 'للمرض'], ['My leg hurts.', 'للألم'], ['She has a fever.', 'مع he / she: has'], ['Take this medicine.', 'للنصيحة'], ["Don't eat sweets.", 'للنهي']],
    answers: [
      ["What's the matter?", 'I have a headache.', 'ما بك؟', 'عندي صداع.'],
      ['Where does it hurt?', 'My back hurts.', 'أين يؤلمك؟', 'ظهري يؤلمني.'],
      ['Do you have a fever?', "No, I don't. But I'm very tired.", 'هل عندك حمّى؟', 'لا، لكنني متعب جدًا.'],
      ['How often do I take it?', 'Three times a day, after meals.', 'كم مرة آخذه؟', 'ثلاث مرات في اليوم، بعد الأكل.'],
      ['How do you feel today?', "I'm better, thank you.", 'كيف تشعر اليوم؟', 'أنا أحسن، شكرًا.'],
    ],
    talk: { title: 'At the pharmacy', steps: { 0: 'Asking for help', 5: 'The advice', 10: 'Paying' }, lines: `
      Yassine: Good morning. Can you help me, please?
      Pharmacist: Of course. What's the matter?
      Yassine: I have a headache and a sore throat.
      Pharmacist: Do you have a fever?
      Yassine: No, I don't. But I'm very tired.
      Pharmacist: Take these tablets three times a day.
      Yassine: Before meals or after meals?
      Pharmacist: After meals. And drink a lot of water.
      Yassine: Do you have something for my throat?
      Pharmacist: Yes, this syrup. Two spoons in the evening.
      Yassine: How much is it?
      Pharmacist: The tablets and the syrup are 45 dirhams.
      Yassine: Here you are. Thank you!
      Pharmacist: You're welcome. Get well soon!` },
    reading: { title: 'A visit to the doctor', help: [['checks 🔍', 'يفحص'], ['infection 🦠', 'التهاب'], ['prescription 📄', 'وصفة طبية'], ['rest 🛌', 'يرتاح']], body: "Amine is twelve. Today he is sick. He has a bad headache and a fever, so he doesn't go to school. In the afternoon, his mother takes him to the doctor. The doctor asks him questions. She checks his throat and his ears. Amine has an ear infection. The doctor writes a prescription. 'Take this medicine after meals, rest at home for two days and drink a lot of water,' she says. Amine is happy: no school for two days!" },
    questions: [
      { q: 'Why doesn\'t Amine go to school?', a: 'Because he has a headache and a fever.' },
      { q: 'Who goes to the doctor with him?', a: 'His mother.' },
      { q: 'What exactly is the problem?', a: 'He has an ear infection.' },
      { q: 'Can he take the medicine before breakfast, with no food? Why?', a: 'No, because he must take it after meals.' },
      { q: 'Why is Amine happy at the end?', a: 'Because he has no school for two days.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'I have headache.', a: 'I have a headache.' },
        { q: 'My back hurt.', a: 'My back hurts.' },
        { q: 'She have a cold.', a: 'She has a cold.' },
        { q: 'No drink cold water.', a: 'Don\'t drink cold water.' },
      ] },
      { title: 'At the doctor - عند الطبيب', instr: 'أنت المريض. أجب بما يناسب الرمز.', lines: true, items: [
        { q: 'Doctor: What\'s the matter? 🦷', a: 'I have a toothache.' },
        { q: 'Doctor: Do you have a fever? ✗', a: 'No, I don\'t.' },
        { q: 'Doctor: How do you feel today? 🙂', a: 'I\'m better, thank you.' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'حلقي يؤلمني وعندي سعال.', a: 'My throat hurts and I have a cough.' },
        { q: 'خذ قرصين بعد الأكل.', a: 'Take two tablets after meals.' },
        { q: 'أحتاج إلى طبيب، لست على ما يرام.', a: 'I need a doctor, I don\'t feel well.' },
      ] },
    ],
    about: ['What do you do when you have a cold?', 'Is there a pharmacy near your house?', 'Do you like going to the doctor?'],
  },

  /* ── 21 · Clothes and shopping ───────────────────────────────────── */
  {
    n: 21, titleAr: 'الملابس والتسوق + How much is / are…?', titleEn: 'Clothes and shopping', icons: ['👕', '🛍️'],
    words: [
      ['👕', 'a T-shirt', 'تيشيرت'], ['👔', 'a shirt', 'قميص (قاميجة)'], ['👖', 'jeans', 'جينز (سروال دجين)'], ['👗', 'a dress', 'فستان (كسوة)'],
      ['🧥', 'a jacket', 'سترة (جاكيط)'], ['🧣', 'a scarf', 'وشاح (شال)'], ['🧦', 'socks', 'جوارب (تقاشر)'], ['👟', 'trainers', 'حذاء رياضي (سبرديلة)'],
      ['👞', 'shoes', 'حذاء (صبّاط)'], ['🧢', 'a cap', 'قبعة (كاسكيطة)'], ['🥻', 'a djellaba', 'جلابة'], ['👜', 'a bag', 'حقيبة (صاك)'],
    ],
    groups: [
      { title: 'In the shop - في المتجر', cols: 5, items: [
        ['small (S)', 'صغير'], ['medium (M)', 'متوسط'], ['large (L)', 'كبير'], ['too big', 'كبير جدًا'], ['too small', 'صغير جدًا'],
        ['cheap', 'رخيص'], ['expensive', 'غالٍ'], ['striped', 'مخطّط'], ['a fitting room', 'غرفة القياس'], ['a receipt', 'وصل'],
      ] },
      { title: 'Shopping verbs - أفعال التسوق', cols: 4, items: [
        ['try on', 'يقيس (يجرّب)'], ['buy', 'يشتري'], ['wear', 'يلبس'], ['pay', 'يدفع (يخلّص)'],
        ['pay by card', 'يدفع بالبطاقة'], ['pay cash', 'يدفع نقدًا'], ['return', 'يُرجع'], ['exchange', 'يبدّل'],
      ] },
    ],
    expressions: [
      "I'm looking for jeans. - أبحث عن جينز.", 'Can I try it on? - هل يمكنني قياسه؟',
      'How much is this shirt? - بكم هذا القميص؟', 'How much are these shoes? - بكم هذا الحذاء؟',
      "It's too big. - إنه كبير جدًا.", 'Do you have a smaller size? - هل عندكم مقاس أصغر؟',
      "I'll take it. - سآخذه.", 'Can I pay by card? - هل يمكنني الدفع بالبطاقة؟',
    ],
    rule: [['How much is this dress?', 'لشيء واحد: is'], ['How much are these socks?', 'لأكثر من شيء: are'], ['These jeans are nice.', 'jeans دائمًا بالجمع'], ['This jeans is nice. ✗', 'خطأ']],
    answers: [
      ['Can I help you?', "Yes, please. I'm looking for a jacket.", 'هل يمكنني مساعدتك؟', 'نعم، من فضلك. أبحث عن سترة.'],
      ['What size are you?', "I'm medium.", 'ما مقاسك؟', 'مقاسي متوسط.'],
      ['How much is this shirt?', "It's 120 dirhams.", 'بكم هذا القميص؟', 'بـ 120 درهمًا.'],
      ['How much are these trainers?', "They're 300 dirhams.", 'بكم هذا الحذاء الرياضي؟', 'بـ 300 درهم.'],
      ['How do you want to pay?', 'By card, please.', 'كيف تريد أن تدفع؟', 'بالبطاقة، من فضلك.'],
    ],
    talk: { title: 'In a clothes shop', steps: { 0: 'Hello', 1: 'Size and colour', 6: 'Trying on', 10: 'Paying' }, lines: `
      Karim: Hello! I'm looking for jeans.
      Assistant: Of course. What size are you?
      Karim: Medium, I think.
      Assistant: What colour do you like?
      Karim: Blue or black.
      Assistant: These blue jeans are very nice.
      Karim: Yes, I like them. Can I try them on?
      Assistant: Sure. The fitting room is over there.
      Karim: They're too big. Do you have a small?
      Assistant: Yes. Here you are.
      Karim: Perfect! How much are they?
      Assistant: They're 230 dirhams.
      Karim: Can I pay by card?
      Assistant: Yes, of course. Here's your receipt.` },
    reading: { title: 'Shopping for Eid', help: [['old medina 🕌', 'المدينة القديمة'], ['sweater 🧶', 'كنزة'], ['choose 👉', 'يختار'], ['everyone 👨‍👩‍👧', 'الجميع']], body: "Next week is Eid. The whole family goes to the old medina to buy new clothes. My mother buys a blue djellaba. My father buys a white shirt and a grey jacket. My little brother wants black trainers and a red cap. I choose a green sweater and a striped scarf. We try everything on. The jacket is too small for my father, so he exchanges it. The clothes are not cheap, but everyone is happy for Eid!" },
    questions: [
      { q: 'Why does the family go to the medina?', a: 'To buy new clothes for Eid.' },
      { q: 'Who buys something to wear around the neck?', a: 'The writer.' },
      { q: 'What problem does the father have?', a: 'The jacket is too small.' },
      { q: 'How does he solve it?', a: 'He exchanges it.' },
      { q: 'Are the clothes cheap?', a: 'No, they are not.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'How much is these shoes?', a: 'How much are these shoes?' },
        { q: 'This jeans is expensive.', a: 'These jeans are expensive.' },
        { q: 'Can I try on it?', a: 'Can I try it on?' },
        { q: 'I\'m looking a jacket.', a: 'I\'m looking for a jacket.' },
      ] },
      { title: 'You are the customer - أنت الزبون', instr: 'اكتب ما تقوله للبائع.', lines: true, items: [
        { q: 'You want the price of the socks.', a: 'How much are these socks?' },
        { q: 'The shirt is too small.', a: 'Do you have a bigger size?' },
        { q: 'You decide to buy the dress.', a: 'I\'ll take it.' },
        { q: 'You have no cash.', a: 'Can I pay by card?' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'أبحث عن حذاء أسود.', a: 'I\'m looking for black shoes.' },
        { q: 'هذه الجلابة جميلة لكنها غالية.', a: 'This djellaba is nice, but it is expensive.' },
      ] },
    ],
    about: ['What clothes do you wear on Friday?', 'What is your favourite colour for clothes?', 'Do you pay by card or cash?'],
  },

  /* ── 22 · Phones and the internet ────────────────────────────────── */
  {
    n: 22, titleAr: "الهاتف والإنترنت + I'm …ing (الآن)", titleEn: 'Phones and the internet', icons: ['📱', '💻'],
    words: [
      ['📱', 'a smartphone', 'هاتف ذكي'], ['💻', 'a laptop', 'حاسوب محمول'], ['🔋', 'a battery', 'بطارية'], ['🔌', 'a charger', 'شاحن (شارجور)'],
      ['📶', 'Wi-Fi', 'الويفي'], ['📷', 'a photo', 'صورة (تصويرة)'], ['🤳', 'a selfie', 'سيلفي'], ['💬', 'a message', 'رسالة (ميساج)'],
      ['📹', 'a video call', 'مكالمة فيديو'], ['🔐', 'a password', 'كلمة السر'], ['📲', 'an app', 'تطبيق'], ['🔔', 'a notification', 'إشعار'],
    ],
    groups: [
      { title: 'Phone actions - أفعال الهاتف', cols: 5, items: [
        ['call', 'يتصل'], ['send', 'يرسل (يصيفط)'], ['charge', 'يشحن'], ['download', 'يحمّل'], ['open', 'يفتح'],
        ['close', 'يغلق'], ['delete', 'يحذف (يمسح)'], ['search', 'يبحث'], ['share', 'يشارك'], ['turn off', 'يطفئ'],
      ] },
      { title: 'Online safety - الأمان على الإنترنت', cols: 4, items: [
        ['private', 'خاص'], ['a stranger', 'شخص غريب'], ['fake', 'مزيّف'], ['a scam', 'احتيال (نصب)'],
        ['block', 'يحظر (يبلوكي)'], ['careful', 'حذر'], ['personal information', 'معلومات شخصية'], ['safe', 'آمن'],
      ] },
    ],
    expressions: [
      'What are you doing? - ماذا تفعل؟', "I'm sending a message. - أرسل رسالة.",
      'My battery is low. - بطاريتي ضعيفة.', "I'm charging my phone. - أشحن هاتفي.",
      "What's the Wi-Fi password? - ما كلمة سر الويفي؟", "Can you hear me? - هل تسمعني؟",
      "I'll send you a photo. - سأرسل لك صورة.", 'Never share your password! - لا تشارك كلمة السر أبدًا!',
    ],
    rule: [["I'm calling. / He's calling.", 'الآن: am / is / are + ing'], ["I'm not calling. / He isn't calling.", 'النفي'], ['Are you calling?', 'السؤال'], ['write → writing', 'نحذف e']],
    answers: [
      ['What are you doing?', "I'm watching a video.", 'ماذا تفعل؟', 'أشاهد فيديو.'],
      ['Are you sleeping?', "No, I'm not. I'm reading.", 'هل أنت نائم؟', 'لا. أنا أقرأ.'],
      ['Is your phone charging?', 'Yes, it is.', 'هل هاتفك يُشحن؟', 'نعم.'],
      ['Do you have WhatsApp?', 'Yes, I do. Here is my number.', 'هل عندك واتساب؟', 'نعم. هذا رقمي.'],
      ['Can we have a video call tonight?', 'Sure. At nine?', 'هل يمكننا مكالمة فيديو الليلة؟', 'طبعًا. في التاسعة؟'],
    ],
    talk: { title: 'A video call', steps: { 0: 'Hello', 2: 'What are you doing?', 10: 'Goodbye' }, lines: `
      Mum: Hello, Adam! Can you see me?
      Adam: Yes, Mum! I can see you and hear you.
      Mum: What are you doing?
      Adam: I'm cooking dinner. Look!
      Mum: Wow! Are you making a tagine?
      Adam: Yes, I am. Chicken and olives.
      Mum: Where is your brother?
      Adam: He's in his room. He's playing video games.
      Mum: And your sister?
      Adam: She's sleeping. She's very tired.
      Mum: OK. My battery is low. I'm charging my phone.
      Adam: No problem. I'm sending you a photo of the tagine!
      Mum: Thank you, my son. Bye!` },
    reading: { title: "Grandpa's first smartphone", help: [['grandfather 👴', 'جدّ'], ['afraid 😨', 'خائف'], ['shows', 'يُري ويعلّم'], ['stay close ❤️', 'يبقى قريبًا']], body: "My grandfather Hassan is seventy years old. This month, he has his first smartphone. At first, he is afraid of it. My cousin Karim shows him how to make a video call. Now Grandpa calls us every evening on WhatsApp. He takes photos of his garden and sends them to the family. He also listens to the Quran on YouTube. He says, 'Technology is not only for young people. It helps me stay close to my family!'" },
    questions: [
      { q: 'How old is Hassan?', a: 'He is seventy years old.' },
      { q: 'How does he feel at first?', a: 'He is afraid of the phone.' },
      { q: 'Who teaches him to use it?', a: 'His cousin Karim teaches him.' },
      { q: 'Name two things he can do now.', a: 'He can make video calls and take photos.' },
      { q: 'Why does he say technology isn\'t only for young people?', a: 'Because it helps him, and he is seventy.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'I sending a message.', a: 'I\'m sending a message.' },
        { q: 'Are you sleep?', a: 'Are you sleeping?' },
        { q: 'He is writeing an email.', a: 'He is writing an email.' },
        { q: 'What you are doing?', a: 'What are you doing?' },
      ] },
      { title: 'What are they doing? - ماذا يفعلون؟', instr: 'اقرأ الموقف واكتب جملة بالمضارع المستمر. أجوبة كثيرة صحيحة.', lines: true, items: [
        { q: 'Sara has a spoon and a pot.', a: 'She is cooking.' },
        { q: 'Adam is in bed and his eyes are closed.', a: 'He is sleeping.' },
        { q: 'The children have a ball.', a: 'They are playing football.' },
        { q: 'Your phone is on the charger.', a: 'My phone is charging.' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'بطاريتي ضعيفة وليس عندي شاحن.', a: 'My battery is low and I don\'t have a charger.' },
        { q: 'أنا لا أشاهد التلفاز، أنا أقرأ.', a: 'I\'m not watching TV, I\'m reading.' },
      ] },
    ],
    about: ['What apps do you use every day?', 'Who do you call on video?', 'What are you doing now?'],
  },

  /* ── 23 · Weather and seasons ────────────────────────────────────── */
  {
    n: 23, titleAr: "الطقس في المغرب + What's the weather like?", titleEn: 'Weather', icons: ['🌦️', '🌡️'],
    words: [
      ['🌫️', 'foggy', 'ضبابي'], ['⛈️', 'stormy', 'عاصف (فيه العاصفة)'], ['⚡', 'lightning', 'برق'], ['🌩️', 'thunder', 'رعد'],
      ['🌈', 'a rainbow', 'قوس قزح'], ['🌡️', 'degrees', 'درجات'], ['📺', 'the weather forecast', 'النشرة الجوية'], ['☂️', 'an umbrella', 'مظلّة (مضلّة)'],
      ['🧥', 'a raincoat', 'معطف المطر'], ['🕶️', 'sunglasses', 'نظارات شمسية'], ['🧴', 'sun cream', 'واقي الشمس'], ['🥾', 'boots', 'جزمة (بوط)'],
    ],
    groups: [
      { title: 'Morocco - المغرب', cols: 5, items: [
        ['the coast', 'الساحل'], ['the mountains', 'الجبال'], ['the desert', 'الصحراء'], ['the north', 'الشمال'], ['the south', 'الجنوب'],
        ['a beach', 'شاطئ (بحر)'], ['snow', 'ثلج'], ['sand', 'رمل'], ['dry', 'جاف'], ['wet', 'مبلّل'],
      ] },
      { title: 'Activities - أنشطة', cols: 4, items: [
        ['go to the beach', 'يذهب إلى الشاطئ'], ['go skiing', 'يتزلّج'], ['go hiking', 'يتجوّل في الجبال'], ['stay at home', 'يبقى في البيت'],
        ['drink hot tea', 'يشرب شايًا ساخنًا'], ['have a picnic', 'يقوم بنزهة'], ['pick olives', 'يجني الزيتون'], ['fly a kite', 'يطيّر طائرة ورقية'],
      ] },
    ],
    expressions: [
      "What's the weather like? - كيف الطقس؟", "It's raining. - إنها تمطر.",
      "It's 25 degrees. - الحرارة 25 درجة.", "It's foggy this morning. - الجو ضبابي هذا الصباح.",
      'Take an umbrella! - خذ مظلّة!', 'It snows in Ifrane in winter. - تثلج في إفران في الشتاء.',
      "Let's check the forecast. - لنتحقق من النشرة الجوية.", "What a beautiful day! - يا له من يوم جميل!",
    ],
    rule: [["I'm calling. / He's calling.", 'الآن: am / is / are + ing'], ["I'm not calling. / He isn't calling.", 'النفي'], ['Are you calling?', 'السؤال'], ['write → writing', 'نحذف e']],
    answers: [
      ["What's the weather like in Ifrane?", "It's snowing.", 'كيف الطقس في إفران؟', 'إنها تثلج.'],
      ["What's the temperature in Marrakech?", "It's 40 degrees!", 'كم درجة الحرارة في مراكش؟', '40 درجة!'],
      ['Is it raining in Tangier?', 'Yes, it is. Take an umbrella!', 'هل تمطر في طنجة؟', 'نعم. خذ مظلّة!'],
      ['What do you do on a rainy day?', 'I stay at home and drink hot tea.', 'ماذا تفعل في يوم ممطر؟', 'أبقى في البيت وأشرب شايًا ساخنًا.'],
      ['Where do you go in summer?', 'I go to the beach in Agadir.', 'أين تذهب في الصيف؟', 'أذهب إلى الشاطئ في أكادير.'],
    ],
    talk: { title: 'A weekend in Chefchaouen', steps: { 0: 'The plan', 2: 'The forecast', 8: 'What to take' }, lines: `
      Ali: Let's go to Chefchaouen this weekend!
      Fatima: Good idea. What's the weather like there?
      Ali: I'm watching the forecast now. It's raining today.
      Fatima: Oh no! And on Saturday?
      Ali: Saturday is cloudy, but Sunday is sunny and warm.
      Fatima: How many degrees?
      Ali: Twenty-two degrees. Perfect for hiking!
      Fatima: Is it cold at night?
      Ali: Yes, it's cold in the mountains. Take a jacket.
      Fatima: OK. I'm taking my raincoat and my boots too.
      Ali: And sunglasses for Sunday!
      Fatima: Great. Let's go on Saturday morning.` },
    reading: { title: "Morocco's weather", help: [['mild 🌤️', 'معتدل'], ['region 📍', 'جهة'], ['kinds', 'أنواع'], ['own', 'خاص به']], body: "Morocco has many kinds of weather. On the coast, in Casablanca and Rabat, the weather is mild: it isn't very hot in summer or very cold in winter. In the mountains, in Ifrane and Azilal, it snows in winter, and people go skiing. In the south, in Zagora and Merzouga, it is very hot and dry. The desert is beautiful, but it is cold at night. In the north, in Tangier and Tetouan, it rains a lot in winter. Every region has its own weather!" },
    questions: [
      { q: 'Where is the weather mild?', a: 'On the coast, in Casablanca and Rabat.' },
      { q: 'Where can you go skiing?', a: 'In the mountains, in Ifrane and Azilal.' },
      { q: 'You don\'t like very cold winters or very hot summers. Where can you live?', a: 'In Casablanca or Rabat.' },
      { q: 'What do you need for a night in the desert? Why?', a: 'A warm jacket, because it is cold at night.' },
      { q: 'Where do you need an umbrella in winter?', a: 'In the north, in Tangier and Tetouan.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'It is rain today.', a: 'It is raining today.' },
        { q: 'How is the weather like?', a: 'What is the weather like?' },
        { q: 'It snow in Ifrane in winter.', a: 'It snows in Ifrane in winter.' },
        { q: 'Take a umbrella.', a: 'Take an umbrella.' },
      ] },
      { title: 'Give advice - انصح', instr: 'اكتب نصيحة لكل موقف. أجوبة كثيرة صحيحة.', lines: true, items: [
        { q: 'It\'s 42 degrees in Marrakech.', a: 'Drink a lot of water.' },
        { q: 'There is a storm tonight.', a: 'Stay at home.' },
        { q: 'You are going to the mountains in January.', a: 'Take a coat and boots.' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'كيف الطقس في مدينتك اليوم؟', a: 'What\'s the weather like in your city today?' },
        { q: 'الجو بارد وضبابي هذا الصباح.', a: 'It\'s cold and foggy this morning.' },
      ] },
    ],
    about: ["What's the weather like today in your city?", 'What is your favourite season? Why?', 'Where do you go in summer?'],
  },

  /* ── 24 · Work ───────────────────────────────────────────────────── */
  {
    n: 24, titleAr: 'العمل + I want to be…', titleEn: 'Work', icons: ['💼', '🏢'],
    words: [
      ['🏢', 'an office', 'مكتب (بيرو)'], ['🏭', 'a factory', 'مصنع (معمل)'], ['🏪', 'a shop', 'متجر (حانوت)'], ['🏨', 'a hotel', 'فندق (أوطيل)'],
      ['🧑‍💼', 'a manager', 'مدير'], ['🤝', 'a colleague', 'زميل في العمل'], ['📄', 'a CV', 'سيرة ذاتية'], ['🗣️', 'an interview', 'مقابلة عمل'],
      ['💰', 'a salary', 'راتب (خلصة)'], ['📝', 'a contract', 'عقد'], ['🏖️', 'a day off', 'يوم عطلة'], ['🎯', 'a goal', 'هدف'],
    ],
    groups: [
      { title: 'At work - في العمل', cols: 5, items: [
        ['start', 'يبدأ'], ['finish', 'ينهي (يسالي)'], ['work hard', 'يعمل بجدّ'], ['earn', 'يكسب'], ['apply for', 'يتقدّم لـ'],
        ['meet', 'يلتقي'], ['answer emails', 'يرد على الرسائل'], ['help customers', 'يساعد الزبائن'], ['have a break', 'يأخذ استراحة'], ['go home', 'يعود إلى البيت'],
      ] },
      { title: 'A good worker - عامل جيد', cols: 4, items: [
        ['punctual', 'منضبط في الوقت'], ['hardworking', 'مجتهد'], ['friendly', 'ودود'], ['patient', 'صبور'],
        ['honest', 'صادق'], ['creative', 'مبدع'], ['organised', 'منظّم'], ['polite', 'مؤدّب'],
      ] },
    ],
    expressions: [
      'I work in a bank. - أعمل في بنك.', 'She works for Royal Air Maroc. - تعمل لدى الخطوط الملكية المغربية.',
      'I start at eight. - أبدأ في الثامنة.', 'I finish at five. - أنهي في الخامسة.',
      'I want to be a pilot. - أريد أن أصبح طيّارًا.', "I'm looking for a job. - أبحث عن عمل.",
      'I have a day off on Sunday. - عندي عطلة يوم الأحد.', 'I like my job. - أحب عملي.',
    ],
    rule: [['I work in a hotel.', 'المكان: in'], ['He works for Maroc Telecom.', 'الشركة: for'], ['I want to be a nurse.', 'المهنة: want to be'], ['I want be a nurse. ✗', 'خطأ']],
    answers: [
      ['What do you do?', "I'm a receptionist.", 'ماذا تعمل؟', 'أنا موظف استقبال.'],
      ['Where do you work?', 'I work in a hotel in Agadir.', 'أين تعمل؟', 'أعمل في فندق في أكادير.'],
      ['What time do you start work?', 'I start at eight.', 'متى تبدأ العمل؟', 'أبدأ في الثامنة.'],
      ['Do you like your job?', "Yes, I do. It's interesting.", 'هل تحب عملك؟', 'نعم. إنه ممتع.'],
      ['What do you want to be?', 'I want to be a manager.', 'ماذا تريد أن تصبح؟', 'أريد أن أصبح مديرًا.'],
    ],
    talk: { title: 'A job interview', steps: { 0: 'Hello', 4: 'Your job now', 8: 'Why this job?', 12: 'The answer' }, lines: `
      Manager: Good morning. Please sit down.
      Sara: Thank you.
      Manager: What's your name?
      Sara: Sara Alaoui.
      Manager: Where do you work now, Sara?
      Sara: I work in a hotel in Agadir. I'm a receptionist.
      Manager: What languages can you speak?
      Sara: Arabic, French and English.
      Manager: Very good. Why do you want this job?
      Sara: I want to work in a big company and learn new things.
      Manager: Are you punctual?
      Sara: Yes. I start work at eight every day, and I'm never late.
      Manager: Great. You start on Monday!
      Sara: Thank you very much!` },
    reading: { title: "Youssef's goal", help: [['intern 🎓', 'متدرّب'], ['learns 📚', 'يتعلّم'], ['online 💻', 'على الإنترنت'], ['always', 'دائمًا']], body: "Youssef is twenty-four. He is an intern in a small company in Tangier. He starts work at eight and finishes at five. He is punctual and hardworking, and he always asks questions. He learns a lot from his colleagues. In the evening, he takes English classes online. His manager is very happy with him. Youssef has a goal: he wants to be a project manager. He says, 'I learn something new every day.'" },
    questions: [
      { q: 'How many hours is Youssef at work?', a: 'Nine hours, from eight to five.' },
      { q: 'Is he a manager now?', a: 'No, he is an intern.' },
      { q: 'Give two reasons why his manager is happy.', a: 'He is punctual and hardworking.' },
      { q: 'What does he do after work?', a: 'He takes English classes online.' },
      { q: 'What is his goal?', a: 'He wants to be a project manager.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'I am teacher.', a: 'I am a teacher.' },
        { q: 'He want to be a doctor.', a: 'He wants to be a doctor.' },
        { q: 'I\'m looking for job.', a: 'I\'m looking for a job.' },
        { q: 'What do you want be?', a: 'What do you want to be?' },
      ] },
      { title: 'The job interview - مقابلة العمل', instr: 'أجب عن نفسك أو اخترع شخصية.', lines: true, items: [
        { q: 'Manager: What do you do now?', a: 'I am a student.' },
        { q: 'Manager: What languages can you speak?', a: 'I can speak Arabic and English.' },
        { q: 'Manager: Why do you want this job?', a: 'I want to learn new things.' },
        { q: 'Manager: Are you punctual?', a: 'Yes, I am.' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'أعمل في مصنع من الإثنين إلى الجمعة.', a: 'I work in a factory from Monday to Friday.' },
        { q: 'عندي مقابلة عمل يوم الإثنين.', a: 'I have a job interview on Monday.' },
      ] },
    ],
    about: ['Where do you work or study?', 'What time do you start and finish?', 'What do you want to be?'],
  },

  /* ── 25 · Celebrations and invitations ───────────────────────────── */
  {
    n: 25, titleAr: 'المناسبات والدعوات + Would you like to…?', titleEn: 'Celebrations', icons: ['🎉', '💌'],
    words: [
      ['🌙', 'Ramadan', 'رمضان'], ['🕌', 'Eid', 'العيد'], ['💍', 'a wedding', 'عرس'], ['🎂', 'a birthday', 'عيد ميلاد'],
      ['🎁', 'a present', 'هدية (كادو)'], ['💌', 'an invitation', 'دعوة (عراضة)'], ['🎉', 'a party', 'حفلة'], ['🍰', 'a cake', 'كعكة (حلوى)'],
      ['🍪', 'sweets', 'حلويات (الحلوة)'], ['💐', 'flowers', 'ورود'], ['👗', 'a kaftan', 'قفطان'], ['🎶', 'music', 'موسيقى'],
    ],
    groups: [
      { title: 'At a party - في الحفلة', cols: 5, items: [
        ['a guest', 'ضيف'], ['a host', 'مُضيف'], ['celebrate', 'يحتفل'], ['invite', 'يدعو (يعرض)'], ['visit', 'يزور'],
        ['dance', 'يرقص'], ['sing', 'يغني'], ['congratulate', 'يهنّئ'], ['get married', 'يتزوّج'], ['wish', 'يتمنّى'],
      ] },
      { title: 'When? - متى؟', cols: 4, items: [
        ['on Saturday', 'يوم السبت'], ['in June', 'في يونيو'], ['at eight', 'في الثامنة'], ['tonight', 'الليلة'],
        ['next week', 'الأسبوع القادم'], ['the 1st (first)', 'الأول'], ['the 15th (fifteenth)', 'الخامس عشر'], ['the 20th (twentieth)', 'العشرون'],
      ] },
    ],
    expressions: [
      'Happy birthday! - عيد ميلاد سعيد!', 'Eid Mubarak! - عيد مبارك!',
      'Ramadan Kareem! - رمضان كريم!', 'Congratulations! - مبروك!',
      'Would you like to come? - هل تحب أن تأتي؟', "I'd love to. - بكل سرور.",
      "Sorry, I can't. - آسف، لا أستطيع.", 'Thank you for the invitation. - شكرًا على الدعوة.',
    ],
    rule: [['Would you like to come?', 'الدعوة'], ["I'd love to!", 'القبول'], ["Sorry, I can't.", 'الرفض'], ['on Friday / in June / at eight', 'الوقت: on / in / at']],
    answers: [
      ['Would you like to come to my party?', "Yes, I'd love to!", 'هل تحب أن تأتي إلى حفلتي؟', 'نعم، بكل سرور!'],
      ['When is the wedding?', "It's on Saturday, the 15th of June.", 'متى العرس؟', 'يوم السبت 15 يونيو.'],
      ['What time does it start?', 'At eight in the evening.', 'متى يبدأ؟', 'في الثامنة مساءً.'],
      ['What do you do on Eid?', 'I visit my family and eat sweets.', 'ماذا تفعل في العيد؟', 'أزور عائلتي وآكل الحلويات.'],
      ['Can you come on Friday?', "Sorry, I can't. I'm working.", 'هل تستطيع المجيء يوم الجمعة؟', 'آسف، لا أستطيع. أنا أعمل.'],
    ],
    talk: { title: 'An invitation', steps: { 0: 'Hello', 2: 'The news', 4: 'The invitation', 6: 'The details' }, lines: `
      Salma: Hi Nora! How are you?
      Nora: I'm fine, thanks. And you?
      Salma: Great! My sister is getting married next month.
      Nora: Really? Congratulations!
      Salma: Thank you! Would you like to come to the wedding?
      Nora: I'd love to! When is it?
      Salma: It's on Saturday, the 15th of June.
      Nora: What time does it start?
      Salma: At eight in the evening, in a big hall in Rabat.
      Nora: What can I wear?
      Salma: A kaftan or a nice dress.
      Nora: Perfect. I have a green kaftan!
      Salma: There's music, dancing and a big dinner.
      Nora: I can't wait. Thank you for the invitation!` },
    reading: { title: 'Eid in our house', help: [['mosque 🕌', 'المسجد'], ['prepare 🫖', 'تحضّر'], ['dates 🌴', 'تمر'], ['each other 🤝', 'بعضنا البعض']], body: "On the morning of Eid, everybody in our house gets up early. My father and my brothers wear white djellabas and go to the mosque. My mother and my sisters prepare the table: tea, sweets, msemmen and dates. When the men come back, we say 'Eid Mubarak!' to each other. Then we visit our grandparents, our aunts and our uncles. The children get money and presents. In the evening, the whole family has dinner together. It's my favourite day of the year!" },
    questions: [
      { q: 'Who gets up early?', a: 'Everybody in the house.' },
      { q: 'Where do the men go in the morning?', a: 'They go to the mosque.' },
      { q: 'Who prepares the table?', a: 'The mother and the sisters.' },
      { q: 'Name two relatives they visit.', a: 'Their grandparents and aunts.' },
      { q: 'What makes it the writer\'s favourite day? Give your idea.', a: 'The whole family is together.' },
    ],
    drills: [
      { title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', lines: true, items: [
        { q: 'Would you like come to my party?', a: 'Would you like to come to my party?' },
        { q: 'The wedding is in Saturday.', a: 'The wedding is on Saturday.' },
        { q: 'It starts on eight.', a: 'It starts at eight.' },
        { q: 'I\'d love.', a: 'I\'d love to.' },
      ] },
      { title: 'What do you say? - ماذا تقول؟', instr: 'اكتب العبارة المناسبة للموقف.', lines: true, items: [
        { q: 'Your friend passes an exam.', a: 'Congratulations!' },
        { q: 'It is the first day of Ramadan.', a: 'Ramadan Kareem!' },
        { q: 'You can\'t go to a party.', a: 'Sorry, I can\'t.' },
        { q: 'You want your neighbour at your party.', a: 'Would you like to come?' },
      ] },
      { title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', lines: true, items: [
        { q: 'حفلة عيد ميلادي يوم الأحد في السادسة.', a: 'My birthday party is on Sunday at six.' },
        { q: 'شكرًا على الدعوة، بكل سرور.', a: 'Thank you for the invitation, I\'d love to.' },
      ] },
    ],
    about: ['What is your favourite celebration?', 'What do you do on Eid?', 'When is your birthday?'],
  },
]

export const LEVEL1_MORE_LESSONS: Lesson[] = GUIDES.map(guideLesson)

/** A review after every three lessons, as in level1-book-extra.ts (Reviews 1–4). */
export const LEVEL1_MORE_REVIEWS: { after: number; lesson: Lesson }[] = [
  { after: 22, lesson: { n: 205, tag: 'Review 5', titleAr: 'مراجعة الدروس 20–22', titleEn: 'Review: lessons 20–22', blocks: [
    { t: 'banner', title: 'Review 5 - مراجعة الدروس 20 – 22', icons: ['✅', '🧠'] },
    { t: 'text', label: 'A bad day', plain: true, size: 14, body: 'Hi Mum! I\'m not at work today. I\'m lying on the sofa with a blanket. My head hurts and I\'m very hot: 39 degrees. My battery is at 5%, and my charger is at the office! Sami is going to the pharmacy now. He\'s also buying me some socks, because my feet are cold. Don\'t call, I want to sleep.' },
    { t: 'exercise', help: [['lying 🛋️', 'مستلقٍ'], ['blanket 🛌', 'بطانية'], ['charger 🔌', 'شاحن'], ['feet 🦶', 'قدمان']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'Why isn\'t the writer at work?', a: 'Because the writer is sick.' },
      { q: 'What is the matter? Name two things.', a: 'A headache and a fever.' },
      { q: 'What problem does the phone have?', a: 'The battery is low.' },
      { q: 'Where is Sami going?', a: 'He is going to the pharmacy.' },
      { q: 'What should Mum not do?', a: 'She should not call.' },
    ] },
    { t: 'exercise', title: 'Give advice - انصح', instr: 'اكتب نصيحة بجملة أمر. أجوبة كثيرة صحيحة.', cols: 1, lines: true, items: [
      { q: 'I have a cough.', a: 'Take some syrup.' },
      { q: 'My eyes hurt.', a: 'Don\'t use your phone at night.' },
      { q: 'These trousers are too small.', a: 'Try a bigger size.' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'Right now - الآن', instr: 'غيّر الجملة إلى المضارع المستمر وأضف now في آخرها.', cols: 1, lines: true, items: [
      { q: 'I work in a shop.', a: 'I am working in a shop now.' },
      { q: 'She doesn\'t sleep.', a: 'She isn\'t sleeping now.' },
      { q: 'Do you write a message?', a: 'Are you writing a message now?' },
      { q: 'They sit in a café.', a: 'They are sitting in a café now.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'It\'s 90 dirhams.', a: 'How much is it?' },
      { q: 'I\'m medium.', a: 'What size are you?' },
      { q: 'My stomach hurts.', a: 'Where does it hurt?' },
      { q: 'I\'m charging my phone.', a: 'What are you doing?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'هذا القميص كبير جدًا، هل عندكم مقاس أصغر؟', a: 'This shirt is too big. Do you have a smaller size?' },
      { q: 'لا تشارك كلمة السر مع شخص غريب.', a: 'Don\'t share your password with a stranger.' },
      { q: 'خذ هذا الدواء مرتين في اليوم.', a: 'Take this medicine twice a day.' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['What do you do when you are sick?', 'What clothes are you wearing now?', 'How do you use your phone every day?'] },
  ] } },
  { after: 25, lesson: { n: 206, tag: 'Review 6', titleAr: 'مراجعة الدروس 23–25', titleEn: 'Review: lessons 23–25', blocks: [
    { t: 'banner', title: 'Review 6 - مراجعة الدروس 23 – 25', icons: ['✅', '🧠'] },
    { t: 'text', label: 'A message from Nadia', plain: true, size: 14, body: 'Dear Ines, I have good news! I\'m working in a hotel in Essaouira now. I start at seven and finish at three. It\'s windy here every afternoon, so I always take a jacket. My brother is getting married on Sunday, the 20th of August. Would you like to come? The party starts at nine. I know you work on Saturdays, but this is a Sunday! Love, Nadia' },
    { t: 'exercise', help: [['news 📰', 'أخبار'], ['every afternoon', 'كل مساء'], ['getting married 💍', 'سيتزوج'], ['starts ▶️', 'يبدأ']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'Where does Nadia work?', a: 'She works in a hotel in Essaouira.' },
      { q: 'How many hours does she work a day?', a: 'Eight hours.' },
      { q: 'Why does she take a jacket?', a: 'Because it is windy.' },
      { q: 'Who is getting married?', a: 'Her brother.' },
      { q: 'Is Ines at work on the wedding day? Why?', a: 'No, because Ines works on Saturdays and the wedding is on a Sunday.' },
    ] },
    { t: 'exercise', title: 'Reply to Nadia - ردّ على الدعوة', instr: 'أنت Ines. اكتب جملة لكل مهمة.', cols: 1, lines: true, items: [
      { q: 'Say congratulations.', a: 'Congratulations to your brother!' },
      { q: 'Accept the invitation.', a: 'I\'d love to come.' },
      { q: 'Ask about the place.', a: 'Where is the party?' },
      { q: 'Ask about clothes.', a: 'What can I wear?' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'It raining now.', a: 'It is raining now.' },
      { q: 'I want be a pilot.', a: 'I want to be a pilot.' },
      { q: 'He work for a big company.', a: 'He works for a big company.' },
      { q: 'Would you like come?', a: 'Would you like to come?' },
      { q: 'My birthday is in the 3rd of May.', a: 'My birthday is on the 3rd of May.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'It\'s cloudy and cold.', a: 'What\'s the weather like?' },
      { q: 'I\'m a receptionist.', a: 'What do you do?' },
      { q: 'It starts at nine.', a: 'What time does it start?' },
      { q: 'I want to be a nurse.', a: 'What do you want to be?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'الجو ممطر، خذ مظلّتك.', a: 'It\'s raining. Take your umbrella.' },
      { q: 'أبحث عن عمل في فندق.', a: 'I\'m looking for a job in a hotel.' },
      { q: 'آسف، لا أستطيع المجيء لأنني أعمل.', a: 'Sorry, I can\'t come because I\'m working.' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['What\'s the weather like in your city in winter?', 'What is your dream job? Why?', 'Invite a friend to a party: write what you say.'] },
  ] } },
]
