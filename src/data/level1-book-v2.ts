import type { Block, FamilyPeople, Lesson, Pair } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, SECOND edition.
 *
 * The same nineteen-lesson path as the first edition (data/level1-book.ts):
 * greetings → numbers → countries and jobs → review → family → introducing
 * and Wh-questions → reading → classroom → verbs and pronouns → the house →
 * the day and the time → the week → food → drinks → transport → the town →
 * there is / there are → can / can't → hobbies. Every word list, example,
 * reading and conversation is new, and the first edition's slips are fixed:
 *   · no insulting adjectives (ugly, stupid, fat) in "describing people"
 *   · "I am 25 years old", never "I have 25 years" (a tip says so)
 *   · a / an, -s with he / she / it, "by bus" but "on foot", "like + -ing"
 *   · one theme per page (the old "Facilities" page mixed unrelated words)
 *   · Arabic in correct standard spelling, with the darija word in brackets
 *     where it helps (the book is «… الدارجة»)
 * Rendered by app/admin/level1-book/_blocks.tsx, like the first edition.
 *
 * Lessons 1–6 are recorded on video: their conversations must not change,
 * and their questions ask about "I / you / your" only. From Lesson 7 a
 * lesson may run over several pages (`pageBreak`) to make room for more
 * examples; its subjects and conversations stay as they are. The Starter
 * and the reviews live in data/level1-book-extra.ts.
 */

const lines = (s: string) => s.trim().split('\n').map(l => l.trim()).filter(Boolean)

const FAMILY_VOCAB: Pair[] = [
  ['Grandfather', 'الجد'], ['Grandmother', 'الجدة'], ['Grandparents', 'الجدّان'], ['Father', 'الأب'], ['Mother', 'الأم'],
  ['Parents', 'الوالدان'], ['Brother', 'الأخ'], ['Sister', 'الأخت'], ['Husband', 'الزوج'], ['Wife', 'الزوجة'],
  ['Son', 'الابن'], ['Daughter', 'البنت'], ['Children', 'الأبناء'], ['Grandson', 'الحفيد'], ['Granddaughter', 'الحفيدة'],
  ['Uncle', 'العم / الخال'], ['Aunt', 'العمة / الخالة'], ['Cousin', 'ابن(ة) العم أو الخال'], ['Nephew / Niece', 'ابن / بنت الأخ أو الأخت'],
]

const FAMILY: FamilyPeople = {
  grandpa: ['👴', 'Grandfather', 'Driss'], grandma: ['👵', 'Grandmother', 'Fatima'],
  aunt1: ['👩', 'Aunt', 'Laila'], uncle1: ['👨', 'Uncle', 'Karim'],
  father: ['👨‍🦱', 'Father', 'Mustapha'], mother: ['👩‍🦱', 'Mother', 'Naima'],
  uncle2: ['🧔', 'Uncle', 'Hassan'], aunt2: ['👩‍🦰', 'Aunt', 'Souad'],
  cousins1: [['👧', 'Cousin', 'Ghita'], ['👦', 'Cousin', 'Reda']], cousins2: [['👧', 'Cousin', 'Malak'], ['👦', 'Cousin', 'Taha']],
  left: [['👨', 'Brother', 'Anas'], ['👩', 'Sister-in-law', 'Houda']],
  me: [['🧑', 'Me', 'Yassine'], ['👩', 'My wife', 'Sara']],
  right: [['👩‍🦱', 'Sister', 'Kawtar'], ['🧔', 'Brother-in-law', 'Jamal']],
  kidsLeft: [['👦', 'Nephew', 'Adam'], ['👧', 'Niece', 'Lina']], kidsMe: [['👦', 'Son', 'Ilyas'], ['👧', 'Daughter', 'Rim']], kidsRight: [['👦', 'Nephew', 'Zakaria'], ['👧', 'Niece', 'Aya']],
  notes: [
    'Grandfather + Grandmother = Grandparents',
    'Father + Mother = Parents · Son + Daughter = Children',
    'كلمة Cousin واحدة للذكر والأنثى',
    'كلمة Uncle تعني العم والخال، و Aunt تعني العمة والخالة',
    'أهل الزوج(ة): mother-in-law و father-in-law',
  ],
}

