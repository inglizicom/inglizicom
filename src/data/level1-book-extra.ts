import type { Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, the pages around the nineteen
 * lessons of data/level1-book-v2.ts.
 *
 * STARTER (S1–S8) comes before Lesson 1, because a complete beginner does not
 * start with "Good morning": first reading (letter sounds, then 3- and
 * 4-letter words and syllables), then the everyday word sets a child learns
 * first — days, months, seasons, colours, the five senses, the body. Every
 * example is about "I / you / my / your", the book's focus. The Starter has
 * its own numbers (S1…), so Lessons 1–19 keep their numbers, their QR audio
 * links and their page numbers.
 *
 * REVIEWS come after every three lessons from Lesson 7 on (and after the
 * Starter). Their exercises' answers go to the answer key the book page
 * builds from every exercise block.
 *
 * Lesson numbers here (101…, 201…) are only keys: the header shows `tag`.
 */

/* ── STARTER ─────────────────────────────────────────────────────────── */

export const LEVEL1_STARTER: Lesson[] = [
  /* S1 · Letter sounds and 3-letter words */
  { n: 101, tag: 'Starter 1', titleAr: 'الأصوات وكلمات من 3 حروف', titleEn: 'Phonics 1', blocks: [
    { t: 'banner', title: 'Learn to Read 1 - تعلّم القراءة', icons: ['🔤', '📖'] },
    { t: 'callout', text: 'في الإنجليزية لكل حرف اسم (A = "إيه") وصوت (a = "أَ"). لنقرأ نستعمل الصوت، لا الاسم.' },
    { t: 'bar', title: 'Short vowels - الحروف المتحركة القصيرة' },
    { t: 'cards', cols: 5, items: [
      ['🍎', 'a — apple', 'صوت "أَ" مفتوح'], ['🥚', 'e — egg', 'صوت "إِ" قصير'], ['🐛', 'i — insect', 'صوت "إ" خفيف'],
      ['🐙', 'o — octopus', 'صوت "أُو" قصير'], ['☂️', 'u — umbrella', 'صوت "أَ" قصير'],
    ] },
    { t: 'bar', title: 'Blend the sounds - اجمع الأصوات' },
    { t: 'grid', rows: [
      { dark: true, cells: ['c – a – t', 'd – o – g', 's – u – n', 'b – e – d', 'p – i – g', 'b – u – s'] },
      { cells: ['cat 🐱', 'dog 🐶', 'sun ☀️', 'bed 🛏️', 'pig 🐷', 'bus 🚌'] },
      { cells: ['قط', 'كلب', 'شمس', 'سرير', 'خنزير', 'حافلة'], size: 11 },
    ] },
    { t: 'callout', text: 'اقرأ كل صوت ببطء: c… a… t… ثم أسرِع حتى تسمع الكلمة كاملة: cat!' },
    { t: 'bar', title: 'Word families - عائلات الكلمات' },
    { t: 'boxes', cols: 3, items: [
      { title: '-at', lines: ['cat 🐱 قط', 'hat 🎩 قبعة', 'bat 🦇 خفاش', 'mat 🧘 حصير', 'rat 🐀 جرذ'] },
      { title: '-an', lines: ['can 🥫 علبة', 'fan 🪭 مروحة', 'man 👨 رجل', 'pan 🍳 مقلاة', 'van 🚐 شاحنة صغيرة'] },
      { title: '-en', lines: ['hen 🐔 دجاجة', 'pen 🖊️ قلم', 'ten 🔟 عشرة', 'men 👬 رجال'] },
      { title: '-ig', lines: ['big 🐘 كبير', 'dig ⛏️ يحفر', 'pig 🐷 خنزير', 'wig 💇 شعر مستعار', 'fig 🟣 تين'] },
      { title: '-op', lines: ['hop 🐇 يقفز', 'mop 🧹 ممسحة', 'top 🔝 قمة', 'pop 🎈 يفرقع'] },
      { title: '-ug', lines: ['bug 🐛 حشرة', 'hug 🤗 عناق', 'mug ☕ كوب', 'rug 🟫 زربية', 'jug 🏺 إبريق'] },
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read and say - اقرأ وقل' },
    { t: 'cards', items: [
      ['🗺️', 'map', 'خريطة'], ['🦊', 'fox', 'ثعلب'], ['📦', 'box', 'صندوق'], ['☕', 'cup', 'فنجان'],
      ['🖊️', 'pen', 'قلم'], ['🐔', 'hen', 'دجاجة'], ['🔟', 'ten', 'عشرة'], ['👜', 'bag', 'حقيبة'],
      ['🕸️', 'web', 'شبكة عنكبوت'], ['🍯', 'jam', 'مربّى (كونفيتور)'], ['👄', 'lip', 'شفة'], ['6️⃣', 'six', 'ستة'],
    ] },
    { t: 'bar', title: 'Read the sentences - اقرأ الجمل' },
    { t: 'bullets', box: true, cols: 2, size: 14, items: [
      'I am a man. - أنا رجل.', 'I have a cat. - عندي قط.', 'I have a red pen. - عندي قلم أحمر.', 'My cat is big. - قطّي كبير.',
      'You have a dog. - عندك كلب.', 'Your bag is on the bed. - حقيبتك فوق السرير.', 'I can hop. - أستطيع القفز.', 'I sit in the sun. - أجلس في الشمس.',
    ] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', help: [['bad 👎', 'سيئ'], ['leg 🦵', 'رجل'], ['net 🥅', 'شبكة'], ['red 🔴', 'أحمر'], ['lip 👄', 'شفة'], ['pot 🍲', 'قِدر'], ['log 🪵', 'حطبة'], ['mud 🟤', 'طين'], ['sit 🪑', 'يجلس'], ['bun 🥯', 'خبزة صغيرة'], ['lid 🫙', 'غطاء'], ['pin 📌', 'دبوس']], title: 'Odd sound out - الدخيل', instr: 'ثلاث كلمات لها نفس الصوت في الوسط. اكتب الكلمة المختلفة.', cols: 2, lines: true, items: [
      { q: 'bad · map · leg · jam', a: 'leg' },
      { q: 'net · red · lip · bed', a: 'lip' },
      { q: 'pot · fox · log · mud', a: 'mud' },
      { q: 'sit · bun · lid · pin', a: 'bun' },
    ] },
    { t: 'exercise', title: 'Change one letter - غيّر حرفًا واحدًا', instr: 'غيّر حرفًا واحدًا لتحصل على كلمة جديدة بالمعنى المطلوب.', cols: 2, lines: true, items: [
      { q: 'cat → (قبعة)', a: 'hat' },
      { q: 'pen → (دجاجة)', a: 'hen' },
      { q: 'bag → (حشرة)', a: 'bug' },
      { q: 'dog → (حطبة)', a: 'log' },
      { q: 'sun → (يجري)', a: 'run' },
      { q: 'bed → (أحمر)', a: 'red' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'عندي كلب كبير.', a: 'I have a big dog.' },
      { q: 'قلمي في الحقيبة.', a: 'My pen is in the bag.' },
      { q: 'أنت رجل.', a: 'You are a man.' },
      { q: 'عندك قط أحمر.', a: 'You have a red cat.' },
    ] },
  ] },

  /* S2 · 4-letter words and syllables */
  { n: 102, tag: 'Starter 2', titleAr: 'كلمات من 4 حروف والمقاطع', titleEn: 'Phonics 2', blocks: [
    { t: 'banner', title: 'Learn to Read 2 - تعلّم القراءة', icons: ['🔤', '👏'] },
    { t: 'bar', title: 'Two consonants together - حرفان ساكنان معًا' },
    { t: 'sub', text: 'At the start - في البداية' },
    { t: 'grid', rows: [
      { dark: true, cells: ['fr + og', 'dr + um', 'fl + ag', 'cr + ab', 'st + op', 'cl + ap'] },
      { cells: ['frog 🐸', 'drum 🥁', 'flag 🚩', 'crab 🦀', 'stop 🛑', 'clap 👏'] },
      { cells: ['ضفدع', 'طبل', 'علم', 'سلطعون', 'قف', 'صفّق'], size: 11 },
    ] },
    { t: 'sub', text: 'At the end - في النهاية' },
    { t: 'grid', rows: [
      { dark: true, cells: ['ha + nd', 'mi + lk', 'la + mp', 'te + nt', 'gi + ft', 'ri + ng'] },
      { cells: ['hand ✋', 'milk 🥛', 'lamp 💡', 'tent ⛺', 'gift 🎁', 'ring 💍'] },
      { cells: ['يد', 'حليب', 'مصباح', 'خيمة', 'هدية', 'خاتم'], size: 11 },
    ] },
    { t: 'bar', title: 'Two letters, one sound - حرفان، صوت واحد' },
    { t: 'grid', boxed: true, rows: [
      { dark: true, cells: ['sh = "ش"', 'ch = "تش"', 'th', 'ck = "ك"'] },
      { cells: ['fish 🐟', 'chip 🍟', 'bath 🛁', 'duck 🦆'], size: 12 },
      { cells: ['ship 🚢', 'chin 🧔 ذقن', 'this 👇 هذا', 'sock 🧦'], size: 12 },
      { cells: ['shop 🛍️', 'much 💰 كثير', 'that 👉 ذلك', 'back 🔙 ظهر'], size: 12 },
    ] },
    { t: 'callout', text: 'الحرفان th لهما صوتان: خفيف مثل "ث" في bath، وقوي مثل "ذ" في this و that.' },
    { t: 'bar', title: 'The magic e - الـ e السحرية' },
    { t: 'grid', rows: [
      { dark: true, cells: ['can → cane', 'kit → kite', 'hop → hope', 'cub → cube'] },
      { cells: ['cake 🎂', 'bike 🚲', 'home 🏠', 'tube 🧪 أنبوب'] },
      { cells: ['game 🎮', 'five 5️⃣', 'nose 👃', 'cute 🥰 لطيف'] },
    ] },
    { t: 'callout', text: 'الـ e في آخر الكلمة لا تُنطق، لكنها تجعل الحرف المتحرك يقول اسمه: a = "إيه" في cake، i = "آي" في bike، o = "أو" في home.' },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Syllables - المقاطع: صفّق مع كل مقطع 👏' },
    { t: 'grid', rows: [
      { dark: true, cells: ['1 👏', '2 👏👏', '2 👏👏', '3 👏👏👏'] },
      { cells: ['book 📖', 'ta – ble 🍽️', 'pen – cil ✏️', 'ba – na – na 🍌'], size: 13 },
      { cells: ['cat 🐱', 'win – dow 🪟', 'rab – bit 🐇', 'com – pu – ter 💻'], size: 13 },
      { cells: ['milk 🥛', 'doc – tor 🧑‍⚕️', 'tea – cher 🧑‍🏫', 'tel – e – phone ☎️'], size: 13 },
    ] },
    { t: 'callout', text: 'الكلمة الطويلة سهلة إذا قسّمتها: com… pu… ter = computer.' },
    { t: 'bar', title: 'Read the sentences - اقرأ الجمل' },
    { t: 'bullets', box: true, cols: 2, size: 14, items: [
      'I have a frog. - عندي ضفدع.', 'I drink milk. - أشرب الحليب.', 'My hand is on the desk. - يدي فوق المكتب.', 'I like my bike. - أحب درّاجتي.',
      'You have a big cake. - عندك كعكة كبيرة.', 'Your home is nice. - بيتك جميل.', 'I am a teacher. - أنا أستاذ.', 'My ship is in the sea. - سفينتي في البحر.',
    ] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Which sound is missing? - ما الصوت الناقص؟', instr: 'اختر الصوت المناسب: sh / ch / th / ck', cols: 2, items: [
      { q: '___op 🛍️ (متجر)', a: 'sh' },
      { q: 'lun___ 🍲 (غداء)', a: 'ch' },
      { q: 'clo___ 🕒 (ساعة)', a: 'ck' },
      { q: 'tee___ 🦷 (أسنان)', a: 'th' },
      { q: 'bru___ 🪥 (فرشاة)', a: 'sh' },
      { q: '___air 🪑 (كرسي)', a: 'ch' },
    ] },
    { t: 'exercise', help: [['plan 🗺️', 'خطة'], ['rid 🗑️', 'يتخلص'], ['not ❌', 'ليس'], ['tap 🚰', 'صنبور'], ['pin 📌', 'دبوس'], ['cap 🧢', 'قبعة']], title: 'Add the magic e - أضف e', instr: 'أضف e، اكتب الكلمة الجديدة ثم اقرأها بصوت عالٍ.', cols: 2, items: [
      { q: 'plan → ___ ✈️ (طائرة)', a: 'plane' },
      { q: 'rid → ___ 🚴 (يركب)', a: 'ride' },
      { q: 'not → ___ 📝 (ملاحظة)', a: 'note' },
      { q: 'tap → ___ 📼 (شريط)', a: 'tape' },
      { q: 'pin → ___ 🌲 (صنوبر)', a: 'pine' },
      { q: 'cap → ___ 🦸 (رداء)', a: 'cape' },
    ] },
    { t: 'exercise', title: 'Split the word - قسّم إلى مقاطع', instr: 'اكتب المقاطع مفصولة بخط، ثم عددها.', cols: 2, lines: true, items: [
      { q: 'sandwich 🥪', a: 'sand - wich (2)' },
      { q: 'umbrella ☂️', a: 'um - brel - la (3)' },
      { q: 'market 🛒 (سوق)', a: 'mar - ket (2)' },
      { q: 'tomato 🍅', a: 'to - ma - to (3)' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'عندي دراجة وكعكة.', a: 'I have a bike and a cake.' },
      { q: 'أشرب الحليب في بيتي.', a: 'I drink milk in my home.' },
      { q: 'سمكتك كبيرة.', a: 'Your fish is big.' },
    ] },
  ] },

  /* S3 · The days of the week */
  { n: 103, tag: 'Starter 3', titleAr: 'أيام الأسبوع', titleEn: 'The days of the week', blocks: [
    { t: 'banner', title: 'The Days of the Week - أيام الأسبوع', icons: ['📅', '🗓️'] },
    { t: 'grid', boxed: true, rows: [
      { dark: true, cells: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
      { cells: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], size: 11 },
      { cells: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'] },
    ] },
    { t: 'callout', text: 'أيام الأسبوع تبدأ دائمًا بحرف كبير: Monday ✓ — monday ✗' },
    { t: 'bar', title: 'Yesterday - Today - Tomorrow' },
    { t: 'grid', rows: [
      { dark: true, cells: ['yesterday', 'today', 'tomorrow'] },
      { cells: ['أمس (البارح)', 'اليوم', 'غدًا (غدّا)'] },
    ] },
    { t: 'qa', rows: [
      ['What day is it today?', "It's Monday.", 'ما اليوم؟', 'اليوم الإثنين.'],
      ["What's your favourite day?", 'My favourite day is Friday.', 'ما يومك المفضل؟', 'يومي المفضل هو الجمعة.'],
      ['Do you work on Saturday?', "Yes, I do. / No, I don't.", 'هل تعمل يوم السبت؟', 'نعم. / لا.'],
    ] },
    { t: 'bar', title: 'on + day' },
    { t: 'bullets', box: true, cols: 2, size: 13.5, items: [
      'I go to the gym on Monday. - أذهب إلى قاعة الرياضة يوم الإثنين.', 'I visit my family on Sunday. - أزور عائلتي يوم الأحد.',
      'I study English on Tuesday. - أدرس الإنجليزية يوم الثلاثاء.', 'I go to the hammam on Friday. - أذهب إلى الحمّام يوم الجمعة.',
      'I rest on the weekend. - أرتاح في نهاية الأسبوع.', 'I work from Monday to Friday. - أعمل من الإثنين إلى الجمعة.',
    ] },
    { t: 'answers', items: ['What day is it today?', "What's your favourite day?", 'What do you do on Sunday?'] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Think about the days - فكّر', instr: 'أغلق الصفحات السابقة، ثم أجب.', cols: 1, items: [
      { q: 'Today is Tuesday. Tomorrow is ___.', a: 'Wednesday' },
      { q: 'Yesterday was Friday. Today is ___.', a: 'Saturday' },
      { q: 'Tomorrow is Monday. Yesterday was ___.', a: 'Saturday' },
      { q: 'Two days after Thursday is ___.', a: 'Saturday' },
      { q: 'Two days before Wednesday is ___.', a: 'Monday' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'I go to the gym in monday.', a: 'I go to the gym on Monday.' },
      { q: 'What day it is today?', a: 'What day is it today?' },
      { q: 'My favourite day is the friday.', a: 'My favourite day is Friday.' },
      { q: 'I work from Monday at Friday.', a: 'I work from Monday to Friday.' },
    ] },
    { t: 'exercise', title: 'Your week - أسبوعك', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أدرس يوم الأربعاء ويوم الخميس.', a: 'I study on Wednesday and Thursday.' },
      { q: 'لا أعمل يوم الأحد.', a: 'I don\'t work on Sunday.' },
      { q: 'هل تعمل يوم السبت؟', a: 'Do you work on Saturday?' },
    ] },
  ] },

  /* S4 · The months */
  { n: 104, tag: 'Starter 4', titleAr: 'شهور السنة', titleEn: 'The months', blocks: [
    { t: 'banner', title: 'The Months of the Year - شهور السنة', icons: ['🗓️', '🎂'] },
    { t: 'grid', boxed: true, rows: [
      { dark: true, cells: ['January', 'February', 'March', 'April', 'May', 'June'] },
      { cells: ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو'] },
      { dark: true, cells: ['July', 'August', 'September', 'October', 'November', 'December'] },
      { cells: ['يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'] },
    ] },
    { t: 'callout', text: 'الشهور أيضًا تبدأ بحرف كبير: May ✓. ونقول in + الشهر: in May — في شهر ماي.' },
    { t: 'bar', title: 'My birthday - عيد ميلادي' },
    { t: 'qa', rows: [
      ['When is your birthday?', 'My birthday is in May.', 'متى عيد ميلادك؟', 'عيد ميلادي في شهر ماي.'],
      ["What's your favourite month?", 'My favourite month is August.', 'ما شهرك المفضل؟', 'شهري المفضل هو غشت.'],
      ['Is your birthday in winter?', "Yes, it is. / No, it isn't.", 'هل عيد ميلادك في الشتاء؟', 'نعم. / لا.'],
    ] },
    { t: 'bar', title: 'in + month' },
    { t: 'bullets', box: true, cols: 2, size: 13.5, items: [
      'I go to the beach in July. - أذهب إلى الشاطئ في يوليوز.', 'I start school in September. - أبدأ الدراسة في شتنبر.',
      'I travel in August. - أسافر في غشت.', 'My exams are in June. - امتحاناتي في يونيو.',
      'I am very busy in December. - أنا مشغول جدًا في دجنبر.', 'I love April. - أحب شهر أبريل.',
    ] },
    { t: 'answers', items: ['When is your birthday?', "What's your favourite month?"] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Which month? - أيّ شهر؟', instr: 'أغلق الصفحات السابقة، ثم أجب.', cols: 1, items: [
      { q: 'It is two months after March: ___', a: 'May' },
      { q: 'It is just before October: ___', a: 'September' },
      { q: 'It is usually the shortest month: ___', a: 'February' },
      { q: 'It is the seventh month: ___', a: 'July' },
      { q: 'It is two months before January: ___', a: 'November' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'My birthday is in April.', a: 'When is your birthday?' },
      { q: 'My favourite month is July.', a: 'What\'s your favourite month?' },
      { q: 'Yes, it is. My birthday is in January.', a: 'Is your birthday in winter?' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'My birthday is on june.', a: 'My birthday is in June.' },
      { q: 'I start school at September.', a: 'I start school in September.' },
      { q: 'When your birthday is?', a: 'When is your birthday?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أسافر في شهر يوليوز.', a: 'I travel in July.' },
      { q: 'أنا مشغول جدًا في يونيو.', a: 'I am very busy in June.' },
    ] },
  ] },

  /* S5 · The seasons and the weather */
  { n: 105, tag: 'Starter 5', titleAr: 'الفصول والطقس', titleEn: 'The seasons', blocks: [
    { t: 'banner', title: 'The Four Seasons - الفصول الأربعة', icons: ['🌸', '❄️'] },
    { t: 'cards', cols: 4, items: [
      ['🌸', 'spring', 'الربيع'], ['☀️', 'summer', 'الصيف'], ['🍂', 'autumn', 'الخريف'], ['❄️', 'winter', 'الشتاء'],
    ] },
    { t: 'grid', rows: [
      { dark: true, cells: ['spring', 'summer', 'autumn', 'winter'] },
      { cells: ['March – April – May', 'June – July – August', 'September – October – November', 'December – January – February'], size: 11 },
    ] },
    { t: 'bar', title: 'The weather - الطقس' },
    { t: 'cards', items: [
      ['☀️', "It's sunny.", 'الجو مشمس'], ['🔥', "It's hot.", 'الجو حار'], ['🥶', "It's cold.", 'الجو بارد'], ['🌧️', "It's rainy.", 'الجو ممطر'],
      ['💨', "It's windy.", 'الجو عاصف (فيه الريح)'], ['☁️', "It's cloudy.", 'الجو غائم'], ['🌨️', "It's snowy.", 'الجو مثلج'], ['🌤️', "It's warm.", 'الجو دافئ'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Talking about seasons' },
    { t: 'qacards', cols: 2, items: [
      ['spring', "What's your favourite season?", 'My favourite season is spring.', 'ما فصلك المفضل؟', 'فصلي المفضل هو الربيع.'],
      ['it-s-sunny', "What's the weather like today?", "It's sunny and hot.", 'كيف الطقس اليوم؟', 'الجو مشمس وحار.'],
      ['winter', 'Do you like winter?', "No, I don't. It's cold.", 'هل تحب الشتاء؟', 'لا. الجو بارد.'],
      ['swim', 'What do you do in summer?', 'I swim in summer.', 'ماذا تفعل في الصيف؟', 'أسبح في الصيف.'],
      ['autumn', 'Is it rainy in autumn?', 'Yes, it is. It is rainy in autumn.', 'هل الجو ممطر في الخريف؟', 'نعم. الجو ممطر في الخريف.'],
      ['jacket', 'What do you wear in winter?', 'I wear a coat in winter.', 'ماذا تلبس في الشتاء؟', 'ألبس معطفًا في الشتاء.'],
    ] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'What is the weather like? - كيف الطقس؟', instr: 'اقرأ الموقف واكتب جملة أولها It\'s', cols: 1, lines: true, items: [
      { q: 'You take an umbrella.', a: 'It\'s rainy.' },
      { q: 'You wear a coat and gloves.', a: 'It\'s cold.' },
      { q: 'Your hat flies away.', a: 'It\'s windy.' },
      { q: 'You see no sun and no blue sky.', a: 'It\'s cloudy.' },
      { q: 'Everything is white outside.', a: 'It\'s snowy.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'My favourite season is autumn.', a: 'What\'s your favourite season?' },
      { q: 'It\'s warm and sunny.', a: 'What\'s the weather like?' },
      { q: 'No, I don\'t. It is too cold.', a: 'Do you like winter?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أحب الصيف لأنني أسبح.', a: 'I like summer because I swim.' },
      { q: 'لا أحب الشتاء لأن الجو بارد.', a: 'I don\'t like winter because it is cold.' },
      { q: 'الجو دافئ في الربيع.', a: 'It is warm in spring.' },
    ] },
  ] },

  /* S6 · Colours */
  { n: 106, tag: 'Starter 6', titleAr: 'الألوان', titleEn: 'Colours', blocks: [
    { t: 'banner', title: 'Colours - الألوان', icons: ['🎨', '🌈'] },
    { t: 'cards', items: [
      ['🟥', 'red', 'أحمر (حمر)'], ['🟦', 'blue', 'أزرق (زرق)'], ['🟩', 'green', 'أخضر (خضر)'], ['🟨', 'yellow', 'أصفر (صفر)'],
      ['🟧', 'orange', 'برتقالي (ليموني)'], ['🟪', 'purple', 'بنفسجي (موف)'], ['🌸', 'pink', 'وردي (روز)'], ['🟫', 'brown', 'بنّي (قهوي)'],
      ['⬛', 'black', 'أسود (كحل)'], ['⬜', 'white', 'أبيض (بيض)'], ['🐘', 'grey', 'رمادي (رمادي)'], ['🏅', 'gold', 'ذهبي'],
    ] },
    { t: 'callout', text: 'اللون يأتي قبل الاسم: a red car ✓ — a car red ✗. ونقول light blue (أزرق فاتح) و dark blue (أزرق غامق).' },
    { t: 'pageBreak' },
    { t: 'bar', title: 'What colour is it? - ما لونه؟' },
    { t: 'qacards', cols: 2, items: [
      ['black-bag', 'What colour is your bag?', "It's black.", 'ما لون حقيبتك؟', 'إنها سوداء.'],
      ['phone-black', 'What colour is your phone?', 'My phone is black.', 'ما لون هاتفك؟', 'هاتفي أسود.'],
      ['white-car', 'Is your car white?', "Yes, it is. It's white.", 'هل سيارتك بيضاء؟', 'نعم، إنها بيضاء.'],
      ['grey-car', 'Is your car white?', "No, it isn't. It's grey.", 'هل سيارتك بيضاء؟', 'لا، إنها رمادية.'],
      ['red-pen', 'What do you have?', 'I have a red pen.', 'ماذا عندك؟', 'عندي قلم أحمر.'],
      ['phone-burgundy', 'And your phone?', 'My phone is burgundy too.', 'وهاتفك؟', 'هاتفي عنابي أيضًا.'],
    ] },
    { t: 'callout', text: "What's your favourite colour? — My favourite colour is blue. (ما لونك المفضل؟ — لوني المفضل هو الأزرق.)" },
    { t: 'answers', items: ["What's your favourite colour?", 'What colour is your phone?'] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Mix the colours - امزج الألوان', instr: 'أغلق الصفحات السابقة، ثم أجب.', cols: 2, items: [
      { q: 'blue + yellow = ___', a: 'green' },
      { q: 'red + white = ___', a: 'pink' },
      { q: 'red + yellow = ___', a: 'orange' },
      { q: 'black + white = ___', a: 'grey' },
      { q: 'red + blue = ___', a: 'purple' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'I have a car red.', a: 'I have a red car.' },
      { q: 'What colour your bag is?', a: 'What colour is your bag?' },
      { q: 'My eyes is brown.', a: 'My eyes are brown.' },
      { q: 'It is a orange bag.', a: 'It is an orange bag.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'My phone is black.', a: 'What colour is your phone?' },
      { q: 'My favourite colour is green.', a: 'What\'s your favourite colour?' },
      { q: 'No, it isn\'t. It\'s grey.', a: 'Is your car white?' },
    ] },
    { t: 'exercise', title: 'Describe - صف', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'عندي قميص أزرق غامق.', a: 'I have a dark blue shirt.' },
      { q: 'بيتك أبيض وكبير.', a: 'Your house is white and big.' },
    ] },
  ] },

  /* S7 · The five senses */
  { n: 107, tag: 'Starter 7', titleAr: 'الحواس الخمس', titleEn: 'The five senses', blocks: [
    { t: 'banner', title: 'The Five Senses - الحواس الخمس', icons: ['👀', '👂'] },
    { t: 'cards', cols: 5, items: [
      ['👀', 'see', 'أرى (بالعينين)'], ['👂', 'hear', 'أسمع (بالأذنين)'], ['👃', 'smell', 'أشمّ (بالأنف)'],
      ['👅', 'taste', 'أتذوّق (باللسان)'], ['✋', 'touch', 'ألمس (باليدين)'],
    ] },
    { t: 'bar', title: 'I see with my eyes - أرى بعينيّ' },
    { t: 'grid', rows: [
      { dark: true, cells: ['I see with my eyes.', 'I hear with my ears.', 'I smell with my nose.', 'I taste with my tongue.', 'I touch with my hands.'], size: 11 },
      { cells: ['أرى بعينيّ', 'أسمع بأذنيّ', 'أشمّ بأنفي', 'أتذوّق بلساني', 'ألمس بيديّ'], size: 11 },
    ] },
    { t: 'bar', title: 'Words for the senses - كلمات للحواس' },
    // Opposites in columns: the top row and the bottom row are each other's opposite.
    { t: 'shots', cols: 5, items: [
      ['adj-sweet', 'sweet', 'حلو'], ['adj-hot', 'hot', 'ساخن'], ['adj-soft', 'soft', 'ناعم'], ['adj-loud', 'loud', 'صاخب'], ['adj-big', 'big', 'كبير'],
      ['adj-salty', 'salty', 'مالح'], ['adj-cold', 'cold', 'بارد'], ['adj-hard', 'hard', 'صلب'], ['adj-quiet', 'quiet', 'هادئ'], ['adj-small', 'small', 'صغير'],
    ] },
    { t: 'sub', text: 'Examples - أمثلة' },
    { t: 'shots', cols: 5, items: [
      ['adj-sweet', 'The cake is sweet.', 'الكعكة حلوة.'], ['adj-hot', 'My tea is hot.', 'شايي ساخن.'], ['adj-soft', 'My cat is soft.', 'قطّي ناعم.'],
      ['adj-loud', 'The music is loud.', 'الموسيقى صاخبة.'], ['smell-coffee', 'I smell coffee.', 'أشمّ رائحة القهوة.'],
    ] },
    { t: 'qa', rows: [
      ['What do you see?', 'I see a big tree.', 'ماذا ترى؟', 'أرى شجرة كبيرة.'],
      ['What do you hear?', 'I hear music.', 'ماذا تسمع؟', 'أسمع موسيقى.'],
    ] },
    { t: 'pageBreak' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Which sense? - أيّ حاسة؟', instr: 'اكتب جملة كاملة أولها I can', cols: 1, lines: true, items: [
      { q: 'You are in a bakery with your eyes closed.', a: 'I can smell the bread.' },
      { q: 'The radio is on in the next room.', a: 'I can hear the radio.' },
      { q: 'You put sugar in your mouth.', a: 'I can taste the sugar.' },
      { q: 'Someone turns on the light.', a: 'I can see.' },
    ] },
    { t: 'exercise', title: 'The opposite - العكس', instr: 'اكتب الجملة بعكس الصفة.', cols: 1, lines: true, items: [
      { q: 'My tea is hot.', a: 'My tea is cold.' },
      { q: 'The music is loud.', a: 'The music is quiet.' },
      { q: 'The bed is soft.', a: 'The bed is hard.' },
      { q: 'Your bag is big.', a: 'Your bag is small.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'I see two birds.', a: 'What do you see?' },
      { q: 'I hear a baby.', a: 'What do you hear?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أشمّ رائحة القهوة بأنفي.', a: 'I smell coffee with my nose.' },
      { q: 'هذه الكعكة مالحة.', a: 'This cake is salty.' },
    ] },
  ] },

  /* S8 · The body */
  { n: 108, tag: 'Starter 8', titleAr: 'أعضاء الجسم', titleEn: 'The body', blocks: [
    { t: 'banner', title: 'My Body - جسمي', icons: ['🧍', '💪'] },
    { t: 'cards', items: [
      ['🙂', 'head', 'رأس (راس)'], ['💇', 'hair', 'شعر (شعر)'], ['😊', 'face', 'وجه (وجه)'], ['👁️', 'eye', 'عين'],
      ['👂', 'ear', 'أذن (ودن)'], ['👃', 'nose', 'أنف (نيف)'], ['👄', 'mouth', 'فم (فم)'], ['🦷', 'tooth', 'سن (سنة)'],
      ['🦒', 'neck', 'عنق (عنق)'], ['💪', 'arm', 'ذراع'], ['✋', 'hand', 'يد (يد)'], ['☝️', 'finger', 'إصبع (صبع)'],
      ['🦵', 'leg', 'رجل (رجل)'], ['🦶', 'foot', 'قدم (رجل)'], ['🧍', 'back', 'ظهر (ضهر)'], ['🫃', 'stomach', 'بطن (كرش)'],
    ] },
    { t: 'bar', title: 'One - Two - واحد / اثنان' },
    { t: 'grid', rows: [
      { dark: true, cells: ['one eye → two eyes', 'one ear → two ears', 'one hand → two hands', 'one foot → two feet ⚠️', 'one tooth → teeth ⚠️'], size: 11 },
      { cells: ['عين ← عينان', 'أذن ← أذنان', 'يد ← يدان', 'قدم ← قدمان', 'سن ← أسنان'], size: 11 },
    ] },
    { t: 'callout', text: 'نضيف s للجمع: eye → eyes. لكن انتبه: foot → feet و tooth → teeth.' },
    { t: 'pageBreak' },
    { t: 'bar', title: 'My body - جسمي' },
    { t: 'shots', cols: 4, items: [
      ['body-two-eyes', 'I have two eyes.', 'عندي عينان.'], ['body-ten-fingers', 'I have ten fingers.', 'عندي عشرة أصابع.'], ['body-black-hair', 'My hair is black.', 'شعري أسود.'], ['body-brown-eyes', 'My eyes are brown.', 'عيناي بنّيتان.'],
      ['body-touch-nose', 'Touch your nose!', 'المس أنفك!'], ['body-raise-hand', 'Raise your hand!', 'ارفع يدك!'], ['body-close-eyes', 'Close your eyes!', 'أغمض عينيك!'], ['body-open-mouth', 'Open your mouth!', 'افتح فمك!'],
    ] },
    { t: 'callout', text: 'لعبة Simon says: الأستاذ يقول "Simon says: touch your nose!" فتلمس أنفك. إذا لم يقل "Simon says" لا تتحرك!' },
    { t: 'banner', title: 'Practice - تمرّن دون النظر إلى الدرس', icons: ['✍️', '🧠'] },
    { t: 'exercise', title: 'Which part of the body? - أيّ عضو؟', instr: 'أغلق الصفحات السابقة، ثم أجب.', cols: 2, lines: true, items: [
      { q: 'You wear a hat on it.', a: 'head' },
      { q: 'You wear shoes on them.', a: 'feet' },
      { q: 'You wear a ring on it.', a: 'finger' },
      { q: 'The dentist looks at them.', a: 'teeth' },
      { q: 'You carry a school bag on it.', a: 'back' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'I have two foots.', a: 'I have two feet.' },
      { q: 'My hair are black.', a: 'My hair is black.' },
      { q: 'I have ten finger.', a: 'I have ten fingers.' },
      { q: 'I brush my tooths.', a: 'I brush my teeth.' },
    ] },
    { t: 'exercise', title: 'Give the order - أعطِ الأمر', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أغلق فمك!', a: 'Close your mouth!' },
      { q: 'ارفع ذراعيك!', a: 'Raise your arms!' },
      { q: 'المس أذنك!', a: 'Touch your ear!' },
    ] },
  ] },
]

