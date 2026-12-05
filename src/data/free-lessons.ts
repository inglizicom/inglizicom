/**
 * The free preview of the A0 → A1 course on its page: four real lessons from the
 * academy's course (the first video of each of the first four units), each
 * followed by a short exercise, then the outline of the rest.
 *
 * Only the four open lessons carry a YouTube id, so the paid videos never reach
 * the browser. The exercises are written by hand from the lesson notes in the
 * course; each question has exactly one right answer (tests/unit/free-lessons).
 */

export type Exercise =
  /** Pick the one right answer; `choices[0]` is it (the screen shuffles). */
  | { kind: 'choose'; q: string; ar: string; choices: [string, string, string]; why: string }
  /** Put the words back in order. */
  | { kind: 'order'; ar: string; words: string[]; why: string }

export interface FreeLesson { unit: number; title: string; en: string; youtubeId: string; exercises: Exercise[] }

const choose = (q: string, ar: string, choices: [string, string, string], why: string): Exercise => ({ kind: 'choose', q, ar, choices, why })
const order = (ar: string, sentence: string, why: string): Exercise => ({ kind: 'order', ar, words: sentence.split(' '), why })

export const FREE_LESSONS: FreeLesson[] = [
  {
    unit: 1, title: 'التحيات', en: 'Greetings', youtubeId: 'Tbg-6WCCH2A',
    exercises: [
      choose('It is 8 in the morning. You meet your teacher. You say:', 'الساعة الثامنة صباحًا وتلتقي أستاذك. ماذا تقول؟', ['Good morning.', 'Good night.', 'Goodbye.'], '«Good morning» تحية الصباح. «Good night» تقال قبل النوم أو عند الوداع ليلًا.'),
      choose('What’s your name?', 'ما الجواب المناسب؟', ['My name is Sara.', 'I am fine.', 'I am from Morocco.'], 'السؤال عن الاسم، فنجيب: My name is …'),
      choose('How are you?', 'ما الجواب المناسب؟', ['I am fine, thank you.', 'My name is Ali.', 'It is Monday.'], '«How are you?» سؤال عن الحال، فنجيب: I am fine.'),
      choose('My name ___ Hamza.', 'أكمل الجملة.', ['is', 'am', 'are'], 'مع «My name» (مفرد غائب) نستعمل is.'),
      order('كوّن سؤالًا: كيف تتهجّى اسمك؟', 'How do you spell your name?', 'ترتيب السؤال: أداة السؤال، ثم do، ثم الفاعل، ثم الفعل.'),
      choose('You will see your friend tomorrow. You say:', 'ستلتقي صديقك غدًا. ماذا تقول عند الوداع؟', ['See you tomorrow.', 'Good morning.', 'Nice to meet you.'], '«See you tomorrow» معناها: أراك غدًا.'),
    ],
  },
  {
    unit: 2, title: 'محادثة شاملة', en: 'Full conversation', youtubeId: 'aZvtFSZ1uj4',
    exercises: [
      choose('Where are you from?', 'ما الجواب المناسب؟', ['I am from Morocco.', 'I am 27 years old.', 'No, I am not.'], '«Where … from?» سؤال عن البلد.'),
      choose('What is your nationality?', 'ما الجواب الصحيح؟', ['I am Moroccan.', 'I am Morocco.', 'I am from Moroccan.'], 'Morocco اسم البلد، و Moroccan هي الجنسية.'),
      choose('I am ___ barber.', 'أكمل الجملة.', ['a', 'an', 'the one'], 'قبل المهنة المبدوءة بصوت ساكن نضع a.'),
      choose('How old are you?', 'ما الجواب الصحيح؟', ['I am 27 years old.', 'I have 27 years.', 'I am 27 years.'], 'في الإنجليزية العمر يقال بـ I am وليس I have، ومعه years old.'),
      choose('Are you married?', 'أنت أعزب. بماذا تجيب؟', ['No, I am not. I am single.', 'No, I do not. I am single.', 'Yes, I am. I am single.'], 'السؤال بـ Are فالجواب بـ I am / I am not. و single معناها أعزب.'),
      order('كوّن سؤالًا: ما مهنتك؟', 'What is your job?', 'أداة السؤال، ثم is، ثم الباقي.'),
      order('كوّن سؤالًا: من أين أنت؟', 'Where are you from?', 'حرف الجر from يأتي في آخر السؤال.'),
    ],
  },
  {
    unit: 3, title: 'مفردات العائلة', en: 'Family', youtubeId: 'KbNjIxM3yeI',
    exercises: [
      choose('My father’s brother is my ___.', 'أخو أبي هو …', ['uncle', 'aunt', 'cousin'], 'uncle: العم أو الخال. aunt: العمة أو الخالة.'),
      choose('My mother’s mother is my ___.', 'أم أمي هي …', ['grandmother', 'aunt', 'sister'], 'grandmother: الجدة.'),
      choose('Adil is Maysoun’s husband. Maysoun is Adil’s ___.', 'عادل زوج ميسون. فميسون هي … عادل.', ['wife', 'daughter', 'sister'], 'husband: الزوج، و wife: الزوجة.'),
      choose('My brother’s son is my ___.', 'ابن أخي هو …', ['nephew', 'niece', 'cousin'], 'nephew: ابن الأخ أو الأخت. niece: بنت الأخ أو الأخت.'),
      choose('My uncle’s children are my ___.', 'أبناء عمي هم …', ['cousins', 'nephews', 'grandchildren'], 'cousins: أبناء العم والخال والعمة والخالة.'),
      choose('The opposite of “tall” is ___.', 'عكس «طويل» هو …', ['short', 'thin', 'weak'], 'tall طويل وعكسها short قصير. thin نحيف، weak ضعيف.'),
      choose('My parents ___ generous.', 'أكمل الجملة.', ['are', 'is', 'am'], 'parents جمع، فنستعمل are.'),
      order('كوّن جملة: أخي طويل جدًا.', 'My brother is very tall.', 'الفاعل، ثم is، ثم very قبل الصفة.'),
    ],
  },
  {
    unit: 4, title: 'عرّف بنفسك', en: 'Introduce yourself', youtubeId: 'T9Kqqmh_4XY',
    exercises: [
      choose('I ___ in Oued-Zem.', 'أكمل: أنا أسكن في وادي زم.', ['live', 'lives', 'am live'], 'مع I يأتي الفعل دون s: I live.'),
      choose('She ___ in Cairo.', 'أكمل: هي تسكن في القاهرة.', ['lives', 'live', 'living'], 'مع he و she نضيف s للفعل: she lives.'),
      choose('This is my friend. ___ name is Salma.', 'سلمى صديقتي. أكمل.', ['Her', 'His', 'She'], 'Her للمؤنث و His للمذكر. She ضمير فاعل لا يدل على الملكية.'),
      choose('___ do you live? — I live in Rabat.', 'اختر أداة السؤال.', ['Where', 'Who', 'When'], 'Where للسؤال عن المكان.'),
      choose('___ is your birthday? — It is in July.', 'اختر أداة السؤال.', ['When', 'Where', 'Who'], 'When للسؤال عن الوقت.'),
      order('كوّن جملة: أنا أستاذ للغة الإنجليزية.', 'I am an English teacher.', 'English تبدأ بصوت متحرك، فنضع an، والصفة قبل المهنة.'),
      order('كوّن سؤالًا: كم عمرك؟', 'How old are you?', 'How old معًا في أول السؤال، ثم are، ثم you.'),
    ],
  },
]

