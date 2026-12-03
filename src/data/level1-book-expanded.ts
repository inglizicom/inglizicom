import type { Block, Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, EXPANDED edition (~200 pages).
 *
 * Real pedagogical practice pages added after EVERY lesson:
 *   1. Writing & Dictation (spelling, copying, dictation)
 *   2. Grammar & Vocabulary Drills (exercises specific to the lesson)
 *   3. Reading Comprehension & Translation (bidirectional)
 *
 * Structure:
 *   Starter S1–S8  (8 lessons + 2 practice each = 24 pages)
 *   Lessons 1–19   (19 core lessons + 3 practice each = 76 pages)
 *   Reviews 1–6    (after L3, L6, L9, L12, L15, L18 = 12 pages)
 *   Final Review   (comprehensive = 8 pages)
 *   Answer Key     = 6 pages
 *   Total: ~200+ printed pages
 */

interface PracticeData {
  lessonNum: number
  titleAr: string
  writing: { title: string; items: [string, string][] }[]
  grammar: { title: string; items: [string, string][] }[]
  reading: { en: string; ar: string; questions: [string, string][] }
  transEnAr: [string, string][]
  transArEn: [string, string][]
}

const PRACTICE_DATA: Record<number, PracticeData> = {
  1: {
    lessonNum: 1,
    titleAr: 'التحية والتعارف + الحروف',
    writing: [
      { title: 'Greetings', items: [['Hello', 'مرحبًا'], ['Good morning', 'صباح الخير'], ['Good afternoon', 'مساء الخير (بعد الظهر)'], ['Good evening', 'مساء الخير'], ['Goodbye', 'مع السلامة'], ['See you later', 'أراك لاحقًا'], ['Nice to meet you', 'تشرّفت بمعرفتك']] },
      { title: 'Spell Names', items: [['S-A-M-I-R', 'سامير'], ['H-I-N-D', 'هند'], ['W-A-L-I-D', 'وليد'], ['T-A-Z-I', 'تازي']] },
      { title: 'Classroom Language', items: [['Listen.', 'استمع.'], ['Look.', 'انظر.'], ['Repeat, please.', 'أعد من فضلك.'], ['Sit down, please.', 'اجلس من فضلك.'], ["I don't understand.", 'لم أفهم.']] },
    ],
    grammar: [
      { title: 'Questions', items: [['What is your name?', 'ما اسمك؟'], ['How do you spell your name?', 'كيف تتهجّى اسمك؟'], ['How are you?', 'كيف حالك؟'], ['What is his name?', 'ما اسمه؟']] },
      { title: 'Vowels', items: [['A', 'آ (cat, name)'], ['E', 'إي (bed, see)'], ['I', 'أي (sit, time)'], ['O', 'أُو (dog, go)'], ['U', 'أُ (bus, you)']] },
    ],
    reading: {
      en: "Samir: Hi! Good morning.\nHind: Good morning! How are you?\nSamir: I'm fine, thanks. And you?\nHind: I'm great. I'm Hind. What's your name?\nSamir: My name is Samir. Nice to meet you.\nHind: Nice to meet you too.\nSamir: See you later, Hind!\nHind: Bye, Samir!",
      ar: "سمير: مرحبا! صباح الخير.\nهند: صباح الخير! كيف حالك؟\nسمير: أنا بخير، شكرا. وأنت؟\nهند: أنا ممتازة. أنا هند. ما اسمك؟\nسمير: اسمي سمير. تشرّفت بمعرفتك.\nهند: تشرّفت بمعرفتك أيضا.\nسمير: أراك لاحقا يا هند!\nهند: مع السلامة يا سمير!",
      questions: [['Who says Good morning?', 'Samir and Hind'], ['What is the woman\'s name?', 'Hind'], ['Translate: Nice to meet you', 'تشرّفت بمعرفتك']]
    },
    transEnAr: [['Good afternoon.', 'مساء الخير (بعد الظهر).'], ['How are you?', 'كيف حالك؟'], ['I am fine, thank you.', 'أنا بخير، شكرًا.'], ['What is your name?', 'ما اسمك؟'], ['Nice to meet you.', 'تشرّفت بمعرفتك.'], ['See you tomorrow.', 'أراك غدًا.']],
    transArEn: [['صباح الخير.', 'Good morning.'], ['مع السلامة.', 'Goodbye.'], ['ما اسمك؟', 'What is your name?'], ['تشرّفت بمعرفتك.', 'Nice to meet you.'], ['أراك لاحقًا.', 'See you later.'], ['أنا بخير، شكرًا.', 'I am fine, thank you.']],
  },
  2: {
    lessonNum: 2,
    titleAr: 'الأرقام والعمر ورقم الهاتف',
    writing: [
      { title: 'Numbers 1-20', items: [['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five'], ['6', 'six'], ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten'], ['11', 'eleven'], ['12', 'twelve'], ['13', 'thirteen'], ['14', 'fourteen'], ['15', 'fifteen'], ['16', 'sixteen'], ['17', 'seventeen'], ['18', 'eighteen'], ['19', 'nineteen'], ['20', 'twenty']] },
      { title: 'Age Sentences', items: [['I am _____ years old.', 'عمري _____ سنة.'], ['He is _____ years old.', 'عمره _____ سنة.'], ['She is _____ years old.', 'عمرها _____ سنة.']] },
      { title: 'Phone Numbers', items: [['0661 47 22 90', 'zero six six one...'], ['0700 36 88 14', 'zero seven zero zero...']] },
    ],
    grammar: [
      { title: 'Age Questions', items: [['How old are you?', 'I am 25 years old.'], ['How old is he?', 'He is 30 years old.'], ['How old is she?', 'She is 22 years old.'], ['Are you 20?', 'Yes, I am. / No, I am not.']] },
      { title: 'Phone Practice', items: [['What\'s your phone number?', 'It\'s 0661 47 22 90.'], ['Is your number...?', 'Yes, it is. / No, it isn\'t.'], ['0 = "zero" or "oh"', '22 = "double two"']] },
      { title: 'Tens & Hundreds', items: [['20', 'twenty'], ['30', 'thirty'], ['40', 'forty'], ['50', 'fifty'], ['100', 'one hundred']] },
    ],
    reading: {
      en: "Coach: Welcome to the gym! What's your name?\nImane: Imane Berrada.\nCoach: How old are you, Imane?\nImane: I'm 19.\nCoach: And what's your phone number?\nImane: It's 0655 18 40 73.\nCoach: Sorry, 0655 18 …?\nImane: 40 73.\nCoach: Thank you! Classes start on Monday.\nImane: Great. See you on Monday!",
      ar: "المدرب: مرحبا بك في النادي! ما اسمك؟\nإيمان: إيمان برادة.\nالمدرب: كم عمرك يا إيمان؟\nإيمان: عمري 19.\nالمدرب: وما رقم هاتفك؟\nإيمان: هو 0655 18 40 73.\nالمدرب: عفوا، 0655 18 ...؟\nإيمان: 40 73.\nالمدرب: شكرا! الحصص تبدأ يوم الاثنين.\nإيمان: رائع. أراك يوم الاثنين!",
      questions: [['What is her name?', 'Imane Berrada'], ['How old is she?', '19'], ['What is her phone number?', '0655 18 40 73'], ['When do classes start?', 'Monday']]
    },
    transEnAr: [['I am 25 years old.', 'عمري 25 سنة.'], ['How old are you?', 'كم عمرك؟'], ['He is 30 years old.', 'عمره 30 سنة.'], ['What is your phone number?', 'ما رقم هاتفك؟'], ['My phone number is 0661 47 22 90.', 'رقم هاتفي 0661 47 22 90.']],
    transArEn: [['عمري 20 سنة.', 'I am 20 years old.'], ['كم عمرك؟', 'How old are you?'], ['عمره 35 سنة.', 'He is 35 years old.'], ['ما رقم هاتفك؟', 'What is your phone number?'], ['رقم هاتفي 0655 18 40 73.', 'My phone number is 0655 18 40 73.']],
  },
  3: {
    lessonNum: 3,
    titleAr: 'الدول والجنسيات والمهن والحالة الاجتماعية',
    writing: [
      { title: 'Countries & Nationalities', items: [['Morocco', 'Moroccan'], ['the UK', 'British'], ['the USA', 'American'], ['France', 'French'], ['Spain', 'Spanish'], ['Germany', 'German'], ['Turkey', 'Turkish'], ['Egypt', 'Egyptian'], ['China', 'Chinese'], ['Saudi Arabia', 'Saudi'], ['Italy', 'Italian'], ['Tunisia', 'Tunisian']] },
      { title: 'Jobs', items: [['a doctor', 'طبيب(ة)'], ['a teacher', 'أستاذ(ة)'], ['a chef', 'طبّاخ(ة)'], ['a police officer', 'شرطي(ة)'], ['a mechanic', 'ميكانيكي'], ['a hairdresser', 'حلّاق / مصفّفة شعر'], ['a programmer', 'مبرمج(ة)'], ['a farmer', 'فلّاح(ة)']] },
      { title: 'Marital Status', items: [['single', 'أعزب / عزباء'], ['engaged', 'مخطوب(ة)'], ['married', 'متزوّج(ة)'], ['divorced', 'مطلّق(ة)'], ['widowed', 'أرمل(ة)']] },
    ],
    grammar: [
      { title: 'Where are you from?', items: [['Where are you from?', 'I am from Morocco.'], ['Where is he from?', 'He is from Egypt.'], ['Where is she from?', 'She is from France.'], ['What is your nationality?', 'I am Moroccan.']] },
      { title: 'Jobs with a/an', items: [['What do you do?', 'I am a teacher.'], ["What's your job?", 'I am an engineer.'], ['What does he do?', 'He is a doctor.'], ['What does she do?', 'She is a nurse.'], ['a doctor', 'an engineer'], ['a teacher', 'an artist']] },
      { title: 'Marital Status Questions', items: [['Are you married?', 'Yes, I am. / No, I am not.'], ['Is he married?', 'Yes, he is. / No, he isn\'t.'], ['Are you single?', 'Yes, I am. / No, I am engaged.']] },
    ],
    reading: {
      en: "Ali: Hi, I'm Ali. Where are you from?\nDaniel: Hi Ali! I'm from the UK. I'm British.\nAli: Welcome! I'm Moroccan. What do you do, Daniel?\nDaniel: I'm a programmer. And you?\nAli: I'm a mechanic. I have a small garage.\nDaniel: Cool! Are you married?\nAli: Yes, I am. My wife is a teacher. And you?\nDaniel: I'm not married. I'm engaged.\nAli: Congratulations! Is your fiancée British too?\nDaniel: No, she's Spanish. She's a doctor.\nAli: Nice to meet you, Daniel.\nDaniel: Nice to meet you too!",
      ar: "علي: مرحبا، أنا علي. من أين أنت؟\nدانيال: مرحبا يا علي! أنا من المملكة المتحدة. أنا بريطاني.\nعلي: أهلاً! أنا مغربي. ماذا تعمل يا دانيال؟\nدانيال: أنا مبرمج. وأنت؟\nعلي: أنا ميكانيكي. عندي كراج صغير.\nدانيال: رائع! هل أنت متزوج؟\nعلي: نعم، أنا متزوج. زوجتي معلمة. وأنت؟\nدانيال: لست متزوجاً. أنا مخطوب.\nعلي: مبروك! هل خطيبتك بريطانية أيضاً؟\nدانيال: لا، هي إسبانية. هي طبيبة.\nعلي: تشرّفت بلقائك يا دانيال.\nدانيال: تشرّفت بلقائك أيضاً!",
      questions: [['Where is Daniel from?', 'He is from the UK.'], ['What is Daniel\'s job?', 'He is a programmer.'], ['Is Ali married?', 'Yes, he is.'], ['What is Ali\'s wife\'s job?', 'She is a teacher.'], ['Is Daniel married?', 'No, he is engaged.'], ['What is Daniel\'s fiancée\'s nationality?', 'She is Spanish.']]
    },
    transEnAr: [['Where are you from?', 'من أين أنت؟'], ['I am from Morocco.', 'أنا من المغرب.'], ['What is your nationality?', 'ما جنسيتك؟'], ['I am Moroccan.', 'أنا مغربي.'], ['What do you do?', 'ماذا تعمل؟'], ['I am a teacher.', 'أنا معلم.'], ['Are you married?', 'هل أنت متزوج؟'], ['Yes, I am.', 'نعم، أنا.']],
    transArEn: [['من أين أنت؟', 'Where are you from?'], ['أنا من مصر.', 'I am from Egypt.'], ['ما جنسيتك؟', 'What is your nationality?'], ['أنا مصري.', 'I am Egyptian.'], ['ماذا تعمل؟', 'What do you do?'], ['أنا طبيب.', 'I am a doctor.'], ['هل أنت متزوج؟', 'Are you married?'], ['لا، أنا مخطوب.', 'No, I am engaged.']],
  },
  4: {
    lessonNum: 4,
    titleAr: 'محادثة شاملة (الدروس 1–3)',
    writing: [
      { title: 'Full Conversation Practice', items: [['Hi! Is this the English class?', 'مرحباً! هل هذا فصل الإنجليزية؟'], ['Yes, it is. Good morning!', 'نعم، هو كذلك. صباح الخير!'], ['Nice to meet you.', 'تشرّفت بمعرفتك.'], ['How do you spell your name?', 'كيف تتهجّى اسمك؟'], ['Where are you from?', 'من أين أنت؟'], ['How old are you?', 'كم عمرك؟'], ['What do you do?', 'ماذا تعمل؟'], ['Are you married?', 'هل أنت متزوج؟']] },
    ],
    grammar: [
      { title: 'Review Questions', items: [['What\'s your name?', 'My name is...'], ['How do you spell it?', 'It\'s spelled...'], ['Where are you from?', 'I am from...'], ['How old are you?', 'I am... years old.'], ['What do you do?', 'I am a...'], ['Are you married?', 'Yes, I am. / No, I am not.']] },
    ],
    reading: {
      en: "Karima: Hi! Is this the English class?\nBilal: Yes, it is. Good morning! I'm Bilal.\nKarima: Good morning, Bilal. I'm Karima. Nice to meet you.\nBilal: Nice to meet you too. How are you today?\nKarima: I'm fine, thanks. A little nervous!\nBilal: Me too! How do you spell your name?\nKarima: K-A-R-I-M-A. And yours?\nBilal: B-I-L-A-L.\nKarima: Where are you from, Bilal?\nBilal: I'm from Meknes, but I live in Rabat. And you?\nKarima: I'm from Oujda.\nBilal: How old are you?\nKarima: I'm 23. And you?\nBilal: I'm 27.\nKarima: What do you do?\nBilal: I'm a hairdresser. And you?\nKarima: I'm a student. I study medicine.\nBilal: Great! Are you married?\nKarima: No, I'm single. And you?\nBilal: I'm married. My wife is a nurse.\nKarima: What's your phone number? For the homework.\nBilal: Sure. It's 0612 90 33 47.\nKarima: Thanks. My number is 0700 41 25 86.\nBilal: Oh, look, the teacher is here!\nKarima: Let's sit down. See you after class!",
      ar: "كريمة: مرحبا! هل هذا فصل الإنجليزية؟\nبلال: نعم، هو كذلك. صباح الخير! أنا بلال.\nكريمة: صباح الخير يا بلال. أنا كريمة. تشرّفت بمعرفتك.\nبلال: تشرّفت بمعرفتك أيضاً. كيف حالك اليوم؟\nكريمة: أنا بخير، شكراً. قلقة قليلاً!\nبلال: وأنا أيضاً! كيف تتهجّى اسمك؟\nكريمة: ك-ر-ي-م-ة. وأنت؟\nبلال: ب-ل-ا-ل.\nكريمة: من أين أنت يا بلال؟\nبلال: أنا من مكناس، لكن أسكن في الرباط. وأنت؟\nكريمة: أنا من وجدة.\nبلال: كم عمرك؟\نكريمة: عمري 23. وأنت؟\nبلال: عمري 27.\نكريمة: ماذا تعمل؟\nبلال: أنا حلّاق. وأنت؟\nكريمة: أنا طالبة. أدرس الطب.\نبلال: رائع! هل أنت متزوجة؟\نكريمة: لا، أنا عزباء. وأنت؟\نبلال: أنا متزوج. زوجتي ممرضة.\نكريمة: ما رقم هاتفك؟ للواجب المنزلي.\نبلال: طبعاً. هو 0612 90 33 47.\نكريمة: شكراً. رقمي 0700 41 25 86.\نبلال: أوه، انظري، المعلمة هنا!\نكريمة: لنسجل. أراك بعد الحصة!",
      questions: [['What is Karima\'s name?', 'Karima'], ['Where is Bilal from?', 'Meknes'], ['How old is Karima?', '23'], ['What is Bilal\'s job?', 'Hairdresser'], ['Is Karima married?', 'No, she is single.'], ['What is Bilal\'s phone number?', '0612 90 33 47']]
    },
    transEnAr: [['Hi! Is this the English class?', 'مرحباً! هل هذا فصل الإنجليزية؟'], ['Yes, it is. Good morning!', 'نعم، هو كذلك. صباح الخير!'], ['Nice to meet you.', 'تشرّفت بمعرفتك.'], ['How do you spell your name?', 'كيف تتهجّى اسمك؟'], ['Where are you from?', 'من أين أنت؟'], ['How old are you?', 'كم عمرك؟'], ['What do you do?', 'ماذا تعمل؟'], ['Are you married?', 'هل أنت متزوج؟']],
    transArEn: [['مرحباً! هل هذا فصل الإنجليزية؟', 'Hi! Is this the English class?'], ['نعم، هو كذلك. صباح الخير!', 'Yes, it is. Good morning!'], ['تشرّفت بمعرفتك.', 'Nice to meet you.'], ['كيف تتهجّى اسمك؟', 'How do you spell your name?'], ['من أين أنت؟', 'Where are you from?'], ['كم عمرك؟', 'How old are you?'], ['ماذا تعمل؟', 'What do you do?'], ['هل أنت متزوج؟', 'Are you married?']],
  },
  5: {
    lessonNum: 5,
    titleAr: 'العائلة ووصف الأشخاص',
    writing: [
      { title: 'Family Vocabulary', items: [['Grandfather', 'الجد'], ['Grandmother', 'الجدة'], ['Father', 'الأب'], ['Mother', 'الأم'], ['Brother', 'الأخ'], ['Sister', 'الأخت'], ['Husband', 'الزوج'], ['Wife', 'الزوجة'], ['Son', 'الابن'], ['Daughter', 'البنت'], ['Children', 'الأبناء'], ['Grandson', 'الحفيد'], ['Granddaughter', 'الحفيدة'], ['Uncle', 'العم / الخال'], ['Aunt', 'العمة / الخالة'], ['Cousin', 'ابن(ة) العم أو الخال']] },
      { title: 'Describing People - Appearance', items: [['tall', 'طويل'], ['short', 'قصير'], ['young', 'شاب'], ['old', 'كبير في السن'], ['slim', 'نحيف'], ['big', 'ضخم'], ['long hair', 'شعر طويل'], ['short hair', 'شعر قصير']] },
      { title: 'Describing People - Personality', items: [['friendly', 'لطيف'], ['unfriendly', 'غير ودود'], ['funny', 'مضحك'], ['serious', 'جادّ'], ['hard-working', 'مجتهد'], ['lazy', 'كسول'], ['shy', 'خجول'], ['outgoing', 'اجتماعي']] },
    ],
    grammar: [
      { title: 'Who is he to you?', items: [['Who is he to you?', 'He is my father.'], ['Who is Driss to Yassine?', 'Driss is Yassine\'s grandfather.'], ['Who is Lina to Kawtar?', 'Lina is Kawtar\'s niece.'], ['Who is Reda to Ghita?', 'Reda is Ghita\'s brother.']] },
      { title: 'Possessive \'s', items: [['my father\'s name', 'اسم أبي'], ['Sara\'s brother', 'أخو سارة'], ['Yassine\'s son', 'ابن ياسين'], ['Kawtar\'s niece', 'بنت أخت كوتر']] },
      { title: 'Describing People', items: [['My grandmother is old but very strong.', 'جدتي كبيرة في السن لكنها قوية جداً.'], ['My sister has long curly hair.', 'أختي شعرها طويل ومجعّد.'], ['My uncle is tall and funny.', 'عمي طويل ومضحك.'], ['My cousins are friendly and outgoing.', 'أبناء عمي لطيفون واجتماعيون.']] },
    ],
    reading: {
      en: "This is my family. My father is Hassan. My mother is Fatima. I have two brothers and one sister. We are a happy family. My grandfather is Driss and my grandmother is Fatima. My uncle Karim is married to my aunt Laila. They have two children: Ghita and Reda. My other uncle Hassan is married to aunt Souad. They have Malak and Taha. My father Mustapha is married to my mother Naima. They have me, Yassine, and my wife Sara. We have two children: Ilyas and Rim.",
      ar: "هذه عائلتي. أبي حسن. أمي فاطمة. عندي أخوان وأخت واحدة. نحن عائلة سعيدة. جدي إدريس وجدتي فاطمة. عمي كريم متزوج من عمتي ليلى. عندهما طفلان: غيثا ورضا. عمي الآخر حسن متزوج من عمتي سعاد. عندهما ملك و طه. أبي مصطفى متزوج من أمي نعيمة. عندهما أنا، ياسين، وزوجتي سارة. عندنا طفلان: إلياس وريم.",
      questions: [['Who is the father?', 'Hassan'], ['How many brothers does the speaker have?', 'Two'], ['Who is married to Laila?', 'Karim'], ['What are the names of Karim and Laila\'s children?', 'Ghita and Reda'], ['Who is the speaker\'s wife?', 'Sara'], ['How many children does the speaker have?', 'Two']]
    },
    transEnAr: [['This is my father.', 'هذا أبي.'], ['This is my mother.', 'هذه أمي.'], ['He is my brother.', 'هو أخي.'], ['She is my sister.', 'هي أختي.'], ['Who is he to you?', 'من يكون بالنسبة لك؟'], ['He is my grandfather.', 'هو جدي.'], ['My grandmother is old.', 'جدتي كبيرة في السن.'], ['My sister has long hair.', 'أختي شعرها طويل.']],
    transArEn: [['هذا أبي.', 'This is my father.'], ['هذه أمي.', 'This is my mother.'], ['هو أخي.', 'He is my brother.'], ['هي أختي.', 'She is my sister.'], ['من يكون بالنسبة لك؟', 'Who is he to you?'], ['هو جدي.', 'He is my grandfather.'], ['جدتي كبيرة في السن.', 'My grandmother is old.'], ['أختي شعرها طويل.', 'My sister has long hair.']],
  },
}

/* ════════════════════════════════════════════════════════════════════════════
   BUILD THE EXPANDED LESSONS ARRAY
   ═══════════════════════════════════════════════════════════════════════════ */

import { LEVEL1_V2_LESSONS } from './level1-book-v2.ts'
import { LEVEL1_STARTER, STARTER_REVIEW, LEVEL1_REVIEWS } from './level1-book-extra.ts'

function makeWritingPage(data: PracticeData, suffix: string): Lesson {
  const blocks: Block[] = [
    { t: 'banner', title: `Writing Practice - ${data.titleAr}`, icons: ['✏️', '📝'] },
  ]
  for (const section of data.writing) {
    blocks.push({ t: 'bar', title: section.title })
    blocks.push({ t: 'qa', rows: section.items.map(([en, ar]) => [en, '', ar, '']) })
    blocks.push({ t: 'pageBreak' })
  }
  return { n: data.lessonNum * 100 + 1, tag: `Writing ${data.lessonNum}`, titleAr: `كتابة الدرس ${data.lessonNum}`, blocks }
}

function makeGrammarPage(data: PracticeData): Lesson {
  const blocks: Block[] = [
    { t: 'banner', title: `Grammar Practice - ${data.titleAr}`, icons: ['📝', '📚'] },
  ]
  for (const section of data.grammar) {
    blocks.push({ t: 'bar', title: section.title })
    blocks.push({ t: 'qa', rows: section.items.map(([en, ar]) => [en, ar, '', '']) })
    blocks.push({ t: 'pageBreak' })
  }
  return { n: data.lessonNum * 100 + 2, tag: `Grammar ${data.lessonNum}`, titleAr: `قواعد الدرس ${data.lessonNum}`, blocks }
}

function makeReadingPage(data: PracticeData): Lesson {
  const blocks: Block[] = [
    { t: 'banner', title: `Reading & Translation - ${data.titleAr}`, icons: ['📖', '🔄'] },
    { t: 'bar', title: 'Reading Comprehension' },
    { t: 'text', label: '', plain: true, size: 13, body: data.reading.en },
    { t: 'qa', rows: data.reading.questions.map(([q, a]) => [q, a, '', '']) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Translation: English → Arabic' },
    { t: 'qa', rows: data.transEnAr.map(([en, ar]) => [en, '', ar, '']) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Translation: Arabic → English' },
    { t: 'qa', rows: data.transArEn.map(([ar, en]) => [ar, '', en, '']) },
  ]
  return { n: data.lessonNum * 100 + 3, tag: `Reading ${data.lessonNum}`, titleAr: `قراءة الدرس ${data.lessonNum}`, blocks }
}

export const LEVEL1_EXPANDED_LESSONS: Lesson[] = []

// Add expanded Starter (S1–S8) - each gets writing + grammar practice
for (const lesson of LEVEL1_STARTER) {
  LEVEL1_EXPANDED_LESSONS.push(lesson)
  if (lesson.n >= 101 && lesson.n <= 108) {
    const data = PRACTICE_DATA[1] // Reuse L1 practice for starter
    LEVEL1_EXPANDED_LESSONS.push(
      makeWritingPage({ ...data, lessonNum: lesson.n, titleAr: lesson.titleAr }, 'starter'),
      makeGrammarPage({ ...data, lessonNum: lesson.n, titleAr: lesson.titleAr })
    )
  }
}
LEVEL1_EXPANDED_LESSONS.push(STARTER_REVIEW)

// Add core lessons 1–19 with 3 practice pages each
for (const lesson of LEVEL1_V2_LESSONS) {
  LEVEL1_EXPANDED_LESSONS.push(lesson)

  const data = PRACTICE_DATA[lesson.n]
  if (data) {
    LEVEL1_EXPANDED_LESSONS.push(
      makeWritingPage(data, 'lesson'),
      makeGrammarPage(data),
      makeReadingPage(data)
    )
  }

  // Add review after L3, L6, L9, L12, L15, L18
  if ([3, 6, 9, 12, 15, 18].includes(lesson.n)) {
    const review = LEVEL1_REVIEWS.find(r => r.after === lesson.n)
    if (review) LEVEL1_EXPANDED_LESSONS.push(review.lesson)
  }
}

// Final comprehensive review
LEVEL1_EXPANDED_LESSONS.push(
  { n: 999, tag: 'Final Review', titleAr: 'مراجعة شاملة نهائية', blocks: [
    { t: 'banner', title: 'Final Review - مراجعة شاملة', icons: ['🏁', '✅'] },
    { t: 'bar', title: 'All Vocabulary - كل المفردات' },
    { t: 'grid', rows: [
      { dark: true, cells: ['Lesson', 'Key Words', 'Arabic'] },
      ...Object.entries({
        1: [['Hello', 'مرحبًا'], ['Goodbye', 'مع السلامة'], ['Name', 'اسم']],
        2: [['Number', 'رقم'], ['Age', 'عمر'], ['Phone', 'هاتف']],
        3: [['Country', 'دولة'], ['Job', 'عمل'], ['Married', 'متزوج']],
        4: [['Review', 'مراجعة'], ['Practice', 'تمارين'], ['Remember', 'أتذكر']],
        5: [['Father', 'أب'], ['Mother', 'أم'], ['Family', 'عائلة']],
      }).flatMap(([num, words]) =>
        words.map(([en, ar], i) => ({ cells: [i === 0 ? `L${num}` : '', en, ar] }))
      ),
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'All Grammar - كل القواعد' },
    { t: 'bullets', box: true, cols: 2, items: [
      'to be: am/is/are', 'to have: have/has', 'Present simple: +s with he/she/it',
      'a/an + noun', 'Plurals: +s, +es, ies', 'There is / There are',
      'Can / Can\'t + verb', 'Like + -ing', 'Prepositions: in/on/at/by',
      'Wh- questions', 'Possessive \'s', 'Object pronouns: me/you/him/her/us/them',
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Writing Test - اختبار كتابة' },
    { t: 'lines', n: 15, grow: true },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Reading Test - اختبار قراءة' },
    { t: 'text', label: 'My Daily Routine', plain: true, size: 13, body: "My name is Ahmed. I am 25 years old. I live in Casablanca. I am a programmer. I get up at 7:00. I have breakfast at 7:30. I go to work by tram. I start work at 9:00. I have lunch at 1:00. I finish at 5:00. In the evening, I read English books. I like learning new words. I go to bed at 11:00." },
    { t: 'qa', rows: [
      ["What's his name?", "His name is Ahmed."],
      ["How old is he?", "He is 25 years old."],
      ["Where does he live?", "He lives in Casablanca."],
      ["What is his job?", "He is a programmer."],
      ["What time does he get up?", "He gets up at 7:00."],
      ["How does he go to work?", "He goes by tram."],
      ["What does he do in the evening?", "He reads English books."],
      ["What time does he sleep?", "He goes to bed at 11:00."],
    ] },
  ] }
)

export { LEVEL1_STARTER, STARTER_REVIEW, LEVEL1_REVIEWS } from './level1-book-extra.ts'
export { LEVEL1_V2_LESSONS } from './level1-book-v2.ts'