/* ── REVIEWS ─────────────────────────────────────────────────────────── */

/** After the Starter: reading, days, months, seasons, colours, senses, body. */
export const STARTER_REVIEW: Lesson = { n: 109, tag: 'Starter Review', titleAr: 'مراجعة البداية', titleEn: 'Starter review', blocks: [
  { t: 'banner', title: 'Starter Review - مراجعة البداية', icons: ['✅', '🧠'] },
  { t: 'text', label: 'Meet Rim', plain: true, size: 14, body: 'My name is Rim. Today is Friday and I am very happy, because tomorrow I don\'t work. It is April. The sun is warm and the trees are green. I sit in my garden with my black cat. I can smell the flowers and hear the birds. My birthday is next month!' },
  { t: 'exercise', help: [['because', 'لأن'], ['trees 🌳', 'أشجار'], ['garden 🏡', 'حديقة'], ['flowers 🌸', 'زهور'], ['birds 🐦', 'طيور'], ['next month 📅', 'الشهر القادم']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
    { q: 'What day is tomorrow?', a: 'Tomorrow is Saturday.' },
    { q: 'What season is it?', a: 'It is spring.' },
    { q: 'In which month is Rim\'s birthday?', a: 'Rim\'s birthday is in May.' },
    { q: 'What colour is the cat?', a: 'The cat is black.' },
    { q: 'Which two senses are in the text?', a: 'Smell and hearing.' },
  ] },
  { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
    { q: 'I have a bag blue.', a: 'I have a blue bag.' },
    { q: 'My birthday is on march.', a: 'My birthday is in March.' },
    { q: 'I see with my ear.', a: 'I see with my eyes.' },
    { q: 'I rest in sunday.', a: 'I rest on Sunday.' },
  ] },
  { t: 'pageBreak' },
  { t: 'exercise', title: 'Put the words in order - رتّب', instr: 'رتّب الكلمات لتكوّن جملة صحيحة.', cols: 1, lines: true, items: [
    { q: 'is / favourite / your / what / season / ?', a: 'What is your favourite season?' },
    { q: 'a / I / big / have / dog', a: 'I have a big dog.' },
    { q: 'in / is / it / winter / cold', a: 'It is cold in winter.' },
    { q: 'on / do / you / Saturday / work / ?', a: 'Do you work on Saturday?' },
  ] },
  { t: 'exercise', title: 'Complete the conversation - أكمل المحادثة', instr: 'أكمل المحادثة بكلمة من عندك. لا توجد قائمة كلمات.', cols: 1, items: [
    { q: 'A: ___ day is it today? — B: It\'s Thursday.', a: 'What' },
    { q: 'A: ___ is your birthday? — B: In August.', a: 'When' },
    { q: 'A: ___ colour is your bag? — B: It\'s brown.', a: 'What' },
    { q: 'A: Do you like summer? — B: Yes, I ___.', a: 'do' },
    { q: 'A: Is your car red? — B: No, it ___.', a: 'isn\'t' },
  ] },
  { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
    { q: 'عيد ميلادي في دجنبر.', a: 'My birthday is in December.' },
    { q: 'لوني المفضل هو الأخضر.', a: 'My favourite colour is green.' },
    { q: 'عندي عينان بنيتان وشعر أسود.', a: 'I have brown eyes and black hair.' },
  ] },
  { t: 'bar', title: 'Your turn - دورك' },
  { t: 'answers', items: ['What\'s your favourite day? Why?', 'Describe the weather today.', 'Describe your face and hair.'] },
] }

