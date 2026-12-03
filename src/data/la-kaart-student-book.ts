/**
 * LA KAART ENGLISH Student Book - Complete 200-page curriculum
 * Level: A0 → A1 (beginner, for absolute beginners or those who forgot school English)
 * Moroccan context: all content set in Moroccan daily life, using Darija Arabic parallels
 *
 * Pedagogical approach:
 * - Spiraling vocabulary: words recycled across lessons
 * - Practical expressions for real Moroccan situations
 * - Arabic-English comparison points built in
 * - Progress from words → sentences → conversations → reading → review
 * - Each lesson: 5 pages (picture words, word groups, practice, talk, read)
 *
 * Structure: 25 lessons (Lesson 20 is a review) × 5 pages each = 100 content pages + front/back matter = ~200 pages
 */

import type { VocabUnit } from './workbook/vocab-book.ts'
import { v, g, d, tr, pairs } from './workbook/vocab-book.ts'

/* ********************************************************************************
 * LESSON 1 · Greetings & introductions
 * Functions: greet, introduce yourself, spell name, say please/thank you/sorry
 * ******************************************************************************** */

export const LESSON_1: VocabUnit = {
  n: 1, icon: '👋',
  vocab: v(
    '🤗 | Welcome! | مرحبًا بك! | Welcome to our class, Sara! | مرحبًا بك في قسمنا يا سارة!',
    '🙏 | please | من فضلك | Sit down, please. | اجلس من فضلك.',
    '😊 | Thank you. | شكرًا لك. | Thank you, teacher! | شكرًا لك يا أستاذ!',
    "🙂 | you are welcome. | عفوًا. | Thank you! you are welcome. | شكرًا! عفوًا.",
    "😔 | Sorry. | آسف. | Sorry, I am late. | آسف، لقد تأخرت.",
    '🙋 | Excuse me. | عذرًا. | Excuse me, are you Mr Alami? | عذرًا، هل أنت السيد العلمي؟',
    '👨 | Mr | السيد | Good morning, Mr Bennani. | صباح الخير يا سيد بناني.',
    '👩 | Mrs / Miss | السيدة / الآنسة | This is Mrs Tazi, our teacher. | هذه السيدة التازي،ستاذnast.',
    '🪪 | first name | الاسم الشخصي | My first name is Omar. |اسمي الشخصي هو عمر.',
    '👪 | family name | الاسم العائلي | My family name is Alaoui. |اسمي العائلي هو العلوي.',
  ),
  groups: [
    g('🙂', 'Feelings', 'المشاعر', 'happy=سعيد|sad=حزين|angry=غاضب|worried=قلق|OK=لا بأس|not bad=لا بأس به|scared=خائف|excited=متحمّس|sick=مريض|bored=ضجِر'),
    g('👥', 'People', 'الناس', 'man=رجل|woman=امرأة|boy=ولد|girl=بنت|friend=صديق|teacher=أستاذ|student=طالب|person=شخص|lady=سيدة|people=ناس'),
    g('🔤', 'Spelling words', 'كلمات التهجئة', 'letter=حرف|capital letter=حرف كبير|small letter=حرف صغير|double=مزدوج|vowel=حرف متحرك|alphabet=الأبجدية|spell=تهجّى|say=يقول|repeat=يكرّر|again=مرة أخرى'),
  ],
  talks: [
    d('Friendly | ودّي', 'Meeting a neighbour | لقاء جار', 'Nabil | Hana', [
      ["Hi! I am Nabil. I am your new neighbour.", 'مرحبًا! أنا نبيل. أنا جارك الجديد.'],
      ["Welcome, Nabil! I am Hana. Nice to meet you.", 'مرحبًا بك يا نبيل! أنا هناء. تشرّفت بمعرفتك.'],
      ['Nice to meet you too. How are you?', 'تشرّفت بمعرفتك أيضًا. كيف حالك؟'],
      ["I am a bit tired today. And you?", 'أنا متعبة قليلًا اليوم. وأنت؟'],
      ['Not bad, thanks. See you later!', 'لا bs، شكرًا. أراك لاحقًا!'],
      ['Bye, Nabil!', 'مع السلامة يا نبيل!'],
    ]),
    d('Polite | مهذّب', 'At the bank | في البنك', 'Clerk | Mrs Fassi', [
      ['Good morning, madam. Can I help you?', 'صباح الخير ياسيدتي. هل يمكنني مساعدتك؟'],
      ['Good morning. Yes, please.', 'صباح الخير. نعم، من فضلك.'],
      ["what is your family name, please?", 'ما اسمك العائلي، من فضلك؟'],
      ['Fassi. F-A-S-S-I.', 'الفاسي، حرفًا حرفًا.'],
      ['Thank you, Mrs Fassi. One moment, please.', 'شكرًا لك يا سيدة الفاسي. لحظة من فضلك.'],
      ["Thank you. you are very kind.", 'شكرًا لك. أنت لطيف جدًا.'],
    ]),
  ],
  ask: tr([
    ['How are you today?', 'كيف حالك اليوم?'],
    ["How's it going?", 'كيف الأحوال?'],
    ["what is your first name?", 'ما اسمك الشخصي?'],
    ['How do you spell that?', 'كيف تتهجّى ذلك?'],
  ]),
  answer: tr([
    ["I am great, thanks.", 'أنا بخير جدًا، شكرًا.'],
    ['Not bad. And you?', 'لاäb. وأنت؟'],
    ["it is Omar.", 'إنه عمر.'],
    ['O-M-A-R.', 'حرفًا حرفًا.'],
  ]),
  reading: {
    icon: '🏫', title: 'A new student', titleAr: 'طالبة جديدة',
    text: "Hello! My name is Meryem. I am a new student at an English school in Fes. My teacher is Mrs Bennani. She is very kind. In class, we say 'Good morning' and 'How are you?'. I always say 'I am fine, thank you.' My friend Ali sits next to me. He is from Ifrane. We spell our names in English: M-E-R-Y-E-M and A-L-I. After class, we say 'Goodbye! See you tomorrow!'",
    gloss: pairs('new=جديد|school=مدرسة|kind=لطيفة|class=القسم|next to=بجانب'),
    tf: [
      { s: 'Meryem is a new student.', ok: true },
      { s: 'Her teacher is a man.', ok: false },
      { s: 'Ali is from Fes.', ok: false },
    ],
    qs: [
      { q: "Where is Meryem's school?", a: 'In Fes.' },
      { q: 'Who is Ali?', a: "Meryem's friend." },
    ],
  },
}

/* ********************************************************************************
 * LESSON 2 · Numbers, age & phone
 * Functions: count, tell age, give phone number, talk about birthdays
 * ******************************************************************************** */

