import type { Block, ExerciseItem, Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, a one-page test after each of
 * Lessons 1–19 (Lessons 20–25 have their practice page built in).
 *
 * The readers are early learners, so every test climbs the same three steps:
 *   ⭐     choose  — pick one of three answers, with a picture or its Arabic
 *   ⭐⭐   complete — write the missing word
 *   ⭐⭐⭐ write   — a whole sentence from Arabic, or from words out of order
 * They use only what the book has taught by then; a word it has not taught is
 * translated or has its picture. Tests for Lessons 1–6 ask about "I / you /
 * your" only. The book page numbers them on their own (T1, T2…), so the
 * lessons keep the page numbers they were recorded with.
 */

/** "question => answer", choices after "|": "I ___ a student. => am | is | am | are". */
const item = (s: string): ExerciseItem => {
  const [q, rest] = s.split(' => ')
  const [a, ...options] = rest.split(' | ')
  if (!options.length) return { q, a }
  // Turned by the question's own letters, so the right choice isn't usually "a)" and a reprint doesn't move it.
  const k = [...q].reduce((sum, c) => sum + c.charCodeAt(0), 0) % options.length
  return { q, a, options: [...options.slice(k), ...options.slice(0, k)] }
}

function unitTest(n: number, choose: string[], complete: string[], write: string[]): { after: number; lesson: Lesson } {
  const blocks: Block[] = [
    { t: 'banner', title: `Test ${n} - اختبار الدرس ${n}`, icons: ['📝', '⭐'] },
    { t: 'exercise', title: 'Choose - اختر', instr: 'ضع دائرة حول الجواب الصحيح.', cols: 1, items: choose.map(item) },
    { t: 'exercise', title: 'Complete - أكمل', instr: 'اكتب الكلمة الناقصة.', cols: 1, items: complete.map(item) },
    { t: 'exercise', title: 'Write - اكتب', instr: 'اكتب جملة كاملة بالإنجليزية.', cols: 1, lines: true, items: write.map(item) },
    { t: 'callout', text: `نقطتي: ........ / ${choose.length + complete.length + write.length}    ·    أقل من النصف؟ راجع الدرس ${n} ثم أعد الاختبار.` },
  ]
  return { after: n, lesson: { n: 500 + n, tag: `Test ${n}`, titleAr: `اختبار الدرس ${n}`, titleEn: `Test: lesson ${n}`, blocks } }
}

export const LEVEL1_TESTS: { after: number; lesson: Lesson }[] = [
  unitTest(1,
    ['☀️ 08:00 → ___ => Good morning | Good morning | Good night | Goodbye', '🌙 You go to bed. → ___ => Good night | Hello | Good night | Good afternoon', "How are you? → ___ => I'm fine, thanks. | I'm fine, thanks. | My name is Ali. | Goodbye.", '👋 ___ you tomorrow. => See | See | Meet | Say', "What's your name? → ___ => My name is Sara. | My name is Sara. | I'm fine, thanks. | Good night."],
    ["What's your ___? — My name is Sara. => name", 'Nice to ___ you. => meet', 'How do you ___ your name? — S-A-R-A. => spell', "I'm fine. And ___? => you", '___ morning! How are you? => Good'],
    ['مساء الخير، كيف حالك؟ => Good evening, how are you?', 'تشرفت بمعرفتك. => Nice to meet you.', 'name / your / what / is / ? => What is your name?', 'صباح الخير، أنا سارة. => Good morning, I am Sara.']),
  unitTest(2,
    ['🔢 15 → ___ => fifteen | fifty | fifteen | five', '🔢 40 → ___ => forty | forty | fourteen | four', 'How old are you? → ___ => I\'m 20. | I\'m 20. | I\'m fine. | It\'s 20 dirhams.', "📞 What's your phone number? → ___ => It's 0612 33 45 78. | It's 0612 33 45 78. | I'm 33. | I'm from Fez.", '🔢 30 → ___ => thirty | thirteen | thirty | three'],
    ['How ___ are you? => old', "I'm 30 ___ old. => years", "What's your phone ___? => number", 'Are you 18? — No, I\'m ___. => not', 'My phone number ___ 0612 34 56 78. => is'],
    ['عمري اثنان وعشرون سنة. => I am twenty-two years old.', 'ما رقم هاتفك؟ => What is your phone number?', 'old / you / how / are / ? => How old are you?', 'عمري ثلاثون سنة. => I am thirty years old.']),
  unitTest(3,
    ['🇲🇦 I\'m from Morocco. I\'m ___. => Moroccan | Morocco | Moroccan | Arabic', '🍳 I cook in a restaurant. I\'m a ___. => chef | chef | farmer | teacher', '💍 I have a husband or a wife. I\'m ___. => married | single | married | engaged', 'What do you do? → ___ => I\'m a mechanic. | I\'m a mechanic. | I\'m fine. | I\'m from Rabat.', "Are you married? → ___ => No, I'm single. | No, I'm single. | Yes, I'm Moroccan. | I'm a doctor."],
    ['Where are you ___? => from', "I'm ___ engineer. => an", 'Are you married? — No, I\'m ___. (أعزب) => single', "I'm ___ doctor. => a", "I'm from Spain. I'm ___. => Spanish"],
    ['أنا من المغرب وأنا أستاذ. => I am from Morocco and I am a teacher.', 'هل أنت متزوج؟ => Are you married?', 'you / where / from / are / ? => Where are you from?', 'أنا مهندس وأنا أعزب. => I am an engineer and I am single.']),
  unitTest(4,
    ["Is this the English class? → ___ => Yes, it is. | Yes, it is. | Yes, I am. | Yes, I do.", 'How are you today? → ___ => A little nervous. | A little nervous. | I\'m a student. | It\'s Monday.', 'How do you spell your name? → ___ => N-A-D-I-A. | N-A-D-I-A. | Nadia is fine. | I\'m 20.', 'What do you do? → ___ => I study medicine. | I study medicine. | I\'m from Oujda. | I\'m single.', "What's your phone number? → ___ => It's 0612 90 33 47. | It's 0612 90 33 47. | I'm 27. | I'm single."],
    ["I'm from Meknes, but I ___ in Rabat. => live", "What's ___ phone number? => your", 'I ___ a student. => am', 'Are you single? — Yes, I ___. => am', 'Nice to meet ___. => you'],
    ['أنا من وجدة ولكن أسكن في الرباط. => I am from Oujda, but I live in Rabat.', 'ماذا تعمل؟ => What do you do?', 'is / this / class / the / English / ? => Is this the English class?', 'أنا طالب وعمري ثلاثة وعشرون سنة. => I am a student and I am twenty-three years old.']),
  unitTest(5,
    ['👨 My mother\'s husband is my ___. => father | brother | father | uncle', '👧 My parents\' daughter is my ___. => sister | sister | aunt | mother', '📏 not short → ___ => tall | tall | young | slim', '😄 He makes me laugh. He is ___. => funny | shy | funny | calm', "My father's father is my ___. => grandfather | grandfather | uncle | brother"],
    ["My father's mother is my ___. => grandmother", "My mother's brother is my ___. => uncle", 'Do you ___ a sister? => have', 'tall ≠ ___ => short', "My uncle's son is my ___. => cousin"],
    ['عندي أخ واحد وأختان. => I have one brother and two sisters.', 'أمي لطيفة. => My mother is friendly.', 'you / do / brother / have / a / ? => Do you have a brother?', 'أخي طويل ومضحك. => My brother is tall and funny.']),
  unitTest(6,
    ['___ are you from? — From Larache. => Where | What | Where | Who', '___ do you live with? — With my sister. => Who | Who | When | How', '___ do you start? — Next Monday. => When | Why | When | Where', '___ are you in Fez? — For work. => Why | Why | What | How', '___ is your teacher? — Mr Tazi. => Who | Who | Where | Why'],
    ['___ do you go to work? — By taxi. => How', '___ do you do on the weekend? — I read. => What', 'How ___ are you? — I\'m 24. => old', "Are you the new neighbour? — Yes, I ___. => am", '___ is your birthday? — In May. => When'],
    ['من أين أنت؟ => Where are you from?', 'ماذا تفعل في نهاية الأسبوع؟ => What do you do on the weekend?', 'live / who / you / do / with / ? => Who do you live with?', 'لماذا أنت متعب؟ => Why are you tired?']),
  unitTest(7,
    ['He ___ up at six. => gets | get | gets | getting', 'She ___ TV in the evening. => watches | watch | watchs | watches', 'He ___ a small house. => has | have | has | haves', 'She ___ to school. => goes | go | gos | goes', 'She ___ in Agadir. => lives | live | lives | livs'],
    ['I study. → She ___. => studies', 'I wash. → He ___. => washes', 'I am happy. → She ___ happy. => is', 'I read. → He ___. => reads', 'I work. → He ___. => works'],
    ['هو يشرب الحليب. => He drinks milk.', 'هي تسكن في فاس. => She lives in Fez.', 'to / by / goes / he / work / bus => He goes to work by bus.', 'هي تعمل في فندق. => She works in a hotel.']),
  unitTest(8,
    ['✏️ ___ => a pencil | a pen | a pencil | a ruler', '📏 ___ => a ruler | a ruler | a board | a book', '___ eraser => an | a | an | two', 'Can you ___ that, please? => repeat | repeat | borrow | sit', '___ ruler => a | a | an | two'],
    ['What\'s this? — It\'s ___ calculator. => a', 'Do you have a pen? — Yes, I ___. => do', 'Can I ___ your eraser? (أستعير) => borrow', 'Please sit ___. => down', 'How do you ___ "ruler"? => spell'],
    ['هل هذا قلمك؟ => Is this your pen?', 'عندي كتاب ودفتر في حقيبتي. => I have a book and a notebook in my bag.', 'you / how / "Tuesday" / do / spell / ? => How do you spell "Tuesday"?', 'إنها مسطرة. => It is a ruler.']),
  unitTest(9,
    ['___ is my friend. Her name is Julie. => She | He | She | It', 'My father and I ___ Moroccan. => are | is | am | are', 'He ___ to school in the morning. => goes | go | goes | going', 'They ___ two children. => have | has | have | having', 'We ___ friends. => are | is | are | am'],
    ['She ___ her homework. (do) => does', 'I ___ a new friend. (have) => have', 'We ___ to university together. (go) => go', 'It ___ a nice house. (be) => is', 'He ___ a car. (have) => has'],
    ['أنا أطبخ كل مساء. => I cook every evening.', 'هو عنده أخ. => He has a brother.', 'does / study / she / you / with / ? => Does she study with you?', 'هم يذهبون إلى المدرسة. => They go to school.']),
  unitTest(10,
    ['🛏️ I sleep on my ___. => bed | bath | bed | cooker', '🧊 The milk is in the ___. => fridge | fridge | wardrobe | washing machine', 'The cat is ___ the table. (تحت) => under | on | under | next to', 'Where are my keys? → ___ => They\'re on the sofa. | They\'re on the sofa. | It\'s on the sofa. | Yes, they are.', 'The book is ___ the bag. (داخل) => in | on | in | under'],
    ['The TV is in ___ of the sofa. => front', 'The lamp is next ___ the bed. => to', 'Where ___ your phone? => is', 'Do you have a balcony? — No, I ___. => don\'t', 'The lamp is ___ the bed and the TV. => between'],
    ['مطبخي صغير. => My kitchen is small.', 'هاتفي في حقيبتي. => My phone is in my bag.', 'sofa / your / colour / what / is / ? => What colour is your sofa?', 'الكتاب على الطاولة. => The book is on the table.']),
  unitTest(11,
    ['🕖 7:00 → It\'s seven ___. => o\'clock | o\'clock | half | hours', '🕢 7:30 → It\'s half ___ seven. => past | to | past | and', '🪥 I ___ my teeth. => brush | wash | brush | take', 'What time do you get up? → ___ => At six. | At six. | In Rabat. | By bus.', "8:15 → It's ___ past eight. => quarter | half | quarter | o'clock"],
    ['I ___ a shower in the morning. => take', 'I have ___ at one o\'clock. (الغداء) => lunch', "6:45 → It's quarter ___ seven. => to", 'I go to ___ at eleven. => bed', 'I get ___ at seven. (أستيقظ) => up'],
    ['أتناول الفطور في السابعة. => I have breakfast at seven.', 'متى تنهي العمل؟ => What time do you finish work?', 'TV / evening / watch / I / in / the => I watch TV in the evening.', 'أذهب إلى العمل في الثامنة. => I go to work at eight.']),
  unitTest(12,
    ['Monday → ___ → Wednesday => Tuesday | Thursday | Tuesday | Sunday', '100% of the time → ___ => always | never | rarely | always', '0% of the time → ___ => never | never | often | usually', 'How often do you study? → ___ => Twice a week. | Twice a week. | At two. | On the table.', 'I ___ drink coffee. (50%) => sometimes | always | never | sometimes'],
    ['I never work ___ Sunday. => on', 'How ___ do you go to the gym? => often', 'I go to the cinema once a ___. (شهر) => month', 'She is ___ late. (أبدًا) => never', 'I go to the gym three ___ a week. => times'],
    ['أزور جدتي عادة يوم الجمعة. => I usually visit my grandmother on Friday.', 'هل تعمل يوم السبت؟ => Do you work on Saturday?', 'is / he / busy / always => He is always busy.', 'أنا دائمًا أشرب الشاي. => I always drink tea.']),
  unitTest(13,
    ['🍞 ___ => bread | bread | cheese | rice', '🐟 ___ => fish | meat | fish | chicken', 'Do you like pizza? 🙂 → ___ => Yes, I do. | Yes, I do. | Yes, I am. | Yes, it is.', 'What do you want ___ dinner? => for | to | for | at', 'Does he like fish? → ___ => Yes, he does. | Yes, he does. | Yes, he is. | Yes, he do.'],
    ['My ___ food is couscous. (المفضل) => favourite', 'Do you like fish? 🙁 — No, I ___. => don\'t', 'What ___ do you like? => food', 'There is cake ___ the fridge. => in', "I'd like ___ water, please. => some"],
    ['أحب الدجاج والأرز. => I like chicken and rice.', 'لا أحب السمك. => I don\'t like fish.', 'you / spicy / like / do / food / ? => Do you like spicy food?', 'هل تحب البيتزا؟ => Do you like pizza?']),
  unitTest(14,
    ['🍵 ___ => mint tea | coffee | mint tea | milk', '🥛 a ___ of water => glass | glass | kilo | piece', 'Would you like a drink? → ___ => Yes, please. | Yes, please. | Yes, I like. | Yes, it is.', 'How do you like your coffee? → ___ => With milk and no sugar. | With milk and no sugar. | At eight. | Two dirhams.', 'a ___ of coffee => cup | cup | kilo | piece'],
    ['Can I ___ an orange juice? => have', 'A small ___ of water, please. (قنينة) => bottle', "What's your favourite ___? — Mint tea. => drink", 'Hot or ___? => cold', 'Would you ___ some tea? => like'],
    ['أريد عصير برتقال من فضلك. => I\'d like an orange juice, please.', 'أشرب القهوة بدون سكر. => I drink coffee without sugar.', 'drink / you / like / would / to / what / ? => What would you like to drink?', 'أريد كوب ماء من فضلك. => I would like a glass of water, please.']),
  unitTest(15,
    ['🚲 ___ => bicycle | motorbike | bicycle | car', '✈️ ___ => plane | boat | train | plane', '___ is my phone, here in my hand. => This | This | That | Those', '___ are boats, over there. => Those | These | Those | This', '___ are my keys. (قريبة) => These | These | Those | That'],
    ['I go to school ___ foot. => on', 'I go to work ___ tram. => by', 'What are ___? — These are my keys. (قريبة) => these', 'How much ___ these plates? => are', 'I go to the beach ___ car. => by'],
    ['ما ذلك؟ إنها شاحنة. => What is that? It is a lorry.', 'ليست عندي سيارة. => I don\'t have a car.', 'do / how / go / you / work / to / ? => How do you go to work?', 'هذه سيارتي. => This is my car.']),
  unitTest(16,
    ['💊 I buy medicine at the ___. => pharmacy | bakery | pharmacy | bank', '🍞 I buy bread at the ___. => bakery | bakery | library | cinema', '⬅️ ___ => Turn left | Turn right | Go straight on | Turn left', '📚 I read books at the ___. => library | hotel | library | park', 'The bank is ___ the café and the school. => between | between | on | at'],
    ['Go straight ___. => on', 'The park is ___ to the mosque. => next', 'The bank is ___ the school. (مقابل) => opposite', 'Excuse me, where ___ the post office? => is', 'Turn ___ at the traffic lights. => right'],
    ['انعطف يمينًا عند إشارات المرور. => Turn right at the traffic lights.', 'هل المستشفى بعيد؟ => Is the hospital far?', 'is / there / near / a / here / café / ? => Is there a café near here?', 'أين المصرف؟ => Where is the bank?']),
  unitTest(17,
    ['There ___ a gym near here. => is | is | are | am', 'There ___ three shops. => are | is | are | be', 'Are there any hotels? → ___ => No, there aren\'t. | No, there aren\'t. | No, there isn\'t. | No, they don\'t.', '🌳 ___ => tree | bin | bench | tree', 'There ___ two parks. => are | is | are | be'],
    ['___ there a cinema in your village? => Is', 'There ___ a swimming pool. (✗) => isn\'t', 'Are there ___ shops? => any', 'How many cafés are ___? => there', '___ there a bin near here? => Is'],
    ['يوجد موقف حافلات أمام عمارتي. => There is a bus stop in front of my building.', 'لا يوجد متحف في حيي. => There isn\'t a museum in my neighbourhood.', 'are / there / banks / two => There are two banks.', 'يوجد مسجد في حيي. => There is a mosque in my neighbourhood.']),
  unitTest(18,
    ['🏊 ___ => swim | run | swim | fly', '🎨 ___ => draw | draw | drive | read', 'Can you cook? → ___ => Yes, I can. | Yes, I can. | Yes, I do. | Yes, I am.', 'She ___ drive. (✗) => can\'t | can\'t | doesn\'t can | not can', "I ___ fly. (✗) => can't | can | can't | doesn't can"],
    ['I ___ speak English. ✓ => can', '___ you ride a bike? => Can', 'A ___ flies a plane. => pilot', 'He can ___ the guitar. => play', 'Can she ___ a bike? => ride'],
    ['أستطيع أن أطبخ لكنني لا أستطيع أن أغني. => I can cook, but I can\'t sing.', 'هل تستطيع السباحة؟ => Can you swim?', 'play / can / the / she / piano / ? => Can she play the piano?', 'أستطيع أن أسبح. => I can swim.']),
  unitTest(19,
    ['I like ___. => swimming | swim | swimming | swims', 'He ___ video games. => likes | like | likes | liking', 'Does she like cooking? → ___ => No, she doesn\'t. | No, she doesn\'t. | No, she don\'t. | No, she isn\'t.', '🎣 ___ => fishing | hiking | camping | fishing', 'She ___ cooking. => likes | like | likes | liking'],
    ['I like ___ photos. (take) => taking', 'What do you like ___ in your free time? => doing', 'My brother ___ like football. (✗) => doesn\'t', '___ your parents like sport? => Do', "I don't like ___. (run) => running"],
    ['أحب الرسم والقراءة. => I like drawing and reading.', 'أبي لا يحب الجري. => My father doesn\'t like running.', 'like / he / does / cycling / ? => Does he like cycling?', 'أحب السفر. => I like travelling.']),
]
