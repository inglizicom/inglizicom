/**
 * Generate LA KAART Student Book PDF using jsPDF native methods (Node.js compatible)
 * Run: node --env-file=.env.local scripts/gen-pdf-student-book.mjs
 */

import { jsPDF } from 'jspdf'
import fs from 'fs'
// Node >= 22.18 imports .ts directly (type stripping), like the unit tests.
import { LAKART_ALL_LESSONS } from '../src/data/la-kaart-student-book.ts'

// The lesson list below is the print copy: its titles, words and reading texts
// carry proofreading the TS file doesn't have. From Lesson 6 on it only holds
// words and the reading, so parseLessonsFromTS() fills every empty section
// (groups, dialogues, ask/answer, glossary, true/false, questions) from
// src/data/la-kaart-student-book.ts instead of keeping a second copy here.
function printLessons() {
  // We'll use the same data structure from our TypeScript file
  // but simplified for direct PDF generation
  return [
    { n: 1, icon: '👋', titleEn: 'Greetings & introductions', titleAr: 'التحيات والتعارف',
      vocab: ['Welcome! | مرحبًا بك!', 'please | من فضلك', 'Thank you. | شكرًا لك', "You're welcome. | عفوًا", 'Sorry. | آسف', 'Excuse me. | عذرًا', 'Mr | السيد', 'Mrs / Miss | السيدة / الآنسة', 'first name | الاسم الشخصي', 'family name | الاسم العائلي'],
      groups: [
        { icon: '🙂', titleEn: 'Feelings', titleAr: 'المشاعر', words: ['happy=سعيد', 'sad=حزين', 'angry=غاضب', 'worried=قلق', 'OK=لا بأس', 'not bad=لا بأس به', 'scared=خائف', 'excited=متحمّس', 'sick=مريض', 'bored=ضجِر'] },
        { icon: '👥', titleEn: 'People', titleAr: 'الناس', words: ['man=رجل', 'woman=امرأة', 'boy=ولد', 'girl=بنت', 'friend=صديق', 'teacher=أستاذ', 'student=طالب', 'person=شخص', 'lady=سيدة', 'people=ناس'] },
        { icon: '🔤', titleEn: 'Spelling words', titleAr: 'كلمات التهجئة', words: ['letter=حرف', 'capital letter=حرف كبير', 'small letter=حرف صغير', 'double=مزدوج', 'vowel=حرف متحرك', 'alphabet=الأبجدية', 'spell=تهجّى', 'say=يقول', 'repeat=يكرّر', 'again=مرة أخرى'] }
      ],
      talks: [
        { titleEn: 'Friendly', titleAr: 'ودّي', subtitleEn: 'Meeting a neighbour', subtitleAr: 'لقاء جار', characters: ['Nabil', 'Hana'], lines: [['Hi! I am Nabil. I am your new neighbour.', 'مرحبًا! أنا نبيل. أنا جارك الجديد.'], ['Welcome, Nabil! I am Hana. Nice to meet you.', 'مرحبًا بك يا نبيل! أنا هناء. تشرّفت بمعرفتك.'], ['Nice to meet you too. How are you?', 'تشرّفت بمعرفتك أيضًا. كيف حالك؟'], ['I am a bit tired today. And you?', 'أنا متعبة قليلًا اليوم. وأنت؟'], ['Not bad, thanks. See you later!', 'لا بأس، شكرًا. أراك لاحقًا!'], ['Bye, Nabil!', 'مع السلامة يا نبيل!']] },
        { titleEn: 'Polite', titleAr: 'مهذّب', subtitleEn: 'At the bank', subtitleAr: 'في البنك', characters: ['Clerk', 'Mrs Fassi'], lines: [['Good morning, madam. Can I help you?', 'صباح الخير يا سيدتي. هل يمكنني مساعدتك؟'], ['Good morning. Yes, please.', 'صباح الخير. نعم، من فضلك.'], ['What is your family name, please?', 'ما اسمك العائلي، من فضلك؟'], ['Fassi. F-A-S-S-I.', 'الفاسي، حرفًا حرفًا.'], ['Thank you, Mrs Fassi. One moment, please.', 'شكرًا لك يا سيدة الفاسي. لحظة من فضلك.'], ['Thank you. You are very kind.', 'شكرًا لك. أنت لطيف جدًا.']] }
      ],
      ask: [['How are you today?', 'كيف حالك اليوم?'], ["How's it going?", 'كيف الأحوال?'], ["What's your first name?", 'ما اسمك الشخصي?'], ['How do you spell that?', 'كيف تتهجّى ذلك?']],
      answer: [["I'm great, thanks.", 'أنا بخير جدًا، شكرًا.'], ['Not bad. And you?', 'لا بأس. وأنت؟'], ["It's Omar.", 'إنه عمر.'], ['O-M-A-R.', 'حرفًا حرفًا.']],
      reading: { icon: '🏫', titleEn: 'A new student', titleAr: 'طالبة جديدة', text: "Hello! My name is Meryem. I am a new student at an English school in Fes. My teacher is Mrs Bennani. She is very kind. In class, we say 'Good morning' and 'How are you?'. I always say 'I am fine, thank you.' My friend Ali sits next to me. He is from Ifrane. We spell our names in English: M-E-R-Y-E-M and A-L-I. After class, we say 'Goodbye! See you tomorrow!'", gloss: { new: 'جديد', school: 'مدرسة', kind: 'لطيفة', class: 'القسم', 'next to': 'بجانب' }, tf: [{s: 'Meryem is a new student.', ok: true}, {s: 'Her teacher is a man.', ok: false}, {s: 'Ali is from Fes.', ok: false}], qs: [{q: "Where is Meryem's school?", a: 'In Fes.'}, {q: 'Who is Ali?', a: "Meryem's friend."}] }
    },
    { n: 2, icon: '🔢', titleEn: 'Numbers, age & phone', titleAr: 'الأرقام والعمر والهاتف',
      vocab: ['birthday | عيد ميلاد', 'call | يتصل', 'mobile number | رقم الهاتف المحمول', 'email address | البريد الإلكتروني', 'young | صغير السن', 'old | كبير السن', 'count | يعدّ', 'plus | زائد', 'minus | ناقص', 'How much? | بكم?'],
      groups: [
        { icon: '💯', titleEn: 'Big numbers', titleAr: 'الأعداد الكبيرة', words: ['one hundred=مئة', 'two hundred=مئتان', 'five hundred=خمسمئة', 'one thousand=ألف', 'first=الأول', 'second=الثاني', 'third=الثالث', 'half=نصف', 'a dozen=دزينة (اثنا عشر)', 'million=مليون'] },
        { icon: '📅', titleEn: 'Months', titleAr: 'الشهور', words: ['January=يناير', 'February=فبراير', 'March=مارس', 'April=أبريل', 'May=ماي', 'June=يونيو', 'July=يوليوز', 'August=غشت', 'September=شتنبر', 'October=أكتوبر', 'November=نونبر', 'December=دجنبر'] },
        { icon: '🎉', titleEn: 'Age and birthdays', titleAr: 'العمر وأعياد الميلاد', words: ['child=طفل', 'teenager=مراهق', 'adult=بالغ', 'birthday cake=كعكة عيد الميلاد', 'candles=شموع', 'balloons=بالونات', 'present=هدية', 'Happy birthday!=عيد ميلاد سعيد!', 'years old=سنة من العمر', 'born=مولود'] }
      ],
      talks: [
        { titleEn: 'Friendly', titleAr: 'ودّي', subtitleEn: 'A birthday', subtitleAr: 'عيد ميلاد', characters: ['Sara', 'Adam'], lines: [['Happy birthday, Adam!', 'عيد ميلاد سعيد يا آدم!'], ['Thank you, Sara!', 'شكرًا يا سارة!'], ['How old are you today?', 'كم عمرك اليوم?'], ["I am sixteen.", 'عمري ست عشرة سنة.'], ['Here is a present for you.', 'هذه هدية لك.'], ['Wow, thank you! You are very kind!', 'رائع، شكرًا! أنت لطيفة جدًا.']] },
        { titleEn: 'On the phone', titleAr: 'على الهاتف', subtitleEn: 'A wrong number', subtitleAr: 'رقم خاطئ', characters: ['Man', 'Lina'], lines: [['Hello? Is this Karim?', 'ألو؟ هل هذا كريم?'], ['No, sorry. This is Lina.', 'لا، آسفة. أنا لينا.'], ['Is this 0661 22 45 80?', 'هل هذا هو الرقم 0661 22 45 80?'], ["No, it is 0661 22 45 18.", 'لا، إنه 0661 22 45 18.'], ['Oh, sorry! Wrong number.', 'آه، آسف! رقم خاطئ.'], ['No problem. Goodbye!', 'لا مشكلة. مع السلامة!']] }
      ],
      ask: [['When is your birthday?', 'متى عيد ميلادك?'], ['How old is your brother?', 'كم عمر أخيك?'], ['Can I have your number?', 'هل يمكنني الحصول على رقمك?'], ['How much is it?', 'بكم هذا?']],
      answer: [["It is in March.", 'إنه في شهر مارس.'], ["He is twelve.", 'عمره اثنتا عشرة سنة.'], ["Sure. It is 0700 12 34 56.", 'طبعًا. إنه 0700 12 34 56.'], ["It is twenty dirhams.", 'إنه بعشرين درهمًا.']],
      reading: { icon: '🎂', titleEn: "Grandma's birthday", titleAr: 'عيد ميلاد الجدة', text: "Today is a big day in our family. It is my grandmother's birthday. She is seventy-five years old! My mother makes a big cake with many candles. My little brother is six, and he counts the candles: one, two, three, four... My uncle calls from France. His phone number is very long! We sing 'Happy birthday' in Arabic and in English. Grandma is very happy. She says, 'Thank you, my children!'", gloss: { big: 'كبير', cake: 'كعكة', candles: 'شموع', little: 'صغير', sing: 'نغنّي' }, tf: [{s: 'Grandma is seventy-five.', ok: true}, {s: 'The uncle calls from Spain.', ok: false}, {s: 'They sing in Arabic and in English.', ok: true}], qs: [{q: 'How old is the little brother?', a: 'He is six.'}, {q: 'Who calls from France?', a: 'The uncle.'}] }
    },
    { n: 3, icon: '🌍', titleEn: 'Countries, jobs & marital status', titleAr: 'الدول والمهن والحالة الاجتماعية',
      vocab: ['country | دولة', 'city | مدينة', 'live in | يسكن في', 'language | لغة', 'job | مهنة', 'work in | يعمل في', 'boss | المدير', 'retired | متقاعد', 'unemployed | عاطل عن العمل', 'husband / wife | زوج / زوجة'],
      groups: [
        { icon: '🗺️', titleEn: 'More countries', titleAr: 'دول أخرى', words: ['Algeria=الجزائر', 'Mauritania=موريتانيا', 'Senegal=السنغال', 'Portugal=البرتغال', 'Belgium=بلجيكا', 'Netherlands=هولندا', 'Canada=كندا', 'Japan=اليابان', 'Brazil=البرازيل', 'Qatar=قطر'] },
        { icon: '🧑‍🔧', titleEn: 'More jobs', titleAr: 'مهن أخرى', words: ['carpenter=نجّار', 'nurse=مرّض', 'waiter=نادل', 'shopkeeper=صاحب محل', 'builder=بنّاء', 'lawyer=محامٍ', 'dentist=طبيب أسنان', 'accountant=محاسب', 'baker=خبّاز', 'pharmacist=صيدلي'] },
        { icon: '🗣️', titleEn: 'Languages', titleAr: 'اللغات', words: ['Arabic=العربية', 'Amazigh=الأمازيغية', 'Darija=الدارجة', 'French=الفرنسية', 'English=الإنجليزية', 'Spanish=الإسبانية', 'German=الألمانية', 'Italian=الإيطالية', 'Chinese=الصينية', 'Portuguese=البرتغالية'] }
      ],
      talks: [
        { titleEn: 'Friendly', titleAr: 'ودّي', subtitleEn: 'At a wedding', subtitleAr: 'في عرس', characters: ['Omar', 'Julie'], lines: [['Hi! Are you a friend of the bride?', 'مرحبًا! هل أنتِ صديقة العروس?'], ["Yes, I am. I am Julie. I am from Belgium.", 'نعم. أنا جولي. أنا من بلجيكا.'], ['Welcome to Morocco! Do you speak Arabic?', 'مرحبًا بك في المغرب! هل تتكلمين العربية?'], ['A little. I speak French and English.', 'قليلًا. أتكلم الفرنسية والإنجليزية.'], ['What do you do in Belgium?', 'ماذا تعملين في بلجيكا?'], ["I am a dentist. And you?", 'أنا طبيبة أسنان. وأنت؟']] },
        { titleEn: 'Questions', titleAr: 'أسئلة', subtitleEn: 'A form', subtitleAr: 'استمارة', characters: ['Clerk', 'Youssef'], lines: [["What is your nationality?", 'ما جنسيتك?'], ["I am Moroccan.", 'أنا مغربي.'], ['What do you do?', 'ما عملك?'], ["I am a baker. I work in Tangier.", 'أنا خبّاز. أعمل في طنجة.'], ['Are you married?', 'هل أنت متزوج?'], ['Yes, I am. My wife is a nurse.', 'نعم. زوجتي ممرّضة.']] }
      ],
      ask: [['Do you live in a big city?', 'هل تسكن في مدينة كبيرة?'], ['What languages do you speak?', 'ما اللغات التي تتكلمها?'], ['Where do you work?', 'أين تعمل?'], ['Is your sister married?', 'هل أختك متزوجة?']],
      answer: [['Yes, I live in Salé.', 'نعم، أسكن في سلا.'], ['Arabic, French and a little English.', 'العربية والفرنسية وقليلًا من الإنجليزية.'], ['I work in a hotel.', 'أعمل في فندق.'], ["No, she is single.", 'لا، إنها عزباء.']],
      reading: { icon: '🌍', titleEn: 'A family of many countries', titleAr: 'عائلة من دول كثيرة', text: "Hello, my name is Samir. I am Moroccan and I live in Marrakech. I am a waiter in a big hotel. My wife, Anna, is from Portugal. She is a teacher. She speaks Portuguese, French and a little Arabic. My brother Karim lives in Canada. He is a lawyer and he is married to a Canadian woman. My sister Nora is single. She is a nurse in Rabat. In our family, we speak four languages!", gloss: { waiter: 'نادل', hotel: 'فندق', 'married to': 'متزوج من', single: 'عزباء', four: 'أربع' }, tf: [{s: 'Samir is a waiter.', ok: true}, {s: 'Anna is from Spain.', ok: false}, {s: 'Nora is married.', ok: false}], qs: [{q: 'Where does Karim live?', a: 'In Canada.'}, {q: 'What does Anna do?', a: 'She is a teacher.'}] }
    },
    { n: 4, icon: '🏫', titleEn: 'First day at the course', titleAr: 'أول يوم في الدورة',
      vocab: ['language school | مدرسة لغات', 'register | يسجّل', 'timetable | جدول الحصص', 'classmate | زميل في القسم', 'bring | يُحضر', 'ask a question | يطرح سؤالًا', 'answer | يجيب', 'understand | يفهم', 'partner | شريك في التمرين', 'here / there | هنا / هناك'],
      groups: [
        { icon: '📝', titleEn: 'Personal information', titleAr: 'المعلومات الشخصية', words: ['name=الاسم', 'ID card=بطاقة التعريف', 'age=العمر', 'date of birth=تاريخ الازدياد', 'place of birth=مكان الازدياد', 'nationality=الجنسية', 'postcode=الرمز البريدي', 'phone number=رقم الهاتف', 'email=البريد الإلكتروني', 'signature=التوقيع'] },
        { icon: '🏫', titleEn: 'At the course', titleAr: 'في الدورة', words: ['level=مستوى', 'test=اختبار', 'lesson=درس', 'break=استراحة', 'fee=رسوم', 'certificate=شهادة', 'morning class=حصة صباحية', 'evening class=حصة مسائية', 'beginner=مبتدئ', 'group=مجموعة'] },
        { icon: '💬', titleEn: 'Small talk', titleAr: 'كلام التعارف', words: ['Really?=حقًا؟', 'Me too.=أنا أيضًا.', 'Great!=رائع!', 'Cool!=جميل!', 'Of course.=طبعًا.', 'No problem.=لا مشكلة.', 'Good luck!=بالتوفيق!', 'See you!=أراك!', 'Congratulations!=مبروك!', 'Same here.=وأنا كذلك.'] }
      ],
      talks: [
        { titleEn: 'Polite', titleAr: 'مهذّب', subtitleEn: 'At the reception', subtitleAr: 'في الاستقبال', characters: ['Secretary', 'Amine'], lines: [['Good afternoon. Can I help you?', 'مساء الخير. هل يمكنني مساعدتك؟'], ['Yes, please. I want to register for the English course.', 'نعم من فضلك. أريد التسجيل في دورة الإنجليزية.'], ['Of course. What is your name?', 'طبعًا. ما اسمك?'], ['Amine Saidi. I am a beginner.', 'أمين السعيدي. أنا مبتدئ.'], ['OK. The beginner class is on Monday evening.', 'حسنًا. قسم المبتدئين يوم الإثنين مساءً.'], ['Great. Thank you very much!', 'رائع. شكرًا جزيلًا!']] },
        { titleEn: 'Friendly', titleAr: 'ودّي', subtitleEn: 'The break', subtitleAr: 'الاستراحة', characters: ['Rania', 'Mehdi'], lines: [['Hi! Are you in my group?', 'مرحبًا! هل أنت في مجموعتي?'], ["Yes! I am Mehdi. Is this your first day?", 'نعم! أنا مهدي. هل هذا يومك الأول?'], ['Yes, it is. I am a little nervous.', 'نعم. أنا متوترة قليلًا.'], ['Me too! Where are you from?', 'وأنا كذلك! من أين أنت?'], ["I am from Meknes. And you?", 'أنا من مكناس. وأنت؟'], ['Really? Me too! Good luck!', 'حقًا؟ وأنا أيضًا! بالتوفيق!']] }
      ],
      ask: [['Is this the beginner class?', 'هل هذا قسم المبتدئين?'], ['What time is the break?', 'في أي ساعة الاستراحة?'], ['Can I sit here?', 'هل يمكنني الجلوس هنا?'], ['Do you understand?', 'هل فهمت?']],
      answer: [['Yes, it is. Come in!', 'نعم. تفضل بالدخول!'], ['At ten o\'clock.', 'في الساعة العاشرة.'], ['Of course. Sit down.', 'طبعًا. اجلس.'], ['Yes, I do. / No, sorry.', 'نعم. / لا، آسف.']],
      reading: { icon: '🏫', titleEn: 'My first day', titleAr: 'يومي الأول', text: "My name is Fatima and I am forty years old. I am a housewife and I live in Tetouan. This week, I register for an English course. My children speak English, and I want to speak with them! On my first day, I am nervous. My classmates are friendly. Our teacher, Mr Khalid, is young and funny. We say our names, our ages and our jobs. After the lesson, I go home and say 'Hello!' to my children. They are very happy.", gloss: { housewife: 'ربّة بيت', 'this week': 'هذا الأسبوع', want: 'أريد', friendly: 'ودودون', funny: 'مضحك' }, tf: [{s: 'Fatima lives in Tetouan.', ok: true}, {s: 'Her teacher is old.', ok: false}, {s: 'Her children speak English.', ok: true}], qs: [{q: 'How old is Fatima?', a: 'She is forty.'}, {q: 'Why does Fatima learn English?', a: 'To speak with her children.'}] }
    },
    { n: 5, icon: '👨‍👩‍👧', titleEn: 'Family & describing people', titleAr: 'العائلة ووصف الأشخاص',
      vocab: ['family | عائلة', 'baby | رضيع', 'twins | توأمان', 'beard | لحية', 'glasses | نظارات', 'eyes | عينان', 'kind | طيّب', 'quiet | هادئ', 'talkative | كثير الكلام', 'look like | يشبه'],
      groups: [
        { icon: '👀', titleEn: 'Face and hair', titleAr: 'الوجه والشعر', words: ['nose=أنف', 'mouth=فم', 'ears=أذنان', 'face=وجه', 'hair=شعر', 'blond=أشقر', 'dark=داكن', 'brown=بنّي', 'bald=أصلع', 'moustache=شارب'] },
        { icon: '🎨', titleEn: 'Colours', titleAr: 'الألوان', words: ['black=أسود', 'white=أبيض', 'red=أحمر', 'blue=أزرق', 'green=أخضر', 'yellow=أصفر', 'grey=رمادي', 'pink=وردي', 'orange=برتقالي', 'purple=بنفسجي'] },
        { icon: '🌟', titleEn: 'More personality', titleAr: 'صفات أخرى', words: ['polite=مؤدب', 'clever=ذكي', 'helpful=خدوم', 'patient=صبور', 'brave=شجاع', 'honest=صادق', 'cheerful=مرح', 'careful=حذر', 'lovely=لطيف', 'sporty=رياضي'] }
      ],
      talks: [
        { titleEn: 'Friendly', titleAr: 'ودّي', subtitleEn: 'A family photo', subtitleAr: 'صورة عائلية', characters: ['Lina', 'Hamza'], lines: [['Who is this in the photo?', 'من هذا في الصورة?'], ["That is my uncle Driss. He has a long beard.", 'هذا عمي إدريس. له لحية طويلة.'], ['And who is this girl with glasses?', 'ومن هذه البنت ذات النظارات?'], ["That is my cousin Aya. She is very clever.", 'هذه ابنة عمي آية. إنها ذكية جدًا.'], ['She looks like you!', 'إنها تشبهك!'], ['Yes! Everyone says that.', 'نعم! الجميع يقول ذلك.']] },
        { titleEn: 'Questions', titleAr: 'أسئلة', subtitleEn: 'My brother', subtitleAr: 'أخي', characters: ['Teacher', 'Salma'], lines: [['Do you have brothers or sisters?', 'هل لديك إخوة أو أخوات?'], ['I have one brother.', 'لديّ أخ واحد.'], ['What does he look like?', 'كيف يبدو?'], ['He is tall and he has short black hair.', 'إنه طويل وشعره قصير وأسود.'], ['What is he like?', 'كيف هي شخصيته?'], ['He is funny and helpful.', 'إنه مضحك وخدوم.']] }
      ],
      ask: [['Who is she?', 'من هي?'], ['What does your sister look like?', 'كيف تبدو أختك?'], ['What is your father like?', 'كيف هي شخصية أبيك?'], ['Who do you look like?', 'من تشبه?']],
      answer: [["She is my aunt.", 'إنها عمتي.'], ['She has long brown hair.', 'شعرها طويل وبنّي.'], ["He is calm and very kind.", 'إنه هادئ وطيب جدًا.'], ['I look like my mother.', 'أشبه أمي.']],
      reading: { icon: '👨‍👩‍👧', titleEn: 'My big family', titleAr: 'عائلتي الكبيرة', text: "My name is Ilyas and I am from Taza. I have a big family. My father is tall and he has a moustache. My mother is short and she has long black hair. She is very kind. I have two sisters. They are twins! They are ten years old and they look the same. My grandfather lives with us. He is old but he is very cheerful. On Fridays, my aunts and cousins visit us and we eat couscous together.", gloss: { big: 'كبيرة', 'the same': 'متشابهتان', 'lives with us': 'يعيش معنا', visit: 'يزورون', together: 'معًا' }, tf: [{s: 'Ilyas has two brothers.', ok: false}, {s: 'The twins are ten.', ok: true}, {s: 'His grandfather is sad.', ok: false}], qs: [{q: "What does Ilyas's father look like?", a: 'He is tall and he has a moustache.'}, {q: 'What do they eat on Fridays?', a: 'Couscous.'}] }
    },
    // Lessons 6-20 (summarized - full data in TypeScript)
    { n: 6, icon: '❓', titleEn: 'Introductions & Wh-questions', titleAr: 'التعارف وأسئلة الو', vocab: ['address | عنوان', 'neighbourhood | حيّ', 'live with | يعيش مع', 'love | يحب كثيرًا', 'favourite | مفضّل', 'free time | وقت الفراغ', 'weekend | نهاية الأسبوع', 'Which? | أيّ?', 'How long? | كم من الوقت?', 'Whose? | لمن?'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🙋', titleEn: 'Introducing Youssef', titleAr: 'تقديم يوسف', text: 'This is my friend Youssef. He is twenty-two years old and he is from Essaouira. He lives in Rabat with his cousin. He is a student at the university. He studies computer science. In his free time, he plays football and listens to music. His favourite food is fish tagine. Why does he study English? Because he wants to work in a big company. Youssef is funny, kind and very helpful.'} },
    { n: 7, icon: '📖', titleEn: 'Reading: a day\'s work', titleAr: 'قراءة: يوم عمل', vocab: ['bus stop | موقف الحافلة', 'ticket | تذكرة', 'passenger | راكب', 'stop | يتوقف', 'early | باكرًا', 'tired | متعب', 'housework | أعمال البيت', 'go shopping | يتسوّق', 'newspaper | جريدة', 'guest | نزيل'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '👩‍🍳', titleEn: "Hajar's day", titleAr: 'يوم هاجر', text: "Hajar is twenty-nine. She is a cook in a restaurant in Fes. She gets up at eight and has breakfast with her sister. She goes to work by taxi. She starts work at ten. She cooks tagines, salads and harira. She has lunch at four with the waiters. She finishes work at eleven at night. She is very tired, but she is happy because she loves her job. On Mondays, she doesn't work. She goes shopping and visits her mother."} },
    { n: 8, icon: '🎒', titleEn: 'The classroom', titleAr: 'الفصل الدراسي', vocab: ['scissors | مقص', 'glue | لصاق', 'crayons | أقلام تلوين', 'sharpener | مبراة', 'folder | ملف', 'computer | حاسوب', 'map | خريطة', 'bell | جرس', 'page | صفحة', 'raise your hand | ارفع يدك'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🎒', titleEn: "Sami's school bag", titleAr: 'محفظة سامي', text: "Sami is eleven. He goes to a primary school in Kenitra. Every evening, his mother checks his school bag. In the bag, there are three books, two notebooks and a pencil case. In the pencil case, there are pens, pencils, a ruler, an eraser and a sharpener. Sami's favourite subject is maths. He doesn't like history. His teacher is Mrs Idrissi. She is kind but strict. Today, Sami has a maths test. He is ready!"} },
    { n: 9, icon: '🗣️', titleEn: 'Pronouns & verbs', titleAr: 'الضمائر والأفعال', vocab: ['video call | مكالمة فيديو', 'miss | يشتاق إلى', 'clean | ينظّف', 'wash the clothes | يغسل الملابس', 'parents | الوالدان', 'at home | في البيت', 'study | يدرس', 'talk to | يتحدث مع', 'ride | يركب', 'help | يساعد'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🏠', titleEn: 'A busy house', titleAr: 'بيت مشغول', text: "We are five in our family. My father works in a factory and my mother is a nurse. They work a lot, so we help at home. My brother Adam sweeps the floor and takes out the rubbish. My sister Rim does the dishes. I cook lunch on Saturday. My little sister Lina feeds the cat and waters the plants. On Sunday, we don't work. We go to the beach or we visit our grandparents in the village."} },
    { n: 10, icon: '🛋️', titleEn: 'My house', titleAr: 'بيتي', vocab: ['curtains | ستائر', 'carpet | زربية', 'pillow | وسادة', 'cushion | مخدّة', 'upstairs | في الطابق العلوي', 'downstairs | في الطابق السفلي', 'roof terrace | السطح', 'shower | دُش', 'sink | حوض الغسيل', 'shelf | رفّ'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🏠', titleEn: "My grandmother's house", titleAr: 'بيت جدتي', text: "My grandmother lives in an old house in the medina of Fes. In the middle of the house, there is a courtyard with a small fountain. The salon is big. There are poufs, cushions and a beautiful carpet. The kitchen is small, but it has everything: a big pot, a teapot and many glasses. The bedrooms are upstairs. My favourite place is the roof terrace. From there, I can see the whole medina!"} },
    { n: 11, icon: '⏰', titleEn: 'My day & the time', titleAr: 'يومي والوقت', vocab: ['alarm clock | منبّه', 'stay in bed | يبقى في السرير', 'have a coffee | يشرب قهوة', 'put on | يلبس', 'leave home | يغادر البيت', 'on time | في الوقت', 'hurry up | أسرع!', 'have a nap | يأخذ قيلولة', 'relax | يسترخي', 'at night | في الليل'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🥖', titleEn: "A baker's day", titleAr: 'يوم خبّاز', text: "Brahim is a baker in Safi. His day is different! He gets up at three in the morning. He puts on his white clothes and goes to the bakery. He makes bread, croissants and msemen. At six o'clock, the first customers arrive. He finishes work at noon and goes home. He has lunch with his family and then he has a long nap. In the evening, he plays with his children. He goes to bed at eight o'clock."} },
    { n: 12, icon: '🗓️', titleEn: 'The week', titleAr: 'الأسبوع', vocab: ['calendar | تقويم', 'match | مباراة', 'souk | السوق الأسبوعي', 'next week | الأسبوع القادم', 'day off | يوم عطلة', 'party | حفلة', 'busy | مشغول', 'free | متفرّغ', 'plans | خطط', 'appointment | موعد'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '📅', titleEn: "Karim's week", titleAr: 'أسبوع كريم', text: "Karim is a mechanic in Beni Mellal. He works from Monday to Saturday. On Monday and Thursday evenings, he plays football with his friends. On Wednesday, he goes to the souk with his wife. On Friday, the family always has couscous for lunch. Karim usually goes to the hammam on Saturday evening. Sunday is his day off. He sometimes goes to the countryside with his children. He never works on Sunday!"} },
    { n: 13, icon: '🍲', titleEn: 'Food', titleAr: 'الطعام', vocab: ['tagine | طاجين', 'harira | حريرة', 'msemen | مسمّن', 'couscous | كسكس', 'olives | زيتون', 'honey | عسل', 'delicious | لذيذ', 'salt | ملح', 'hungry | جائع', 'taste | يتذوق'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🍲', titleEn: 'Friday lunch', titleAr: 'غداء الجمعة', text: "In Morocco, Friday lunch is special. In my family, my grandmother makes couscous with seven vegetables: carrots, courgettes, potatoes, onions, tomatoes, pumpkin and cabbage. We all sit around a big plate. We eat with our hands or with a spoon. After lunch, we drink mint tea and eat some fruit: grapes, figs or watermelon. My grandmother's couscous is delicious. Everyone is happy on Friday!"} },
    { n: 14, icon: '🍵', titleEn: 'Drinks', titleAr: 'المشروبات', vocab: ['a glass of tea | كأس شاي', 'mint | نعناع', 'sugar | سكر', 'ice | ثلج', 'straw | قصبة شرب', 'hot | ساخن', 'cold | بارد', 'thirsty | عطشان', 'pour | يصبّ', 'the bill | الحساب'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🍵', titleEn: 'Moroccan tea', titleAr: 'الشاي المغربي', text: "In Morocco, tea is more than a drink. It is a welcome. When a guest arrives, the family makes mint tea. They put green tea, fresh mint and sugar in the teapot. Then they pour the tea from high above into small glasses. The tea is hot and sweet. People drink it in the morning, after lunch and in the evening. In winter, some people put verbena in their tea. Tea time is family time!"} },
    { n: 15, icon: '🚕', titleEn: 'Transport', titleAr: 'المواصلات', vocab: ['grand taxi | طاكسي كبير', 'coach | حافلة المسافات الطويلة', 'ticket office | شبّاك التذاكر', 'suitcase | حقيبة سفر', 'road | طريق', 'petrol | بنزين', 'park | يركن', 'traffic | زحمة السير', 'journey | رحلة', 'driver | سائق'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🚆', titleEn: 'A trip to Tangier', titleAr: 'رحلة طنجة', text: "Every summer, Nadia goes to Tangier to visit her aunt. She lives in Casablanca. She takes the fast train, Al Boraq. The journey takes two hours. Nadia buys a return ticket at the ticket office. On the train, she reads a book and looks out of the window. At Tangier station, her aunt is always there. They take a taxi to her aunt's house near the sea. Nadia loves Tangier and the fast train!"} },
    { n: 16, icon: '🧭', titleEn: 'Places & directions', titleAr: 'الأماكن والاتجاهات', vocab: ['lost | تائه', 'show | يُري', 'cross | يعبر', 'go back | يرجع', 'at the end of | في نهاية', 'on the right | على اليمين', 'a five-minute walk | خمس دقائق مشيًا', 'corner shop | الحانوت', 'medina | المدينة القديمة', 'gate | باب المدينة'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🗺️', titleEn: 'A tour of my town', titleAr: 'جولة في مدينتي', text: "Welcome to Ouarzazate! Our town is small but beautiful. In the centre, there is a big square with cafés. Opposite the square, there is the town hall. The market is behind the bus station. The cinema museum is near the Atlas hotel. To go to the kasbah, walk along the main street and turn left at the roundabout. The kasbah is at the end of the road. It's a ten-minute walk. Enjoy your visit!"} },
    { n: 17, icon: '🏘️', titleEn: 'My neighbourhood', titleAr: 'حيي', vocab: ['garden | حديقة', 'noisy | صاخب', 'crowded | مزدحم', 'dirty | متسخ', 'open | مفتوح', 'closed | مغلق', 'safe | آمن', 'new | جديد', 'modern | عصري', 'neighbour | جار'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🏘️', titleEn: 'Hay Mohammadi', titleAr: 'الحي المحمدي', text: "I live in Hay Mohammadi, an old neighbourhood in Casablanca. There are many people and the streets are noisy. There is a big market with fruit, vegetables and fish. There are lots of small shops: a butcher's, a baker's, a tailor's and many grocers. There isn't a big park, but there is a football stadium. On Sunday, children play football in the street. My neighbours are friendly. I love my neighbourhood!"} },
    { n: 18, icon: '💪', titleEn: 'Action verbs, jobs & can', titleAr: 'أفعال، مهن وقدرات', vocab: ['bake | يخبز', 'sew | يخيط', 'build | يبني', 'help sick people | يساعد المرضى', 'ride a horse | يركب الحصان', 'use a computer | يستعمل الحاسوب', 'answer the phone | يجيب على الهاتف', 'grow vegetables | يزرع الخضر', 'well | جيدًا', 'not at all | إطلاقًا'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🧑‍🔧', titleEn: 'Jobs in my village', titleAr: 'المهن في قريتي', text: "My village is near Azilal. People in my village can do many things. My father is a farmer. He grows vegetables and olives. My mother can bake bread in a traditional oven. My uncle is a builder. He can build houses with stone. My aunt is a tailor. She can sew beautiful djellabas. My cousin can ride a horse very well. And me? I'm a student, and I can speak three languages: Amazigh, Arabic and English!"} },
    { n: 19, icon: '🎨', titleEn: 'Hobbies', titleAr: 'الهوايات', vocab: ['painting | الرسم بالألوان', 'novel | رواية', 'series | مسلسل', 'puzzle | لغز', 'play the oud | يعزف على العود', 'team | فريق', 'yoga | اليوغا', 'social media | مواقع التواصل', 'hate | يكره', 'enjoy | يستمتع بـ'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🎨', titleEn: 'The hobby club', titleAr: 'نادي الهوايات', text: "In our neighbourhood, there is a hobby club for young people. It's open every afternoon. On Monday, there is a painting class. On Tuesday, there is music: you can learn the guitar or the oud. On Wednesday, the club has a chess team. On Saturday, there is a cooking class with a famous chef. My friend Salma loves painting. I enjoy music and I play the oud. The club is free, and everyone is welcome!"} },
    { n: 20, icon: '📚', titleEn: 'Review · Lessons 1–19', titleAr: 'مراجعة الدروس 1–19', vocab: ['review | يراجع', 'finish | ينهي', 'remember | يتذكّر', 'forget | ينسى', 'practise | يتدرّب', 'listen | يستمع', 'write | يكتب', 'progress | تقدّم', 'easy / difficult | سهل / صعب', 'goal | هدف'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '📈', titleEn: 'Halfway there', titleAr: 'في منتصف الطريق', text: "Hamza is a student from Fes. Three months ago, he could not say a word in English. Now he can introduce himself, talk about his family and describe his home. He can tell the time and order food in a café. Every evening, he reviews five new words. On Saturday, he practises with his friend Salma. Some lessons are easy for him, and some are difficult. But he does not stop. His goal is to finish the book and speak English with tourists in the old medina."} },
    { n: 21, icon: '💊', titleEn: 'Health & the pharmacy', titleAr: 'الصحة والصيدلية', vocab: ['sick | مريض', 'cold / flu | رشح / إنفلونزا', 'headache | صداع', 'medicine | دواء', 'injection | حقنة', 'plaster | لصقة طبية', 'temperature | حرارة', 'doctor | طبيب', 'clinic | عيادة', 'prescription | وصفة طبية'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🏥', titleEn: 'A visit to the clinic', titleAr: 'زيارة العيادة', text: "Yesterday, Amine did not feel well. He had a bad headache and a high temperature. His mother took him to the clinic in the afternoon. The doctor asked him questions and checked his throat and ears. Amine had an ear infection. The doctor gave him a prescription for antibiotics and pain medicine. He told Amine to rest for two days and drink lots of water. Today, Amine feels much better."} },
    { n: 22, icon: '👕', titleEn: 'Shopping & clothes', titleAr: 'التسوق والملابس', vocab: ['dress | فستان', 'jeans | جينز', 'blouse | بلوزة', 'socks | جوارب', 'jacket | سترة', 'trainers | حذاء رياضي', 'size | مقاس', 'pay by card | يدفع بالبطاقة', 'receipt | إيصال', 'exchange / return | يستبدل / يرجّع'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🛍️', titleEn: 'Shopping for Eid', titleAr: 'التسوق للعيد', text: "Next week is Eid al-Fitr. The whole family goes shopping for new clothes. Mother buys a beautiful blue dress. Father buys a white shirt and a grey jacket. My brother wants black jeans and a red T-shirt. I choose a green sweater and a striped scarf. We try everything on. The clothes fit well. We pay by card and take big bags home. Everyone is happy for Eid!"} },
    { n: 23, icon: '📱', titleEn: 'Technology & communication', titleAr: 'التكنولوجيا والتواصل', vocab: ['smartphone | هاتف ذكي', 'battery | بطارية', 'signal / Wi-Fi | إشارة / واي فاي', 'photo / selfie | صورة / سيلفي', 'message | رسالة', 'notification | إشعار', 'password | كلمة مرور', 'app | تطبيق', 'video call | مكالمة فيديو', 'internet | الإنترنت'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '📲', titleEn: 'My first smartphone', titleAr: 'هاتفي الذكي الأول', text: "Last month, my grandfather bought his first smartphone. He is seventy years old. At first, he was afraid to use it. His grandson Karim showed him how to make a video call. Now, Grandpa calls us every evening on WhatsApp. He learned to take photos of his garden and send them. He also watches Quran videos on YouTube. He says, 'Technology is not only for young people. It helps me stay close to my family!'"} },
    { n: 24, icon: '🌤️', titleEn: 'Weather & seasons', titleAr: 'الطقس والفصول', vocab: ['sunny | مشمس', 'rainy | ممطر', 'windy | عاصف / رياح', 'snowy | مثلج', 'temperature | درجة الحرارة', 'foggy | ضبابي', 'rainbow | قوس قزح', 'storm | عاصفة', 'hot / cold | حار / بارد', 'forecast | نشرة الطقس'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '🌈', titleEn: "Morocco's different climates", titleAr: 'مناخات المغرب المختلفة', text: "Morocco has many climates. On the coast, in Casablanca and Rabat, the weather is mild. It is not too hot in summer and not too cold in winter. In the mountains, in Ifrane and Azilal, it snows in winter. People go skiing there! In the south, in Zagora and Merzouga, it is very hot and dry. The desert is beautiful but extreme. In the north, in Tangier and Tetouan, it rains a lot in winter. Every region has its own weather!"} },
    { n: 25, icon: '💼', titleEn: 'Work & career', titleAr: 'العمل والمهنة', vocab: ['CV / resume | سيرة ذاتية', 'interview | مقابلة عمل', 'experience | خبرة', 'qualification | مؤهل', 'salary | راتب', 'contract | عقد', 'office | مكتب', 'colleague | زميل عمل', 'promotion | ترقية', 'career goal | هدف مهني'], groups: [], talks: [], ask: [], answer: [], reading: {icon: '📈', titleEn: 'From intern to manager', titleAr: 'من متدرب إلى مدير', text: "Youssef started as an intern in a small company in Casablanca. He was punctual, hardworking and always asked questions. He learned from his colleagues and took online courses in the evening. After one year, the company hired him. He worked on many projects and helped new interns. Three years later, he became a team leader. Now, he is a project manager. He says, 'Success comes from learning every day and helping others.'"} }
  ]
}

// Reshape a TS VocabUnit's sections into the plain arrays the drawers below read.
function sectionsFromTS(t) {
  return {
    groups: t.groups.map(g => ({ icon: g.icon, titleEn: g.en, titleAr: g.ar, words: g.words.map(w => `${w.en}=${w.ar}`) })),
    talks: t.talks.map(d => ({ titleEn: d.kindEn, titleAr: d.kindAr, subtitleEn: d.titleEn, subtitleAr: d.titleAr, characters: d.who, lines: d.lines.map(l => [l.en, l.ar]) })),
    ask: t.ask.map(p => [p.en, p.ar]),
    answer: t.answer.map(p => [p.en, p.ar]),
    gloss: Object.fromEntries(t.reading.gloss.map(p => [p.en, p.ar])),
    tf: t.reading.tf,
    qs: t.reading.qs,
  }
}

const isEmpty = x => !x || (Array.isArray(x) ? x.length === 0 : Object.keys(x).length === 0)

function parseLessonsFromTS() {
  const byNumber = new Map(LAKART_ALL_LESSONS.map(t => [t.n, t]))
  return printLessons().map(lesson => {
    const t = byNumber.get(lesson.n)
    if (!t) return lesson
    const ts = sectionsFromTS(t)
    const reading = { ...lesson.reading }
    for (const k of ['gloss', 'tf', 'qs']) if (isEmpty(reading[k])) reading[k] = ts[k]
    const out = { ...lesson, reading }
    for (const k of ['groups', 'talks', 'ask', 'answer']) if (isEmpty(out[k])) out[k] = ts[k]
    return out
  })
}

// PDF configuration
// Set to 'Tahoma' once it is registered in generatePDF(); helvetica is only the fallback.
let FONT = 'helvetica'
const stripEmoji = t => String(t).replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').replace(/^\s+/, '')
const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
const MARGIN = 70
const CONTENT_WIDTH = PAGE_WIDTH - (MARGIN * 2)
const LINE_HEIGHT = 14
const FONT_SIZE = 10

const COLORS = {
  primary: '#2B36C9',
  accent: '#C8973F',
  background: '#F8F9FA',
  text: '#21252C',
}

const pageKindLabels = {
  words: { en: 'Picture Words', ar: 'كلمات بالصور', icon: '🖼️' },
  groups: { en: 'Word Groups', ar: 'مجموعات كلمات', icon: '🗂️' },
  practice: { en: 'Practice', ar: 'تمارين', icon: '✏️' },
  talk: { en: "Let's Talk", ar: 'لنتحدّث', icon: '🗣️' },
  read: { en: 'Read', ar: 'اقرأ', icon: '📖' }
}

const tones = {
  words: { m: '#A3262A', s: '#FCEFEE' },
  groups: { m: '#0E6B4E', s: '#EAF6F1' },
  practice: { m: '#C2541F', s: '#FFF1E8' },
  talk: { m: '#0E1240', s: '#EEF0F8' },
  read: { m: '#2B36C9', s: '#EEF0FD' }
}

// Helper to split text into lines that fit width
function wrapText(pdf, text, maxWidth) {
  const lines = pdf.splitTextToSize(text, maxWidth)
  return lines
}

// Add a page header
function addHeader(pdf, lesson, lessonNum) {
  pdf.setFillColor(COLORS.primary)
  pdf.setTextColor(255, 255, 255)
  pdf.roundedRect(MARGIN, MARGIN, 40, 40, 20, 20, 'F')
  pdf.setFont(FONT, 'bold')
  pdf.setFontSize(14)
  pdf.text(String(lesson.n), MARGIN + 20, MARGIN + 26, { align: 'center' })

  pdf.setTextColor(COLORS.primary)
  pdf.setFont(FONT, 'bold')
  pdf.setFontSize(18)
  pdf.text(`درس ${lesson.n}: ${lesson.titleEn}`, MARGIN + 50, MARGIN + 15)

  pdf.setFont(FONT, 'normal')
  pdf.setFontSize(12)
  pdf.setTextColor(100)
  pdf.text(lesson.titleAr, MARGIN + 50, MARGIN + 32)

  // Line under header
  pdf.setDrawColor(COLORS.primary)
  pdf.setLineWidth(1.5)
  pdf.line(MARGIN, MARGIN + 40, PAGE_WIDTH - MARGIN, MARGIN + 40)

  return MARGIN + 55 // Y position after header
}

// Add kind badge
function addKindBadge(pdf, pageKind, y) {
  const label = pageKindLabels[pageKind]
  const tone = tones[pageKind]

  // Convert hex to RGB
  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return [r, g, b]
  }

  const [r, g, b] = hexToRgb(tone.m)
  pdf.setFillColor(r, g, b)
  pdf.setTextColor(255, 255, 255)
  pdf.setFont(FONT, 'bold')
  pdf.setFontSize(9)
  const badgeText = `${label.icon} ${label.en} - ${label.ar}`
  const textWidth = pdf.getTextWidth(badgeText)
  pdf.roundedRect(MARGIN, y, textWidth + 10, 18, 3, 3, 'F')
  pdf.text(badgeText, MARGIN + 5, y + 12)

  return y + 24
}

// Draw vocabulary page
function drawVocabPage(pdf, lesson, startY) {
  let y = startY
  pdf.setFont(FONT, 'normal')
  pdf.setFontSize(FONT_SIZE)
  pdf.setTextColor(COLORS.text)

  for (const v of lesson.vocab) {
    if (y > PAGE_HEIGHT - MARGIN - 20) {
      pdf.addPage()
      y = MARGIN
    }
    const [en, ar] = v.split('|').map(s => s.trim())
    pdf.setFont(FONT, 'bold')
    pdf.setTextColor(COLORS.primary)
    pdf.text(en, MARGIN, y)
    pdf.setFont(FONT, 'normal')
    pdf.setTextColor(100)
    pdf.text(ar, MARGIN, y + LINE_HEIGHT)
    y += LINE_HEIGHT * 2 + 4
  }
  return y
}

// Draw groups page
function drawGroupsPage(pdf, lesson, startY) {
  let y = startY
  pdf.setFontSize(FONT_SIZE)

  for (const g of lesson.groups || []) {
    if (y > PAGE_HEIGHT - MARGIN - 30) {
      pdf.addPage()
      y = MARGIN
    }
    pdf.setFont(FONT, 'bold')
    pdf.setTextColor(COLORS.primary)
    pdf.text(`${g.icon} ${g.titleAr} (${g.titleEn})`, MARGIN, y)
    y += LINE_HEIGHT + 4

    pdf.setFont(FONT, 'normal')
    pdf.setTextColor(COLORS.text)

    const wordsPerLine = 3
    let line = ''
    let wordCount = 0

    for (const w of g.words) {
      const [en, ar] = w.split('=')
      line += `${en}: ${ar}   `
      wordCount++
      if (wordCount >= wordsPerLine) {
        if (y > PAGE_HEIGHT - MARGIN - 20) {
          pdf.addPage()
          y = MARGIN
        }
        pdf.text(line, MARGIN, y)
        y += LINE_HEIGHT
        line = ''
        wordCount = 0
      }
    }
    if (line) {
      if (y > PAGE_HEIGHT - MARGIN - 20) {
        pdf.addPage()
        y = MARGIN
      }
      pdf.text(line, MARGIN, y)
      y += LINE_HEIGHT
    }
    y += 8
  }
  return y
}

// Draw practice page
function drawPracticePage(pdf, lesson, startY) {
  let y = startY
  pdf.setFontSize(FONT_SIZE)

  // Exercise 1: Match words
  pdf.setFont(FONT, 'bold')
  pdf.setTextColor(COLORS.primary)
  pdf.text('Exercise 1: Match the English word with Arabic meaning', MARGIN, y)
  y += LINE_HEIGHT + 4

  pdf.setFont(FONT, 'normal')
  pdf.setTextColor(COLORS.text)

  for (const v of lesson.vocab) {
    if (y > PAGE_HEIGHT - MARGIN - 20) {
      pdf.addPage()
      y = MARGIN
    }
    const [en, ar] = v.split('|').map(s => s.trim())
    pdf.text(`${en} __________ ${ar}`, MARGIN, y)
    y += LINE_HEIGHT + 2
  }

  y += 8

  // Exercise 2: Complete sentences
  pdf.setFont(FONT, 'bold')
  pdf.setTextColor(COLORS.primary)
  pdf.text('Exercise 2: Complete the sentences', MARGIN, y)
  y += LINE_HEIGHT + 4

  pdf.setFont(FONT, 'normal')
  pdf.setTextColor(COLORS.text)

  for (let i = 0; i < Math.min(3, lesson.vocab.length); i++) {
    if (y > PAGE_HEIGHT - MARGIN - 20) {
      pdf.addPage()
      y = MARGIN
    }
    const [en, ar] = lesson.vocab[i].split('|').map(s => s.trim())
    pdf.text(`______ ${ar} (${en})`, MARGIN, y)
    y += LINE_HEIGHT + 2
  }

  return y
}

// Draw talk page
function drawTalkPage(pdf, lesson, startY) {
  let y = startY
  pdf.setFontSize(FONT_SIZE)

  for (const t of lesson.talks || []) {
    if (y > PAGE_HEIGHT - MARGIN - 30) {
      pdf.addPage()
      y = MARGIN
    }

    pdf.setFont(FONT, 'bold')
    pdf.setTextColor(COLORS.primary)
    pdf.text(`${t.subtitleAr || t.titleAr}`, MARGIN, y)
    y += LINE_HEIGHT + 4

    pdf.setFont(FONT, 'normal')
    pdf.setTextColor(COLORS.text)

    for (const [en, ar] of t.lines || []) {
      if (y > PAGE_HEIGHT - MARGIN - 20) {
        pdf.addPage()
        y = MARGIN
      }
      pdf.text(en, MARGIN + 10, y)
      y += LINE_HEIGHT
      pdf.setTextColor(100)
      pdf.text(ar, MARGIN + 10, y)
      y += LINE_HEIGHT
      pdf.setTextColor(COLORS.text)
    }
    y += 8
  }
  return y
}

// Draw read page
function drawReadPage(pdf, lesson, startY) {
  let y = startY
  pdf.setFontSize(FONT_SIZE)

  if (lesson.reading) {
    // Reading text
    const text = lesson.reading.textEn || lesson.reading.text || lesson.reading.textAr
    if (text) {
      pdf.setFont(FONT, 'bold')
      pdf.setTextColor(COLORS.primary)
      pdf.text(`${lesson.reading.titleAr || lesson.reading.titleEn}`, MARGIN, y)
      y += LINE_HEIGHT + 4

      pdf.setFont(FONT, 'normal')
      pdf.setTextColor(COLORS.text)

      const lines = wrapText(pdf, text, CONTENT_WIDTH - 20)
      for (const line of lines) {
        if (y > PAGE_HEIGHT - MARGIN - 20) {
          pdf.addPage()
          y = MARGIN
        }
        pdf.text(line, MARGIN + 10, y)
        y += LINE_HEIGHT
      }
      y += 10
    }

    // True/False
    if (lesson.reading.tf && lesson.reading.tf.length > 0) {
      pdf.setFont(FONT, 'bold')
      pdf.setTextColor(COLORS.primary)
      pdf.text('True or False:', MARGIN, y)
      y += LINE_HEIGHT + 4

      pdf.setFont(FONT, 'normal')
      pdf.setTextColor(COLORS.text)

      for (const tf of lesson.reading.tf) {
        if (y > PAGE_HEIGHT - MARGIN - 20) {
          pdf.addPage()
          y = MARGIN
        }
        const marker = tf.ok ? '(صحيح)' : '(خطأ)'
        pdf.text(`${tf.s} ${marker}`, MARGIN + 10, y)
        y += LINE_HEIGHT
      }
      y += 8
    }

    // Questions
    if (lesson.reading.qs && lesson.reading.qs.length > 0) {
      pdf.setFont(FONT, 'bold')
      pdf.setTextColor(COLORS.primary)
      pdf.text('Questions:', MARGIN, y)
      y += LINE_HEIGHT + 4

      pdf.setFont(FONT, 'normal')
      pdf.setTextColor(COLORS.text)

      for (let i = 0; i < lesson.reading.qs.length; i++) {
        if (y > PAGE_HEIGHT - MARGIN - 20) {
          pdf.addPage()
          y = MARGIN
        }
        const q = lesson.reading.qs[i]
        pdf.text(`${i + 1}. ${q.q}`, MARGIN + 10, y)
        y += LINE_HEIGHT
        pdf.setTextColor(100)
        pdf.text(`   ${q.a}`, MARGIN + 15, y)
        y += LINE_HEIGHT
        pdf.setTextColor(COLORS.text)
      }
    }
  }
  return y
}

// Draw page footer
function drawFooter(pdf, lessonNum, totalLessons) {
  const y = PAGE_HEIGHT - MARGIN + 10
  pdf.setDrawColor(200, 200, 200)
  pdf.setLineWidth(0.5)
  pdf.line(MARGIN, y - 8, PAGE_WIDTH - MARGIN, y - 8)
  pdf.setFont(FONT, 'normal')
  pdf.setFontSize(8)
  pdf.setTextColor(150)
  pdf.text(`LA KAART ENGLISH Student Book · Lesson ${lessonNum} of ${totalLessons} · Generated for print`, PAGE_WIDTH / 2, y + 2, { align: 'center' })
}

// Main generation
async function generatePDF() {
  const lessons = parseLessonsFromTS()
  console.log('📚 Starting LA KAART Student Book PDF generation...')

  const pdf = new jsPDF({ unit: 'pt', format: [PAGE_WIDTH, PAGE_HEIGHT], compress: true })

  // Register Tahoma (regular + bold): helvetica has no Arabic glyphs, so every
  // drawer uses FONT, and jsPDF's Arabic plugin shapes the text in Tahoma.
  try {
    for (const [file, style] of [['tahoma.ttf', 'normal'], ['tahomabd.ttf', 'bold']]) {
      pdf.addFileToVFS(file, fs.readFileSync(`C:/Windows/Fonts/${file}`).toString('base64'))
      pdf.addFont(file, 'Tahoma', style)
    }
    FONT = 'Tahoma'
    pdf.setFont(FONT, 'normal')
  } catch (e) {
    console.warn('⚠️ Could not load Tahoma for Arabic rendering; Arabic will not print correctly')
  }

  // Tahoma has no emoji, which would print as empty boxes: drop them from all text.
  const drawText = pdf.text.bind(pdf)
  pdf.text = (t, ...rest) => drawText(Array.isArray(t) ? t.map(stripEmoji) : stripEmoji(t), ...rest)

  let pageCount = 0

  for (const lesson of lessons) {
    const pageKinds = ['words', 'groups', 'practice', 'talk', 'read']

    for (const pageKind of pageKinds) {
      if (pageCount > 0) pdf.addPage()

      let y = addHeader(pdf, lesson, lesson.n)
      y = addKindBadge(pdf, pageKind, y)

      // Draw content based on page kind
      switch (pageKind) {
        case 'words':
          y = drawVocabPage(pdf, lesson, y)
          break
        case 'groups':
          y = drawGroupsPage(pdf, lesson, y)
          break
        case 'practice':
          y = drawPracticePage(pdf, lesson, y)
          break
        case 'talk':
          y = drawTalkPage(pdf, lesson, y)
          break
        case 'read':
          y = drawReadPage(pdf, lesson, y)
          break
      }

      drawFooter(pdf, lesson.n, lessons.length)
      pageCount++
    }
  }

  const outputPath = 'public/books/lakaart/student-book.pdf'
  pdf.save(outputPath)

  console.log('\n✅ PDF Generation Complete!')
  console.log(`📄 File: ${outputPath}`)
  console.log(`📊 Pages generated: ${pageCount}`)
}

generatePDF().catch(err => {
  console.error('❌ Failed:', err)
  process.exit(1)
})