export const LESSON_2: VocabUnit = {
  n: 2, icon: '🔢',
  vocab: v(
    '🎂 | birthday | عيد ميلاد | My birthday is in May. | عيد ميلادي في شهر ماي.',
    '📞 | call | يتصل | Call me tomorrow, please. | اتصل بي غدًا من فضلك.',
    '📱 | mobile number | رقم الهاتف المحمول | Can I have your mobile number? | هل يمكنني الحصول على رقم هاتفك المحمول؟',
    "📧 | email address | البريد الإلكتروني | what is your email address? | ما بريدك الإلكتروني؟",
    "👶 | young | صغير السن | My brother is young. He's five. | أخي صغير السن. عمره خمس سنوات.",
    "👴 | old | كبير السن | My grandfather is old. He's eighty. | جدي كبير في السن. عمره ثمانون سنة.",
    '🔢 | count | يعدّ | Count from one to ten. | عُدّ من واحد إلى عشرة.',
    '➕ | plus | زائد | Two plus three is five. | اثنان زائد ثلاثة يساوي خمسة.',
    '➖ | minus | ناقص | Ten minus four is six. | عشرة ناقص أربعة يساوي ستة.',
    '💰 | How much? | بكم؟ | How much is this bag? | بكم هذه الحقيبة؟',
  ),
  groups: [
    g('💯', 'Big numbers', 'الأعداد الكبيرة', 'one hundred=مئة|two hundred=مئتان|five hundred=خمسمئة|one thousand=ألف|first=الأول|second=الثاني|third=الثالث|half=نصف|a dozen=ازدادية (اثنا عشر)|million=مليون'),
    g('📅', 'Months', 'الشهور', 'January=يناير|February=فبراير|March=مارس|April=أبريل|May=ماي|June=يونيو|July=يوليوز|August=غشت|September=شتنبر|October=أكتوبر|November=نونبر|December=دجنبر'),
    g('🎉', 'Age and birthdays', 'العمر وأعياد الميلاد', 'child=طفل|teenager=مراهق|adult=بالغ|birthday cake=كعكة عيد الميلاد|candles=شموع|balloons=بالونات|present=هدية|Happy birthday!=عيد ميلاد سعيد!|years old=سنة من العمر|born=مولود'),
  ],
  talks: [
    d('Friendly | ودّي', 'A birthday | عيد ميلاد', 'Sara | Adam', [
      ['Happy birthday, Adam!', 'عيد ميلاد سعيد يا آدم!'],
      ['Thank you, Sara!', 'شكرًا يا سارة!'],
      ['How old are you today?', 'كم عمرك اليوم?'],
      ["I am sixteen.", 'عمري ست عشرة سنة.'],
      ['Here is a present for you.', 'هذه هدية لك.'],
      ["Wow, thank you! you are very kind!", 'رائع، شكرًا! أنت لطيفة جدًا.'],
    ]),
    d('On the phone | على الهاتف', 'A wrong number | رقم خاطئ', 'Man | Lina', [
      ['Hello? Is this Karim?', 'ألو؟ هل هذا كريم?'],
      ['No, sorry. This is Lina.', 'لا، آسفة. أنا لينا.'],
      ['Is this 0661 22 45 80?', 'هل هذا هو الرقم 0661 22 45 80?'],
      ["No, it is 0661 22 45 18.", 'لا، إنه 0661 22 45 18.'],
      ['Oh, sorry! Wrong number.', 'آه، آسف! رقم خاطئ.'],
      ['No problem. Goodbye!', 'لا مشكلة. مع السلامة!'],
    ]),
  ],
  ask: tr([
    ['When is your birthday?', 'متى عيد ميلادك?'],
    ['How old is your brother?', 'كم عمر أخيك?'],
    ['Can I have your number?', 'هل يمكنني الحصول على رقمك?'],
    ['How much is it?', 'بكم هذا?'],
  ]),
  answer: tr([
    ["it is in March.", 'إنه في شهر مارس.'],
    ["He's twelve.", 'عمره اثنتا عشرة سنة.'],
    ["Sure. it is 0700 12 34 56.", 'طبعًا. إنه 0700 12 34 56.'],
    ["it is twenty dirhams.", 'إنه بعشرين درهمًا.'],
  ]),
  reading: {
    icon: '🎂', title: "Grandma's birthday", titleAr: 'عيد ميلاد الجدة',
    text: "Today is a big day in our family. it is my grandmother's birthday. She is seventy-five years old! My mother makes a big cake with many candles. My little brother is six, and he counts the candles: one, two, three, four… My uncle calls from France. His phone number is very long! We sing 'Happy birthday' in Arabic and in English. Grandma is very happy. She says, 'Thank you, my children!'",
    gloss: pairs('big=كبير|cake=كعكة|candles=شموع|little=صغير|sing=نغنّي'),
    tf: [
      { s: 'Grandma is seventy-five.', ok: true },
      { s: 'The uncle calls from Spain.', ok: false },
      { s: 'They sing in Arabic and in English.', ok: true },
    ],
    qs: [
      { q: 'How old is the little brother?', a: 'He is six.' },
      { q: 'Who calls from France?', a: 'The uncle.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 3 · Countries, jobs & marital status
 * Functions: say where you are from, name your job, marital status
 * ******************************************************************************** */

export const LESSON_3: VocabUnit = {
  n: 3, icon: '🌍',
  vocab: v(
    '🌍 | country | دولة | Morocco is a beautiful country. | المغرب دولة جميلة.',
    '🏙️ | city | مدينة | Casablanca is a big city. | الدار البيضاء مدينة كبيرة.',
    '🏡 | live in | يسكن في | I live in Agadir. | أسكن في أكادير.',
    '🗣️ | language | لغة | I speak two languages: Arabic and French. | أتكلم لغتين: العربية والفرنسية.',
    "💼 | job | مهنة | what is your job? | ما مهنتك?",
    '🏢 | work in | يعمل في | She works in a bank. | تعمل في بنك.',
    '🧑‍💼 | boss | المدير | My boss is very nice. | مديري لطيف جدًا.',
    '🎓 | retired | متقاعد | My father is retired. | أبي متقاعد.',
    '🔎 | unemployed | عاطل عن العمل | He is unemployed. He is looking for a job. | هو عاطل عن العمل. يبحث عن عمل.',
    '💍 | husband / wife | زوج / زوجة | Her husband is a pilot. | زوجها طيار.',
  ),
  groups: [
    g('🗺️', 'More countries', 'دول أخرى', 'Algeria=الجزائر|Mauritania=موريتانيا|Senegal=السنغال|Portugal=البرتغال|Belgium=بلجيكا|the Netherlands=هولندا|Canada=كندا|Japan=اليابان|Brazil=البرازيل|Qatar=قطر'),
    g('🧑‍🔧', 'More jobs', 'مهن أخرى', 'carpenter=نجّار|nurse=مرّض|waiter=نادل|shopkeeper=صاحب محل|builder=بنّاء|lawyer=محامٍ|dentist=طبيب أسنان|accountant=محاسب|baker=خبّاز|pharmacist=صيدلي'),
    g('🗣️', 'Languages', 'اللغات', 'Arabic=العربية|Amazigh=الأمازيغية|Darija=الدارجة|French=الفرنسية|English=الإنجليزية|Spanish=الإسبانية|German=الألمانية|Italian=الإيطالية|Chinese=الصينية|Portuguese=البرتغالية'),
  ],
  talks: [
    d('Friendly | ودّي', 'At a wedding | في عرس', 'Omar | Julie', [
      ['Hi! Are you a friend of the bride?', 'مرحبًا! هل أنتِ صديقة العروس?'],
      ["Yes, I am. I am Julie. I am from Belgium.", 'نعم. أنا جولي. أنا من بلجيكا.'],
      ['Welcome to Morocco! Do you speak Arabic?', 'مرحبًا بك في المغرب! هل تتكلمين العربية?'],
      ['A little. I speak French and English.', 'قليلًا. أتكلم الفرنسية والإنجليزية.'],
      ['What do you do in Belgium?', 'ماذا تعملين في بلجيكا?'],
      ["I am a dentist. And you?", 'أنا طبيبة أسنان. وأنت؟'],
    ]),
    d('Questions | أسئلة', 'A form | استمارة', 'Clerk | Youssef', [
      ["what is your nationality?", 'ما جنسيتك?'],
      ["I am Moroccan.", 'أنا مغربي.'],
      ['What do you do?', 'ما عملك?'],
      ["I am a baker. I work in Tangier.", 'أنا خبّاز. أعمل في طنجة.'],
      ['Are you married?', 'هل أنت متزوج?'],
      ['Yes, I am. My wife is a nurse.', 'نعم. زوجتي ممرّضة.'],
    ]),
  ],
  ask: tr([
    ['Do you live in a big city?', 'هل تسكن في مدينة كبيرة?'],
    ['What languages do you speak?', 'ما اللغات التي تتكلمها?'],
    ['Where do you work?', 'أين تعمل?'],
    ['Is your sister married?', 'هل أختك متزوجة?'],
  ]),
  answer: tr([
    ['Yes, I live in Salé.', 'نعم، أسكن في سلا.'],
    ['Arabic, French and a little English.', 'العربية والفرنسية وقليلًا من الإنجليزية.'],
    ['I work in a hotel.', 'أعمل في فندق.'],
    ["No, she's single.", 'لا، إنها عزباء.'],
  ]),
  reading: {
    icon: '🌍', title: 'A family of many countries', titleAr: 'عائلة من دول كثيرة',
    text: "Hello, my name is Samir. I am Moroccan and I live in Marrakech. I am a waiter in a big hotel. My wife, Anna, is from Portugal. She is a teacher. She speaks Portuguese, French and a little Arabic. My brother Karim lives in Canada. He is a lawyer and he is married to a Canadian woman. My sister Nora is single. She is a nurse in Rabat. In our family, we speak four languages!",
    gloss: pairs('waiter=نادل|hotel=فندق|married to=متزوج من|single=عزباء|four=أربع'),
    tf: [
      { s: 'Samir is a waiter.', ok: true },
      { s: 'Anna is from Spain.', ok: false },
      { s: 'Nora is married.', ok: false },
    ],
    qs: [
      { q: 'Where does Karim live?', a: 'In Canada.' },
      { q: 'What does Anna do?', a: 'She is a teacher.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 4 · First day at the course
 * Functions: register, understand timetable, ask questions
 * ******************************************************************************** */

export const LESSON_4: VocabUnit = {
  n: 4, icon: '🏫',
  vocab: v(
    '🏫 | language school | مدرسة لغات | I study at a language school. | أدرس في مدرسة لغات.',
    '📋 | register | يسجّل | I want to register for the English course. | أريد أن أسجّل في دورة الإنجليزية.',
    '🗓️ | timetable | جدول الحصص | Here is your timetable. | هذا جدول حصصك.',
    '🧑‍🤝‍🧑 | classmate | زميل في القسم | My classmate is from Oujda. | زميلي في القسم من وجدة.',
    '🎒 | bring | يُحضر | Bring a notebook tomorrow. | أحضر دفترًا غدًا.',
    '❓ | ask a question | يطرح سؤالًا | Can I ask a question? | هل يمكنني أن أطرح سؤالًا؟',
    '✅ | answer | يجيب | Answer the question, please. | أجب عن السؤال من فضلك.',
    '👂 | understand | يفهم | I understand now. | فهمت الآن.',
    '🤝 | partner | شريك في التمرين | Work with your partner. | اشتغل مع شريكك.',
    '📍 | here / there | هنا / هناك | Sit here, please. | اجلس هنا من فضلك.',
  ),
  groups: [
    g('📝', 'Personal information', 'المعلومات الشخصية', 'name=الاسم|ID card=بطاقة التعريف|age=العمر|date of birth= تاريخ الازدياد|place of birth=مكان الازدياد|nationality=الجنسية|postcode=الرمز البريدي|phone number=رقم الهاتف|email=البريد الإلكتروني|signature=التوقيع'),
    g('🏫', 'At the course', 'في الدورة', 'level=مستوى|test=اختبار|lesson=درس|break=استراحة|fee=رسوم|certificate=شهادة|morning class=حصة صباحية|evening class=حصة مسائية|beginner=مبتدئ|group=مجموعة'),
    g('💬', 'Small talk', 'كلام التعارف', 'Really?=حقًا؟|Me too.=أنا أيضًا.|Great!=رائع!|Cool!=جميل!|Of course.=طبعًا.|No problem.=لا مشكلة.|Good luck!=بالتوفيق!|See you!=أراك!|Congratulations!=مبروك!|Same here.=وأنا كذلك.'),
  ],
  talks: [
    d('Polite | مهذّب', 'At the reception | في الاستقبال', 'Secretary | Amine', [
      ['Good afternoon. Can I help you?', 'مساء الخير. هل يمكنني مساعدتك؟'],
      ['Yes, please. I want to register for the English course.', 'نعم من فضلك. أريد التسجيل في دورة الإنجليزية.'],
      ["Of course. what is your name?", 'طبعًا. ما اسمك?'],
      ['Amine Saidi. I am a beginner.', 'أمين السعيدي. أنا مبتدئ.'],
      ['OK. The beginner class is on Monday evening.', 'حسنًا. قسم المبتدئين يوم الإثنين مساءً.'],
      ['Great. Thank you very much!', 'رائع. شكرًا جزيلًا!'],
    ]),
    d('Friendly | ودّي', 'The break | الاستراحة', 'Rania | Mehdi', [
      ['Hi! Are you in my group?', 'مرحبًا! هل أنت في مجموعتي?'],
      ["Yes! I am Mehdi. Is this your first day?", 'نعم! أنا مهدي. هل هذا يومك الأول?'],
      ['Yes, it is. I am a little nervous.', 'نعم. أنا متوترة قليلًا.'],
      ['Me too! Where are you from?', 'وأنا كذلك! من أين أنت?'],
      ["I am from Meknes. And you?", 'أنا من مكناس. وأنت؟'],
      ['Really? Me too! Good luck!', 'حقًا؟ وأنا أيضًا! بالتوفيق!'],
    ]),
  ],
  ask: tr([
    ['Is this the beginner class?', 'هل هذا قسم المبتدئين?'],
    ['What time is the break?', 'في أي ساعة الاستراحة?'],
    ['Can I sit here?', 'هل يمكنني الجلوس هنا?'],
    ['Do you understand?', 'هل فهمت?'],
  ]),
  answer: tr([
    ['Yes, it is. Come in!', 'نعم. تفضل بالدخول!'],
    ["At ten o'clock.", 'في الساعة العاشرة.'],
    ['Of course. Sit down.', 'طبعًا. اجلس.'],
    ["Yes, I do. / No, sorry.", 'نعم. / لا، آسف.'],
  ]),
  reading: {
    icon: '🏫', title: 'My first day', titleAr: 'يومي الأول',
    text: "My name is Fatima and I am forty years old. I am a housewife and I live in Tetouan. This week, I register for an English course. My children speak English, and I want to speak with them! On my first day, I am nervous. My classmates are friendly. Our teacher, Mr Khalid, is young and funny. We say our names, our ages and our jobs. After the lesson, I go home and say 'Hello!' to my children. They are very happy.",
    gloss: pairs('housewife=ربّة بيت|this week=هذا الأسبوع|want=أريد|friendly=ودودون|funny=مضحك'),
    tf: [
      { s: 'Fatima lives in Tetouan.', ok: true },
      { s: 'Her teacher is old.', ok: false },
      { s: 'Her children speak English.', ok: true },
    ],
    qs: [
      { q: 'How old is Fatima?', a: 'She is forty.' },
      { q: 'Why does Fatima learn English?', a: 'To speak with her children.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 5 · Family & describing people
 * Functions: family members, physical description, personality traits
 * ******************************************************************************** */

export const LESSON_5: VocabUnit = {
  n: 5, icon: '👨‍👩‍👧',
  vocab: v(
    '👨‍👩‍👧 | family | عائلة | I have a big family. | لديّ عائلة كبيرة.',
    '👶 | baby | رضيع | My sister has a new baby. | لأختي رضيع جديد.',
    '👯 | twins | توأمان | My cousins are twins. | أبناء عمي توأمان.',
    '🧔 | beard | لحية | My uncle has a long beard. | لعمي لحية طويلة.',
    '👓 | glasses | نظارات | My grandmother wears glasses. | جدتي تلبس نظارات.',
    '👀 | eyes | عينان | She has brown eyes. | عيناها بنّيتان.',
    '😊 | kind | طيّب | My aunt is very kind. | خالتي طيبة جدًا.',
    '🤫 | quiet | هادئ | My brother is quiet. | أخي هادئ.',
    '🗣️ | talkative | كثير الكلام | My cousin is talkative. | ابنة عمي كثيرة الكلام.',
    '🪞 | look like | يشبه | I look like my father. | أشبه أبي.',
  ),
  groups: [
    g('👀', 'Face and hair', 'الوجه والشعر', 'nose=أنف|mouth=فم|ears=أذنان|face=وجه|hair=شعر|blond=أشقر|dark=داكن|brown=بنّي|bald=أصلع|moustache=شارب'),
    g('🎨', 'Colours', 'الألوان', 'black=أسود|white=أبيض|red=أحمر|blue=أزرق|green=أخضر|yellow=أصفر|grey=رمادي|pink=وردي|orange=برتقالي|purple=بنفسجي'),
    g('🌟', 'More personality', 'صفات أخرى', 'polite=مؤدب|clever=ذكي|helpful=خدوم|patient=صبور|brave=شجاع|honest=صادق|cheerful=مرح|careful=حذر|lovely=لطيف|sporty=رياضي'),
  ],
  talks: [
    d('Friendly | ودّي', 'A family photo | صورة عائلية', 'Lina | Hamza', [
      ['Who is this in the photo?', 'من هذا في الصورة?'],
      ["that is my uncle Driss. He has a long beard.", 'هذا عمي إدريس. له لحية طويلة.'],
      ['And who is this girl with glasses?', 'ومن هذه البنت ذات النظارات?'],
      ["that is my cousin Aya. She's very clever.", 'هذه ابنة عمي آية. إنتالذكية جدًا.'],
      ['She looks like you!', 'إنها تشبهك!'],
      ['Yes! Everyone says that.', 'نعم! الجميع يقول ذلك.'],
    ]),
    d('Questions | أسئلة', 'My brother | أخي', 'Teacher | Salma', [
      ['Do you have brothers or sisters?', 'هل لديك إخوة أو أخوات?'],
      ['I have one brother.', 'لديّ أخ واحد.'],
      ['What does he look like?', 'كيف يبدو?'],
      ['He is tall and he has short black hair.', 'إنه طويل وشعره قصير وأسود.'],
      ['What is he like?', 'كيف هي شخصيته?'],
      ['He is funny and helpful.', 'إنه مضحك وخدوم.'],
    ]),
  ],
  ask: tr([
    ['Who is she?', 'من هي?'],
    ['What does your sister look like?', 'كيف تبدو أختك?'],
    ['What is your father like?', 'كيف هي شخصية أبيك?'],
    ['Who do you look like?', 'من تشبه?'],
  ]),
  answer: tr([
    ["She's my aunt.", 'إنها عمتي.'],
    ['She has long brown hair.', 'شعرها طويل وبنّي.'],
    ["He's calm and very kind.", 'إنه هادئ وطيب جدًا.'],
    ['I look like my mother.', 'أشبه أمي.'],
  ]),
  reading: {
    icon: '👨‍👩‍👧', title: 'My big family', titleAr: 'عائلتي الكبيرة',
    text: "My name is Ilyas and I am from Taza. I have a big family. My father is tall and he has a moustache. My mother is short and she has long black hair. She is very kind. I have two sisters. They are twins! They are ten years old and they look the same. My grandfather lives with us. He is old but he is very cheerful. On Fridays, my aunts and cousins visit us and we eat couscous together.",
    gloss: pairs('big=كبيرة|the same=متشابهتان|lives with us=يعيش معنا|visit=يزورون|together=معًا'),
    tf: [
      { s: 'Ilyas has two brothers.', ok: false },
      { s: 'The twins are ten.', ok: true },
      { s: 'His grandfather is sad.', ok: false },
    ],
    qs: [
      { q: "What does Ilyas's father look like?", a: 'He is tall and he has a moustache.' },
      { q: 'What do they eat on Fridays?', a: 'Couscous.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 6 · Introductions & Wh-questions
 * Functions: ask for address, describe where you live, Wh-questions
 * ******************************************************************************** */

export const LESSON_6: VocabUnit = {
  n: 6, icon: '❓',
  vocab: v(
    '🏠 | address | عنوان | what is your address? | ما عنوانك؟',
    '🏘️ | neighbourhood | حيّ | I live in a quiet neighbourhood. | أسكن في حيّ هادئ.',
    '👫 | live with | يعيش مع | I live with my parents. | أعيش مع والديّ.',
    '❤️ | love | يحب كثيرًا | I love my city. | أحب مدينتي كثيرًا.',
    '⭐ | favourite | مفضّل | My favourite colour is blue. | لوني المفضّل هو الأزرق.',
    '🎯 | free time | وقت الفراغ | In my free time, I read. | في وقت فراغي أقرأ.',
    '🗓️ | weekend | نهاية الأسبوع | I visit my family at the weekend. | أزور عائلتي في نهاية الأسبوع.',
    '🤔 | Which? | أيّ؟ | Which city are you from? | من أي مدينة أنت؟',
    '⏳ | How long? | كم من الوقت؟ | How long is the course? | كم مدة الدورة؟',
    '👤 | Whose? | لمن؟ | Whose bag is this? | لمن هذه الحقيبة؟',
  ),
  groups: [
    g('🏠', 'Where I live', 'أين أسكن', 'house=منزل|flat=شقة|building=عمارة|street=شارع|village=قرية|town=بلدة|city centre=وسط المدينة|near=قريب من|far from=بعيد عن|next to=بجانب'),
    g('🎯', 'Free time', 'وقت الفراغ', 'read=يقرأ|go to the beach=يذهب إلى الشاطئ|watch films=يشاهد أفلامًا|listen to music=يستمع إلى الموسيقى|play football=يلعب كرة القدم|go out=يخرج|visit friends=يزور الأصدقاء|sleep late=ينام متأخرًا|travel=يسافر|chat=يدردش'),
    g('📆', 'Days and dates', 'الأيام والتواريخ', 'today=اليوم|tomorrow=غدًا|yesterday=أمس|this week=هذا الأسبوع|last week=الأسبوع الماضي|month=شهر|year=سنة|holiday=عطلة|date=تاريخ|now=الآن'),
  ],
  talks: [
    d('Friendly | ودّي', 'Friendly | ودّي', 'New colleague | Zamila', [
      ['Hello! Are you the new accountant?', 'مرحبًا! هل أنتِ المحاسبة الجديدة?'],
      ['Yes, I am. I am Leila.', 'نعم. أنا ليلى.'],
      ['Nice to meet you, Leila. Where do you live?', 'تشرّفت بمعرفتك يا ليلى. أين تسكنين?'],
      ['In Hay Riad, near the park.', 'في حي الرياض، قرب الحديقة.'],
      ['How do you come to work?', 'كيف تأتين إلى العمل?'],
      ["By tram. it is fast.", 'بالترام. إنه سريع.'],
    ]),
    d('Questions | أسئلة', 'An interview | مقابلة', 'Journalist | Amal', [
      ['Who do you live with?', 'مع من تسكنين?'],
      ['With my husband and my son.', 'مع زوجي وابني.'],
      ['What do you do in your free time?', 'ماذا تفعلين في وقت فراغك?'],
      ['I cook and I listen to music.', 'أطبخ وأستمع إلى الموسيقى.'],
      ["what is your favourite city?", 'ما مدينتك المفضّلة?'],
      ['Chefchaouen. it is blue and beautiful!', 'شفشاون. إنها زرقاء وجميلة!'],
    ]),
  ],
  ask: tr([
    ['What time do you wake up?', 'في أي ساعة تستيقظ?'],
    ['How do you go to work?', 'كيف تذهب إلى العمل?'],
    ['What do you do after work?', 'ماذا تفعل بعد العمل?'],
    ['When do you go to bed?', 'متى تنام?'],
  ]),
  answer: tr([
    ["At six o'clock.", 'في السادسة.'],
    ['By bus.', 'بالحافلة.'],
    ['I play with my children.', 'ألعب مع أطفالي.'],
    ['At eleven.', 'في الحادية عشرة.'],
  ]),
  reading: {
    icon: '🙋', title: 'Introducing Youssef', titleAr: 'تقديم يوسف',
    text: "This is my friend Youssef. He is twenty-two years old and he is from Essaouira. He lives in Rabat with his cousin. He is a student at the university. He studies computer science. In his free time, he plays football and listens to music. His favourite food is fish tagine. Why does he study English? Because he wants to work in a big company. Youssef is funny, kind and very helpful.",
    gloss: pairs('university=الجامعة|computer science=الإعلاميات|wants=يريد|company=شركة|helpful=خدوم'),
    tf: [
      { s: 'Youssef lives with his parents.', ok: false },
      { s: 'He is a student.', ok: true },
      { s: 'His favourite food is couscous.', ok: false },
    ],
    qs: [
      { q: 'Where is Youssef from?', a: 'From Essaouira.' },
      { q: 'Why does he study English?', a: 'Because he wants to work in a big company.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 7 · Reading: a day's work
 * Functions: daily routine, hotel vocabulary, time expressions
 * ******************************************************************************** */

export const LESSON_7: VocabUnit = {
  n: 7, icon: '📖',
  vocab: v(
    '🚏 | bus stop | موقف الحافلة | The bus stop is near my house. | موقف الحافلة قريب من بيتي.',
    '🎫 | ticket | تذكرة | The ticket is seven dirhams. | التذكرة بسبعة دراهم.',
    '🧑‍🤝‍🧑 | passenger | راكب | The bus has forty passengers. | في الحافلة أربعون راكبًا.',
    '🛑 | stop | يتوقف | The bus stops here. | تتوقف الحافلة هنا.',
    '🕔 | early | باكرًا | He gets up early. | ينهض باكرًا.',
    "😴 | tired | متعب | I am tired after work. | أنا متعب بعد العمل.",
    '🧺 | housework | أعمال البيت | My husband helps with the housework. | يساعد زوجي في أعمال البيت.',
    '🛒 | go shopping | يتسوّق | She goes shopping on Saturday. | تتسوّق يوم السبت.',
    '📰 | newspaper | جريدة | My grandfather reads the newspaper. | جدي reads الجريدة.',
    '🏨 | guest | نزيل | The guests are from Spain. | النزلاء من إسبانيا.',
  ),
  groups: [
    g('🔁', 'He / she verbs', 'أفعال مع هو / هي', 'gets up=ينهض|washes=يغسل|drinks=يشرب|eats=يأكل|drives=يسوق|works=يعمل|finishes=ينتهي|watches=يشاهد|reads=يقرأ|sleeps=ينام'),
    g('🏨', 'At a hotel', 'في الفندق', 'reception=الاستقبال|room=غرفة|key=مفتاح|single room=غرفة لشخص واحد|lift=مصعد|floor=طابق|pool=مسبح|breakfast room=قاعة الفطور|check in=يسجّل الدخول|check out=يسجّل الخروج'),
    g('⏰', 'Time of day', 'أوقات اليوم', 'morning=الصباح|noon=الظهر|afternoon=بعد الظهر|evening=المساء|night=الليل|midnight=منتصف الليل|sunrise=شروق الشمس|after=بعد|before=قبل|then=ثم'),
  ],
  talks: [
    d('Friendly | ودّي', 'On the bus | في الحافلة', 'Driver | Student', [
      ['Good morning! Does this bus go to the university?', 'صباح الخير! هل تذهب هذه الحافلة إلى الجامعة?'],
      ['Yes, it does. Get on, please.', 'نعم.اصعد من فضلك.'],
      ['How much is the ticket?', 'بكم التذكرة?'],
      ['Seven dirhams.', 'سبعة دراهم.'],
      ['Here you are. Where is the university stop?', 'تفضّل. أين موقف الجامعة?'],
      ["it is the last stop.", 'إنه الموقف الأخير.'],
    ]),
    d('Polite | مهذّب', 'At the hotel | في الفندق', 'Receptionist | Guest', [
      ['Good evening. Welcome to Hotel Atlas.', 'مساء الخير. مرحبًا بك في فندق الأطلس.'],
      ['Good evening. I have a room for two nights.', 'مساء الخير. لديّ غرفة لليلتين.'],
      ["what is your name, please?", 'ما اسمك من فضلك?'],
      ['Paul Martin.', 'بول مارتن.'],
      ['Here is your key. Room 215, second floor.', 'هذا مفتاحك. الغرفة 215، الطابق الثاني.'],
      ['Thank you. What time is breakfast?', 'شكرًا. في أي ساعة الفطور?'],
    ]),
  ],
  ask: tr([
    ['What time do you get up?', 'في أي ساعة تنهض?'],
    ['How do you go to work?', 'كيف تذهب إلى العمل?'],
    ['What do you do after work?', 'ماذا تفعل بعد العمل?'],
    ['When do you go to bed?', 'متى تنام?'],
  ]),
  answer: tr([
    ["At six o'clock.", 'في السادسة.'],
    ['By bus.', 'بالحافلة.'],
    ['I play with my children.', 'ألعب مع أطفالي.'],
    ['At eleven.', 'في الحادية عشرة.'],
  ]),
  reading: {
    icon: '👩‍🍳', title: "Hajar's day", titleAr: 'يوم هاجر',
    text: "Hajar is twenty-nine. She is a cook in a restaurant in Fes. She gets up at eight and has breakfast with her sister. She goes to work by taxi. She starts work at ten. She cooks tagines, salads and harira. She has lunch at four with the waiters. She finishes work at eleven at night. She is very tired, but she is happy because she loves her job. On Mondays, she does not work. She goes shopping and visits her mother.",
    gloss: pairs('cook=طبّاخة|restaurant=مطعم|waiters=النُدُل|loves=تحب|doesn\'t work=لا تعمل'),
    tf: [
      { s: 'Hajar goes to work by bus.', ok: false },
      { s: 'She works in a restaurant.', ok: true },
      { s: "She does not work on Mondays.", ok: true },
    ],
    qs: [
      { q: 'What does Hajar cook?', a: 'Tagines, salads and harira.' },
      { q: 'What time does she finish work?', a: 'At eleven at night.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 8 · The classroom
 * Functions: classroom vocabulary, school subjects, polite requests
 * ******************************************************************************** */

export const LESSON_8: VocabUnit = {
  n: 8, icon: '🎒',
  vocab: v(
    '✂️ | scissors | مقص | Can I borrow your scissors? | هل أستعير مقصك؟',
    '🧴 | glue | لصاق | I need some glue. | أحتاج إلى بعض اللصاق.',
    '🖍️ | crayons | أقلام تلوين | The children draw with crayons. | يرسم الأطفال بأقلام التلوين.',
    '✏️ | sharpener | مبراة | My pencil needs a sharpener. | قلمي يحتاج إلى مبراة.',
    '🗂️ | folder | ملف | Put the papers in your folder. | ضع الأوراق في ملفك.',
    '🖥️ | computer | حاسوب | We have a computer in the classroom. | لدينا حاسوب في القسم.',
    '🗺️ | map | خريطة | Look at the map of Morocco. | انظروا إلى خريطة المغرب.',
    '🔔 | bell | جرس | The bell rings at ten. | يرنّ الجرس في العاشرة.',
    '📄 | page | صفحة | Open your book at page 20. | افتحوا كتبكم على الصفحة 20.',
    '🙋 | raise your hand | ارفع يدك | Raise your hand, please. | ارفع يدك من فضلك.',
  ),
  groups: [
    g('📚', 'School subjects', 'المواد الدراسية', 'maths=الرياضيات|science=العلوم|history=التاريخ|geography=الجغرافيا|Islamic education=التربية الإسلامية|physics=الفيزياء|art=الفنون|music=الموسيقى|sport=التربية البدنية|computer studies=المعلوميات'),
    g('🏫', 'Places at school', 'أماكن في المدرسة', 'classroom=القسم|library=المكتبة|playground=الساحة|office=الإدارة|toilets=المراحيض|canteen=المطعم المدرسي|lab=المختبر|stairs=الدرج|corridor=الممر|teachers\' room=قاعة الأساتذة'),
    g('🔁', 'Class verbs', 'أفعال القسم', 'ask=اسأل|close=أغلق|copy=انسخ|tick=ضع علامة|listen=استمع|look=انظر|colour=لوّن|circle=ضع دائرة|underline=ضع خطًا تحت|check=صحّح'),
  ],
  talks: [
    d('Polite | مهذّب', 'In the library | في المكتبة', 'Librarian | Ziad', [
      ['Hello. Can I help you?', 'مرحبًا. هل يمكنني مساعدتك?'],
      ['Yes, please. I need an English dictionary.', 'نعم من فضلك. أحتاج إلىقاموس إنجليزي.'],
      ['The dictionaries are on the second shelf.', 'القواميس في الرفّ الثاني.'],
      ['Can I take it home?', 'هل يمكنني أن آخذه إلى البيت?'],
      ['Sorry, no. You can read it here.', 'آسفة،لا. يمكنك قراءته هنا.'],
      ['OK. Thank you.', 'حسنًا. شكرًا.'],
    ]),
    d('Friendly | ودّي', 'Before the test | قبل الاختبار', 'Nour | Sami', [
      ['Sami, do you have a pencil?', 'سامي، هل لديك قلم رصاص?'],
      ['Yes. Here you are.', 'نعم. تفضل.'],
      ['Thanks! And a sharpener?', 'شكرًا! ومبراة?'],
      ['Sorry, I do not have one. Ask Hiba.', 'آسف، ليست لديّ واحدة. اسألي هبة.'],
      ['Oh no, the bell! The test starts now.', 'يا إلهي، الجرس! يبدأ الاختبار الآن.'],
      ['Good luck, Nour!', 'بالتوفيق يا نور!'],
    ]),
  ],
  ask: tr([
    ['What page is it?', 'أي صفحة?'],
    ['Can I borrow your ruler?', 'هل أستعير مسطرتك?'],
    ['What is a map?', 'ما هي الخريطة?'],
    ['Can I go out, please?', 'هل يمكنني الخروج من فضلك?'],
  ]),
  answer: tr([
    ['Page twenty-five.', 'الصفحة خمس وعشرون.'],
    ['Sure, here you are.', 'طبعًا، تفضل.'],
    ["it is a picture of a country.", 'إنها صورة لبلد.'],
    ['Yes, but come back quickly.', 'نعم، لكن ارجع بسرعة.'],
  ]),
  reading: {
    icon: '🎒', title: "Sami's school bag", titleAr: 'محفظة سامي',
    text: "Sami is eleven. He goes to a primary school in Kenitra. Every evening, his mother checks his school bag. In the bag, there are three books, two notebooks and a pencil case. In the pencil case, there are pens, pencils, a ruler, an eraser and a sharpener. Sami's favourite subject is maths. He does not like history. His teacher is Mrs Idrissi. She is kind but strict. Today, Sami has a maths test. He is ready!",
    gloss: pairs('checks=تتفقّد|there are=يوجد|subject=مادة|strict=صارمة|ready=مستعد'),
    tf: [
      { s: 'Sami goes to a primary school.', ok: true },
      { s: 'His favourite subject is history.', ok: false },
      { s: 'His teacher is a man.', ok: false },
    ],
    qs: [
      { q: 'How old is Sami?', a: 'He is eleven.' },
      { q: 'What is in the pencil case?', a: 'Pens, pencils, a ruler, an eraser and a sharpener.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 9 · Pronouns & verbs
 * Functions: pronouns, have/has, household verbs
 * ******************************************************************************** */

export const LESSON_9: VocabUnit = {
  n: 9, icon: '🗣️',
  vocab: v(
    '🤳 | video call | مكالمة فيديو | I make a video call to my mum every Sunday. | أجري مكالمة فيديو مع أمي كل يوم أحد.',
    '💌 | miss | يشتاق إلى | I miss my family. | أشتاق إلى عائلتي.',
    '🧹 | clean | ينظّف | They clean the house on Saturday. | ينظّفون البيت يوم السبت.',
    '🧺 | wash the clothes | يغسل الملابس | She washes the clothes on Monday. | تغسل الملابس يوم الإثنين.',
    '👨‍👩‍👦 | parents | الوالدان | My parents live in Settat. | والداي يعيشان في سطات.',
    '🏡 | at home | في البيت | We are at home tonight. | نحن في البيت الليلة.',
    '🎓 | study | يدرس | My sister studies law. | أختي تدرس القانون.',
    '💬 | talk to | يتحدث مع | I talk to my friends every day. | أتحدث مع أصدقائي كل يوم.',
    '🛵 | ride | يركب | He rides his motorbike to work. | يركب دراجته النارية إلى العمل.',
    '🤲 | help | يساعد | We help our parents. | نساعد والدينا.',
  ),
  groups: [
    g('🐾', 'Animals', 'الحيوانات', 'cat=قطة|dog=كلب|bird=طائر|fish=سمكة|rabbit=أرنب|horse=حصان|cow=بقرة|sheep=خروف|donkey=حمار'),
    g('👤', 'Pronouns and have', 'الضمائر وفعل have', 'I have=لديّ|you have=لديك|he has=لديه|she has=لديها|it has=لديه (لغير العاقل)|we have=لدينا|they have=لديهم|my=ـي|your=ـك|our=ـنا'),
    g('🏠', 'Housework', 'أعمال البيت', 'do the dishes=يغسل الأواني|make lunch=يحضر الغداء|set the table=يرتب المائدة|tidy up=يرتب|sweep=يكنس|iron=يكوي|water the plants=يسقي النباتات|take out the rubbish=يُخرج القمامة|go to the market=يذهب إلى السوق|feed the cat=يطعم القطة'),
  ],
  talks: [
    d('On the phone | على الهاتف', 'Calling Grandma | مكالمة الجدة', 'Grandma | Adam', [
      ['Hello, Adam! How are you, my dear?', 'ألو يا آدم! كيف حالك يا عزيزي?'],
      ["I am fine, Grandma. I miss you!", 'أنا بخير يا جدتي. أشتاق إليك!'],
      ['I miss you too. Do you help your mum?', 'وأنا أشتاق إليك أيضًا. هل تساعد أمك?'],
      ['Yes, I do. I tidy my room every day.', 'نعم. أرتّب غرفتي كل يوم.'],
      ['Good boy! Does your sister help too?', 'أحسنت! وهل تساعد أختك أيضًا?'],
      ['Yes, she does the dishes.', 'نعم، تغسل الأواني.'],
    ]),
    d('Questions | أسئلة', 'New flatmates | سكن مشترك', 'Sara | Julie', [
      ['Do you have a cat?', 'هل لديك قطة?'],
      ['No, I have a rabbit. Is that OK?', 'لا، لديّ أرنب. هل هذا مناسب?'],
      ['Yes, of course! Do you cook?', 'نعم طبعًا! هل تطبخين?'],
      ['Yes, I make good pasta.', 'نعم، أحضر معكرونة جيدة.'],
      ['Great. I clean and you cook!', 'رائع. أنا أنظّف وأنتِ تطبخين!'],
      ['Deal!', 'اتفقنا!'],
    ]),
  ],
  ask: tr([
    ['Do you have a pet?', 'هل لديك حيوان أليف?'],
    ['Who cooks in your family?', 'من يطبخ في عائلتك?'],
    ['Does your brother help at home?', 'هل يساعد أخوك في البيت?'],
    ['Do you miss your family?', 'هل تشتاق إلى عائلتك?'],
  ]),
  answer: tr([
    ['Yes, I have a cat.', 'نعم، لديّ قطة.'],
    ['My mother and my father.', 'أميوأبي.'],
    ['Yes, he does the dishes.', 'نعم، يغسل الأواني.'],
    ['Yes, I do. Very much.', 'نعم، كثيرًا.'],
  ]),
  reading: {
    icon: '🏠', title: 'A busy house', titleAr: 'بيت مشغول',
    text: "We are five in our family. My father works in a factory and my mother is a nurse. They work a lot, so we help at home. My brother Adam sweeps the floor and takes out the rubbish. My sister Rim does the dishes. I cook lunch on Saturday. My little sister Lina feeds the cat and waters the plants. On Sunday, we do not work. We go to the beach or we visit our grandparents in the village.",
    gloss: pairs('factory=مصنع|a lot=كثيرًا|so=لذلك|floor=الأرضية|village=القرية'),
    tf: [
      { s: 'The mother is a doctor.', ok: false },
      { s: 'Rim does the dishes.', ok: true },
      { s: 'Lina feeds the cat.', ok: true },
    ],
    qs: [
      { q: 'What does Adam do at home?', a: 'He sweeps the floor and takes out the rubbish.' },
      { q: 'What do they do on Sunday?', a: 'They go to the beach or visit their grandparents.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 10 · My house
 * Functions: rooms, furniture, household items, describing a house
 * ******************************************************************************** */

export const LESSON_10: VocabUnit = {
  n: 10, icon: '🛋️',
  vocab: v(
    '🪟 | curtains | ستائر | The curtains are blue. | الستائر زرقاء.',
    '🧶 | carpet | زربية | There is a big carpet in the living room. | توجد زربية كبيرة في الصالون.',
    '🛏️ | pillow | وسادة | The pillow is on the bed. | الوسادة على السرير.',
    '🟫 | cushion | مخدّة | The cushions are on the sofa. | المخدّات على الأريكة.',
    '⬆️ | upstairs | في الطابق العلوي | My bedroom is upstairs. | غرفتي في الطابق العلوي.',
    '⬇️ | downstairs | في الطابق السفلي | The kitchen is downstairs. | المطبخ في الطابق السفلي.',
    '🏡 | roof terrace | السطح | We dry the clothes on the roof terrace. | ننشر الملابس على السطح.',
    '🚿 | shower | دُش | The shower is in the bathroom. | الدُّش في الحمّام.',
    '🚰 | sink | حوض الغسيل | The plates are in the sink. | الصحون في الحوض.',
    '📚 | shelf | رفّ | My books are on the shelf. | كتبي على الرف.',
  ),
  groups: [
    g('🍳', 'In the kitchen', 'في المطبخ', 'plate=صحن|cup=كوب|glass=كأس|spoon=ملعقة|fork=سكين|pot=قِدر|teapot=برّاد|oven=فرن|microwave=ميكروويف'),
    g('🛁', 'In the bathroom', 'في الحمّام', 'toilet=مرحاض|towel=منشفة|soap=صابون|toothbrush=فرشاة الأسنان|toothpaste=معجون الأسنان|shampoo=شامبو|tap=صنبور|comb=مشط|basin=مغسلة|hairdryer=مجفّف الشعر'),
    g('🕌', 'A Moroccan house', 'البيت المغربي', 'Moroccan salon=الصالون المغربي|pouf=بوف|tea tray=صينية الشاي|lantern=فانوس|tiles=زليج|courtyard=صحن الدار|fountain=نافورة|blanket=غطاء|low table=مائدة صغيرة|door mat=دوّاسة'),
  ],
  talks: [
    d('Friendly | ودّي', 'Visiting a new flat | زيارة شقة جديدة', 'Kawtar | Imad', [
      ['Welcome to my new flat!', 'مرحبًا بك في شقتي الجديدة!'],
      ["Wow, it is beautiful! Where is the kitchen?", 'رائع، إنها جميلة! أين المطبخ?'],
      ["it is next to the living room.", 'إنه beside the living room.'],
      ['And your bedroom?', 'وغرفة نومك?'],
      ["it is upstairs, next to the bathroom.", 'إنها في الطابق العلوي، بجانب الحمّام.'],
      ['I love the curtains and the carpet!', 'أحب الستائر والزربية!'],
    ]),
    d('Questions | أسئلة', 'Where is it? | أين هو?', 'Dad | Lina', [
      ['Lina, where is the teapot?', 'لينا، أين البرّاد?'],
      ["it is on the shelf, above the oven.", 'إنه على الرف فوق الفرن.'],
      ['And the glasses?', 'والكؤوس?'],
      ["They're in the sink. I am sorry!", 'إنها في الحوض. آسفة!'],
      ['No problem. Can you wash them, please?', 'لا مشكلة. هل يمكنك أن تغسليها من فضلك?'],
      ['Yes, Dad. Right now!', 'نعم يا أبي. حالًا!'],
    ]),
  ],
  ask: tr([
    ['Where is the remote control?', 'أين جهاز التحكم?'],
    ['Where are the towels?', 'أين المناشف?'],
    ['Do you live in a house or a flat?', 'هل تسكن في منزل أم في شقة?'],
    ['Is your bedroom big?', 'هل غرفة نومك كبيرة?'],
  ]),
  answer: tr([
    ["it is under the cushion.", 'إنه تحت المخدّة.'],
    ["They're in the bathroom.", 'إنها في الحمّام.'],
    ['I live in a flat.', 'أسكن في شقة.'],
    ["No, it is small but nice.", 'لا، إنها صغيرة لكنها جميلة.'],
  ]),
  reading: {
    icon: '🏠', title: "My grandmother's house", titleAr: 'بيت جدتي',
    text: "My grandmother lives in an old house in the medina of Fes. In the middle of the house, there is a courtyard with a small fountain. The salon is big. There are poufs, cushions and a beautiful carpet. The kitchen is small, but it has everything: a big pot, a teapot and many glasses. The bedrooms are upstairs. My favourite place is the roof terrace. From there, I can see the whole medina!",
    gloss: pairs('old=قديم|in the middle of=في وسط|everything=كل شيء|place=مكان|the whole=بأكملها'),
    tf: [
      { s: 'The house is in Fes.', ok: true },
      { s: 'The kitchen is very big.', ok: false },
      { s: 'The bedrooms are downstairs.', ok: false },
    ],
    qs: [
      { q: 'What is in the middle of the house?', a: 'A courtyard with a small fountain.' },
      { q: "What is the writer's favourite place?", a: 'The roof terrace.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 11 · My day & the time
 * Functions: tell time, daily routine, alarm clock, meals
 * ******************************************************************************** */

export const LESSON_11: VocabUnit = {
  n: 11, icon: '⏰',
  vocab: v(
    '⏰ | alarm clock | منبّه | My alarm clock rings at six. | يرنّ منبّهي في السادسة.',
    '🛌 | stay in bed | يبقى في السرير | On Sunday, I stay in bed late. | يوم الأحد أبقى في السرير حتى وقت متأخر.',
    '☕ | have a coffee | يشرب قهوة | I have a coffee at ten. أشرب قهوة في العاشرة.',
    '🧥 | put on | يلبس | I put on my jacket. ألبس سترتي.',
    '🚪 | leave home | يغادر البيت | I leave home at half past seven. أغادر البيت في السابعة والنصف.',
    '🕐 | on time | في الوقت | The bus is always on time. الحافلةalways في الوقت.',
    '🏃 | hurry up | أسرع! | Hurry up! The bus is here! أسرع! الحافلة هنا!',
    '🥱 | have a nap | يأخذ قيلولة | My grandfather has a nap after lunch. جدي يأخذ قيلولة بعد الغداء.',
    '🛋️ | relax | يسترخي | In the evening, I relax. في المساء أسترخي.',
    '🌙 | at night | في الليل | I read at night. أقرأ في الليل.',
  ),
  groups: [
    g('🕐', 'Telling the time', 'قول الساعة', 'o\'clock=تمامًا|half past=والنصف|quarter past=والربع|quarter to=إلا ربعًا|five past=وخمس دقائق|ten to=إلا عشر دقائق|twenty past=وعشرون دقيقة|half an hour=نصف ساعة|minute=دقيقة|hour=ساعة'),
    g('🍽️', 'Meals', 'الوجبات', 'breakfast=الفطور|lunch=الغداء|dinner=العشاء|snack=وجبة خفيفة|tea time=وقت الشاي|meal=وجبة|dessert=التحلية|late=متأخرًا|fast food=الوجبات السريعة|full=شبعان'),
    g('👕', 'Clothes', 'الملابس', 'shirt=قميص|T-shirt=تيشيرت|trousers=سروال|jeans=جينز|dress=فستان|skirt=تنّورة|jacket=سترة|shoes=حذاء|socks=جوارب|djellaba=جلابة'),
  ],
  talks: [
    d('Friendly | ودّي', 'Late again! | متأخر مرة أخرى!', 'Mum | Rayan', [
      ["Rayan, get up! it is quarter past seven!", 'ريان،انهض! إنها السابعة والربع!'],
      ['Five more minutes, Mum…', 'خمس دقائق أخرى يا أمي…'],
      ['No! The school bus comes at half past seven.', 'لا! حافلة المدرسة تأتي في السابعة والنصف.'],
      ['OK, OK. Where is my uniform?', 'حسنًا، حسنًا. أين زيّي المدرسي?'],
      ["it is on the chair. Hurry up!", 'إنه على الكرسي. أسرع!'],
      ["I am ready! Bye, Mum!", 'أنا جاهز! مع السلامة يا أمي!'],
    ]),
    d('Questions | أسئلة', 'A survey | استطلاع', 'Student | Teacher', [
      ['What time do you wake up?', 'في أي ساعة تستيقظ?'],
      ["At six o'clock. I have an alarm clock.", 'في السادسة. لديّ منبّه.'],
      ['When do you have lunch?', 'متى تتناول الغداء?'],
      ["At one o'clock, at school.", 'في الواحدة، في المدرسة.'],
      ['Do you have a nap?', 'هل تأخذ قيلولة?'],
      ["No, I do not. I do not have time!", 'لا.ليس لديّ وقت!'],
    ]),
  ],
  ask: tr([
    ['What time is it?', 'كم الساعة?'],
    ['When do you leave home?', 'متى تغادر البيت?'],
    ['Do you have breakfast every day?', 'هل تتناول الفطور كل يوم?'],
    ['What time do you go to bed?', 'في أي ساعة تنام?'],
  ]),
  answer: tr([
    ["it is ten to nine.", 'إنها التاسعة إلا عشر دقائق.'],
    ['At half past seven.', 'في السابعة والنصف.'],
    ['Yes, always.', 'نعم، always.'],
    ["At eleven o'clock.", 'في الحادية عشرة.'],
  ]),
  reading: {
    icon: '🥖', title: "A baker's day", titleAr: 'يوم خبّاز',
    text: "Brahim is a baker in Safi. His day is different! He gets up at three in the morning. He puts on his white clothes and goes to the bakery. He makes bread, croissants and msemen. At six o'clock, the first customers arrive. He finishes work at noon and goes home. He has lunch with his family and then he has a long nap. In the evening, he plays with his children. He goes to bed at eight o'clock.",
    gloss: pairs('different=مختلف|bakery=مخبزة|customers=الزبائن|arrive=يصلون|then=ثم'),
    tf: [
      { s: 'Brahim gets up at three.', ok: true },
      { s: 'He works in a restaurant.', ok: false },
      { s: 'He goes to bed at eleven.', ok: false },
    ],
    qs: [
      { q: 'What does Brahim make?', a: 'Bread, croissants and msemen.' },
      { q: 'What does he do after lunch?', a: 'He has a long nap.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 12 · The week
 * Functions: days, weekly activities, plans, appointments
 * ******************************************************************************** */

export const LESSON_12: VocabUnit = {
  n: 12, icon: '🗓️',
  vocab: v(
    '📅 | calendar | تقويم | Look at the calendar. Today is Monday. انظر إلى التقويم. اليوم الإثنين.',
    '⚽ | match | مباراة | There is a football match on Sunday. توجد مباراة كرة قدم يوم الأحد.',
    '🛍️ | souk | السوق الأسبوعي | The souk is on Wednesday in my village. السوق في قريتي يوم الأربعاء.',
    '📆 | next week | الأسبوع القادم | See you next week! أراك الأسبوع القادم!',
    '😌 | day off | يوم عطلة | Sunday is my day off. الأحد يوم عطلة.',
    '🎉 | party | حفلة | There is a party on Saturday evening. توجد حفلة مساء السبت.',
    "💼 | busy | مشغول | أنا مشغول يوم الثلاثاء. أنا مشغول يوم الثلاثاء.",
    "🆓 | free | متفرّغ | أنا متفرّغ يوم الأحد بعد الظهر.",
    '📝 | plans | خطط | What are your plans for the weekend? ما خططك لنهاية الأسبوع؟',
    "⏰ | appointment | موعد | I have a doctor's appointment on Friday. لدي موعد عند الطبيب يوم الجمعة.",
  ),
  groups: [
    g('🌦️', 'Seasons and weather', 'الفصول والطقس', 'spring=الربيع|summer=الصيف|autumn=الخريف|winter=الشتاء|sunny=مشمس|rainy=ممطر|windy=عاصف|snowy=مثلج|warm=دافئ|cloudy=غائم'),
    g('🎯', 'Weekly activities', 'أنشطة أسبوعية', 'go to the souk=يذهب إلى السوق|go to the hammam=يذهب إلى الحمّام|visit family=يزور العائلة|go to the cinema=يذهب إلى السينما|go swimming=يذهب للسباحة|do the shopping=يتسوّق|clean the house=ينظّف البيت|have a picnic=يقوم بنزهة|go to the mosque=يذهب إلى المسجد|watch a match=يشاهد مباراة'),
    g('🔁', 'How often?', 'كم مرة؟', 'once=مرة|twice=مرتين|three times=ثلاث مرات|every day=كل يوم|every week=كل أسبوع|every month=كل شهر|on Mondays=أيام الإثنين|at weekends=في نهايات الأسبوع|hardly ever=نادرًا جدًا|from time to time=من حين لآخر'),
  ],
  talks: [
    d('Friendly | ودّي', 'Plans for the weekend | خطط نهاية الأسبوع', 'Ghita | Reda', [
      ['Are you free on Saturday?', 'هل أنت متفرّغ يوم السبت?'],
      ['In the morning, no. I go to the souk with my dad.', 'في الصباح لا. أذهب إلى السوق مع أبي.'],
      ['And in the afternoon?', 'وبعد الظهر؟'],
      ["I am free. Why?", 'أنا متفرّغ. لماذا؟'],
      ['There is a football match. Do you want to come?', 'توجد مباراة كرة قدم. هل تريد أن تأتي?'],
      ['Yes, great idea!', 'نعم، فكرة رائعة!'],
    ]),
    d('Polite | مهذّب', 'At the dentist | عند طبيب الأسنان', 'Secretary | Mr Alami', [
      ['Good morning. I want an appointment, please.', 'صباح الخير. أريد موعدًا من فضلك.'],
      ['Is Tuesday at ten OK?', 'هل يناسبك الثلاثاء في العاشرة؟'],
      ['Sorry, I work on Tuesday. Is Friday possible?', 'آسف، أعمل يوم الثلاثاء. هل الجمعة ممكنة?'],
      ['Yes. Friday at four o\'clock.', 'نعم. الجمعة في الرابعة.'],
      ['Perfect. Thank you.', 'ممتاز. شكرًا.'],
      ["you are welcome. See you on Friday.", 'عفوًا. أراك يوم الجمعة.'],
    ]),
  ],
  ask: tr([
    ['What do you do on Sundays?', 'ماذا تفعل أيام الأحد?'],
    ['How often do you go to the hammam?', 'كم مرة تذهب إلى الحمّام?'],
    ['Are you busy tomorrow?', 'هل أنت مشغول غدًا?'],
    ['What day is it today?', 'ما اليوم?'],
  ]),
  answer: tr([
    ['I usually visit my family.', 'عادةً أزور عائلتي.'],
    ['Once a week.', 'مرة في الأسبوع.'],
    ['Yes, I am. Sorry.', 'نعم، آسف.'],
    ["it is Thursday.", 'إنه الخميس.'],
  ]),
  reading: {
    icon: '📅', title: "Karim's week", titleAr: 'أسبوع كريم',
    text: "Karim is a mechanic in Beni Mellal. He works from Monday to Saturday. On Monday and Thursday evenings, he plays football with his friends. On Wednesday, he goes to the souk with his wife. On Friday, the family always has couscous for lunch. Karim usually goes to the hammam on Saturday evening. Sunday is his day off. He sometimes goes to the countryside with his children. He never works on Sunday!",
    gloss: pairs('from … to=من … إلى|countryside=البادية|children=أطفال|sometimes=أحيانًا|never=أبدًا'),
    tf: [
      { s: 'Karim is a mechanic.', ok: true },
      { s: 'He plays football on Wednesday.', ok: false },
      { s: 'He never works on Sunday.', ok: true },
    ],
    qs: [
      { q: 'What does the family eat on Friday?', a: 'Couscous.' },
      { q: 'When does Karim go to the hammam?', a: 'On Saturday evening.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 13 · Food
 * Functions: Moroccan dishes, restaurant vocabulary, food preferences
 * ******************************************************************************** */

export const LESSON_13: VocabUnit = {
  n: 13, icon: '🍲',
  vocab: v(
    '🥘 | tagine | طاجين | We eat chicken tagine with olives. نأكل طاجين الدجاج بالزيتون.',
    '🍲 | harira | حريرة | My mother makes harira on Friday. تحضّر أمي الحريرة يوم الجمعة.',
    '🫓 | msemen | مسمّن | I have msemen with honey for breakfast. آكل المسمّن بالعسل في الفطور.',
    '🍛 | couscous | كسكس | We eat couscous on Friday. نأكل الكسكس يوم الجمعة.',
    '🫒 | olives | زيتون | Moroccan olives are delicious. الزيتون المغربي لذيذ.',
    '🍯 | honey | عسل | I love bread with honey. أحب الخبز بالعسل.',
    '😋 | delicious | لذيذ | This tagine is delicious! هذا الطاجين لذيذ!',
    '🧂 | salt | ملح | Can you pass the salt, please? هل يمكنك أن تنوحي الملح من فضلك؟',
    "🍽️ | hungry | جائع | أنا جائع! ماذا يوجد للغداء؟ أنا جائع! ماذا يوجد للغداء؟",
    '🥄 | taste | يتذوق | Taste this soup! تذوق هذا الحساء!',
  ),
  groups: [
    g('🥕', 'Vegetables', 'الخضر', 'carrots=جزر|potatoes=بطاطس|tomatoes=طماطم|onions=بصل|peppers=فلفل|courgettes=كورجيت|aubergines=باذنجان|beans=فاصوليا|peas=جرانب|garlic=ثوم'),
    g('🍊', 'Fruit', 'الفواكه', 'orange=برتقالية|grapes=عنب|strawberries=فراولة|watermelon=دلّاح|melon=بطيخ|figs=كرموس|dates=تمر|pomegranate=رمان|lemon=ليمون|pear=إجاص'),
    g('🫓', 'Moroccan dishes', 'أطباق مغربية', 'pastilla=بسطيلة|rfissa=رفيسة|baghrir=بغرير|sfenj=سفنج|zaalouk=زعلوك|tanjia=طنجية|briouats=بريوات|chebakia=شباكية|sellou=سلّو|kefta=كفتة'),
  ],
  talks: [
    d('Friendly | ودّي', "At a friend's house | عند صديقة", 'Fatima | Emma', [
      ['Emma, come and eat! We have couscous.', 'إيما، تعالي لتأكلي! لدينا كسكس.'],
      ['Thank you! It smells delicious.', 'شكرًا! رائحته لذيذة.'],
      ['Do you like vegetables?', 'هل تحبين الخضر؟'],
      ['Yes, I love carrots and courgettes.', 'نعم، أحب الجزر والكورجيت.'],
      ['Taste it. Do you like it?', 'تذوقيه. هل يعجبك؟'],
      ["Mmm, yes! it is the best couscous in the world!", 'ممم، نعم! إنه أفضل كسكس في العالم!'],
    ]),
    d('Polite | مهذّب', 'In a restaurant | في مطعم', 'Waiter | Customer', [
      ['Good evening. Are you ready to order?', 'مساء الخير. هل أنت مستعد للطلب?'],
      ['Yes. A chicken tagine with olives, please.', 'نعم. طاجين دجاج بالزيتون من فضلك.'],
      ['With bread?', 'مع الخبز?'],
      ['Yes, please. And a salad.', 'نعم من فضلك. وسلطة.'],
      ['Anything for dessert?', 'هل تريد تحلية?'],
      ['Some fruit, please. Oranges.', 'بعض الفواكه من فضلك. برتقال.'],
    ]),
  ],
  ask: tr([
    ["what is for lunch?", 'ماذا يوجد للغداء?'],
    ['Do you like fish?', 'هل تحب السمك?'],
    ['Can you pass the bread, please?', 'هل يمكنك أن تنوحي الخبز من فضلك?'],
    ["what is your favourite dish?", 'ما طبقك المفضّل?'],
  ]),
  answer: tr([
    ['Chicken tagine.', 'طاجين الدجاج.'],
    ['Yes, I love it!', 'نعم، أحبه كثيرًا!'],
    ['Yes, of course.', 'نعم، طبعًا.'],
    ['Pastilla!', 'البسطيلة!'],
  ]),
  reading: {
    icon: '🍲', title: 'Friday lunch', titleAr: 'غداء الجمعة',
    text: "In Morocco, Friday lunch is special. In my family, my grandmother makes couscous with seven vegetables: carrots, courgettes, potatoes, onions, tomatoes, pumpkin and cabbage. We all sit around a big plate. We eat with our hands or with a spoon. After lunch, we drink mint tea and eat some fruit: grapes, figs or watermelon. My grandmother's couscous is delicious. Everyone is happy on Friday!",
    gloss: pairs('special=خاصّ|seven=سبع|pumpkin=قرعة|cabbage=كرنب|around=حول'),
    tf: [
      { s: 'Friday lunch is special.', ok: true },
      { s: 'The couscous has five vegetables.', ok: false },
      { s: 'They drink coffee after lunch.', ok: false },
    ],
    qs: [
      { q: 'Who makes the couscous?', a: 'The grandmother.' },
      { q: 'What fruit do they eat?', a: 'Grapes, figs or watermelon.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 14 · Drinks
 * Functions: tea culture, café vocabulary, ordering drinks
 * ******************************************************************************** */

export const LESSON_14: VocabUnit = {
  n: 14, icon: '🍵',
  vocab: v(
    '🍵 | a glass of tea | كأس شاي | Can I have a glass of tea? هل يمكنني الحصول على كأس شاي؟',
    '🌿 | mint | نعناع | Put some mint in the tea. ضع بعض النعناع في الشاي.',
    '🍬 | sugar | سكر | No sugar, please. بدون سكر من فضلك.',
    '🧊 | ice | ثلج | A cold juice with ice, please. عصير بارد مع الثلج من فضلك.',
    '🥤 | straw | قصبة شرب | Can I have a straw? هل يمكنني الحصول على قصبة؟',
    "🔥 | hot | ساخن | Careful! The tea is hot. انتبه! الشاي ساخن.",
    '❄️ | cold | بارد | I want a cold drink. أريد مشروبًا باردًا.',
    "😮‍💨 | thirsty | عطشان | أنا عطشان. هل يمكنني الحصول على بعض الماء؟ أنا عطشان. هل يمكنني الحصول على بعض الماء؟",
    '🫖 | pour | يصبّ | My grandfather pours the tea. جدي يصبّ الشاي.',
    '💵 | the bill | الحساب | Can I have the bill, please? الحساب من فضلك.',
  ),
  groups: [
    g('☕', 'At the café', 'في المقهى', 'bill=الحساب|menu=قائمة|table=طاولة|chair=كرسي|price=الثمن|bottle=قنينة|tray=صينية|napkin=منديل|tip=بقشيش|terrace=الشرفة'),
    g('🥤', 'More drinks', 'مشروبات أخرى', 'nous-nous=نص نص|almond milk=حليب اللوز|raib=رائب|banana milk=حليب بالموز|ginger tea=شاي بالزنجبيل|verbena tea=شاي اللويزة|soda=مشروب غازي|cola=كولا|still water=ماء غير غازي|tap water=ماء الصنبور'),
    g('📏', 'Sizes and amounts', 'الأحجام والكميات', 'small=صغير|medium=متوسط|large=كبير|a little=قليل|a lot=كثير|a piece=قطعة|extra=إضافي|empty=فارغ|one more=واحد آخر|enough=كافي'),
  ],
  talks: [
    d('Friendly | ودّي', 'Tea time | وقت الشاي', 'Grandpa | Yasmine', [
      ['Yasmine, do you want some tea?', 'ياسمين، هل تريدين بعض الشاي؟'],
      ['Yes, please, Grandpa. With a lot of mint!', 'نعم من فضلك يا جدّي. مع نعناع كثير!'],
      ['And sugar?', 'والسكر?'],
      ['Just a little, please.', 'قليل فقط من فضلك.'],
      ["Here you are. Careful, it is hot!", 'تفضّل. إنتبهي، إنه ساخن!'],
      ['Thank you. Your tea is the best!', 'شكرًا. شايك هو الأفضل!'],
    ]),
    d('Polite | مهذّب', 'At a café | في مقهى', 'Waiter | Omar', [
      ['Hello, sir. What would you like?', 'مرحبًا يا سيدي. ماذا تريد?'],
      ['A nous-nous, please.', 'نص نص من فضلك.'],
      ['Small or large?', 'صغير أم كبير?'],
      ['Large. And a bottle of still water.', 'كبير. وقنينة ماء غير غازي.'],
      ['Anything else?', 'شيء آخر?'],
      ['No, thank you. Can I have the bill?', 'لا، شكرًا. الحساب من فضلك.'],
    ]),
  ],
  ask: tr([
    ['Are you thirsty?', 'هل أنت عطشان?'],
    ['Do you want sugar?', 'هل تريد سكرًا?'],
    ['Hot or cold?', 'ساخن أم بارد?'],
    ['How much is a mint tea?', 'بكم الشاي بالنعناع?'],
  ]),
  answer: tr([
    ['Yes, very thirsty!', 'نعم، عطشان جدًا!'],
    ['No, thank you.', 'لا، شكرًا.'],
    ['Cold, please.', 'بارد من فضلك.'],
    ["it is eight dirhams.", 'إنه بثمانية دراهم.'],
  ]),
  reading: {
    icon: '🍵', title: 'Moroccan tea', titleAr: 'الشاي المغربي',
    text: "In Morocco, tea is more than a drink. It is a welcome. When a guest arrives, the family makes mint tea. They put green tea, fresh mint and sugar in the teapot. Then they pour the tea from high above into small glasses. The tea is hot and sweet. People drink it in the morning, after lunch and in the evening. In winter, some people put verbena in their tea. Tea time is family time!",
    gloss: pairs('more than=أكثر من|guest=ضيف|fresh=طازج|from high above=من مكان مرتفع|sweet=حلو'),
    tf: [
      { s: 'In Morocco, tea is only a drink.', ok: false },
      { s: 'They put mint in the teapot.', ok: true },
      { s: 'Moroccan tea is cold.', ok: false },
    ],
    qs: [
      { q: 'What do they put in the teapot?', a: 'Green tea, fresh mint and sugar.' },
      { q: 'When do people drink tea?', a: 'In the morning, after lunch and in the evening.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 15 · Transport
 * Functions: directions, tickets, stations, travel vocabulary
 * ******************************************************************************** */

export const LESSON_15: VocabUnit = {
  n: 15, icon: '🚕',
  vocab: v(
    '🚕 | grand taxi | طاكسي كبير | We take a grand taxi to the village. نأخذ طاكسي كبيرًا إلى القرية.',
    '🚌 | coach | حافلة المسافات الطويلة | The coach to Agadir leaves at nine. تغادر الحافلة إلى أكادير في التاسعة.',
    '🎫 | ticket office | شبّاك التذاكر | Buy your ticket at the ticket office. اشترِ تذكرتك من شبّاك التذاكر.',
    '🧳 | suitcase | حقيبة سفر | My suitcase is very heavy. حقيبة سفري ثقيلة جدًا.',
    '🛣️ | road | طريق | The road to Ifrane is beautiful. الطريق إلى إفران جميل.',
    '⛽ | petrol | بنزين | The car needs petrol. السيارة تحتاج إلى بنزين.',
    '🅿️ | park | يركن | You can park here. يمكنك أن تركن هنا.',
    '🚦 | traffic | زحمة السير | There is a lot of traffic in the morning. توجد زحمة سير كثيرة في الصباح.',
    '🧭 | journey | رحلة | The journey to Fes is long. الرحلة إلى فاس طويلة.',
    "🚌 | driver | سائق | The bus driver is very nice. سائق الحافلة لطيف جدًا.",
  ),
  groups: [
    g('🚉', 'At the station', 'في المحطة', 'platform=رصيف|waiting room=قاعة الانتظار|departure=المغادرة|arrival=الوصول|single ticket=تذكرة ذهاب|return ticket=تذكرة ذهاب وإياب|first class=الدرجة الأولى|second class=الدرجة الثانية|seat=مقعد|delay=تأخير'),
    g('🚗', 'The car', 'السيارة', 'wheel=عجلة|seat belt=حزام الأمان|driving licence=رخصة السياقة|brakes=الفرامل|engine=المحرك|horn=المنبّه|garage=مرأب|car park=موقف السيارات|speed=السرعة|tyre=إطار العجلة'),
    g('🧭', 'Going places', 'التنقل', 'get on=يصعد|get off=ينزل|take=يأخذ|catch=يلحق بـ|run=يجري|hurry=يستعجل|arrive=يصل|leave=يغادر|wait=ينتظر|change=يغيّر'),
  ],
  talks: [
    d('Polite | مهذّب', 'At the train station | في محطة القطار', 'Clerk | Traveler', [
      ['Good morning. A ticket to Marrakech, please.', 'صباح الخير. تذكرة إلى مراكش من فضلك.'],
      ['Single or return?', 'ذهاب فقط أم ذهاب وإياب?'],
      ['Return, please. Second class.', 'ذهاب وإياب منفضلك. الدرجة الثانية.'],
      ["that is two hundred dirhams.", 'هذا بمئتي درهم.'],
      ['What time is the next train?', 'في أي ساعة القطار القادم?'],
      ['At half past ten, from platform 3.', 'في العاشرة والنصف، من الرصيف 3.'],
    ]),
    d('Friendly | ودّي', 'Going to the village | الذهاب إلى village', 'Anas | Dad', [
      ["Dad, how do we go to Grandma's village?", 'أبي، كيف نذهب إلى قرية جدتي?'],
      ['We take the coach to Taroudant, then a grand taxi.', 'نأخذ الحافلة إلى تارودانت، ثم طاكسي كبيرًا.'],
      ['How long is the journey?', 'كم تستغرق الرحلة?'],
      ['About four hours.', 'حوالي أربع ساعات.'],
      ['Four hours! Can I take my tablet?', 'أربع ساعات! هل يمكنني أن آخذ لوحتي?'],
      ['Yes, but don\'t forget the charger!', 'نعم، لكنلا تنسَ الشاحن!'],
    ]),
  ],
  ask: tr([
    ['How do you go to school?', 'كيف تذهب إلى المدرسة?'],
    ['Where is the bus station?', 'أين محطة الحافلات?'],
    ['Is the train fast?', 'هل القطار سريع?'],
    ['Is this seat free?', 'هل هذا المقعد فارغ?'],
  ]),
  answer: tr([
    ['On foot. It\'s near.', 'مشيًا. إنها قريبة.'],
    ["it is next to the market.", 'إنها بجانب السوق.'],
    ["Yes, it\'s very fast.", 'نعم، إنه سريع جدًا.'],
    ['Yes, it is. Sit down.', 'نعم. اجلس.'],
  ]),
  reading: {
    icon: '🚆', title: 'A trip to Tangier', titleAr: 'رحلة طنجة',
    text: "Every summer, Nadia goes to Tangier to visit her aunt. She lives in Casablanca. She takes the fast train, Al Boraq. The journey takes two hours. Nadia buys a return ticket at the ticket office. On the train, she reads a book and looks out of the window. At Tangier station, her aunt is always there. They take a taxi to her aunt's house near the sea. Nadia loves Tangier and the fast train!",
    gloss: pairs('every summer=كل صيف|fast=سريع|looks out of the window=تنظر من النافذة|always=دائمًا|near the sea=قرب البحر'),
    tf: [
      { s: 'Nadia lives in Tangier.', ok: false },
      { s: 'The journey takes two hours.', ok: true },
      { s: "They take a bus to her aunt's house.", ok: false },
    ],
    qs: [
      { q: 'Who does Nadia visit in Tangier?', a: 'Her aunt.' },
      { q: 'What does she do on the train?', a: 'She reads a book and looks out of the window.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 16 · Places & directions
 * Functions: ask directions, describe locations, medina vocabulary
 * ******************************************************************************** */

export const LESSON_16: VocabUnit = {
  n: 16, icon: '🧭',
  vocab: v(
    '😟 | lost | تائه | Excuse me, I\'m lost. عذرًا، أنا تائه.',
    '👉 | show | يُري | Can you show me the way? هل يمكنك أن تريني الطريق؟',
    '🚸 | cross | يعبر | Cross the street at the traffic lights. اعبر الشارع عند الإشارات.',
    '↩️ | go back | يرجع | Go back to the roundabout. ارجع إلى الدوّار.',
    '🏁 | at the end of | في نهاية | The bank is at the end of the street. البنك في نهاية الشارع.',
    '➡️ | on the right | على اليمين | The café is on the right. المقهى على اليمين.',
    '🚶 | a five-minute walk | خمس دقائق مشيًا | The station is a five-minute walk. المحطة على بعد خمس دقائق مشيًا.',
    '🏪 | corner shop | الحانوت | The corner shop is open late. الحانوت مفتوح حتى وقت متأخر.',
    '🕌 | medina | المدينة القديمة | The medina has small streets. المدينة القديمة فيها أزقّة صغيرة.',
    '🚪 | gate | باب المدينة | Meet me at Bab Boujloud. اقِ معي عند باب بوجلود.',
  ),
  groups: [
    g('🏙️', 'More places', 'أماكن أخرى', 'town hall=البلدية|market=السوق|square=الساحة|bridge=قنطرة|stadium=ملعب|post box=صندوق البريد|zoo=حديقة الحيوانات|university=الجامعة|court=المحكمة|train station=محطة القطار'),
    g('🕌', 'In the medina', 'في المدينة القديمة', 'alley=زقاق|riad=رياض|public fountain=سقاية|craftsman=صانع تقليدي|leather=جلد|carpet shop=محل الزرابي|spices=توابل|tannery=دار الدباغة|mosque=مسجد'),
    g('🚦', 'On the road', 'في الطريق', 'zebra crossing=ممر الراجلين|pavement=الرصيف|crossroads=ملتقى الطرق|sign=لافتة|one way=اتجاه واحد|turning=منعطف|motorway=الطريق السيار|speed bump=ممهّل السرعة|tunnel=نفق|bus lane=ممر الحافلات'),
  ],
  talks: [
    d('Polite | مهذّب', 'Lost in the medina | تائه في المدينة القديمة', 'Tourist | Shopkeeper', [
      ["Excuse me, I am lost. Where is the Blue Gate?", 'عذرًا، أنا تائه. أين الباب الأزرق?'],
      ['Go straight on and take the first left.', 'امشِ إلى الأمام وخذ أول زقاق على اليسار.'],
      ['The first left…', 'أول زقاق على اليسار…'],
      ['Then walk to the end of the street. The gate is on the right.', 'ثم امشِ إلى نهاية الشارع. الباب على اليمين.'],
      ['Is it far?', 'هل هو بعيد?'],
      ["No, it is a five-minute walk.", 'لا، خمس دقائق مشيًا.'],
    ]),
    d('On the phone | على الهاتف', 'Meeting a friend | لقاء صديقة', 'Sofia | Bilal', [
      ['Where are you? I\'m at the square.', 'أين أنت؟ أنا في الساحة.'],
      ["I am at the café opposite the town hall.", 'أنا في المقهى المقابل للبلدية.'],
      ['OK. How do I get there?', 'حسنًا. كيف أصل إلى هناك?'],
      ['Cross the square and turn right at the bank.', 'اعبري الساحة وانعطفي يمينًا عند البنك.'],
      ['Next to the bank?', 'بجانب البنك?'],
      ['Yes! I can see you now. Hi!', 'نعم! أراك الآن. مرحبًا!'],
    ]),
  ],
  ask: tr([
    ['Excuse me, where is the post office?', 'عذرًا، أين مكتب البريد?'],
    ['Is there a bank near here?', 'هل يوجد بنك قريب من هنا?'],
    ['How do I get to the station?', 'كيف أصل إلى المحطة?'],
    ['Is it far from here?', 'هل هو بعيد عن هنا?'],
  ]),
  answer: tr([
    ["it is opposite the park.", 'إنه مقابل الحديقة.'],
    ['Yes, at the end of this street.', 'نعم، في نهاية هذا الشارع.'],
    ['Take the bus number 3.', 'خذ الحافلة رقم 3.'],
    ["No, it is very near.", 'لا، إنه قريب جدًا.'],
  ]),
  reading: {
    icon: '🗺️', title: 'A tour of my town', titleAr: 'جولة في مدينتي',
    text: "Welcome to Ouarzazate! Our town is small but beautiful. In the centre, there is a big square with cafés. Opposite the square, there is the town hall. The market is behind the bus station. The cinema museum is near the Atlas hotel. To go to the kasbah, walk along the main street and turn left at the roundabout. The kasbah is at the end of the road. it is a ten-minute walk. Enjoy your visit!",
    gloss: pairs('centre=الوسط|kasbah=القصبة|along=على طول|main street=الشارع الرئيسي|enjoy=استمتع'),
    tf: [
      { s: 'Ouarzazate is a very big town.', ok: false },
      { s: 'The market is behind the bus station.', ok: true },
      { s: 'The kasbah is very far: take a taxi.', ok: false },
    ],
    qs: [
      { q: 'What is opposite the square?', a: 'The town hall.' },
      { q: 'How do you go to the kasbah?', a: 'Walk along the main street and turn left at the roundabout.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 17 · My neighbourhood
 * Functions: describe neighborhood, shops, nature, safety
 * ******************************************************************************** */

export const LESSON_17: VocabUnit = {
  n: 17, icon: '🏘️',
  vocab: v(
    '🌳 | garden | حديقة | There is a small garden behind my house. توجد حديقة صغيرة خلف بيتي.',
    '🔊 | noisy | صاخب | My street is noisy at night. شارعِي صاخب في الليل.',
    '👥 | crowded | مزدحم | The souk is crowded on Sunday. السوق مزدحم يوم الأحد.',
    '🗑️ | dirty | متسخ | The park is dirty. الحديقة متسخة.',
    '🔓 | open | مفتوح | The shops are open until ten. المحلات مفتوحة حتى العاشرة.',
    '🔒 | closed | مغلق | The bank is closed on Sunday. البنك مغلق يوم الأحد.',
    '🛡️ | safe | آمن | حيّي آمن.',
    '🆕 | new | جديد | There is a new café on my street. يوجد مقهى جديد في شارعي.',
    '🏢 | modern | عصري | There are modern buildings in the new town. توجد بنايات عصرية في المدينة الجديدة.',
    '🙋 | neighbour | جار | جاري يساعدني.',
  ),
  groups: [
    g('🏪', 'Shops', 'المحلات', "butcher's=الجزّار|baker's=المخبزة|grocer's=البقّال|greengrocer's=بائع الخضر|fishmonger's=بائع السمك|clothes shop=محل الملابس|phone shop=محل الهواتف|hardware shop=محل العقاقير|hairdresser's=محل الحلاقة|tailor's=الخيّاط"),
    g('🌴', 'Nature in town', 'الطبيعة في المدينة', 'palm tree=نخلة|olive tree=شجرة زيتون|flowers=أزهار|grass=عشب|birds=طيور|river=نهر|hill=تلّ|sea=بحر|sky=سماء|fresh air=هواء نقي'),
    g('🔢', 'How many?', 'كم عدد?', 'a few=بعض (قليل)|many=كثير|lots of=الكثير من|some=بعض|any=أيّ|no=لا exists|every=كل|all=جميع|only one=واحد فقط|a lot of=الكثير من'),
  ],
  talks: [
    d('Friendly | ودّي', 'My new neighbourhood | حيّي الجديد', 'Ahmed | Mona', [
      ['Do you like your new neighbourhood?', 'هل يعجبك حيّك الجديد?'],
      ['Yes! It\'s quiet and safe.', 'نعم! إنه هادئ وآمن.'],
      ['Are there any shops?', 'هل توجد محلات?'],
      ['Yes, there is a grocer\'s and a baker\'s.', 'نعم، يوجد بقّال ومخبزة.'],
      ['Is there a park?', 'هل توجد حديقة?'],
      ['Yes, there is a small park with palm trees.', 'نعم، توجد حديقة صغيرة فيها نخيل.'],
    ]),
    d('Questions | أسئلة', 'Looking for a flat | البحث عن شقة', 'Client | Agent', [
      ['Is there a bus stop near the flat?', 'هل يوجد موقف حافلة قرب الشقة?'],
      ['Yes, there is one in front of the building.', 'نعم، يوجد واحد أمام العمارة.'],
      ['Are there any schools?', 'هل توجد مدارس?'],
      ['Yes, there are two schools and a hospital.', 'نعم، existen مدرستان ومستشفى.'],
      ['Is the street noisy?', 'هل الشارع صاخب?'],
      ['No, it\'s very quiet at night.', 'لا، إنه هادئ جدًا في الليل.'],
    ]),
  ],
  ask: tr([
    ['Is there a pharmacy in your street?', 'هل توجد صيدلية في شارعك?'],
    ['Are there any cafés?', 'هل توجد مقاهي?'],
    ['Is your neighbourhood safe?', 'هل حيّك آمن?'],
    ['What time does the shop open?', 'في أي ساعة يفتح المحل?'],
  ]),
  answer: tr([
    ['Yes, there is one on the corner.', 'نعم، توجد واحدة في الزاوية.'],
    ['Yes, there are lots of cafés.', 'نعم، توجد مقاهي كثيرة.'],
    ["Yes, it is very safe.", 'نعم، إنه آمن جدًا.'],
    ["At eight o'clock.", 'في الثامنة.'],
  ]),
  reading: {
    icon: '🏘️', title: 'Hay Mohammadi', titleAr: 'الحي المحمدي',
    text: "I live in Hay Mohammadi, an old neighbourhood in Casablanca. There are many people and the streets are noisy. There is a big market with fruit, vegetables and fish. There are lots of small shops: a butcher's, a baker's, a tailor's and many grocers. There isn't a big park, but there is a football stadium. On Sunday, children play football in the street. My neighbours are friendly. I love my neighbourhood!",
    gloss: pairs("many people=ناس كثيرون|tailor's=الخيّاط|there isn't=لا exists|stadium=ملعب|friendly=ودودون"),
    tf: [
      { s: 'Hay Mohammadi is a new neighbourhood.', ok: false },
      { s: 'There is a big park.', ok: false },
      { s: 'There is a football stadium.', ok: true },
    ],
    qs: [
      { q: 'What can you buy at the market?', a: 'Fruit, vegetables and fish.' },
      { q: 'What do children do on Sunday?', a: 'They play football in the street.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 18 · Action verbs, jobs & can
 * Functions: abilities, jobs, can/cannot sentences
 * ******************************************************************************** */

export const LESSON_18: VocabUnit = {
  n: 18, icon: '💪',
  vocab: v(
    '🍞 | bake | يخبز | My mother can bake bread. أمي تستطيع أن تخبز الخبز.',
    '🧵 | sew | يخيط | My grandmother can sew. جدتي تستطيع الخياطة.',
    '🧱 | build | يبني | Builders build houses. البنّاؤون يبنون المنازل.',
    '🩺 | help sick people | يساعد المرضى | Doctors help sick people. الأطباء يساعدون المرضى.',
    '🏇 | ride a horse | يركب الحصان | My uncle can ride a horse. عمي يستطيع ركوب الحصان.',
    '💻 | use a computer | يستعمل الحاسوب | My son can use a computer. ابني يستطيع استعمال الحاسوب.',
    '📞 | answer the phone | يجيب على الهاتف | A secretary answers the phone. السكرتيرة تجيب على الهاتف.',
    '🌱 | grow vegetables | يزرع الخضر | Farmers grow vegetables. الفلاحون يزرعون الخضر.',
    '👍 | well | جيدًا | She can swim very well. تستطيع السباحة جيدًا جدًا.',
    "🙅 | not at all | إطلاقًا | I cannot sing at all! لا أستطيع الغناء إطلاقًا!",
  ),
  groups: [
    g('🧑‍🔧', 'Jobs and places', 'المهن وأماكنها', 'doctor – hospital=طبيب – مستشفى|teacher – school=أستاذ – مدرسة|chef – restaurant=طبّاخ – مطعم|pilot – plane=طيار – طائرة|farmer – farm=فلّاح – ضيعة|mechanic – garage=ميكانيكي – مرأب|waiter – café=نادل – مقهى|nurse – clinic=مرض – مصحّة|baker – bakery=خبّاز – مخبزة|cashier – supermarket=أمين صندوق – متجر كبير'),
    g('🌟', 'Abilities', 'القدرات', 'speak English=يتكلم الإنجليزية|play the piano=يعزف على البيانو|play tennis=يلعب التنس|ski=يتزلّج|type fast=يكتب بسرعة|draw well=يرسم جيدًا|fix a bike=يصلح دراجة|cook couscous=يطبخ الكسكس|whistle=يصفّر|juggle=يتلاعب بالكرات'),
    g('🛠️', 'Tools', 'الأدوات', 'hammer=مطرقة|screwdriver=مفكك براغي|spanner=مفتاح ربط|needle=إبرة|brush=فرشاة|ladder=سلّم|bucket=سطل|saw=منشار|drill=مثقاب|tape measure=شريط القياس'),
  ],
  talks: [
    d('Questions | أسئلة', 'A job interview | مقابلة عمل', 'Manager | Khadija', [
      ['Can you use a computer?', 'هل تستطيعين استعمال الحاسوب?'],
      ['Yes, I can. I can type fast.', 'نعم. أستطيع الكتابة بسرعة.'],
      ['Can you speak English?', 'هل تتكلمين الإنجليزية?'],
      ['Yes, I can speak a little English.', 'نعم، أتكلم قليلًا من الإنجليزية.'],
      ['Can you work on Saturday?', 'هل تستطيعين العمل يوم السبت?'],
      ['Yes, I can. No problem.', 'نعم. لا مشكلة.'],
    ]),
    d('Friendly | ودّي', 'Talents | مواهب', 'Ilyas | Aya', [
      ['Aya, can you sew?', 'آية، هل تستطيعين الخياطة?'],
      ['Yes, I can. My grandmother teaches me.', 'نعم. جدتي تعلّمني.'],
      ["Wow! I cannot sew at all.", 'رائع! أنا لا أستطيع الخياطة إطلاقًا.'],
      ['What can you do, Ilyas?', 'ماذا تستطيع أن تفعل يا إلياس?'],
      ['I can fix bikes and I can ride a horse.', 'أستطيع إصلاح الدراجات وركوب الحصان.'],
      ['Cool! Can you teach me?', 'رائع! هل تستطيع أن تعلّمني?'],
    ]),
  ],
  ask: tr([
    ['Can you swim?', 'هل تستطيع السباحة?'],
    ['What can your brother do?', 'ماذا يستطيع أخوك أن يفعل?'],
    ['Can you cook?', 'هل تستطيع الطبخ?'],
    ['Who can help me?', 'من يستطيع مساعدتي?'],
  ]),
  answer: tr([
    ['Yes, I can swim well.', 'نعم، أستطيع السباحة جيدًا.'],
    ['He can play the piano.', 'يستطيع العزف على البيانو.'],
    ['Yes, I can cook tagine.', 'نعم، أستطيعطبخ الطاجين.'],
    ["I can! what is the problem?", 'أنا أستطيع! ما المشكلة?'],
  ]),
  reading: {
    icon: '🧑‍🔧', title: 'Jobs in my village', titleAr: 'المهن في قريتي',
    text: "My village is near Azilal. People in my village can do many things. My father is a farmer. He grows vegetables and olives. My mother can bake bread in a traditional oven. My uncle is a builder. He can build houses with stone. My aunt is a tailor. She can sew beautiful djellabas. My cousin can ride a horse very well. And me? I am a student, and I can speak three languages: Amazigh, Arabic and English!",
    gloss: pairs('traditional oven=فرن تقليدي|stone=حجر|tailor=خيّاطة|beautiful=جميلة|three=ثلاث'),
    tf: [
      { s: 'The father is a builder.', ok: false },
      { s: 'The mother can bake bread.', ok: true },
      { s: 'The writer can speak three languages.', ok: true },
    ],
    qs: [
      { q: 'What does the father grow?', a: 'Vegetables and olives.' },
      { q: 'What can the aunt sew?', a: 'Beautiful djellabas.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 19 · Hobbies
 * Functions: hobbies vocabulary, sports, music, free-time activities
 * ******************************************************************************** */

export const LESSON_19: VocabUnit = {
  n: 19, icon: '🎨',
  vocab: v(
    '🖌️ | painting | الرسم بالألوان | My sister likes painting. أختي تحب الرسم بالألوان.',
    '📕 | novel | رواية | I read a novel every month. أقرأ رواية كل شهر.',
    '📺 | series | مسلسل | I like watching Turkish series. أحب مشاهدة المسلسلات التركية.',
    '🧩 | puzzle | لغز | My grandfather likes doing puzzles. جدي يحب حل الألغاز.',
    '🪕 | play the oud | يعزف على العود | My uncle plays the oud. عمي يعزف على العود.',
    '🏀 | team | فريق | I play in a basketball team. ألعب في فريق لكرة السلة.',
    '🧘 | yoga | اليوغا | My mother does yoga on Saturday. أمي تمارس اليوغا يوم السبت.',
    '📱 | social media | مواقع التواصل | Teenagers love social media. المراهقونحبون مواقع التواصل.',
    '😒 | hate | يكره | I hate waiting. أكره الانتظار.',
    '🤩 | enjoy | يستمتع بـ | I enjoy reading on the beach. أستمتع بالقراءة على الشاطئ.',
  ),
  groups: [
    g('⚽', 'Sports', 'الرياضات', 'football=كرة القدم|basketball=كرة السلة|volleyball=كرة الطائرة|tennis=التنس|handball=كرة اليد|surfing=ركوب الأمواج|boxing=الملاكمة|karate=الكاراطي|skiing=التزلج| athletics=ألعاب القوى'),
    g('🎵', 'Music', 'الموسيقى', 'song=أغنية|singer=مغنٍّ|band=فرقة|concert=حفلة موسيقية|guitar=قيثارة|drums=طبول|violin=كمان|piano=بيانو|gnawa music=موسيقى كناوة|listen to=يستمع إلى'),
    g('🏠', 'At home', 'في البيت', 'board games=ألعاب الطاولة|cards=الورق|cooking shows=برامج الطبخ|films=أفلام|cartoons=رسوم متحركة|crosswords=الكلمات المتقاطعة|podcasts=البودكاست|plants=النباتات|photos=الصور|baking cakes=صنع الحلويات'),
  ],
  talks: [
    d('Friendly | ودّي', 'The weekend | نهاية الأسبوع', 'Zineb | Hamid', [
      ['What do you like doing at the weekend?', 'ماذا تحب أن تفعل في نهاية الأسبوع?'],
      ['I like playing basketball with my team.', 'أحب لعب كرة السلة مع فريقي.'],
      ['Do you like watching series?', 'هل تحب مشاهدة المسلسلات?'],
      ['Not really. I prefer films. And you?', 'ليس كثيرًا. أفضّل الأفلام. وأنتِ؟'],
      ['I love Turkish series and I enjoy painting.', 'أعشق المسلسلات التركية وأستمتع بالرسم.'],
      ['Cool! Can you paint my portrait?', 'رائع! هل تستطيعين رسم صورتي?'],
    ]),
    d('Questions | أسئلة', 'A hobby survey | استطلاع حول الهوايات', 'Reporter | Grandpa', [
      ['What are your hobbies, sir?', 'ما هواياتك يا سيدي?'],
      ['I like gardening and doing puzzles.', 'أحب البستنة وحل الألغاز.'],
      ['Do you like music?', 'هل تحب الموسيقى?'],
      ['Yes, I love gnawa music.', 'نعم، أعشق موسيقى كناوة.'],
      ['Do you like social media?', 'هل تحب مواقع التواصل?'],
      ['No! I hate it. I prefer real people!', 'لا! أكرهها. أفضّل الناس الحقيقيين!'],
    ]),
  ],
  ask: tr([
    ['What are your hobbies?', 'ما هواياتك?'],
    ['Do you like sports?', 'هل تحب الرياضة?'],
    ['What kind of music do you like?', 'ما نوع الموسيقى الذي تحبه?'],
    ['Does your sister like reading?', 'هل تحب أختك القراءة?'],
  ]),
  answer: tr([
    ['I like reading and cooking.', 'أحب القراءة والطبخ.'],
    ['Yes, I love football.', 'نعم، أعشق كرة القدم.'],
    ['I like gnawa and pop music.', 'أحب موسيقى كناوة والبوب.'],
    ['Yes, she loves novels.', 'نعم، تعشق الروايات.'],
  ]),
  reading: {
    icon: '🎨', title: 'The hobby club', titleAr: 'نادي الهوايات',
    text: "In our neighbourhood, there is a hobby club for young people. it is open every afternoon. On Monday, there is a painting class. On Tuesday, there is music: you can learn the guitar or the oud. On Wednesday, the club has a chess team. On Saturday, there is a cooking class with a famous chef. My friend Salma loves painting. I enjoy music and I play the oud. The club is free, and everyone is welcome!",
    gloss: pairs('young people=الشباب|learn=يتعلّم|famous=مشهور|free=مجّاني|welcome=مرحّب به'),
    tf: [
      { s: 'The club is open every morning.', ok: false },
      { s: 'There is a chess team on Wednesday.', ok: true },
      { s: 'The club is expensive.', ok: false },
    ],
    qs: [
      { q: 'What can you learn on Tuesday?', a: 'The guitar or the oud.' },
      { q: 'What does Salma love?', a: 'Painting.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 20 · Review of lessons 1–19
 * Functions: recycle the first 19 lessons before lessons 21–25
 * ******************************************************************************** */

export const LESSON_20: VocabUnit = {
  n: 20, icon: '📚',
  titleEn: 'Review · Lessons 1–19', titleAr: 'مراجعة الدروس 1–19',
  vocab: v(
    '📖 | review | يراجع | I review my words every evening. | أراجع كلماتي كل مساء.',
    '✅ | finish | ينهي | I finish my homework before dinner. | أنهي واجبي قبل العشاء.',
    '🧠 | remember | يتذكّر | Do you remember the colours? | هل تتذكّر الألوان؟',
    '❓ | forget | ينسى | I sometimes forget new words. | أحيانًا أنسى الكلمات الجديدة.',
    '🗣️ | practise | يتدرّب | I practise English with my friend. | أتدرّب على الإنجليزية مع صديقي.',
    '👂 | listen | يستمع | Listen and repeat. | استمع وكرّر.',
    '✍️ | write | يكتب | Write five sentences about you. | اكتب خمس جمل عنك.',
    '📈 | progress | تقدّم | I can see my progress. | أستطيع أن أرى تقدّمي.',
    '💪 | easy / difficult | سهل / صعب | This lesson is easy. That one is difficult. | هذا الدرس سهل. وذاك صعب.',
    '🎯 | goal | هدف | My goal is to speak English well. | هدفي أن أتكلّم الإنجليزية جيدًا.',
  ),
  groups: [
    g('👋', 'Greetings & manners', 'التحية والأدب', 'Hello=مرحبًا|Good morning=صباح الخير|Good evening=مساء الخير|Goodbye=مع السلامة|See you=أراك لاحقًا|please=من فضلك|thank you=شكرًا|sorry=آسف|excuse me=عفوًا|welcome=مرحبًا بك'),
    g('🕒', 'Numbers & time', 'الأرقام والوقت', 'one=واحد|two=اثنان|three=ثلاثة|ten=عشرة|twenty=عشرون|hundred=مئة|clock=ساعة|hour=ساعة (مدة)|minute=دقيقة|half past=والنصف'),
    g('🗺️', 'Places in town', 'أماكن في المدينة', 'home=البيت|school=المدرسة|market=السوق|mosque=المسجد|bank=البنك|café=المقهى|hospital=المستشفى|station=المحطة|park=الحديقة|shop=المتجر'),
  ],
  talks: [
    d('Friendly | ودّي', 'Halfway there | في منتصف الطريق', 'Teacher | Student', [
      ['We are at Lesson 20. How do you feel?', 'وصلنا إلى الدرس 20. كيف تشعر؟'],
      ['I feel good. I can say many things now.', 'أشعر بخير. أستطيع أن أقول أشياء كثيرة الآن.'],
      ['What can you do in English?', 'ماذا تستطيع أن تفعل بالإنجليزية؟'],
      ['I can introduce myself and talk about my family.', 'أستطيع أن أقدّم نفسي وأتكلّم عن عائلتي.'],
      ['Very good! Let\'s review before the next lessons.', 'ممتاز! لنراجع قبل الدروس القادمة.'],
      ['OK, teacher. I am ready!', 'حسنًا يا أستاذ. أنا مستعد!'],
    ]),
    d('Questions | أسئلة', 'Easy and difficult | السهل والصعب', 'Teacher | Student', [
      ['What was the easiest lesson?', 'ما أسهل درس؟'],
      ['The lesson about food.', 'درس الطعام.'],
      ['And the most difficult?', 'وما أصعب درس؟'],
      ['Telling the time. It is difficult for me.', 'قراءة الساعة. إنها صعبة عليّ.'],
      ['Practise a little every day.', 'تدرّب قليلًا كل يوم.'],
      ['Thank you, teacher!', 'شكرًا يا أستاذ!'],
    ]),
  ],
  ask: tr([
    ['What is your favourite lesson?', 'ما درسك المفضّل؟'],
    ['What time is it?', 'كم الساعة؟'],
    ['Where is the bank?', 'أين البنك؟'],
    ['How do you practise English?', 'كيف تتدرّب على الإنجليزية؟'],
  ]),
  answer: tr([
    ['My favourite lesson is Lesson 5.', 'درسي المفضّل هو الدرس 5.'],
    ['It is half past ten.', 'إنها العاشرة والنصف.'],
    ['It is next to the mosque.', 'إنه بجانب المسجد.'],
    ['I listen and repeat every day.', 'أستمع وأكرّر كل يوم.'],
  ]),
  reading: {
    icon: '📈', title: 'Halfway there', titleAr: 'في منتصف الطريق',
    text: "Hamza is a student from Fes. Three months ago, he could not say a word in English. Now he can introduce himself, talk about his family and describe his home. He can tell the time and order food in a café. Every evening, he reviews five new words. On Saturday, he practises with his friend Salma. Some lessons are easy for him, and some are difficult. But he does not stop. His goal is to finish the book and speak English with tourists in the old medina.",
    gloss: pairs('three months ago=قبل ثلاثة أشهر|could not=لم يكن يستطيع|describe=يصف|does not stop=لا يتوقّف|tourists=سيّاح|old medina=المدينة القديمة'),
    tf: [
      { s: 'Hamza is from Fes.', ok: true },
      { s: 'He reviews ten words every evening.', ok: false },
      { s: 'He practises with Salma on Saturday.', ok: true },
    ],
    qs: [
      { q: 'What can Hamza do now?', a: 'Introduce himself, talk about his family, describe his home, tell the time and order food.' },
      { q: 'What is his goal?', a: 'To finish the book and speak English with tourists in the old medina.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 21 · Health & the pharmacy
 * Functions: body parts, symptoms, at the pharmacy, medical advice
 * ******************************************************************************** */

export const LESSON_21: VocabUnit = {
  n: 21, icon: '💊',
  titleEn: 'Health & the pharmacy', titleAr: 'الصحة والصيدلية',
  vocab: v(
    '🤒 | sick | مريض | I feel sick today. | أشعر بالمرض اليوم.',
    '🤧 | cold / flu | رشح / إنفلونزا | I have a cold. | عندي رشح.',
    '🤕 | headache | صداع | I have a bad headache. | عندي صداع شديد.',
    '💊 | medicine | دواء | Take this medicine three times a day. | خذ هذا الدواء ثلاث مرات في اليوم.',
    '💉 | injection | حقنة | The nurse gives me an injection. | الممرضة تعطيني حقنة.',
    '🩹 | plaster | لصقة طبية | Put a plaster on the cut. | ضع لصقة على الجرح.',
    '🌡️ | temperature | حرارة | She has a high temperature. | عندها حرارة عالية.',
    '👨‍⚕️ | doctor | طبيب | The doctor checks my throat. | الطبيب يفحص حلقي.',
    '🏥 | clinic | عيادة | We go to the clinic at ten. | نذهب إلى العيادة في العاشرة.',
    '📋 | prescription | وصفة طبية | The doctor writes a prescription. | الطبيب يكتب وصفة طبية.',
  ),
  groups: [
    g('👃', 'Body parts', 'أجزاء الجسم', 'head=رأس|throat=حلق|stomach=معدة|back=ظهر|arm=ذراع|leg=ساق|foot=قدم|hand=يد|ear=أذن|eye=عين'),
    g('🤒', 'Symptoms', 'أعراض', 'cough=سعال|sneeze=عطس|fever=حمى|pain=ألم|dizzy=دوار|nausea=غثيان|rash=طفح جلدي|swelling=تورم|tired=تعب|weak=ضعيف'),
    g('💊', 'At the pharmacy', 'في الصيدلية', 'pharmacist=صيدلي|tablet=قرص|syrup=شراب|cream=كريم|drops=قطرات|dose=جرعة|before meals=قبل الأكل|after meals=بعد الأكل|side effects=آثار جانبية|refill=تجديد الوصفة'),
  ],
  talks: [
    d('Polite | مهذّب', 'At the pharmacy | في الصيدلية', 'Pharmacist | Patient', [
      ['Good morning. How can I help you?', 'صباح الخير. كيف يمكنني مساعدتك؟'],
      ['I have a headache and a sore throat.', 'عندي صداع وألم في الحلق.'],
      ['Do you have a fever?', 'هل عندك حرارة؟'],
      ['No, but I feel very tired.', 'لا، لكنني أشعر بتعب شديد.'],
      ['Take this syrup three times a day after meals.', 'خذ هذا الشراب ثلاث مرات في اليوم بعد الأكل.'],
      ['Thank you. How much is it?', 'شكرًا. بكم هو؟'],
    ]),
    d('Questions | أسئلة', 'At the doctor | عند الطبيب', 'Doctor | Youssef', [
      ['What seems to be the problem?', 'ما المشكلة؟'],
      ['I have a stomach ache since yesterday.', 'عندي ألم في المعدة منذ أمس.'],
      ['Do you feel nauseous?', 'هل تشعر بالغثيان؟'],
      ['A little. And I have no appetite.', 'قليلًا. وليس لدي شهية.'],
      ['I will give you some medicine. Rest and drink water.', 'سأعطيك دواء. ارتح واشرب ماء.'],
      ['OK, doctor. Thank you.', 'حسنًا يا دكتور. شكرًا.'],
    ]),
  ],
  ask: tr([
    ['Where does it hurt?', 'أين يؤلمك؟'],
    ['Do you have a fever?', 'هل عندك حرارة؟'],
    ['How many times a day?', 'كم مرة في اليوم؟'],
    ['Should I take it with food?', 'هل آخذها مع الأكل؟'],
  ]),
  answer: tr([
    ['My throat hurts.', 'حلقي يؤلمني.'],
    ['Yes, a little.', 'نعم، قليلًا.'],
    ['Three times a day.', 'ثلاث مرات في اليوم.'],
    ['Yes, after meals.', 'نعم، بعد الأكل.'],
  ]),
  reading: {
    icon: '🏥', title: 'A visit to the clinic', titleAr: 'زيارة العيادة',
    text: "Yesterday, Amine did not feel well. He had a bad headache and a high temperature. His mother took him to the clinic in the afternoon. The doctor asked him questions and checked his throat and ears. Amine had an ear infection. The doctor gave him a prescription for antibiotics and pain medicine. He told Amine to rest for two days and drink lots of water. Today, Amine feels much better.",
    gloss: pairs('ear infection=التهاب الأذن|antibiotics=مضادات حيوية|pain medicine=مسكن ألم|rest=راحة|lots of=الكثير من'),
    tf: [
      { s: 'Amine had a stomach ache.', ok: false },
      { s: 'The doctor checked his ears.', ok: true },
      { s: 'Amine feels better today.', ok: true },
    ],
    qs: [
      { q: 'What did Amine have?', a: 'An ear infection.' },
      { q: 'What did the doctor tell him to do?', a: 'Rest for two days and drink lots of water.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 22 · Shopping & clothes
 * Functions: buying clothes, sizes, colours, paying, returns
 * ******************************************************************************** */

export const LESSON_22: VocabUnit = {
  n: 22, icon: '👕',
  titleEn: 'Shopping & clothes', titleAr: 'التسوق والملابس',
  vocab: v(
    '👗 | dress | فستان | She buys a blue dress. | تشتري فستانًا أزرق.',
    '👖 | jeans | جينز | These jeans are too tight. | هذا الجينز ضيق جدًا.',
    '👚 | blouse | بلوزة | I like this white blouse. | أحب هذه البلوزة البيضاء.',
    '🧦 | socks | جوارب | I need new socks. | أحتاج إلى جوارب جديدة.',
    '🧥 | jacket | سترة | It is cold. Wear your jacket. | إنه بارد. البس سترتك.',
    '👟 | trainers | حذاء رياضي | He wears trainers to the gym. | يلبس حذاءً رياضيًا للنادي.',
    '📏 | size | مقاس | What size are you? | ما مقاسك؟',
    '💳 | pay by card | يدفع بالبطاقة | Can I pay by card? | هل يمكنني الدفع بالبطاقة؟',
    '🧾 | receipt | إيصال | Keep the receipt. | احتفظ بالإيصال.',
    '🔄 | exchange / return | يستبدل / يرجّع | I want to return this shirt. | أريد إرجاع هذا القميص.',
  ),
  groups: [
    g('👔', 'More clothes', 'ملابس أخرى', 'shirt=قميص|T-shirt=تيشيرت|skirt=تنورة|coat=معطف|sweater=سويتر|scarf=وشاح|gloves=قفازات|hat=قبعة|belt=حزام|pyjamas=بيجاما'),
    g('🎨', 'Colours & patterns', 'الألوان والنقوش', 'red=أحمر|blue=أزرق|green=أخضر|yellow=أصفر|black=أسود|white=أبيض|grey=رمادي|striped=مخطط|checked=بمربعات|floral=زهري'),
    g('🛍️', 'Shopping verbs', 'أفعال التسوق', 'try on=يقيس|fit=يناسب|too big=كبير جدًا|too small=صغير جدًا|cheap=رخيص|expensive=غالي|sale=تخفيض|discount=خصم|cash=نقدًا|bag=كيس'),
  ],
  talks: [
    d('Friendly | ودّي', 'Buying jeans | شراء جينز', 'Assistant | Karim', [
      ['Hello! Can I help you find something?', 'مرحبًا! هل يمكنني مساعدتك في إيجاد شيء؟'],
      ['Yes, I am looking for jeans.', 'نعم، أبحث عن جينز.'],
      ['What size do you wear?', 'ما المقاس الذي تلبسه؟'],
      ['Usually 32. Can I try these on?', 'عادةً 32. هل يمكنني قياس هذه؟'],
      ['Of course. The fitting room is over there.', 'طبعًا. غرفة القياس هناك.'],
      ['They fit perfectly! I will take them.', 'إنها تناسب تمامًا! سأأخذها.'],
    ]),
    d('Polite | مهذّب', 'Returning a shirt | إرجاع قميص', 'Assistant | Customer', [
      ['Good afternoon. I want to return this shirt.', 'مساء الخير. أريد إرجاع هذا القميص.'],
      ['Is there a problem with it?', 'هل هناك مشكلة فيه؟'],
      ['It is too small. Do you have a larger size?', 'إنه صغير جدًا. هل لديكم مقاس أكبر؟'],
      ['Let me check. Yes, we have medium.', 'دعني أتحقق. نعم، لدينا مقاس متوسط.'],
      ['Great. Can I exchange it?', 'رائع. هل يمكنني استبداله؟'],
      ['Yes, of course. Here is your new shirt.', 'نعم، طبعًا. إليك قميصك الجديد.'],
    ]),
  ],
  ask: tr([
    ['What size do you wear?', 'ما مقاسك؟'],
    ['Can I try it on?', 'هل يمكنني قياسه؟'],
    ['How much is this?', 'بكم هذا؟'],
    ['Can I pay by card?', 'هل يمكنني الدفع بالبطاقة؟'],
  ]),
  answer: tr([
    ['I wear medium.', 'ألبس مقاس متوسط.'],
    ['Yes, the fitting room is there.', 'نعم، غرفة القياس هناك.'],
    ['It is 150 dirhams.', 'بـ 150 درهم.'],
    ['Yes, we accept cards.', 'نعم، نقبل البطاقات.'],
  ]),
  reading: {
    icon: '🛍️', title: 'Shopping for Eid', titleAr: 'التسوق للعيد',
    text: "Next week is Eid al-Fitr. The whole family goes shopping for new clothes. Mother buys a beautiful blue dress. Father buys a white shirt and a grey jacket. My brother wants black jeans and a red T-shirt. I choose a green sweater and a striped scarf. We try everything on. The clothes fit well. We pay by card and take big bags home. Everyone is happy for Eid!",
    gloss: pairs('Eid al-Fitr=عيد الفطر|beautiful=جميل|choose=أختار|fit well=تناسب جيدًا|big bags=أكياس كبيرة'),
    tf: [
      { s: 'They shop for Eid clothes.', ok: true },
      { s: 'Father buys a red T-shirt.', ok: false },
      { s: 'They pay with cash.', ok: false },
    ],
    qs: [
      { q: 'What does Mother buy?', a: 'A beautiful blue dress.' },
      { q: 'What does the writer choose?', a: 'A green sweater and a striped scarf.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 23 · Technology & communication
 * Functions: smartphone, apps, social media, video calls, passwords
 * ******************************************************************************** */

export const LESSON_23: VocabUnit = {
  n: 23, icon: '📱',
  titleEn: 'Technology & communication', titleAr: 'التكنولوجيا والتواصل',
  vocab: v(
    '📱 | smartphone | هاتف ذكي | My smartphone is new. | هاتفي الذكي جديد.',
    '🔋 | battery | بطارية | My battery is low. | بطاريتي منخفضة.',
    '📶 | signal / Wi-Fi | إشارة / واي فاي | The Wi-Fi is not working. | الواي فاي لا يعمل.',
    '📷 | photo / selfie | صورة / سيلفي | Let\'s take a selfie! | لنلتقط سيلفي!',
    '💬 | message | رسالة | I send a message to my friend. | أرسل رسالة لصديقي.',
    '🔔 | notification | إشعار | I have a new notification. | عندي إشعار جديد.',
    '🔐 | password | كلمة مرور | Do not forget your password. | لا تنسَ كلمة مرورك.',
    '📲 | app | تطبيق | Download this app. | حمّل هذا التطبيق.',
    '📹 | video call | مكالمة فيديو | We have a video call every Friday. | لدينا مكالمة فيديو كل جمعة.',
    '🌐 | internet | الإنترنت | The internet is slow today. | الإنترنت بطيء اليوم.',
  ),
  groups: [
    g('📲', 'Popular apps', 'تطبيقات مشهورة', 'WhatsApp=واتساب|Facebook=فيسبوك|Instagram=إنستغرام|YouTube=يوتيوب|TikTok=تيك توك|Google Maps=خرائط جوجل|Gmail=جيميل|Zoom=زوم|Spotify=سبوتيفاي|Netflix=نتفليكس'),
    g('🔧', 'Phone actions', 'أفعال الهاتف', 'charge=يشحن|unlock=يفتح القفل|scroll=يمرّر|tap=ينقر|swipe=يسحب|download=يحمل|update=يحدّث|delete=يمسح|search=يبحث|share=يشارك'),
    g('🛡️', 'Online safety', 'الأمان على الإنترنت', 'private=خاص|public=عام|block=يحظر|report=يبلّغ|scam=احتيال|fake=مزيف|personal info=معلومات شخصية|stranger=غريب|safe=آمن|careful=حذر'),
  ],
  talks: [
    d('Friendly | ودّي', 'Video call with family | مكالمة فيديو مع العائلة', 'Mother | Son abroad', [
      ['Hello! Can you hear me?', 'ألو! هل تسمعني؟'],
      ['Yes, Mama! I can hear you perfectly.', 'نعم يا أمي! أسمعك بوضوح.'],
      ['How are you? Are you eating well?', 'كيف حالك؟ هل تأكل جيدًا؟'],
      ['Yes, I cook for myself. Look, I made tagine!', 'نعم، أطبخ لنفسي. انظر، صنعت طاجين!'],
      ['Wow, it looks delicious!', 'واو، يبدو لذيذًا!'],
      ['I will send you the recipe on WhatsApp.', 'سأرسل لك الوصفة على واتساب.'],
    ]),
    d('Questions | أسئلة', 'Helping a friend | مساعدة صديق', 'Sara | Omar', [
      ['Omar, how do I download this app?', 'عمر، كيف أحمل هذا التطبيق؟'],
      ['Open the Play Store and search for it.', 'افتح متجر بلاي وابحث عنه.'],
      ['I found it. Now what?', 'وجدته. والآن؟'],
      ['Tap "Install" and wait.', 'اضغط "تثبيت" وانتظر.'],
      ['It asks for permission. Is that OK?', 'يطلب إذنًا. هل هذا طبيعي؟'],
      ['Yes, tap "Allow". It needs it to work.', 'نعم، اضغط "سماح". يحتاجه ليعمل.'],
    ]),
  ],
  ask: tr([
    ['What is your password?', 'ما كلمة مرورك؟'],
    ['Do you have WhatsApp?', 'هل لديك واتساب؟'],
    ['Can we video call later?', 'هل يمكننا مكالمة فيديو لاحقًا؟'],
    ['Is the Wi-Fi working?', 'هل الواي فاي يعمل؟'],
  ]),
  answer: tr([
    ['I can\'t tell you!', 'لا أستطيع أن أخبرك!'],
    ['Yes, I use it every day.', 'نعم، أستخدمه كل يوم.'],
    ['Sure, at eight o\'clock.', 'طبعًا، في الثامنة.'],
    ['Yes, it is fast today.', 'نعم، إنه سريع اليوم.'],
  ]),
  reading: {
    icon: '📲', title: 'My first smartphone', titleAr: 'هاتفي الذكي الأول',
    text: "Last month, my grandfather bought his first smartphone. He is seventy years old. At first, he was afraid to use it. His grandson Karim showed him how to make a video call. Now, Grandpa calls us every evening on WhatsApp. He learned to take photos of his garden and send them. He also watches Quran videos on YouTube. He says, 'Technology is not only for young people. It helps me stay close to my family!'",
    gloss: pairs('afraid=خائف|showed him=أراه|stay close=يبقى قريبًا|Quran=القرآن|grandson=الحفيد'),
    tf: [
      { s: 'The grandfather is 70 years old.', ok: true },
      { s: 'He was happy to use the phone at first.', ok: false },
      { s: 'He calls his family every evening.', ok: true },
    ],
    qs: [
      { q: 'Who taught him to use the phone?', a: 'His grandson Karim.' },
      { q: 'What does he watch on YouTube?', a: 'Quran videos.' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 24 · Weather & seasons
 * Functions: weather forecast, seasonal activities, climate, extreme weather
 * ******************************************************************************** */

export const LESSON_24: VocabUnit = {
  n: 24, icon: '🌤️',
  titleEn: 'Weather & seasons', titleAr: 'الطقس والفصول',
  vocab: v(
    '☀️ | sunny | مشمس | It is sunny today. | اليوم مشمس.',
    '🌧️ | rainy | ممطر | Take an umbrella. It is rainy. | خذ مظلة. إنه ممطر.',
    '🌬️ | windy | عاصف / رياح | It is very windy at the coast. | إنه عاصف جدًا على الساحل.',
    '❄️ | snowy | مثلج | In Ifrane, it is snowy in winter. | في إفران، يتساقط الثلج في الشتاء.',
    '🌡️ | temperature | درجة الحرارة | The temperature is 30 degrees. | درجة الحرارة 30 درجة.',
    '🌫️ | foggy | ضبابي | Drive carefully. It is foggy. | قُد بحذر. إنه ضبابي.',
    '🌈 | rainbow | قوس قزح | Look! A rainbow after the rain. | انظر! قوس قزح بعد المطر.',
    '🌪️ | storm | عاصفة | There is a storm coming. | هناك عاصفة قادمة.',
    '🌡️ | hot / cold | حار / بارد | Summer is hot. Winter is cold. | الصيف حار. الشتاء بارد.',
    '📺 | forecast | نشرة الطقس | Did you see the weather forecast? | هل رأيت نشرة الطقس؟',
  ),
  groups: [
    g('🌸', 'Seasons', 'الفصول', 'spring=الربيع|summer=الصيف|autumn=الخريف|winter=الشتاء|dry season=الموسم الجاف|rainy season=الموسم الممطر|weather=الطقس|season=فصل|month=شهر|year=سنة'),
    g('🌊', 'Weather verbs', 'أفعال الطقس', 'rain=تمطر|snow=تثلج|shine=تشرق|blow=تهب|freeze=تتجمد|melt=تذوب|clear up=تصفو|cloud over=تغيم|get colder=تصير أبرد|warm up=تدفأ'),
    g('🏖️', 'Seasonal activities', 'أنشطة موسمية', 'swim=يسبح|ski=يتزلج|hike=يمشي في الطبيعة|pick olives=يقطف الزيتون|harvest=يحصد|plant=يزرع|picnic=نزهة|bonfire=نار المخيّم|kite=طائرة ورقية|build snowman=يبني رجل ثلج'),
  ],
  talks: [
    d('Friendly | ودّي', 'Planning a trip | التخطيط لرحلة', 'Ali | Fatima', [
      ['What is the weather like in Chefchaouen?', 'كيف الطقس في شفشاون؟'],
      ['It is cool and sunny. Perfect for hiking!', 'إنه معتدل ومشمس. مثالي للمشي!'],
      ['When is the best time to go?', 'متى أفضل وقت للذهاب؟'],
      ['Spring or autumn. Not too hot, not too cold.', 'الربيع أو الخريف. ليس حارًا جدًا، ولا باردًا جدًا.'],
      ['I will check the forecast for next week.', 'سأتحقق من نشرة الطقس للأسبوع القادم.'],
      ['Good idea. Let me know!', 'فكرة جيدة. أخبرني!'],
    ]),
    d('Questions | أسئلة', 'A rainy day | يوم ممطر', 'Mother | Son', [
      ['Why are you not going out?', 'لماذا لا تخرج؟'],
      ['It is raining heavily.', 'إنه يمطر بغزارة.'],
      ['Take a raincoat if you go.', 'خذ معطف مطر إذا ذهبت.'],
      ['I will stay home and read.', 'سأبقى في البيت وأقرأ.'],
      ['Good. Drink some hot tea.', 'جيد. اشرب شايًا ساخنًا.'],
      ['Yes, with mint!', 'نعم، بالنعناع!'],
    ]),
  ],
  ask: tr([
    ['What is the weather like today?', 'كيف الطقس اليوم؟'],
    ['What is the temperature?', 'كم درجة الحرارة؟'],
    ['Do you like rain?', 'هل تحب المطر؟'],
    ['What is your favourite season?', 'ما فصلك المفضل؟'],
  ]),
  answer: tr([
    ['It is sunny and warm.', 'إنه مشمس ودافئ.'],
    ['25 degrees.', '25 درجة.'],
    ['Yes, I like the sound of rain.', 'نعم، أحب صوت المطر.'],
    ['Spring. Everything is green.', 'الربيع. كل شيء أخضر.'],
  ]),
  reading: {
    icon: '🌈', title: 'Morocco\'s different climates', titleAr: 'مناخات المغرب المختلفة',
    text: "Morocco has many climates. On the coast, in Casablanca and Rabat, the weather is mild. It is not too hot in summer and not too cold in winter. In the mountains, in Ifrane and Azilal, it snows in winter. People go skiing there! In the south, in Zagora and Merzouga, it is very hot and dry. The desert is beautiful but extreme. In the north, in Tangier and Tetouan, it rains a lot in winter. Every region has its own weather!",
    gloss: pairs('mild=معتدل|mountains=الجبال|desert=الصحراء|extreme=قاسي|region=منطقة|its own=خاص بها'),
    tf: [
      { s: 'It snows in Ifrane.', ok: true },
      { s: 'The coast is very hot in summer.', ok: false },
      { s: 'The desert is hot and dry.', ok: true },
    ],
    qs: [
      { q: 'Where do people go skiing?', a: 'In the mountains (Ifrane, Azilal).' },
      { q: 'Where does it rain a lot in winter?', a: 'In the north (Tangier, Tetouan).' },
    ],
  },
}

/* ********************************************************************************
 * LESSON 25 · Work & career
 * Functions: job interviews, CV, workplace vocabulary, career goals
 * ******************************************************************************** */

export const LESSON_25: VocabUnit = {
  n: 25, icon: '💼',
  titleEn: 'Work & career', titleAr: 'العمل والمهنة',
  vocab: v(
    '📄 | CV / resume | سيرة ذاتية | I update my CV every year. | أحدث سيرتي الذاتية كل سنة.',
    '🤝 | interview | مقابلة عمل | I have an interview tomorrow. | عندي مقابلة عمل غدًا.',
    '💼 | experience | خبرة | Do you have experience? | هل لديك خبرة؟',
    '🎓 | qualification | مؤهل | What are your qualifications? | ما مؤهلاتك؟',
    '💰 | salary | راتب | What is the salary? | ما الراتب؟',
    '📝 | contract | عقد | Sign the contract, please. | وقّع العقد من فضلك.',
    '🏢 | office | مكتب | I work in an office. | أعمل في مكتب.',
    '👔 | colleague | زميل عمل | My colleagues are friendly. | زملائي في العمل ودودون.',
    '⬆️ | promotion | ترقية | He got a promotion. | حصل على ترقية.',
    '🎯 | career goal | هدف مهني | My goal is to be a manager. | هدفي أن أصبح مديرًا.',
  ),
  groups: [
    g('🧑‍💼', 'Office jobs', 'وظائف مكتبية', 'manager=مدير|secretary=سكرتير|accountant=محاسب|HR=موارد بشرية|receptionist=موظف استقبال|assistant=مساعد|analyst=محلل|developer=مطور|designer=مصمم|trainer=مدرب'),
    g('🛠️', 'Work actions', 'أفعال العمل', 'apply=يتقدم|hire=يوظف|train=يدرب|manage=يدير|lead=يقود|organize=ينظم|plan=يخطط|meet=يجتمع|report=يقدّم تقريرًا|improve=يحسّن'),
    g('🌟', 'Soft skills', 'مهارات شخصية', 'punctual=ملتزم بالوقت|reliable=موثوق|hardworking=مجتهد|creative=مبدع|flexible=مرن|patient=صبور|polite=مؤدب|honest=صادق|team player=يحب العمل الجماعي|leader=قائد'),
  ],
  talks: [
    d('Polite | مهذّب', 'Job interview | مقابلة عمل', 'Interviewer | Candidate', [
      ['Good morning. Please sit down.', 'صباح الخير. تفضل بالجلوس.'],
      ['Thank you.', 'شكرًا.'],
      ['Tell me about yourself.', 'حدثني عن نفسك.'],
      ['I am Amine. I studied computer science. I have two years of experience.', 'أنا أمين. درست علوم الحاسوب. لدي خبرة سنتين.'],
      ['Why do you want this job?', 'لماذا تريد هذه الوظيفة؟'],
      ['I want to learn and grow in a good company.', 'أريد أن أتعلم وأتطور في شركة جيدة.'],
    ]),
    d('Friendly | ودّي', 'First day at work | أول يوم في العمل', 'Manager | New employee', [
      ['Welcome to the team, Sara!', 'مرحبًا بك في الفريق، سارة!'],
      ['Thank you! I am excited.', 'شكرًا! أنا متحمسة.'],
      ['This is your desk. Your colleague Karim will help you.', 'هذا مكتبك. زميلك كريم سيساعدك.'],
      ['Nice to meet you, Karim.', 'تشرّفت بلقائك يا كريم.'],
      ['Welcome! Let me show you around.', 'أهلًا! دعني أريك المكان.'],
      ['Thank you. Where is the coffee machine?', 'شكرًا. أين آلة القهوة؟'],
    ]),
  ],
  ask: tr([
    ['What do you do?', 'ماذا تعمل؟'],
    ['Where do you work?', 'أين تعمل؟'],
    ['Do you like your job?', 'هل تحب وظيفتك؟'],
    ['What is your dream job?', 'ما وظيفة أحلامك؟'],
  ]),
  answer: tr([
    ['I am a teacher.', 'أنا أستاذ.'],
    ['I work in a bank.', 'أعمل في بنك.'],
    ['Yes, it is interesting.', 'نعم، إنها مثيرة للاهتمام.'],
    ['I want to be a doctor.', 'أريد أن أصبح طبيبًا.'],
  ]),
  reading: {
    icon: '📈', title: 'From intern to manager', titleAr: 'من متدرب إلى مدير',
    text: "Youssef started as an intern in a small company in Casablanca. He was punctual, hardworking and always asked questions. He learned from his colleagues and took online courses in the evening. After one year, the company hired him. He worked on many projects and helped new interns. Three years later, he became a team leader. Now, he is a project manager. He says, 'Success comes from learning every day and helping others.'",
    gloss: pairs('intern=متدرب|hired=تم توظيفه|projects=مشاريع|team leader=قائد فريق|project manager=مدير مشروع|comes from=يأتي من'),
    tf: [
      { s: 'Youssef started as a manager.', ok: false },
      { s: 'He took courses in the evening.', ok: true },
      { s: 'He helps new interns.', ok: true },
    ],
    qs: [
      { q: 'Where did Youssef start working?', a: 'A small company in Casablanca.' },
      { q: 'What is his job now?', a: 'Project manager.' },
    ],
  },
}

/* ********************************************************************************
 * EXPORT ALL LESSONS
 * Collection of all 25 lessons for easy importing
 * ******************************************************************************** */

export const LAKART_ALL_LESSONS = [
  LESSON_1, LESSON_2, LESSON_3, LESSON_4, LESSON_5,
  LESSON_6, LESSON_7, LESSON_8, LESSON_9, LESSON_10,
  LESSON_11, LESSON_12, LESSON_13, LESSON_14, LESSON_15,
  LESSON_16, LESSON_17, LESSON_18, LESSON_19, LESSON_20,
  LESSON_21, LESSON_22, LESSON_23, LESSON_24, LESSON_25,
]

/* ********************************************************************************
 * STATISTICS
 * ******************************************************************************** */

export const LAKART_STATS = {
  totalLessons: 25,
  totalVocabularyWords: 250, // 10 words × 25 lessons
  totalExercises: 100, // 4 exercise types × 25 lessons (ask, answer, tf, qs)
  totalConversations: 50, // 2 dialogues × 25 lessons
}

/* ********************************************************************************
 * HELPER: build the complete student book page sequence
 * ******************************************************************************** */

export function buildLakartStudentBook() {
  // Each lesson produces 5 pages: words, groups, practice, talk, read
  const lessonPages = LAKART_ALL_LESSONS.flatMap(lesson => [
    { ...lesson, kind: 'words' as const },
    { ...lesson, kind: 'groups' as const },
    { ...lesson, kind: 'practice' as const },
    { ...lesson, kind: 'talk' as const },
    { ...lesson, kind: 'read' as const },
  ])

  // Front matter: welcome + contents
  const frontMatter = [
    {
      n: 0, icon: '🏫',
      kind: 'welcome' as const,
      titleEn: 'Welcome', titleAr: 'مرحبًا بك',
      blocks: [
        { t: 'banner', title: 'More words - كلمات أكثر', icons: ['🔤', '📗'] },
        { t: 'callout', text: 'هذا الكتاب يرافق رحلة تعلم الإنجليزية من الصفر، من حياتنا اليومية في المغرب: من السوق والحمام إلى القطار والمدينة القديمة.' },
        { t: 'bar', title: 'Five pages for each lesson - خمس صفحات لكل درس', icon: '🧩' },
        { t: 'cards', cols: 5, stack: true, items: [
          ['🖼️', 'Picture words', 'كلمات بالصور'], ['🗂️', 'Word groups', 'مجموعات'], ['✏️', 'Practice', 'تمارين'], ['🗣️', "Let's talk", 'لنتحدّث'], ['📖', 'Read', 'اقرأ'],
        ] },
        { t: 'bar', title: 'How to study a lesson - كيف تدرس الدرس', icon: '🧠' },
        { t: 'bullets', size: 13.5, items: [
          'Study the lesson in the course book first.',
          'Look at the pictures and say the words out loud.',
          'Learn five new words every day, not more.',
          'Do the practice page without looking back.',
          'Read the conversations with a partner, then read the text.',
          'Check your answers at the back of the book.',
        ] },
        { t: 'bar', title: 'Listen - استمع', icon: '🎧' },
        { t: 'bullets', size: 13.5, items: [
          'Scan the code at the top of every page.',
          'Every word, sentence, conversation and text, slow or at normal speed.',
        ] },
      ],
    },
    {
      n: 0, icon: '📚',
      kind: 'contents' as const,
      titleEn: 'Contents', titleAr: 'محتويات الكتاب',
      blocks: [
        { t: 'banner', title: 'Contents - محتويات الكتاب', icons: ['📚', '🔤'] },
        { t: 'grid', rows: [
          { dark: true, span: [0.7, 3, 3, 0.9], cells: ['Lesson', 'Topic', 'الموضوع', 'Page'] },
          ...LAKART_ALL_LESSONS.map((l, i) => ({ span: [0.7, 3, 3, 0.9], size: 15.5, cells: [String(l.n), `${l.icon} ${(l.titleEn || 'Lesson ' + l.n).split('·')[0]}`, l.titleAr || 'درس ' + l.n, String(i * 5 + 1)] })),
          { plain: true, span: [7.6], size: 13, cells: ['🔑 Answer key · p. ' + (25 * 5 + 1)] },
        ] },
      ],
    },
  ]

  // Back matter: answer key + grammar + vocab index + stats
  // For now, just include the key pages for each lesson
  const totalLessonPages = LAKART_ALL_LESSONS.length * 5
  const backMatter = LAKART_ALL_LESSONS.map((lesson, i) => ({
    n: totalLessonPages + 1 + i,
    icon: '🔑',
    kind: 'key' as const,
    titleEn: 'Answer Key', titleAr: 'الأجوبة',
    blocks: [
      { t: 'banner', title: 'Answer Key - الأجوبة', icons: ['🔑', '✅'] },
      { t: 'key', items: [
        { label: `Ex. · p. ${i * 5 + 1}`, answers: ['See lesson answer models above'] },
      ] },
    ],
  }))

  const allPages = [...frontMatter, ...lessonPages, ...backMatter]

  return {
    pages: allPages,
    pageNo: (p: any) => allPages.indexOf(p) + 1,
    stats: LAKART_STATS,
  }
}

/* ********************************************************************************
 * EXPORT FOR DIRECT USE
 * ******************************************************************************** */

export type { VocabUnit }
export const LAKART_VOCAB = LAKART_ALL_LESSONS