export const LEVEL1_V2_LESSONS: Lesson[] = [
  /* ── 01 · Greetings and the alphabet ─────────────────────────────── */
  { n: 1, titleAr: 'التحية والتعارف + الحروف', blocks: [
    { t: 'note', text: 'Teacher : Hamza El Qasraoui' },
    { t: 'bullets', box: true, cols: 3, heading: 'CLASSROOM LANGUAGE', items: [
      'Listen.', 'Look.', 'Repeat, please.', 'Sit down, please.',
      'Well done!', 'Try again.', 'Any questions?', "Let's start.",
      "Sorry, I don't understand.", 'Can you say that again?', 'How do you say … in English?', 'Slowly, please.',
    ] },
    { t: 'bar', title: 'Hello & Goodbye - التحية والتوديع' },
    { t: 'cards', items: [
      ['👋', 'Hello / Hi', 'مرحبًا (السلام)'], ['🌅', 'Good morning', 'صباح الخير'], ['☀️', 'Good afternoon', 'مساء الخير (بعد الظهر)'], ['🌇', 'Good evening', 'مساء الخير'],
      ['🙂', 'How are you?', 'كيف حالك؟ (لاباس؟)'], ['👍', "I'm fine, thanks.", 'بخير، شكرًا'], ['🙋', "What's your name?", 'ما اسمك؟ (شنو سميتك؟)'], ['🤝', 'Nice to meet you.', 'تشرّفت بمعرفتك'],
      ['👋', 'Goodbye / Bye', 'مع السلامة'], ['⏳', 'See you later.', 'أراك لاحقًا'], ['📅', 'See you tomorrow.', 'أراك غدًا'], ['🌙', 'Good night.', 'تصبح على خير'],
    ] },
    { t: 'callout', text: 'نقول Good night فقط عند التوديع أو قبل النوم، ولا نحيّي بها في المساء (للتحية نقول Good evening).' },
    { t: 'alphabet' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', items: ['How do you spell your name?', "It's S-A-M-I-R."] }],
      [{ t: 'bullets', items: ['Vowels - الحروف المتحركة: A E I O U', 'Double letters: Y-A-S-S-I-N-E = double S'] }],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'At a café', cols: 2, lines: lines(`
      Samir: Hi! Good morning.
      Hind: Good morning! How are you?
      Samir: I'm fine, thanks. And you?
      Hind: I'm great. I'm Hind. What's your name?
      Samir: My name is Samir. Nice to meet you.
      Hind: Nice to meet you too.
      Samir: See you later, Hind!
      Hind: Bye, Samir!`) },
    { t: 'talk', title: 'At reception', cols: 2, lines: lines(`
      Receptionist: Good afternoon. What's your name, please?
      Walid: My name is Walid Tazi.
      Receptionist: How do you spell your first name?
      Walid: W-A-L-I-D.
      Receptionist: And your family name?
      Walid: T-A-Z-I.
      Receptionist: Thank you, Mr Tazi. Have a good day.
      Walid: Thank you. Goodbye!`) },
  ] },

  /* ── 02 · Numbers, age and phone numbers ─────────────────────────── */
  { n: 2, titleAr: 'الأرقام والعمر ورقم الهاتف', blocks: [
    { t: 'bar', title: 'Numbers from 1 to 900' },
    { t: 'numbers' },
    { t: 'bar', title: 'Age - العمر' },
    { t: 'scene', pic: 'age-ask', lines: [
      'Sara: How old are you? - كم عمرك؟', "Omar: I'm 27. - عمري 27 سنة.",
      'Sara: Are you 27? - هل عمرك 27 سنة؟', "Hind: No, I'm not. I'm 30. - لا، عمري 30 سنة.",
    ] },
    { t: 'callout', text: 'انتبه: نقول I am 25 years old أو I am 25 فقط. لا نقول I have 25 years ✗' },
    { t: 'bar', title: 'Phone numbers - أرقام الهاتف' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', items: ["What's your phone number?", "It's 0661 47 22 90.", 'Is your number 0700 36 88 14?', 'Yes, it is.'] }],
      [{ t: 'bullets', box: true, heading: 'Tips', size: 11, items: ['0 = "zero" or "oh"', '22 = "two two" / "double two"', '0661 - 47 - 22 - 90'] }],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'At the gym', art: '☎️', lines: lines(`
      Coach: Welcome to the gym! What's your name?
      Imane: Imane Berrada.
      Coach: How old are you, Imane?
      Imane: I'm 19.
      Coach: And what's your phone number?
      Imane: It's 0655 18 40 73.
      Coach: Sorry, 0655 18 …?
      Imane: 40 73.
      Coach: Thank you! Classes start on Monday.
      Imane: Great. See you on Monday!`) },
  ] },

  /* ── 03 · Countries, nationalities, jobs, marital status ─────────── */
  { n: 3, titleAr: 'الدول والجنسيات والمهن والحالة الاجتماعية', blocks: [
    { t: 'bar', title: 'Countries & Nationalities - الدول والجنسيات' },
    { t: 'flags', items: [
      { flag: 'ma', country: 'Morocco', nationality: 'Moroccan' },
      { flag: 'gb', country: 'the UK', nationality: 'British' },
      { flag: 'us', country: 'the USA', nationality: 'American' },
      { flag: 'fr', country: 'France', nationality: 'French' },
      { flag: 'es', country: 'Spain', nationality: 'Spanish' },
      { flag: 'de', country: 'Germany', nationality: 'German' },
      { flag: 'tr', country: 'Turkey', nationality: 'Turkish' },
      { flag: 'eg', country: 'Egypt', nationality: 'Egyptian' },
      { flag: 'cn', country: 'China', nationality: 'Chinese' },
      { flag: 'sa', country: 'Saudi Arabia', nationality: 'Saudi' },
      { flag: 'it', country: 'Italy', nationality: 'Italian' },
      { flag: 'tn', country: 'Tunisia', nationality: 'Tunisian' },
    ] },
    { t: 'callout', text: 'أسماء الدول والجنسيات تبدأ دائمًا بحرف كبير: Morocco – Moroccan' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'formula', over: ['من أين؟', '', '', ''], cols: [['Where'], ['are'], ['you'], ['from?']], note: 'Where are you from? — I\'m from Morocco.' }],
      [{ t: 'formula', over: ['ما', '', 'الجنسية'], cols: [['What is'], ['your'], ['nationality?']], note: 'What\'s your nationality? — I\'m Moroccan.' }],
    ] },
    { t: 'bar', title: 'Jobs - المهن' },
    { t: 'cards', items: [
      ['🧑‍⚕️', 'a doctor', 'طبيب(ة)'], ['🧑‍🏫', 'a teacher', 'أستاذ(ة)'], ['🧑‍🍳', 'a chef', 'طبّاخ(ة)'], ['👮', 'a police officer', 'شرطي(ة)'],
      ['🧑‍🔧', 'a mechanic', 'ميكانيكي'], ['💇', 'a hairdresser', 'حلّاق / مصفّفة شعر'], ['🧑‍💻', 'a programmer', 'مبرمج(ة)'], ['🧑‍🌾', 'a farmer', 'فلّاح(ة)'],
    ] },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [["What do you do?", "I'm a chef."], ["What's your job?", "I'm an engineer."]] }],
      [{ t: 'callout', text: 'نستعمل a قبل الحرف الساكن و an قبل الحرف المتحرك: a nurse – an engineer' }],
    ] },
    { t: 'bar', title: 'Marital status - الحالة الاجتماعية' },
    { t: 'shots', cols: 5, items: [
      ['status-single', 'single', 'أعزب / عزباء'], ['status-engaged', 'engaged', 'مخطوب(ة)'], ['status-married', 'married', 'متزوّج(ة)'],
      ['status-divorced', 'divorced', 'مطلّق(ة)'], ['status-widowed', 'widowed', 'أرمل(ة)'],
    ] },
    { t: 'qa', rows: [
      ['Are you single?', "Yes, I am. / No, I'm not. I'm married.", 'هل أنت أعزب؟', 'نعم. / لا، أنا متزوّج.'],
      ['Are you married?', "Yes, I am. / No, I'm not. I'm single.", 'هل أنت متزوّج؟', 'نعم. / لا، أنا أعزب.'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'At a language café', size: 14, aside: [
      { t: 'shots', cols: 1, items: [['cafe-talk', 'Ali and Daniel', 'علي ودانيال'], ['ali-garage', 'Ali is a mechanic.', 'علي ميكانيكي.']] },
    ], lines: lines(`
      Ali: Hi, I'm Ali. Where are you from?
      Daniel: Hi Ali! I'm from the UK. I'm British.
      Ali: Welcome! I'm Moroccan. What do you do, Daniel?
      Daniel: I'm a programmer. And you?
      Ali: I'm a mechanic. I have a small garage.
      Daniel: Cool! Are you married?
      Ali: Yes, I am. My wife is a teacher. And you?
      Daniel: I'm not married. I'm engaged.
      Ali: Congratulations! Is your fiancée British too?
      Daniel: No, she's Spanish. She's a doctor.
      Ali: Nice to meet you, Daniel.
      Daniel: Nice to meet you too!`) },
    { t: 'bullets', box: true, heading: 'Your turn! - دورك', items: ['Where are you from?', 'What do you do?', 'Are you married or single?', 'Is your best friend married?'] },
  ] },

  /* ── 04 · Review conversation (lessons 1–3) ──────────────────────── */
  { n: 4, titleAr: 'محادثة شاملة (الدروس 1–3)', blocks: [
    { t: 'talk', full: 'Full Conversation - First day at the English course', art: 'english-class', size: 13, lines: lines(`
      Karima: Hi! Is this the English class?
      Bilal: Yes, it is. Good morning! I'm Bilal.
      Karima: Good morning, Bilal. I'm Karima. Nice to meet you.
      Bilal: Nice to meet you too. How are you today?
      Karima: I'm fine, thanks. A little nervous!
      Bilal: Me too! How do you spell your name?
      Karima: K-A-R-I-M-A. And yours?
      Bilal: B-I-L-A-L.
      Karima: Where are you from, Bilal?
      Bilal: I'm from Meknes, but I live in Rabat. And you?
      Karima: I'm from Oujda.
      Bilal: How old are you?
      Karima: I'm 23. And you?
      Bilal: I'm 27.
      Karima: What do you do?
      Bilal: I'm a hairdresser. And you?
      Karima: I'm a student. I study medicine.
      Bilal: Great! Are you married?
      Karima: No, I'm single. And you?
      Bilal: I'm married. My wife is a nurse.
      Karima: What's your phone number? For the homework.
      Bilal: Sure. It's 0612 90 33 47.
      Karima: Thanks. My number is 0700 41 25 86.
      Bilal: Oh, look, the teacher is here!
      Karima: Let's sit down. See you after class!`) },
    { t: 'bullets', box: true, cols: 2, heading: 'Your turn! - دورك: أجب عن نفسك', items: [
      "What's your name? How do you spell it?", 'Where are you from?', 'How old are you?',
      'What do you do?', 'Are you married?', "What's your phone number?",
    ] },
  ] },

  /* ── 05 · Family and describing people ───────────────────────────── */
  { n: 5, titleAr: 'العائلة ووصف الأشخاص', blocks: [
    { t: 'family', vocab: FAMILY_VOCAB, people: FAMILY },
    { t: 'bar', title: 'Who is he to you? - من يكون بالنسبة لك؟' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'formula', over: ['من', 'يكون', '', 'بالنسبة لـ', ''], cols: [['Who'], ['is'], ['Ilyas'], ['to'], ['Sara?']], note: 'السؤال' }],
      [{ t: 'formula', over: ['', '', 'ابن سارة'], cols: [['Ilyas'], ['is'], ["Sara's son."]], note: 'الجواب: الاسم + s\' + العلاقة' }],
    ] },
    { t: 'shots', cols: 3, items: [
      ['face-grandfather', "Driss is Yassine's grandfather.", 'إدريس هو جدّ ياسين.'],
      ['face-girl', "Lina is Kawtar's niece.", 'لينا ابنة أخت / أخ كوثر.'],
      ['face-young-man', "Reda is Ghita's brother.", 'رضا هو أخو غيتة.'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'Describing people - وصف الأشخاص' },
    { t: 'sub', text: 'Appearance - المظهر' },
    { t: 'shots', cols: 6, items: [
      ['ap-tall', 'tall', 'طويل'], ['ap-young', 'young', 'شاب'], ['ap-slim', 'slim', 'نحيف'], ['ap-long-hair', 'long hair', 'شعر طويل'], ['ap-curly', 'curly', 'مجعّد'], ['ap-strong', 'strong', 'قوي'],
      ['ap-short', 'short', 'قصير'], ['ap-old', 'old', 'كبير في السن'], ['ap-big', 'big', 'ضخم'], ['ap-short-hair', 'short hair', 'شعر قصير'], ['ap-straight', 'straight', 'أملس'], ['ap-weak', 'weak', 'ضعيف'],
    ] },
    { t: 'sub', text: 'Personality - الشخصية' },
    { t: 'shots', cols: 6, items: [
      ['ap-friendly', 'friendly', 'لطيف'], ['funny', 'funny', 'مضحك'], ['ap-hard-working', 'hard-working', 'مجتهد'], ['ap-shy', 'shy', 'خجول'], ['ap-generous', 'generous', 'كريم'], ['ap-calm', 'calm', 'هادئ'],
      ['ap-unfriendly', 'unfriendly', 'غير ودود'], ['ap-serious', 'serious', 'جادّ'], ['ap-lazy', 'lazy', 'كسول'], ['ap-outgoing', 'outgoing', 'اجتماعي'], ['ap-mean', 'mean', 'بخيل'], ['ap-nervous', 'nervous', 'عصبي'],
    ] },
    { t: 'sub', text: 'Examples - أمثلة' },
    { t: 'shots', cols: 4, items: [
      ['ap-old', 'My grandfather is old but very strong.', 'جدّي كبير في السن لكنه قوي جدًا.'], ['ap-curly', 'My sister has long curly hair.', 'أختي شعرها طويل ومجعّد.'],
      ['ap-tall', 'My uncle is tall and funny.', 'عمّي طويل ومضحك.'], ['ap-outgoing', 'My cousins are friendly and outgoing.', 'أبناء عمّي لطفاء واجتماعيون.'],
    ] },
    { t: 'callout', text: 'تجنّب الكلمات الجارحة مثل ugly / stupid / fat' },
  ] },

  /* ── 06 · Introductions and Wh-questions ─────────────────────────── */
  { n: 6, titleAr: 'التقديم وأسئلة Wh', blocks: [
    { t: 'banner', title: 'Introductions & Wh-Questions', icons: ['🙋', '❓'] },
    { t: 'text', label: 'Introduce yourself - قدّم نفسك', body: "Hi! My name is Nadia. I'm 31 years old. I'm from Safi, but I live in Marrakech. I'm a pharmacist. I work in a small pharmacy near my house. I'm married and I have one daughter. Her name is Lina. I love cooking and walking by the sea." },
    { t: 'text', label: 'Introduce someone - قدّم شخصًا آخر', body: "This is my brother, Hamid. He is 26 years old. He lives in Casablanca. He is a mechanic. He works in a big garage. He isn't married; he's single. He likes football and video games. He is funny and very kind." },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'Wh- words - كلمات الاستفهام' },
    { t: 'chips', items: [['WHAT', 'ماذا؟ (أشنو؟)'], ['WHERE', 'أين؟ (فين؟)'], ['WHEN', 'متى؟ (إمتى؟)'], ['WHO', 'من؟ (شكون؟)'], ['WHY', 'لماذا؟ (علاش؟)'], ['HOW', 'كيف؟ (كيفاش؟)'], ['HOW OLD', 'كم عمر…؟']] },
    { t: 'boxes', cols: 3, items: [
      { title: 'WHAT', lines: ["What's your favourite colour?", 'What do you do?', 'What time is it?'] },
      { title: 'WHERE', lines: ['Where do you work?', 'Where is the station?', 'Where are my keys?'] },
      { title: 'WHEN', lines: ['When is your birthday?', 'When do you go to the gym?', 'When does the film start?'] },
      { title: 'WHO', lines: ['Who is your best friend?', 'Who is your teacher?', 'Who do you live with?'] },
      { title: 'WHY', lines: ['Why are you tired?', 'Why do you study English?', 'Why are you late?'] },
      { title: 'HOW', lines: ['How are you?', 'How do you go to work?', 'How old are you?'] },
    ] },
    { t: 'callout', text: 'ترتيب السؤال: كلمة الاستفهام + do / does + الفاعل + الفعل ← Where do you live?' },
    { t: 'talk', title: 'A new neighbour', cols: 2, size: 11.5, lines: lines(`
      Rachid: Hello! Are you the new neighbour?
      Sofia: Yes, I am. I'm Sofia. Nice to meet you.
      Rachid: I'm Rachid. Welcome! Where are you from?
      Sofia: I'm from Larache.
      Rachid: Why are you in Fez?
      Sofia: For work. I'm a nurse at the hospital.
      Rachid: Great! When do you start?
      Sofia: Next Monday.
      Rachid: Who do you live with?
      Sofia: With my sister. She's a student.
      Rachid: How do you go to the hospital?
      Sofia: By taxi. It's not far.
      Rachid: What do you do on the weekend?
      Sofia: I read and I go to the gym.
      Rachid: How old is your sister?
      Sofia: She's 20.
      Rachid: Welcome again! My door is always open.
      Sofia: Thank you, Rachid!`) },
  ] },

  /* ── 07 · Reading ────────────────────────────────────────────────── */
  { n: 7, titleAr: 'تعلّم القراءة: I – He – She', blocks: [
    { t: 'bar', title: 'Reading - القراءة' },
    { t: 'text', label: 'Subject I - أنا', size: 13.5, body: "My name is Anas. I am 35 years old and I live in Kenitra. I am a bus driver. I get up at 5:30 every morning. I wash my face, have a quick breakfast and drink a glass of milk. I start work at 6:30. I drive the number 12 bus from the city centre to the university. I have lunch at 1:00 with my colleagues. I finish work at 3:00 and I go home. In the afternoon, I play with my children and help them with their homework. In the evening, I watch the news with my wife. I go to bed at 10:00." },
    { t: 'bar', title: 'I → He / She - من "أنا" إلى "هو / هي"' },
    { t: 'grid', rows: [
      { dark: true, cells: ['I', 'He / She', 'المعنى'], size: 12 },
      { cells: ['I get up.', 'He gets up.', 'ينهض'], size: 12 },
      { cells: ['I work.', 'She works.', 'يعمل'], size: 12 },
      { cells: ['I live in Kenitra.', 'He lives in Kenitra.', 'يسكن'], size: 12 },
      { cells: ['I drink milk.', 'She drinks milk.', 'يشرب'], size: 12 },
      { cells: ['I watch TV.', 'He watches TV.', 'يشاهد'], size: 12 },
      { cells: ['I wash my face.', 'She washes her face.', 'يغسل'], size: 12 },
      { cells: ['I go home.', 'He goes home.', 'يذهب'], size: 12 },
      { cells: ['I study English.', 'She studies English.', 'يدرس'], size: 12 },
      { cells: ['I have lunch.', 'He has lunch.', 'يتناول'], size: 12 },
    ] },
    { t: 'bullets', box: true, heading: 'Spelling - طريقة الكتابة', size: 12, items: [
      'Most verbs + s: work → works, live → lives',
      '-sh, -ch, -s, -x, -o + es: wash → washes, watch → watches, go → goes',
      'Consonant + y → ies: study → studies, fly → flies',
      'have → has (شاذ)',
    ] },
    { t: 'pageBreak' },
    { t: 'text', label: 'Subject He - هو', size: 13.5, body: "His name is Anas. He is 35 years old and he lives in Kenitra. He is a bus driver. He gets up at 5:30 every morning. He washes his face, has a quick breakfast and drinks a glass of milk. He starts work at 6:30. He drives the number 12 bus from the city centre to the university. He has lunch at 1:00 with his colleagues. He finishes work at 3:00 and he goes home. In the afternoon, he plays with his children and helps them with their homework. In the evening, he watches the news with his wife. He goes to bed at 10:00." },
    { t: 'text', label: 'Subject She - هي', size: 13.5, body: "Her name is Salma. She is 24 years old and she lives in Agadir. She is a receptionist at a big hotel. She gets up at 7:00. She takes a shower, gets dressed and has breakfast with her mother. She goes to work by tram. She starts work at 9:00. She answers the phone, speaks to the guests and gives them their keys. She has lunch at the hotel. She finishes work at 5:30. After work, she goes to the beach with her friends or reads a book at home. She goes to bed at 11:00." },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', box: true, heading: 'Notice - لاحظ', size: 12, items: ['I get up → he gets up', 'I watch → she watches', 'I have → he has', 'I go → she goes', 'مع he / she / it نضيف s أو es للفعل'] }],
      [{ t: 'bullets', box: true, heading: 'Questions - أسئلة', size: 12, items: ['What time does Anas get up?', 'What does Anas drive?', 'What does Salma do?', 'How does Salma go to work?', 'What does Salma do after work?'] }],
    ] },
  ] },

  /* ── 08 · The classroom ──────────────────────────────────────────── */
  { n: 8, titleAr: 'مفردات القسم + عبارات مهمة', blocks: [
    { t: 'banner', title: 'In the Classroom - في القسم', icons: ['🎒', '📚'] },
    { t: 'cards', items: [
      ['🧑‍🏫', 'teacher', 'أستاذ(ة)'], ['🧑‍🎓', 'student', 'تلميذ / طالب'], ['🎒', 'school bag', 'محفظة'], ['📓', 'notebook', 'دفتر'],
      ['📕', 'book', 'كتاب'], ['🖊️', 'pen', 'قلم'], ['✏️', 'pencil', 'قلم رصاص'], ['🧽', 'eraser', 'ممحاة (گومة)'],
      ['📏', 'ruler', 'مسطرة'], ['🖍️', 'pencil case', 'مقلمة (تروس)'], ['🧮', 'calculator', 'آلة حاسبة'], ['🟩', 'board', 'سبورة'],
      ['🪑', 'chair', 'كرسي'], ['📝', 'homework', 'واجب منزلي'], ['📖', 'dictionary', 'قاموس'], ['💯', 'exam', 'امتحان'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: "a / an + classroom words" },
    { t: 'shots', cols: 3, items: [
      ['pen', "It's a pen.", 'إنه قلم.'], ['notebook', "It's a notebook.", 'إنه دفتر.'], ['ruler', "It's a ruler.", 'إنها مسطرة.'],
      ['eraser', "It's an eraser.", 'إنها ممحاة.'], ['exam', "It's an exam.", 'إنه امتحان.'], ['english-book', "It's an English book.", 'إنه كتاب إنجليزي.'],
    ] },
    { t: 'bar', title: 'One → two - المفرد والجمع' },
    { t: 'shots', cols: 5, items: [
      ['book', 'a book', 'كتاب'], ['chair', 'a chair', 'كرسي'], ['pencil-case', 'a pencil case', 'مقلمة'], ['dictionary', 'a dictionary', 'قاموس'], ['student', 'a student', 'تلميذ'],
      ['two-books', 'two books', 'كتابان'], ['three-chairs', 'three chairs', 'ثلاثة كراسي'], ['two-pencil-cases', 'two pencil cases', 'مقلمتان'], ['two-dictionaries', 'two dictionaries', 'قاموسان'], ['many-students', 'many students', 'تلاميذ كثيرون'],
    ] },
    { t: 'bar', title: 'Questions - أسئلة' },
    { t: 'qa', rows: [
      ["What's this?", "It's a ruler.", 'ما هذا؟', 'إنها مسطرة.'],
      ['Is this your pen?', "Yes, it is. / No, it isn't.", 'هل هذا قلمك؟', 'نعم. / لا.'],
      ['Do you have a calculator?', "Yes, I do. / No, I don't.", 'هل عندك آلة حاسبة؟', 'نعم. / لا.'],
      ["What's in your school bag?", 'My books, my notebook and my pencil case.', 'ماذا في محفظتك؟', 'كتبي ودفتري ومقلمتي.'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'Useful phrases - عبارات مفيدة' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [
        { t: 'sub', text: 'التلميذ يقول' },
        { t: 'bullets', box: true, size: 11.5, items: [
          'Can you repeat that, please? - هل يمكنك أن تعيد؟',
          'How do you spell "ruler"? - كيف تتهجّى ruler؟',
          'What does "calculator" mean? - ماذا تعني calculator؟',
          'Can I borrow your pen? - هل أستعير قلمك؟',
          "Sorry, I'm late. - آسف على التأخّر.",
          "I don't understand. - لم أفهم (ما فهمتش).",
        ] },
      ],
      [
        { t: 'sub', text: 'الأستاذ يقول' },
        { t: 'bullets', box: true, size: 11.5, items: [
          'Open / Close your books. - افتحوا / أغلقوا كتبكم.',
          'Look at the board. - انظروا إلى السبورة.',
          'Write the date. - اكتبوا التاريخ.',
          'Work in pairs. - اشتغلوا ثنائيًا.',
          'Listen and repeat. - استمعوا وكرّروا.',
          'Be quiet, please. - اهدؤوا من فضلكم.',
        ] },
      ],
    ] },
    { t: 'talk', title: 'A Tuesday lesson', cols: 2, size: 11.5, lines: lines(`
      Teacher: Good morning, everyone. Please sit down.
      Students: Good morning, teacher.
      Teacher: Today is Tuesday. Write the date, please.
      Nour: Teacher, how do you spell "Tuesday"?
      Teacher: T-U-E-S-D-A-Y.
      Nour: Thank you.
      Teacher: Now, look at the board. What's this?
      Ziad: It's a ruler.
      Teacher: Very good! And this?
      Ziad: Sorry, I don't know.
      Teacher: It's a calculator.
      Ziad: Can you repeat that, please?
      Teacher: Calculator. Listen and repeat.
      Students: Calculator.
      Nour: Can I borrow your eraser, Ziad?
      Ziad: Sure, here you are.
      Teacher: OK. Now work in pairs, please.
      Students: Yes, teacher!`) },
  ] },

  /* ── 09 · Verbs and pronouns = simple sentences ──────────────────── */
  { n: 9, titleAr: 'الضمائر والأفعال = جمل بسيطة', blocks: [
    { t: 'banner', title: 'Pronouns + Verbs = Simple Sentences' },
    { t: 'bar', title: 'Who is it? - من هو الفاعل؟' },
    { t: 'shots', cols: 4, items: [
      ['pr-i', 'I', 'أنا — المتكلم'], ['pr-you', 'you', 'أنتَ / أنتِ — شخص واحد'], ['pr-he', 'he', 'هو — رجل أو ولد'], ['pr-she', 'she', 'هي — امرأة أو بنت'],
      ['pr-it', 'it', 'لغير العاقل — شيء أو حيوان'], ['pr-we', 'we', 'نحن — أنا ومعي غيري'], ['pr-you-all', 'you', 'أنتم — عدة أشخاص'], ['pr-they', 'they', 'هم / هنّ — عدة أشخاص'],
    ] },
    // One table, a pronoun per row: eight columns in half a page cut "they" and "have".
    { t: 'grid', boxed: true, title: 'Subject pronouns + verbs - الضمائر والأفعال', rows: [
      { dark: true, cells: ['pronoun', 'الضمير', 'to be', 'to have', 'to go', 'to do'] },
      ...([
        ['I', 'أنا', 'am', 'have', 'go', 'do'], ['you', 'أنتَ / أنتِ', 'are', 'have', 'go', 'do'],
        ['he', 'هو', 'is', 'has', 'goes', 'does'], ['she', 'هي', 'is', 'has', 'goes', 'does'],
        ['it', 'لغير العاقل', 'is', 'has', 'goes', 'does'], ['we', 'نحن', 'are', 'have', 'go', 'do'],
        ['you', 'أنتم', 'are', 'have', 'go', 'do'], ['they', 'هم', 'are', 'have', 'go', 'do'],
      ].map(cells => ({ cells, size: 12 }))),
    ] },
    { t: 'callout', text: 'مع he / she / it نضيف s للفعل: I live → she lives' },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'to be · to have · to go · to do' },
    { t: 'shots', cols: 4, items: [
      ['student', 'I am a student.', 'أنا طالب.'], ['friends', 'You are my friend.', 'أنت صديقي.'], ['doctor-f', 'She is a doctor.', 'هي طبيبة.'], ['flag', 'We are Moroccan.', 'نحن مغاربة.'],
      ['car', 'I have a car.', 'عندي سيارة.'], ['houses', 'You have a nice house.', 'عندك منزل جميل.'], ['two-brothers', 'He has two brothers.', 'عنده أخوان.'], ['dog', 'They have a dog.', 'عندهم كلب.'],
      ['bus', 'I go to work by bus.', 'أذهب إلى العمل بالحافلة.'], ['school', 'You go to school.', 'تذهب إلى المدرسة.'], ['gym', 'She goes to the gym.', 'هي تذهب إلى النادي.'], ['go-to-the-beach', 'We go to the beach.', 'نذهب إلى الشاطئ.'],
      ['do-homework', 'I do my homework.', 'أنجز واجبي.'], ['running', 'You do sport.', 'تمارس الرياضة.'], ['shop', 'He does the shopping.', 'هو يتسوّق.'], ['yoga', 'They do yoga.', 'هم يمارسون اليوغا.'],
    ] },
    { t: 'pageBreak' },
    { t: 'grid', boxed: true, title: 'Small words - كلمات صغيرة', rows: [
      { dark: true, cells: ['and', 'but', 'or', 'because', 'if', 'in'], size: 13 }, { cells: ['و', 'لكن', 'أو', 'لأن', 'إذا', 'في'], size: 12 },
      { dark: true, cells: ['with', 'without', 'to', 'before', 'after', 'between'], size: 13 }, { cells: ['مع', 'بدون', 'إلى', 'قبل', 'بعد', 'بين'], size: 12 },
      { dark: true, cells: ['at', 'on', 'for', 'from', 'by', 'about'], size: 13 }, { cells: ['عند / في', 'على / في', 'لـ / من أجل', 'من', 'بواسطة / عند', 'حول / عن'], size: 12 },
    ] },
    { t: 'sub', text: 'to has four jobs - to لها أربع وظائف' },
    { t: 'shots', cols: 4, items: [
      ['school', 'I go to school.', 'إلى: الاتجاه'], ['give-to', 'Give the book to her.', 'لـ: لمن؟'],
      ['english-class', 'I want to learn English.', 'to + فعل: أريد أن…'], ['nine-to-five', 'I work from 9 to 5.', 'من… إلى…'],
    ] },
    { t: 'shots', cols: 4, items: [
      ['live-with-family', 'I live in Rabat with my family.', 'أعيش في الرباط مع عائلتي.'], ['cat-and-dog', 'She has a cat and a dog.', 'لديها قطة وكلب.'],
      ['beach', 'We go to the beach on Sunday.', 'نذهب إلى الشاطئ يوم الأحد.'], ['tired', 'He is tired because he works a lot.', 'هو متعب لأنه يعمل كثيرًا.'],
      ['do-homework', 'They do their homework before dinner.', 'يُنجزون واجباتهم قبل العشاء.'], ['tea-no-sugar', 'I drink tea without sugar.', 'أشرب الشاي بدون سكر.'],
      ['tea-or-coffee', 'Do you want tea or coffee?', 'هل تريد شايًا أم قهوة؟'], ['happy-but-tired', "I'm happy, but I'm tired.", 'أنا سعيد، لكنني متعب.'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'A video call', cols: 2, size: 11, lines: lines(`
      Yasmine: Hi Mum! How are you?
      Mum: I'm fine, my love. And you?
      Yasmine: I'm good. I have a new friend. Her name is Julie.
      Mum: That's nice! Where is she from?
      Yasmine: She's French. She lives next to me.
      Mum: Does she study with you?
      Yasmine: Yes, we go to university together every day.
      Mum: Good. Do you have food at home?
      Yasmine: Yes, I do. I cook every evening.
      Mum: What do you cook?
      Yasmine: Pasta, rice and sometimes tagine!
      Mum: Ha ha! Your father and your brother say hello.
      Yasmine: Hello to them! What does Adam do now?
      Mum: He goes to school in the morning and plays football in the afternoon.
      Yasmine: Great. I miss you, Mum!
      Mum: We miss you too. Bye, my love!`) },
  ] },

  /* ── 10 · The house and prepositions ─────────────────────────────── */
  { n: 10, titleAr: 'البيت والأثاث + حروف الجر', blocks: [
    { t: 'banner', title: 'My House - بيتي', icons: ['🏠', '🛋️'] },
    { t: 'grid', rows: [
      { dark: true, cells: ['living room', 'bedroom', 'kitchen', 'bathroom', 'garden', 'balcony'] },
      { cells: ['الصالون', 'غرفة النوم', 'المطبخ', 'الحمّام', 'الحديقة', 'الشرفة'] },
    ] },
    { t: 'cards', items: [
      ['🛋️', 'sofa', 'أريكة (فوطوي)'], ['🛏️', 'bed', 'سرير'], ['🪑', 'chair', 'كرسي'], ['🍽️', 'table', 'طاولة'],
      ['🚪', 'door', 'باب'], ['🪟', 'window', 'نافذة (شرجم)'], ['💡', 'lamp', 'مصباح'], ['🪞', 'mirror', 'مرآة'],
      ['🗄️', 'wardrobe', 'خزانة ملابس'], ['🧊', 'fridge', 'ثلاجة'], ['🔥', 'cooker', 'موقد (كوزينيير)'], ['📺', 'TV', 'تلفاز'],
      ['🧺', 'washing machine', 'آلة الغسيل'], ['🛁', 'bath', 'حوض الاستحمام'], ['🖼️', 'picture', 'لوحة / صورة'], ['🪴', 'plant', 'نبتة'],
    ] },
    { t: 'bar', title: 'My house - بيتي' },
    { t: 'shots', cols: 6, items: [
      ['bed', 'My bedroom is small but nice.', 'غرفة نومي صغيرة لكنها جميلة.'], ['sofa', 'The sofa is in the living room.', 'الأريكة في الصالون.'], ['fridge', 'The fridge is in the kitchen.', 'الثلاجة في المطبخ.'],
      ['plant', 'I have a plant in my bedroom.', 'عندي نبتة في غرفة نومي.'], ['tv', 'I watch TV in the living room.', 'أشاهد التلفاز في الصالون.'], ['lamp', 'My lamp is next to my bed.', 'مصباحي بجانب سريري.'],
    ] },
    { t: 'qa', rows: [
      ['Where is your bed?', "It's in my bedroom.", 'أين سريرك؟', 'إنه في غرفة نومي.'],
      ['What colour is your sofa?', "It's blue.", 'ما لون أريكتك؟', 'إنها زرقاء.'],
      ['Is your kitchen big?', "No, it isn't. It's small.", 'هل مطبخك كبير؟', 'لا، إنه صغير.'],
      ['Do you have a balcony?', 'Yes, I do.', 'هل عندك شرفة؟', 'نعم.'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Prepositions - حروف الجر' },
    { t: 'preps', items: [['on', 'on', 'على'], ['under', 'under', 'تحت'], ['next', 'next to', 'بجانب'], ['front', 'in front of', 'أمام'], ['behind', 'behind', 'خلف (وراء)'], ['between', 'between', 'بين']] },
    { t: 'qa', rows: [
      ['Where is the cat?', "It's under the table."],
      ['Where are my keys?', "They're on the sofa."],
      ['Where is the lamp?', "It's next to the bed."],
      ['Where is the TV?', "It's in front of the sofa."],
      ['Where is the plant?', "It's between the window and the door."],
    ] },
    { t: 'bullets', box: true, heading: 'More examples - أمثلة أخرى', cols: 2, size: 12.5, items: [
      'My phone is on the table. - هاتفي فوق الطاولة.', 'My shoes are under the bed. - حذائي تحت السرير.',
      'My lamp is next to my bed. - مصباحي بجانب سريري.', 'My car is in front of the house. - سيارتي أمام البيت.',
      'The garden is behind my house. - الحديقة خلف بيتي.', 'My bag is between the chair and the door. - حقيبتي بين الكرسي والباب.',
    ] },
    { t: 'talk', title: 'Where are my keys?', art: '🔑', size: 12, lines: lines(`
      Rayan: Mum, where are my keys?
      Mum: Are they on the table?
      Rayan: No, they aren't.
      Mum: Look under the sofa.
      Rayan: No… Oh! Here they are, next to the TV!
      Mum: And your phone?
      Rayan: It's in my bag. Thanks, Mum!`) },
  ] },

  /* ── 11 · My day and the time ────────────────────────────────────── */
  { n: 11, titleAr: 'يومي + كيف نقول الساعة', blocks: [
    { t: 'banner', title: 'My Day - يومي', icons: ['⏰', '🌙'] },
    { t: 'cards', items: [
      ['⏰', 'wake up', 'أستيقظ'], ['🛏️', 'get up', 'أنهض'], ['🚿', 'take a shower', 'أستحمّ (ندوّش)'], ['🪥', 'brush my teeth', 'أنظّف أسناني'],
      ['👕', 'get dressed', 'أرتدي ملابسي'], ['🍳', 'have breakfast', 'أتناول الفطور'], ['💼', 'go to work', 'أذهب إلى العمل'], ['🏁', 'start work', 'أبدأ العمل'],
      ['🥗', 'have lunch', 'أتناول الغداء'], ['✅', 'finish work', 'أُنهي العمل'], ['🏠', 'go home', 'أعود إلى البيت'], ['🍲', 'cook dinner', 'أطبخ العشاء'],
      ['📝', 'do homework', 'أُنجز الواجبات'], ['📺', 'watch TV', 'أشاهد التلفاز'], ['📖', 'read a book', 'أقرأ كتابًا'], ['😴', 'go to bed', 'أذهب إلى السرير'],
    ] },
    { t: 'bar', title: 'My day - يومي' },
    { t: 'shots', cols: 6, items: [
      ['wake-up', 'I wake up at 6:30.', 'أستيقظ على 6:30.'], ['take-a-shower', 'I take a shower and brush my teeth.', 'أستحم وأنظّف أسناني.'], ['have-breakfast', 'I have breakfast at 7:00.', 'أتناول الفطور على 7.'],
      ['go-to-work', 'I go to work at 7:45.', 'أذهب إلى العمل على 7:45.'], ['have-lunch', 'I have lunch at 1:00.', 'أتناول الغداء على 1.'], ['go-to-bed', 'I go to bed at 11:00.', 'أنام على الساعة 11.'],
    ] },
    { t: 'qa', rows: [
      ['What time do you get up?', 'I get up at seven.', 'في أي ساعة تنهض؟', 'أنهض على السابعة.'],
      ['When do you have lunch?', "At one o'clock.", 'متى تتناول الغداء؟', 'على الواحدة.'],
      ['What do you do in the evening?', 'I watch TV and read a book.', 'ماذا تفعل في المساء؟', 'أشاهد التلفاز وأقرأ كتابًا.'],
      ['What time do you go to bed?', 'At eleven.', 'في أي ساعة تنام؟', 'على الحادية عشرة.'],
    ] },
    { t: 'callout', text: 'نقول at + الساعة: at seven, at 6:30 — على الساعة السابعة.' },
    { t: 'pageBreak' },
    { t: 'bar', title: "What time is it? - كم الساعة؟" },
    { t: 'clockGuide' },
    { t: 'bar', title: 'AM / PM - صباحًا ومساءً' },
    { t: 'ampm' },
    { t: 'callout', text: 'بالدارجة: 4:15 = "الرابعة وربع" · 4:30 = "الرابعة ونص" · 4:45 = "الخامسة إلا ربع" · 4:55 = "الخامسة إلا خمسة". past = و · to = إلا.' },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'More times - أوقات أخرى' },
    { t: 'clocks', times: ['7:00', '7:15', '7:30', '7:45', '12:00', '3:20', '6:40', '10:05'] },
    { t: 'grid', rows: [
      { dark: true, cells: ["It's seven o'clock.", "It's quarter past seven.", "It's half past seven.", "It's quarter to eight."], size: 11 },
      { cells: ['السابعة تمامًا', 'السابعة والربع', 'السابعة والنصف', 'الثامنة إلا ربعًا'], size: 11 },
    ] },
    { t: 'grid', rows: [
      { dark: true, cells: ["It's ten past nine.", "It's twenty past four.", "It's twenty to six.", "It's five to twelve."], size: 11 },
      { cells: ['9:10', '4:20', '5:40', '11:55'], size: 11 },
      { cells: ['التاسعة وعشر دقائق', 'الرابعة والثلث', 'السادسة إلا ثلثًا', 'الثانية عشرة إلا خمس دقائق'], size: 11 },
    ] },
    { t: 'talk', title: 'A nurse’s day', cols: 2, size: 11.5, lines: lines(`
      Host: Hello, Khadija. What time do you get up?
      Khadija: I get up at five o'clock.
      Host: Five o'clock? That's early!
      Khadija: Yes. I'm a nurse, and I start work at seven.
      Host: What do you do before work?
      Khadija: I take a shower, have breakfast and get dressed.
      Host: How do you go to the hospital?
      Khadija: I go by bus. It takes 30 minutes.
      Host: When do you have lunch?
      Khadija: At half past twelve, with my colleagues.
      Host: What time do you finish work?
      Khadija: At three o'clock.
      Host: And after work?
      Khadija: I go home, cook dinner and help my children.
      Host: What time do you go to bed?
      Khadija: At half past ten. I'm always tired!
      Host: Thank you, Khadija!
      Khadija: You're welcome.`) },
  ] },

  /* ── 12 · The week and how often ─────────────────────────────────── */
  { n: 12, titleAr: 'أيام الأسبوع + كم مرة؟', blocks: [
    { t: 'banner', title: 'The days of the week - أيام الأسبوع' },
    { t: 'week' },
    { t: 'bar', title: 'Adverbs of frequency - ظروف التكرار' },
    { t: 'frequency' },
    { t: 'shots', cols: 3, items: [
      ['mint-tea', 'I always drink mint tea in the morning.', 'أشرب دائمًا الشاي في الصباح.'], ['go-to-bed', 'I usually go to bed at 11:00.', 'عادةً أنام على الساعة 11.'],
      ['hug', 'I often visit my family on Sunday.', 'غالبًا أزور عائلتي يوم الأحد.'], ['fish', 'I sometimes eat fish.', 'أحيانًا آكل السمك.'],
      ['tv', 'I rarely watch TV.', 'نادرًا ما أشاهد التلفاز.'], ['coffee', 'I never drink coffee at night.', 'لا أشرب القهوة ليلًا أبدًا.'],
    ] },
    { t: 'pageBreak' },
    { t: 'order', rows: [
      { title: 'Before the verb', titleAr: 'الظرف يأتي قبل الفعل', parts: [[['I', 's'], ['always', 'a'], ['drink tea.', 'v']], [['She', 's'], ['never', 'a'], ['works on Sunday.', 'v']]] },
      { title: 'After to be (am / is / are)', titleAr: 'ولكن بعد to be', parts: [[['He is', 's'], ['often', 'a'], ['late.', 'v']], [['They are', 's'], ['always', 'a'], ['happy.', 'v']]] },
    ] },
    { t: 'sub', text: 'How often…? - كم مرة؟' },
    { t: 'chips', items: [['once a week', 'مرة في الأسبوع'], ['twice a week', 'مرتين في الأسبوع'], ['every day', 'كل يوم'], ['on Mondays', 'أيام الإثنين']] },
    { t: 'callout', text: 'أيام الأسبوع تبدأ دائمًا بحرف كبير: Monday' },
    { t: 'shots', cols: 4, items: [
      ['gym', 'I go to the gym twice a week.', 'أذهب إلى القاعة مرتين في الأسبوع.'], ['english-class', 'I study English every day.', 'أدرس الإنجليزية كل يوم.'],
      ['cinema', 'I go to the cinema once a month.', 'أذهب إلى السينما مرة في الشهر.'], ['calendar', 'I work on Mondays.', 'أعمل أيام الإثنين.'],
    ] },
    { t: 'qa', rows: [
      ['How often do you go to the gym?', 'Twice a week.', 'كم مرة تذهب إلى قاعة الرياضة؟', 'مرتين في الأسبوع.'],
      ['How often do you study English?', 'Every day.', 'كم مرة تدرس الإنجليزية؟', 'كل يوم.'],
      ['Do you work on Sunday?', "No, I never work on Sunday.", 'هل تعمل يوم الأحد؟', 'لا، لا أعمل يوم الأحد أبدًا.'],
      ['Are you often late?', "No, I'm never late!", 'هل تتأخر غالبًا؟', 'لا، لا أتأخر أبدًا!'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'Making plans', size: 12, aside: [{ t: 'art', icon: '📅', size: 90 }, { t: 'sticky', text: 'نتائج سريعة = ممارسة يومية' }], lines: lines(`
      Salim: What do you do on Friday afternoon?
      Asmae: I usually go to the hammam with my sister.
      Salim: Do you work on Saturday?
      Asmae: Yes, but only in the morning.
      Salim: How often do you go to the cinema?
      Asmae: Rarely. Maybe once a month.
      Salim: I often go on Sunday evening. Do you want to come?
      Asmae: Sorry, on Sunday I always visit my grandmother.
      Salim: OK. What about Thursday?
      Asmae: Thursday is good! I'm never busy on Thursday.
      Salim: Great. See you on Thursday at seven.
      Asmae: Perfect. Thanks, Salim!`) },
  ] },

  /* ── 13 · Food ───────────────────────────────────────────────────── */
  { n: 13, titleAr: 'الطعام: ماذا تحب؟', blocks: [
    { t: 'banner', title: 'Food - الطعام', icons: ['🍽️', '😋'] },
    { t: 'cards', items: [
      ['🍞', 'bread', 'خبز'], ['🧀', 'cheese', 'جبن (فرماج)'], ['🥚', 'eggs', 'بيض'], ['🍗', 'chicken', 'دجاج'],
      ['🐟', 'fish', 'سمك (حوت)'], ['🥩', 'meat', 'لحم'], ['🍚', 'rice', 'أرز (روز)'], ['🍝', 'pasta', 'معكرونة'],
      ['🥗', 'salad', 'سلطة'], ['🍲', 'soup', 'حساء (حريرة)'], ['🍕', 'pizza', 'بيتزا'], ['🍔', 'burger', 'برغر'],
      ['🍎', 'apple', 'تفاحة'], ['🍌', 'banana', 'موزة (بنان)'], ['🍰', 'cake', 'كعكة (حلوى)'], ['🍫', 'chocolate', 'شوكولاتة'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'Meals - الوجبات' },
    { t: 'grid', rows: [
      { dark: true, cells: ['breakfast', 'lunch', 'dinner', 'a snack'] },
      { cells: ['الفطور', 'الغداء', 'العشاء', 'وجبة خفيفة (كاسكروط)'] },
    ] },
    { t: 'shots', cols: 3, items: [['bread','For breakfast, I eat bread and cheese.','في الفطور آكل الخبز والجبن.'],['chicken','For lunch, I have chicken and rice.','في الغداء آكل الدجاج والأرز.'],['soup','For dinner, I eat soup.','في العشاء آكل الحساء.'],['apple','I eat an apple as a snack.','آكل تفاحة كوجبة خفيفة.'],['dinner','I love couscous on Friday.','أحب الكسكس يوم الجمعة.'],['eggs','I eat eggs every morning.','آكل البيض كل صباح.']] },
    { t: 'pageBreak' },
    { t: 'bar', title: "What do you like? - ماذا تحب؟" },
    { t: 'qa', rows: [
      ['What food do you like?', 'I like fish and rice.'],
      ["What's your favourite food?", 'My favourite food is couscous.'],
      ['Do you like pizza? 🙂', 'Yes, I do. I love it!'],
      ['Do you like spicy food? 🙁', "No, I don't."],
      ['Does he like cake?', 'Yes, he does.'],
    ] },
    { t: 'callout', text: 'Do you like…? ← Yes, I do. / No, I don\'t.  —  Does he like…? ← Yes, he does. / No, he doesn\'t.' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', box: true, heading: 'I like… 🙂', size: 12.5, items: ['I like apples.', 'I love chocolate.', 'I like fish and salad.', 'My favourite food is tagine.'] }],
      [{ t: 'bullets', box: true, heading: "I don't like… 🙁", size: 12.5, items: ["I don't like burgers.", "I don't like spicy food.", "I don't like eggs.", "I don't eat meat."] }],
    ] },
    { t: 'talk', title: 'What’s for dinner?', art: '🍕', size: 12, lines: lines(`
      Dad: What do you want for dinner, kids?
      Sami: Pizza! I love pizza.
      Dad: Again? What about fish and rice?
      Rim: I don't like fish, Dad.
      Dad: OK. Do you like chicken?
      Rim: Yes, I do. Roast chicken is my favourite!
      Sami: Me too. With chips, please!
      Dad: Chips are OK, but we have salad too.
      Sami: Salad? Hmm… OK.
      Rim: And for dessert?
      Dad: There is chocolate cake in the fridge.
      Sami: Yummy!
      Dad: Great. Let's cook together.`) },
  ] },

  /* ── 14 · Drinks ─────────────────────────────────────────────────── */
  { n: 14, titleAr: 'المشروبات + كوب، كأس، قنينة', blocks: [
    { t: 'banner', title: 'Drinks - المشروبات', icons: ['🥤', '☕'] },
    { t: 'cards', items: [
      ['💧', 'water', 'ماء'], ['🍵', 'mint tea', 'شاي بالنعناع (أتاي)'], ['☕', 'coffee', 'قهوة'], ['🥛', 'milk', 'حليب'],
      ['🍊', 'orange juice', 'عصير برتقال'], ['🍎', 'apple juice', 'عصير تفاح'], ['🍋', 'lemonade', 'ليموناضة'], ['🍫', 'hot chocolate', 'شوكولاتة ساخنة'],
      ['🍓', 'smoothie', 'عصير فواكه مخفوق'], ['🥤', 'milkshake', 'حليب مخفوق'], ['🥫', 'fizzy drink', 'مشروب غازي (مونادا)'], ['🫧', 'sparkling water', 'ماء غازي'],
      ['🧊', 'iced coffee', 'قهوة مثلّجة'], ['🌿', 'green tea', 'شاي أخضر'], ['🥑', 'avocado juice', 'عصير أفوكا'], ['🌼', 'herbal tea', 'شاي أعشاب'],
    ] },
    { t: 'shots', cols: 4, items: [
      ['coffee', 'a cup of coffee', 'فنجان قهوة'], ['water', 'a glass of water', 'كأس ماء'], ['bottle-of-juice', 'a bottle of juice', 'قنينة عصير'], ['can-of-soda', 'a can of soda', 'علبة مشروب غازي'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Asking and answering' },
    { t: 'qacards', cols: 2, items: [
      ['offer-drink', 'Would you like a drink?', 'Yes, please. A glass of water.', 'هل تريد مشروبًا؟', 'نعم من فضلك، كأس ماء.'],
      ['mint-tea', "What's your favourite drink?", "It's mint tea.", 'ما مشروبك المفضل؟', 'الشاي بالنعناع.'],
      ['coffee', 'How do you like your coffee?', 'With milk and no sugar.', 'كيف تحب قهوتك؟', 'بالحليب وبدون سكر.'],
      ['adj-hot', 'Hot or cold?', "Cold, please. It's hot today!", 'ساخن أم بارد؟', 'بارد، الجو حار اليوم!'],
    ] },
    { t: 'shots', cols: 3, items: [
      ['water', 'I drink a glass of water every morning.', 'أشرب كأس ماء كل صباح.'], ['coffee', 'I have a cup of coffee after lunch.', 'أشرب فنجان قهوة بعد الغداء.'],
      ['gym', 'I take a bottle of water to the gym.', 'آخذ قنينة ماء إلى قاعة الرياضة.'], ['mint-tea', 'I drink mint tea with my family.', 'أشرب الشاي مع عائلتي.'],
      ['fizzy-drink', "I don't drink fizzy drinks.", 'لا أشرب المشروبات الغازية.'], ['orange-juice', 'My favourite drink is orange juice.', 'مشروبي المفضل عصير البرتقال.'],
    ] },
    { t: 'callout', text: 'Would you like…? = هل تريد…؟ (بأدب). الجواب: Yes, please. أو No, thank you.' },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'At the juice bar', cols: 2, art: '🍹', size: 11.5, lines: lines(`
      Waiter: Hello! What would you like to drink?
      Lamia: A fresh orange juice, please.
      Waiter: Large or small?
      Lamia: Large, please.
      Imad: Can I have an avocado juice?
      Waiter: Sorry, we don't have avocados today.
      Imad: OK. A banana milkshake, then.
      Waiter: With sugar?
      Imad: No sugar, thank you.
      Waiter: Anything else? A bottle of water?
      Lamia: Yes, a small bottle of water, please.
      Waiter: That's 45 dirhams.
      Imad: Here you are.
      Waiter: Thank you. Enjoy your drinks!`) },
  ] },

  /* ── 15 · Transport + this / that / these / those ────────────────── */
  { n: 15, titleAr: 'وسائل النقل + this / that', blocks: [
    { t: 'banner', title: 'Transport - وسائل النقل', icons: ['🚌', '✈️'] },
    { t: 'cards', items: [
      ['🚲', 'bicycle', 'دراجة هوائية (بشكليط)'], ['🏍️', 'motorbike', 'دراجة نارية (موطور)'], ['🚗', 'car', 'سيارة (طوموبيل)'], ['🚌', 'bus', 'حافلة (طوبيس)'],
      ['🚕', 'taxi', 'سيارة أجرة (طاكسي)'], ['🚐', 'van', 'شاحنة صغيرة'], ['🚚', 'lorry / truck', 'شاحنة (كاميو)'], ['🚆', 'train', 'قطار (تران)'],
      ['🚊', 'tram', 'ترامواي'], ['✈️', 'plane', 'طائرة'], ['🚁', 'helicopter', 'مروحية'], ['🚤', 'boat', 'قارب (فلوكة)'],
      ['🚢', 'ship', 'سفينة (باطو)'], ['🛴', 'scooter', 'سكوتر'], ['🚇', 'metro', 'مترو'], ['🚶', 'on foot', 'مشيًا (على رجلي)'],
    ] },
    { t: 'callout', text: 'نقول by bus / by car / by train … ولكن on foot (مشيًا) — How do you go to work? I go by tram.' },
    { t: 'sub', text: 'How I travel - كيف أتنقّل' },
    { t: 'shots', cols: 5, items: [
      ['car', 'I go to work by car.', 'أذهب إلى العمل بالسيارة.'], ['on-foot', 'I go to school on foot.', 'أذهب إلى المدرسة مشيًا.'],
      ['train', 'I go to Marrakech by train.', 'أذهب إلى مراكش بالقطار.'], ['taxi', 'I go to the market by taxi.', 'أذهب إلى السوق بالطاكسي.'],
      ['plane', 'I never go by plane.', 'لا أسافر بالطائرة أبدًا.'],
    ] },
    { t: 'qa', rows: [
      ['How do you go to work?', 'I go by bus.'],
      ['Do you have a car?', "No, I don't. I have a bike."],
      ['How do you go to the beach?', 'By motorbike.'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'This - That - These - Those' },
    { t: 'demo', thing: 'car', sing: 'a car', plural: 'cars' },
    { t: 'qa', rows: [["What's this?", "It's my phone.", 'ما هذا؟', 'إنه هاتفي.'], ["What's that?", "That's a lorry.", 'ما ذلك؟', 'تلك شاحنة.'], ['What are these?', 'These are my keys.', 'ما هذه؟', 'هذه مفاتيحي.'], ['What are those?', 'Those are boats.', 'ما تلك؟', 'تلك قوارب.']] },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'More examples - أمثلة أخرى' },
    { t: 'shots', cols: 6, items: [
      ['bag', 'This is my bag.', 'هذه حقيبتي.'], ['car', 'That is my car.', 'تلك سيارتي.'], ['two-books', 'These are my books.', 'هذه كتبي.'],
      ['friends', 'Those are my friends.', 'أولئك أصدقائي.'], ['pen', 'Is this your pen?', 'هل هذا قلمك؟'], ['shoes', 'Are those your shoes?', 'هل تلك أحذيتك؟'],
    ] },
    { t: 'talk', title: 'In the old medina', cols: 2, art: '🏺', size: 11, lines: lines(`
      Emily: Excuse me, what's this?
      Seller: This is a tagine. It's for cooking.
      Emily: And what's that, on the wall?
      Seller: That's a lamp. It's very old.
      Emily: How much are these plates?
      Seller: These plates are 80 dirhams each.
      Emily: And those bags?
      Seller: Those are 150 dirhams. They're leather.
      Emily: I'd like this lamp and these two plates.
      Seller: Great choice! How do you go back to your hotel?
      Emily: By taxi. Is there a taxi near here?
      Seller: Yes, there are taxis at the square.
      Emily: Thank you very much!
      Seller: You're welcome. Have a nice day!`) },
  ] },

  /* ── 16 · The town and directions ────────────────────────────────── */
  { n: 16, titleAr: 'أماكن المدينة + الاتجاهات', blocks: [
    { t: 'banner', title: 'In Town - في المدينة', icons: ['🏙️', '🧭'] },
    { t: 'cards', items: [
      ['🏦', 'bank', 'بنك (بانكا)'], ['🕌', 'mosque', 'مسجد (جامع)'], ['🏥', 'hospital', 'مستشفى (سبيطار)'], ['🥖', 'bakery', 'مخبزة'],
      ['🛒', 'supermarket', 'سوبرماركت'], ['🏫', 'school', 'مدرسة'], ['🌳', 'park', 'حديقة (جردة)'], ['💊', 'pharmacy', 'صيدلية (فرمسيان)'],
      ['⛽', 'petrol station', 'محطة وقود'], ['🏤', 'post office', 'مكتب البريد (البوسطة)'], ['🚓', 'police station', 'مركز الشرطة'], ['🚏', 'bus station', 'محطة الحافلات'],
      ['📚', 'library', 'مكتبة'], ['🏨', 'hotel', 'فندق (أوطيل)'], ['🎬', 'cinema', 'سينما'], ['☕', 'café', 'مقهى (قهوة)'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'bar', title: 'My town - مدينتي' },
    { t: 'shots', cols: 3, items: [
      ['bank-next-to-cafe', 'The bank is next to the café.', 'البنك بجانب المقهى.'], ['pharmacy-opposite-mosque', 'The pharmacy is opposite the mosque.', 'الصيدلية مقابل المسجد.'],
      ['bakery-between', 'The bakery is between the school and the park.', 'المخبزة بين المدرسة والحديقة.'], ['bakery', 'I buy bread at the bakery.', 'أشتري الخبز من المخبزة.'],
      ['library', 'I go to the library on Saturday.', 'أذهب إلى المكتبة يوم السبت.'], ['hospital', 'The hospital is next to the park.', 'المستشفى بجانب الحديقة.'],
    ] },
    { t: 'qa', rows: [
      ['Where is the hospital?', "It's next to the park."],
      ['Where do you buy medicine?', 'At the pharmacy.'],
      ['Is your house near the mosque?', 'Yes, it is.'],
    ] },
    { t: 'talk', title: 'Is there a post office near here?', art: '🗺️', size: 12, lines: lines(`
      Leila: Excuse me, is there a post office near here?
      Man: Yes, there is. Go straight on.
      Leila: Straight on…
      Man: Then take the first right. The post office is on the left, opposite the park.
      Leila: Opposite the park. Is it far?
      Man: No, it's about five minutes on foot.
      Leila: And where is the nearest bank?
      Man: It's next to the post office.
      Leila: Perfect! Thank you very much.
      Man: You're welcome. Have a nice day!`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Giving directions - إعطاء الاتجاهات' },
    { t: 'cards', cols: 4, items: [['⬆️', 'Go straight on', 'امشِ إلى الأمام (نيشان)'], ['⬅️', 'Turn left', 'انعطف يسارًا (ليسر)'], ['➡️', 'Turn right', 'انعطف يمينًا (ليمن)'], ['1️⃣', 'Take the first left', 'خذ أول شارع على اليسار'], ['🔄', 'At the roundabout', 'عند الدوّار (رومبوان)'], ['🚦', 'At the traffic lights', 'عند إشارات المرور (الضو)'], ['↔️', 'Opposite', 'مقابل (قبالة)'], ['📐', 'On the corner', 'في الزاوية (القنت)']] },
    { t: 'sub', text: 'Important questions - أسئلة مهمة' },
    { t: 'qa', rows: [
      ['Excuse me, how do I get to the station?', 'Go straight on and take the second right.', 'عفوًا، كيف أصل إلى المحطة؟', 'امشِ إلى الأمام وخذ ثاني شارع على اليمين.'],
      ['Is the hospital near here?', "No, it's far. Take a taxi.", 'هل المستشفى قريب من هنا؟', 'لا، إنه بعيد. خذ سيارة أجرة.'],
      ['Where is the nearest pharmacy?', "It's on the corner, opposite the bank.", 'أين أقرب صيدلية؟', 'في الزاوية، مقابل البنك.'],
    ] },
    { t: 'bar', title: 'More examples - أمثلة أخرى' },
    { t: 'shots', cols: 3, items: [
      ['go-straight-on', 'Go straight on, then turn left.', 'امشِ إلى الأمام، ثم انعطف يسارًا.'], ['at-the-traffic-lights', 'Turn right at the traffic lights.', 'انعطف يمينًا عند الإشارة.'],
      ['take-the-first-left', 'Take the second left.', 'خذ ثاني شارع على اليسار.'], ['bank', 'The bank is on your right.', 'البنك على يمينك.'],
      ['on-the-corner', 'The café is on the corner.', 'المقهى في الزاوية.'], ['at-the-roundabout', 'Go straight on to the roundabout.', 'امشِ إلى الأمام حتى الدوّار.'],
    ] },
  ] },

  /* ── 17 · There is / there are ───────────────────────────────────── */
  { n: 17, titleAr: 'There is / There are في حيّي', blocks: [
    { t: 'banner', title: 'My Neighbourhood - حيّي', icons: ['🏘️', '🌳'] },
    { t: 'cards', items: [
      ['🏪', 'shop', 'محل (حانوت)'], ['🧺', 'market', 'سوق'], ['🏧', 'cash machine', 'شبّاك أوتوماتيكي'], ['🪑', 'bench', 'مقعد (بانكة)'],
      ['🚏', 'bus stop', 'موقف الحافلات'], ['🅿️', 'car park', 'موقف السيارات'], ['🏟️', 'stadium', 'ملعب'], ['🏊', 'swimming pool', 'مسبح (بيسين)'],
      ['🏋️', 'gym', 'قاعة رياضة'], ['🛝', 'playground', 'ساحة ألعاب'], ['🌳', 'tree', 'شجرة'], ['🗑️', 'bin', 'سلة المهملات (الزبل)'],
      ['🏛️', 'museum', 'متحف'], ['🏖️', 'beach', 'شاطئ (البحر)'], ['🏢', 'building', 'عمارة'], ['🛣️', 'street', 'شارع (زنقة)'],
    ] },
    { t: 'bar', title: 'There is / There are - يوجد' },
    { t: 'shots', cols: 3, items: [
      ['bank', 'There is a bank on my street.', 'There is + a / an: يوجد بنك في شارعي.'],
      ['two-parks', 'There are two parks near the school.', 'There are + 2, 3, many: توجد حديقتان قرب المدرسة.'],
      ['bus', "There aren't any buses at night.", "There isn't / aren't any: لا توجد حافلات ليلًا."],
    ] },
    { t: 'qacards', cols: 4, items: [
      ['gym', 'Is there a gym near here?', 'Yes, there is.', 'هل توجد قاعة رياضة قريبة؟', 'نعم.'],
      ['no-cinema', 'Is there a cinema in your village?', "No, there isn't.", 'هل توجد سينما في قريتك؟', 'لا.'],
      ['shop', 'Are there any shops?', 'Yes, there are.', 'هل توجد محلات؟', 'نعم.'],
      ['hotel', 'Are there any hotels?', "No, there aren't.", 'هل توجد فنادق؟', 'لا.'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'In my neighbourhood - في حيّي' },
    { t: 'shots', cols: 3, items: [
      ['market', 'There is a market near my house.', 'يوجد سوق قرب بيتي.'], ['two-parks', 'There are two parks in my town.', 'توجد حديقتان في مدينتي.'],
      ['no-cinema', "There isn't a cinema in my village.", 'لا توجد سينما في قريتي.'], ['empty-street', "There aren't any shops on my street.", 'لا توجد محلات في شارعي.'],
      ['bus-stop', 'There is a bus stop in front of my building.', 'يوجد موقف حافلات أمام عمارتي.'], ['trees', 'There are many trees in my street.', 'توجد أشجار كثيرة في شارعي.'],
    ] },
    { t: 'gapText', label: 'Your neighbourhood - حيّك: أكمل عن حيّك', body: 'In my neighbourhood, there is ___.\nThere are ___.\nThere isn\'t ___.' },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'The new flat', art: '🏘️', size: 12, lines: lines(`
      Kamal: Do you like your new neighbourhood?
      Nawal: Yes, I love it! There is a big park near my flat.
      Kamal: Nice. Are there any shops?
      Nawal: Yes, there are three shops and a small market.
      Kamal: Is there a gym?
      Nawal: No, there isn't. But there is a swimming pool!
      Kamal: Great. Is there a bus stop near your flat?
      Nawal: Yes, there is one in front of my building.
      Kamal: And how many cafés are there?
      Nawal: There are two. Let's have coffee there on Saturday!
      Kamal: Good idea!`) },
  ] },

  /* ── 18 · Verbs, jobs and can / can't ────────────────────────────── */
  { n: 18, titleAr: 'أفعال ومهن + أستطيع / لا أستطيع', blocks: [
    { t: 'banner', title: 'Action Verbs - أفعال الحركة', icons: ['💪', '⚽'] },
    { t: 'cards', items: [
      ['🏊', 'swim', 'يسبح (يعوم)'], ['🏃', 'run', 'يجري'], ['🚗', 'drive', 'يسوق'], ['🚴', 'ride a bike', 'يركب الدراجة'],
      ['🎤', 'sing', 'يغني'], ['💃', 'dance', 'يرقص'], ['🎸', 'play the guitar', 'يعزف على القيثارة'], ['🍳', 'cook', 'يطبخ'],
      ['🗣️', 'speak', 'يتكلم (يهضر)'], ['✍️', 'write', 'يكتب'], ['📖', 'read', 'يقرأ'], ['🎨', 'draw', 'يرسم'],
      ['🧗', 'climb', 'يتسلّق'], ['🦘', 'jump', 'يقفز (ينقز)'], ['🔧', 'fix', 'يصلح'], ['✈️', 'fly', 'يطير / يقود طائرة'],
    ] },
    { t: 'bar', title: 'Jobs - مهن جديدة' },
    { t: 'cards', items: [
      ['🧑‍⚕️', 'a nurse', 'ممرّض(ة)'], ['🧑‍✈️', 'a pilot', 'طيّار'], ['🧑‍🚒', 'a firefighter', 'رجل إطفاء (بومبيي)'], ['🧑‍🔬', 'a scientist', 'عالِم'],
      ['🧑‍🎨', 'an artist', 'فنّان(ة)'], ['🧑‍🏭', 'a factory worker', 'عامل في مصنع'], ['🧑‍💼', 'a businessman', 'رجل أعمال'], ['🧑‍⚖️', 'a judge', 'قاضٍ'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: "Can / Can't - أستطيع / لا أستطيع" },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [['Can you swim?', 'Yes, I can.'], ['Can she drive?', "No, she can't."], ['Can they speak English?', 'Yes, they can.']] }],
      [{ t: 'bullets', box: true, tick: true, size: 11.5, items: ['بعد can نضع الفعل مباشرة: I can swim ✓ — I can to swim ✗', 'لا نضيف s مع he / she: He can drive ✓ — He cans ✗', "can't = cannot = لا يستطيع"] }],
    ] },
    { t: 'shots', cols: 4, items: [
      ['swim', 'I can swim.', 'أستطيع السباحة.'], ['speak', 'I can speak Arabic and French.', 'أستطيع التكلم بالعربية والفرنسية.'],
      ['cook', 'I can cook tagine.', 'أستطيع طبخ الطاجين.'], ['ride-a-bike', 'I can ride a bike.', 'أستطيع ركوب الدراجة.'],
      ['drive', "I can't drive.", 'لا أستطيع السياقة.'], ['play-the-guitar', "I can't play the guitar.", 'لا أستطيع العزف على القيثارة.'],
      ['sing', "I can't sing.", 'لا أستطيع الغناء.'], ['fly', "I can't fly a plane!", 'لا أستطيع قيادة طائرة!'],
    ] },
    { t: 'qa', rows: [
      ['Can you ride a bike?', 'Yes, I can.', 'هل تستطيع ركوب الدراجة؟', 'نعم، أستطيع.'],
      ['Can you speak English?', 'Yes, I can. A little!', 'هل تستطيع التكلم بالإنجليزية؟', 'نعم، قليلًا!'],
      ['Can you draw?', "No, I can't.", 'هل تستطيع الرسم؟', 'لا، لا أستطيع.'],
    ] },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'What can you do?', cols: 2, art: '🎸', size: 11.5, lines: lines(`
      Rayan: Can you play the guitar?
      Ines: No, I can't. But I can sing!
      Rayan: Really? Can you sing in English?
      Ines: Yes, I can. And my brother can play the piano.
      Rayan: Cool! I can't sing, but I can dance.
      Ines: Ha ha! Can you cook?
      Rayan: Yes, I can cook pasta and omelettes.
      Ines: Can your sister drive?
      Rayan: Yes, she can. She's a taxi driver!
      Ines: Can she drive a bus too?
      Rayan: No, she can't.
      Ines: Can you swim?
      Rayan: Yes, I can swim very well.
      Ines: Let's go to the pool on Sunday!`) },
  ] },

  /* ── 19 · Hobbies and like + -ing ────────────────────────────────── */
  { n: 19, titleAr: 'الهوايات + تصريف الفعل like', blocks: [
    { t: 'banner', title: 'Hobbies - الهوايات', icons: ['🎨', '🚴'] },
    { t: 'cards', items: [
      ['📚', 'reading', 'القراءة'], ['🏊', 'swimming', 'السباحة'], ['🍳', 'cooking', 'الطبخ'], ['🎨', 'drawing', 'الرسم'],
      ['🎤', 'singing', 'الغناء'], ['💃', 'dancing', 'الرقص'], ['🏃', 'running', 'الجري'], ['🚴', 'cycling', 'ركوب الدراجة'],
      ['🥾', 'hiking', 'المشي في الجبال'], ['⛺', 'camping', 'التخييم'], ['🎣', 'fishing', 'الصيد (الحوت)'], ['🌱', 'gardening', 'البستنة'],
      ['📷', 'taking photos', 'التصوير'], ['♟️', 'playing chess', 'لعب الشطرنج'], ['🎮', 'playing video games', 'ألعاب الفيديو'], ['🌍', 'travelling', 'السفر'],
    ] },
    { t: 'bar', title: 'My free time - وقت فراغي' },
    { t: 'shots', cols: 5, items: [
      ['reading', 'I like reading.', 'أحب القراءة.'], ['travelling', 'I love travelling.', 'أعشق السفر.'], ['fishing', "I don't like fishing.", 'لا أحب الصيد.'],
      ['drawing', 'My favourite hobby is drawing.', 'هوايتي المفضلة هي الرسم.'], ['cycling', 'I go cycling on Sunday.', 'أركب الدراجة يوم الأحد.'],
    ] },
    { t: 'qa', rows: [
      ['What do you like doing?', 'I like cooking.', 'ماذا تحب أن تفعل؟', 'أحب الطبخ.'],
      ['Do you like swimming?', 'Yes, I do. I love it!', 'هل تحب السباحة؟', 'نعم، أحبها كثيرًا!'],
      ["What's your favourite hobby?", 'Taking photos.', 'ما هوايتك المفضلة؟', 'التصوير.'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'like - أحب' },
    { t: 'conj', rows: [
      ['I', 'أنا', 'I like', "I don't like", 'Do I like…?'], ['you', 'أنتَ / أنتِ', 'You like', "You don't like", 'Do you like…?'],
      ['he', 'هو', 'He likes', "He doesn't like", 'Does he like…?'], ['she', 'هي', 'She likes', "She doesn't like", 'Does she like…?'],
      ['we', 'نحن', 'We like', "We don't like", 'Do we like…?'], ['they', 'هم', 'They like', "They don't like", 'Do they like…?'],
    ] },
    { t: 'callout', text: 'بعد like نضيف ing للفعل: I like swimming. — She doesn\'t like cooking.' },
    { t: 'pageBreak', extra: true },
    { t: 'talk', title: 'Free time', art: 'free-time-talk', size: 12, lines: lines(`
      Malak: What do you like doing in your free time, Ayman?
      Ayman: I like cycling and taking photos.
      Malak: Does your brother like cycling too?
      Ayman: No, he doesn't. He likes video games.
      Malak: I don't like video games. What else do you like?
      Ayman: I like swimming. And you?
      Malak: I like reading and drawing.
      Ayman: Do your parents like sports?
      Malak: My dad likes fishing. My mum likes gardening.
      Ayman: Fishing? Where does he go?
      Malak: He goes to the river near our village.
      Ayman: I like fishing too! Can I go with him?
      Malak: Of course! He loves company.`) },
    { t: 'shots', cols: 4, items: [
      ['cycling', 'Ayman likes cycling.', 'أيمن يحب ركوب الدراجة.'], ['taking-photos', 'He likes taking photos.', 'يحب التصوير.'],
      ['playing-video-games', 'His brother likes video games.', 'أخوه يحب ألعاب الفيديو.'], ['swimming', 'He likes swimming.', 'يحب السباحة.'],
      ['reading', 'Malak likes reading.', 'ملاك تحب القراءة.'], ['drawing', 'She likes drawing.', 'تحب الرسم.'],
      ['fishing', 'Her dad likes fishing.', 'أبوها يحب الصيد.'], ['gardening', 'Her mum likes gardening.', 'أمها تحب البستنة.'],
    ] },
  ] },
]