/** Reviews inside the nineteen lessons: `after` = the lesson they follow. */
export const LEVEL1_REVIEWS: { after: number; lesson: Lesson }[] = [
  { after: 9, lesson: { n: 201, tag: 'Review 1', titleAr: 'مراجعة الدروس 7–9', titleEn: 'Review: lessons 7–9', blocks: [
    { t: 'banner', title: 'Review 1 - مراجعة الدروس 7 – 9', icons: ['✅', '🧠'] },
    { t: 'text', label: 'Omar\'s morning', plain: true, size: 14, body: 'Omar is a nurse. He gets up at six o\'clock. He washes his face, has breakfast and goes to the hospital by bus. In his bag, he has a notebook, two pens and an apple. He doesn\'t drink coffee, but he drinks a lot of water. He is tired in the evening because he works a lot, but he likes his job.' },
    { t: 'exercise', help: [['nurse 🧑‍⚕️', 'ممرض'], ['apple 🍎', 'تفاحة'], ['a lot of', 'الكثير من'], ['tired 😴', 'متعب'], ['job 💼', 'عمل']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'What is Omar\'s job?', a: 'He is a nurse.' },
      { q: 'How does he go to work?', a: 'He goes by bus.' },
      { q: 'What does he have in his bag?', a: 'He has a notebook, two pens and an apple.' },
      { q: 'Does he drink coffee?', a: 'No, he doesn\'t.' },
      { q: 'Why is he tired in the evening?', a: 'Because he works a lot.' },
    ] },
    { t: 'exercise', title: 'You are Omar - تكلّم مكانه', instr: 'أعد كتابة الجملة بالضمير I مكان He', cols: 1, lines: true, items: [
      { q: 'He gets up at six.', a: 'I get up at six.' },
      { q: 'He washes his face.', a: 'I wash my face.' },
      { q: 'He is a nurse.', a: 'I am a nurse.' },
      { q: 'He has a notebook in his bag.', a: 'I have a notebook in my bag.' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'She go to school every day.', a: 'She goes to school every day.' },
      { q: 'I am have two brothers.', a: 'I have two brothers.' },
      { q: 'He is a engineer.', a: 'He is an engineer.' },
      { q: 'My sister study English.', a: 'My sister studies English.' },
      { q: 'We doesn\'t work on Sunday.', a: 'We don\'t work on Sunday.' },
    ] },
    { t: 'exercise', title: 'Join the two sentences - اربط الجملتين', instr: 'استعمل and أو but أو or أو because، واختر بنفسك.', cols: 1, lines: true, items: [
      { q: 'I like tea. I don\'t like coffee.', a: 'I like tea, but I don\'t like coffee.' },
      { q: 'I am happy. It is Friday.', a: 'I am happy because it is Friday.' },
      { q: 'I have a pen. I have a ruler.', a: 'I have a pen and a ruler.' },
      { q: 'Do you walk? Do you take the bus?', a: 'Do you walk or take the bus?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أستيقظ في السابعة ثم أغسل وجهي.', a: 'I get up at seven, then I wash my face.' },
      { q: 'أمي تطبخ وأبي يقرأ.', a: 'My mother cooks and my father reads.' },
      { q: 'عندي ممحاة ولكن ليس عندي قلم.', a: 'I have an eraser, but I don\'t have a pen.' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['What time do you get up?', 'What\'s in your school bag?', 'What does your best friend do every day?'] },
  ] } },
  { after: 12, lesson: { n: 202, tag: 'Review 2', titleAr: 'مراجعة الدروس 10–12', titleEn: 'Review: lessons 10–12', blocks: [
    { t: 'banner', title: 'Review 2 - مراجعة الدروس 10 – 12', icons: ['✅', '🧠'] },
    { t: 'text', label: 'Salma\'s flat', plain: true, size: 14, body: 'Salma lives in a small flat. There is one bedroom, a kitchen and a bathroom. The sofa is between the window and the door. Her cat usually sleeps under the table. Salma always gets up at quarter to seven. She never has breakfast in the kitchen: she sits next to the window and looks at the street.' },
    { t: 'exercise', help: [['flat 🏢', 'شقة'], ['window 🪟', 'نافذة'], ['usually', 'عادة'], ['never', 'أبدًا'], ['street 🛣️', 'شارع']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'How many bedrooms are there?', a: 'There is one bedroom.' },
      { q: 'Where is the sofa?', a: 'It is between the window and the door.' },
      { q: 'Where does the cat usually sleep?', a: 'It sleeps under the table.' },
      { q: 'Write Salma\'s wake-up time in numbers.', a: '6:45' },
      { q: 'Where does Salma have breakfast?', a: 'Next to the window.' },
    ] },
    { t: 'exercise', title: 'Write the time in words - اكتب الوقت بالحروف', instr: 'ابدأ كل جملة بـ It\'s', cols: 2, lines: true, items: [
      { q: '3:00', a: 'It\'s three o\'clock.' },
      { q: '8:30', a: 'It\'s half past eight.' },
      { q: '5:15', a: 'It\'s quarter past five.' },
      { q: '10:45', a: 'It\'s quarter to eleven.' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'Put the words in order - رتّب', instr: 'رتّب الكلمات لتكوّن جملة صحيحة.', cols: 1, lines: true, items: [
      { q: 'tea / I / drink / always / morning / in the', a: 'I always drink tea in the morning.' },
      { q: 'is / late / never / my / teacher', a: 'My teacher is never late.' },
      { q: 'do / you / how often / the gym / go to / ?', a: 'How often do you go to the gym?' },
      { q: 'phone / is / where / your / ?', a: 'Where is your phone?' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'The picture is in the wall.', a: 'The picture is on the wall.' },
      { q: 'I go sometimes to the beach.', a: 'I sometimes go to the beach.' },
      { q: 'It\'s seven and half.', a: 'It\'s half past seven.' },
      { q: 'I cook in the bathroom.', a: 'I cook in the kitchen.' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'هاتفي تحت السرير.', a: 'My phone is under the bed.' },
      { q: 'أنام عادة في الحادية عشرة.', a: 'I usually go to bed at eleven.' },
      { q: 'المطبخ بجانب الحمّام.', a: 'The kitchen is next to the bathroom.' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['Describe your bedroom in two sentences.', 'What time do you go to bed?', 'What do you always do on Friday?'] },
  ] } },
  { after: 15, lesson: { n: 203, tag: 'Review 3', titleAr: 'مراجعة الدروس 13–15', titleEn: 'Review: lessons 13–15', blocks: [
    { t: 'banner', title: 'Review 3 - مراجعة الدروس 13 – 15', icons: ['✅', '🧠'] },
    { t: 'text', label: 'Lunch in town', plain: true, size: 14, body: 'Waiter: What would you like? Hind: I\'d like fish with rice, please. Waiter: And to drink? Hind: A bottle of water. I don\'t like soda. Karim: Chicken for me, and a glass of orange juice. Waiter: Would you like some bread? Karim: Yes, please. Hind: Karim, I only have half an hour! I go back to work on foot.' },
    { t: 'exercise', help: [['waiter 🤵', 'نادل'], ['chicken 🍗', 'دجاج'], ['half an hour ⏳', 'نصف ساعة'], ['on foot 🚶', 'مشيًا']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'Where are Hind and Karim?', a: 'They are in a restaurant.' },
      { q: 'What does Karim drink?', a: 'He drinks orange juice.' },
      { q: 'Why doesn\'t Hind order soda?', a: 'Because she doesn\'t like it.' },
      { q: 'Does Karim want bread?', a: 'Yes, he does.' },
      { q: 'How does Hind go back to work?', a: 'She goes on foot.' },
    ] },
    { t: 'exercise', title: 'You are the customer - أنت الزبون', instr: 'اكتب جوابك أو سؤالك بجملة كاملة.', cols: 1, lines: true, items: [
      { q: 'Waiter: What would you like? (سمك)', a: 'I\'d like fish, please.' },
      { q: 'Waiter: Anything to drink? (كأس عصير)', a: 'A glass of juice, please.' },
      { q: 'You want to know the price.', a: 'How much is it?' },
      { q: 'Waiter: Would you like some salad? (لا)', a: 'No, thank you.' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'this / that / these / those', instr: 'القريب: this أو these. البعيد: that أو those.', cols: 2, items: [
      { q: '___ shoes here are mine.', a: 'These' },
      { q: 'Look at ___ bus over there.', a: 'that' },
      { q: '___ is my cup, in my hand.', a: 'This' },
      { q: 'Who are ___ people over there?', a: 'those' },
    ] },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'I like a coffee with milk.', a: 'I like coffee with milk.' },
      { q: 'Do you like fish? Yes, I like.', a: 'Do you like fish? Yes, I do.' },
      { q: 'I go to work with the bus.', a: 'I go to work by bus.' },
      { q: 'These is my keys.', a: 'These are my keys.' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'أريد فنجان قهوة من فضلك.', a: 'I\'d like a cup of coffee, please.' },
      { q: 'لا أحب الحليب، لكنني أحب الشاي.', a: 'I don\'t like milk, but I like tea.' },
      { q: 'هل تذهب إلى المدرسة مشيًا؟', a: 'Do you go to school on foot?' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['What\'s your favourite meal? What is in it?', 'What do you drink in the morning?', 'How do you go to work or school?'] },
  ] } },
  { after: 19, lesson: { n: 204, tag: 'Review 4', titleAr: 'مراجعة الدروس 16–19', titleEn: 'Review: lessons 16–19', blocks: [
    { t: 'banner', title: 'Review 4 - مراجعة الدروس 16 – 19', icons: ['✅', '🧠'] },
    { t: 'text', label: 'My neighbourhood', plain: true, size: 14, body: 'I live in a quiet part of Fes. There is a bakery on my street and there are two cafés. There isn\'t a cinema, so on Saturday I stay at home or I visit my friend Anas. I like cooking, but I can\'t make bread. Anas can! He likes helping people too: he works at the hospital.' },
    { t: 'exercise', help: [['quiet 🤫', 'هادئ'], ['visit', 'يزور'], ['bread 🍞', 'خبز'], ['helping people 🤝', 'مساعدة الناس']], title: 'Read and answer - اقرأ وأجب', instr: 'أجب بجملة كاملة. بعض الأجوبة تحتاج إلى تفكير.', cols: 1, lines: true, items: [
      { q: 'Is there a cinema near the writer?', a: 'No, there isn\'t.' },
      { q: 'How many cafés are there?', a: 'There are two cafés.' },
      { q: 'What can Anas do that the writer can\'t?', a: 'He can make bread.' },
      { q: 'Where does Anas work?', a: 'He works at the hospital.' },
      { q: 'Why does the writer stay at home on some Saturdays?', a: 'Because there is no cinema.' },
    ] },
    { t: 'exercise', title: 'Where do you go? - أين تذهب؟', instr: 'اكتب المكان.', cols: 2, lines: true, items: [
      { q: 'You need medicine.', a: 'the pharmacy' },
      { q: 'You need money from your account.', a: 'the bank' },
      { q: 'You want fresh bread.', a: 'the bakery' },
      { q: 'You want to take a train.', a: 'the train station' },
    ] },
    { t: 'pageBreak' },
    { t: 'exercise', title: 'Correct the mistake - صحّح الخطأ', instr: 'كل جملة فيها خطأ واحد. اكتبها صحيحة.', cols: 1, lines: true, items: [
      { q: 'There is two banks here.', a: 'There are two banks here.' },
      { q: 'I can to swim.', a: 'I can swim.' },
      { q: 'She cans drive.', a: 'She can drive.' },
      { q: 'I like read books.', a: 'I like reading books.' },
      { q: 'Is there a park here? Yes, it is.', a: 'Is there a park here? Yes, there is.' },
    ] },
    { t: 'exercise', title: 'Ask the question - اكتب السؤال', instr: 'اكتب السؤال المناسب لكل جواب.', cols: 1, lines: true, items: [
      { q: 'Yes, there is. It is next to the bank.', a: 'Is there a pharmacy near here?' },
      { q: 'No, I can\'t. But I can ride a bike.', a: 'Can you drive?' },
      { q: 'I like playing football.', a: 'What do you like doing?' },
    ] },
    { t: 'exercise', title: 'Write in English - اكتب بالإنجليزية', instr: 'ترجم إلى الإنجليزية دون الرجوع إلى الدرس.', cols: 1, lines: true, items: [
      { q: 'لا يوجد مستشفى في قريتي.', a: 'There isn\'t a hospital in my village.' },
      { q: 'أستطيع أن أتكلم العربية والإنجليزية.', a: 'I can speak Arabic and English.' },
      { q: 'أحب السباحة لكنني لا أحب الجري.', a: 'I like swimming, but I don\'t like running.' },
    ] },
    { t: 'bar', title: 'Your turn - دورك' },
    { t: 'answers', items: ['Describe your neighbourhood: what is there?', 'What can you do well?', 'What do you like doing at the weekend?'] },
  ] } },
]