/** The whole course as the student gets it: unit title and its lessons' titles. */
export const OUTLINE: { unit: string; lessons: string[] }[] = [
  { unit: 'الوحدة الأولى', lessons: ['التحيات - Greetings', 'الدرس الثاني', 'الدرس الثالث (1)', 'الدرس الثالث (2)'] },
  { unit: 'الوحدة الثانية', lessons: ['محادثة شاملة'] },
  { unit: 'الوحدة الثالثة', lessons: ['مفردات العائلة', 'التكلم عن العائلة', 'الوصف: أسئلة وأجوبة'] },
  { unit: 'الوحدة الرابعة', lessons: ['عرّف بنفسك', 'تكوين الأسئلة - WH-Questions', 'المحادثة', 'تكوين الجمل من الصفر'] },
  { unit: 'الوحدة الخامسة', lessons: ['مفردات القسم', 'عبارات التلميذ والمعلم'] },
  { unit: 'الوحدة السادسة', lessons: ['تصريف الأفعال والروابط'] },
  { unit: 'الوحدة السابعة', lessons: ['مفردات أثاث المنزل', 'تكوين الجمل والأسئلة'] },
  { unit: 'الوحدة الثامنة', lessons: ['الأنشطة اليومية (1)', 'الأنشطة اليومية (2)', 'الأنشطة اليومية (3)', 'الأنشطة اليومية (4)'] },
  { unit: 'الوحدة التاسعة', lessons: ['أيام الأسبوع وظروف الحال'] },
  { unit: 'الوحدة العاشرة', lessons: ['الطعام الذي أحبه', 'المشروب الذي أحبه'] },
  { unit: 'الوحدة الحادية عشرة', lessons: ['وسائل النقل', 'أسماء الإشارة'] },
  { unit: 'الوحدة الثانية عشرة', lessons: ['الأماكن والاتجاهات', 'مفردات عامة ومرافق'] },
  { unit: 'الوحدة الثالثة عشرة', lessons: ['المهن والأفعال', 'التعبير عن القدرة: Can / Can’t'] },
  { unit: 'الوحدة الأخيرة', lessons: ['الهوايات ووقت الفراغ'] },
]

export const LESSON_COUNT = OUTLINE.reduce((n, u) => n + u.lessons.length, 0)
