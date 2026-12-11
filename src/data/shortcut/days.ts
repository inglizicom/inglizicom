/**
 * English Shortcut (150 MAD): the stand-alone 30-day speaking challenge. It needs no book. Thirty situations from
 * Moroccan life in five weeks (me, daily life, getting help, connecting, my story), with 5 sentences a day in week 1, 6 on
 * days 7-18 and 7 from day 19.
 * Every game of a day (listen and pick, word order, pairs, missing word) is built from its sentences, so adding
 * a day means adding one row. Every sixth day is a speaking review; day 30 is the final 60-second video.
 * Format of a row: title, Arabic title, real-life task, art picture, then the "English | Arabic" sentences.
 */

export interface Sentence { en: string; ar: string }
export interface ShortcutDay {
  day: number
  title: string
  ar: string
  task: string
  art: string
  week: number
  review: boolean
  sentences: Sentence[]
}

export const TOTAL = 30
export const WEEKS = ['أنا', 'يومي', 'أطلب المساعدة', 'أتواصل', 'قصّتي']

type Row = [string, string, string, string, string[]]

const ROWS: Row[] = [
  // Week 1 · me
  ['Hello, my name is…', 'مرحبًا، اسمي…', 'قدّم نفسك لشخص واحد اليوم بالإنجليزية.', 'talk', ['Hello, my name is Sara.|مرحبًا، اسمي سارة.', 'Nice to meet you.|تشرّفت بمعرفتك.', 'How are you today?|كيف حالك اليوم؟', 'I’m fine, thank you.|أنا بخير، شكرًا.', 'See you tomorrow.|أراك غدًا.']],
  ['Where are you from?', 'من أين أنت؟', 'قل لصديق من أي مدينة أنت، بالإنجليزية.', 'airport', ['Where are you from?|من أين أنت؟', 'I’m from Morocco.|أنا من المغرب.', 'I live in Casablanca.|أسكن في الدار البيضاء.', 'I speak Arabic and French.|أتكلّم العربية والفرنسية.', 'I’m learning English.|أتعلّم الإنجليزية.']],
  ['My age and my number', 'عمري ورقمي', 'قل رقم هاتفك بالإنجليزية بصوت عالٍ.', 'desk', ['How old are you?|كم عمرك؟', 'I’m twenty-five years old.|عمري خمسة وعشرون عامًا.', 'What’s your phone number?|ما رقم هاتفك؟', 'My number is zero six, one two…|رقمي صفر ستة، واحد اثنان…', 'Can you repeat that, please?|هل يمكنك أن تعيد ذلك من فضلك؟']],
  ['My family', 'عائلتي', 'عرّف بفرد من عائلتك بجملتين.', 'happy', ['This is my mother.|هذه أمي.', 'I have two brothers.|عندي أخوان.', 'My sister is a teacher.|أختي معلمة.', 'We live together.|نعيش معًا.', 'I love my family.|أحب عائلتي.']],
  ['My work or study', 'عملي أو دراستي', 'قل ماذا تعمل أو ماذا تدرس.', 'desk', ['What do you do?|ماذا تعمل؟', 'I’m a student.|أنا طالب.', 'I work in a shop.|أعمل في محل.', 'I start at nine.|أبدأ في التاسعة.', 'I like my job.|أحب عملي.']],
  ['Review 1 · Introduce yourself', 'مراجعة 1 · قدّم نفسك', 'سجّل نفسك تقدّم نفسك في 30 ثانية.', 'talk', ['Hi, I’m Omar. Nice to meet you.|مرحبًا، أنا عمر. تشرفت بمعرفتك.', 'I’m from Rabat and I’m twenty-two.|أنا من الرباط وعمري اثنان وعشرون.', 'I’m a student and I like English.|أنا طالب وأحب الإنجليزية.', 'I have one sister and two brothers.|عندي أخت وأخوان.', 'Thank you. Goodbye!|شكرًا. إلى اللقاء!']],
  // Week 2 · daily life
  ['What time is it?', 'كم الساعة؟', 'اسأل أحدًا عن الساعة بالإنجليزية.', 'desk', ['What time is it?|كم الساعة؟', 'It’s half past eight.|الساعة الثامنة والنصف.', 'I wake up at seven.|أستيقظ في السابعة.', 'I have lunch at one.|أتغدّى في الواحدة.', 'I go to bed at eleven.|أنام في الحادية عشرة.', 'What time do you start work?|متى تبدأ العمل؟']],
  ['At the café', 'في المقهى', 'اطلب قهوتك بالإنجليزية في المرة القادمة.', 'cafe', ['Can I have a coffee, please?|هل لي بقهوة من فضلك؟', 'With milk, no sugar.|بالحليب، بدون سكر.', 'Is there Wi-Fi here?|هل يوجد واي فاي هنا؟', 'How much is it?|بكم هذا؟', 'Keep the change.|احتفظ بالباقي.', 'A glass of water, please.|كأس ماء من فضلك.']],
  ['At the restaurant', 'في المطعم', 'اطلب وجبتك بجملة كاملة.', 'cafe', ['A table for two, please.|طاولة لشخصين من فضلك.', 'Can I see the menu?|هل أرى القائمة؟', 'I’d like the chicken tagine.|أريد طاجين الدجاج.', 'It was delicious.|كان لذيذًا.', 'The bill, please.|الحساب من فضلك.', 'Is it spicy?|هل هو حار؟']],
  ['How much is this?', 'بكم هذا؟', 'اسأل عن ثمن شيء في أي محل.', 'souk', ['How much is this?|بكم هذا؟', 'It’s fifty dirhams.|إنه خمسون درهمًا.', 'That’s too expensive.|هذا غالٍ جدًا.', 'Can you make it cheaper?|هل يمكن أن تخفّض الثمن؟', 'I’ll take it.|سآخذه.', 'Do you have a discount?|هل عندكم تخفيض؟']],
  ['At the market', 'في السوق', 'اشترِ شيئًا واحدًا وأنت تتكلّم بالإنجليزية.', 'souk', ['I’m just looking.|أنا أتفرّج فقط.', 'Do you have a bigger size?|هل عندك مقاس أكبر؟', 'Can I try it on?|هل يمكنني تجربته؟', 'I’ll pay by cash.|سأدفع نقدًا.', 'Thank you, have a nice day.|شكرًا، نهارك سعيد.', 'Can I pay by card?|هل يمكنني الدفع بالبطاقة؟']],
  ['Review 2 · Go shopping', 'مراجعة 2 · تسوّق', 'سجّل مشهد شراء قصيرًا بصوتك.', 'souk', ['Good morning. Can I see this, please?|صباح الخير، هل أرى هذا من فضلك؟', 'How much is it?|بكم هو؟', 'That’s too expensive. Can you make it cheaper?|هذا غالٍ. هل تخفّض الثمن؟', 'OK, I’ll take it.|حسنًا، سآخذه.', 'Here you are. Thank you.|تفضّل. شكرًا.', 'Can I have a bag, please?|هل يمكنني الحصول على كيس من فضلك؟']],
  // Week 3 · getting help
  ['Asking for directions', 'السؤال عن الطريق', 'اسأل عن مكان قريب منك (حتى لو تعرفه).', 'airport', ['Excuse me, where is the station?|عفوًا، أين المحطة؟', 'Go straight.|امشِ مباشرة.', 'Turn left at the corner.|انعطف يسارًا عند الزاوية.', 'It’s next to the bank.|إنه بجانب البنك.', 'Is it far from here?|هل هو بعيد من هنا؟', 'Can you show me on the map?|هل يمكن أن تريني على الخريطة؟']],
  ['In a taxi', 'في الطاكسي', 'قل وجهتك لسائق الطاكسي بالإنجليزية.', 'airport', ['To the airport, please.|إلى المطار من فضلك.', 'How long will it take?|كم سيستغرق من الوقت؟', 'Please stop here.|من فضلك توقف هنا.', 'How much is the fare?|كم الأجرة؟', 'Please turn on the meter.|من فضلك شغّل العدّاد.', 'Is there a lot of traffic today?|هل هناك زحمة كبيرة اليوم؟']],
  ['Bus and train', 'الحافلة والقطار', 'اقرأ جدول قطار وانطق ساعة الانطلاق.', 'airport', ['One ticket to Marrakech, please.|تذكرة إلى مراكش من فضلك.', 'What time does the train leave?|متى يغادر القطار؟', 'Which platform is it?|أي رصيف هو؟', 'Is this seat free?|هل هذا المقعد فارغ؟', 'The train is late.|القطار متأخر.', 'Can I take my suitcase?|هل يمكنني أخذ حقيبتي؟']],
  ['At the pharmacy', 'في الصيدلية', 'قل لصديق ما يؤلمك بالإنجليزية.', 'doctor', ['I have a headache.|عندي صداع.', 'Do you have something for a cold?|هل عندك شيء للزكام؟', 'How often should I take it?|كم مرة آخذه؟', 'Twice a day, after meals.|مرتين في اليوم بعد الأكل.', 'Is it safe for children?|هل هو آمن للأطفال؟', 'Do I need a prescription?|هل أحتاج وصفة طبية؟']],
  ['At the doctor', 'عند الطبيب', 'صف ألمًا بثلاث جمل.', 'doctor', ['I don’t feel well.|لا أشعر أنني بخير.', 'My stomach hurts.|بطني يؤلمني.', 'I’ve had a fever since yesterday.|عندي حمّى منذ أمس.', 'Am I allergic to anything?|هل عندي حساسية من شيء؟', 'Thank you, doctor.|شكرًا دكتور.', 'I need an appointment, please.|أحتاج موعدًا من فضلك.']],
  ['Review 3 · I need help', 'مراجعة 3 · أحتاج مساعدة', 'سجّل نفسك تطلب المساعدة في موقفين.', 'doctor', ['Excuse me, I’m lost. Where is the pharmacy?|عفوًا، أنا تائه. أين الصيدلية؟', 'Turn right, then go straight.|انعطف يمينًا ثم امشِ مباشرة.', 'I have a headache and a fever.|عندي صداع وحمّى.', 'Can you help me, please?|هل يمكنك مساعدتي من فضلك؟', 'Thank you so much.|شكرًا جزيلًا.', 'I need an ambulance!|أحتاج سيارة إسعاف!']],
  // Week 4 · connecting
  ['On the phone', 'على الهاتف', 'اترك رسالة صوتية قصيرة لنفسك بالإنجليزية.', 'talk', ['Hello, who’s calling?|مرحبًا، من المتصل؟', 'Can I speak to Sam, please?|هل أتحدث إلى سام من فضلك؟', 'Sorry, I can’t hear you.|آسف، لا أسمعك.', 'Can you call me back later?|هل يمكنك الاتصال بي لاحقًا؟', 'I’ll send you a message.|سأرسل لك رسالة.', 'My battery is low.|بطاريتي ضعيفة.', 'I’ll call you back in five minutes.|سأتصل بك بعد خمس دقائق.']],
  ['Making plans', 'نضع خطة', 'اقترح على صديق خروجة بالإنجليزية.', 'happy', ['Are you free on Saturday?|هل أنت متفرغ يوم السبت؟', 'Let’s meet at six.|لنلتقِ في السادسة.', 'Where shall we meet?|أين نلتقي؟', 'Sorry, I can’t make it.|آسف، لا أستطيع الحضور.', 'See you there!|نلتقي هناك!', 'What time does the film start?|متى يبدأ الفيلم؟', 'Shall we have dinner after that?|هل نتعشى بعد ذلك؟']],
  ['Likes and dislikes', 'ما أحب وما لا أحب', 'قل ثلاثة أشياء تحبها وشيئًا لا تحبه.', 'happy', ['I like football.|أحب كرة القدم.', 'I don’t like spicy food.|لا أحب الأكل الحار.', 'What’s your favourite food?|ما طعامك المفضل؟', 'I love mint tea.|أحب الشاي بالنعناع.', 'Me too!|وأنا كذلك!', 'I love cooking.|أحب الطبخ.', 'I’m not good at swimming.|لست بارعًا في السباحة.']],
  ['The weather', 'الطقس', 'صف طقس اليوم بجملتين.', 'happy', ['It’s hot today.|الجو حار اليوم.', 'It’s going to rain tomorrow.|ستمطر غدًا.', 'I don’t like the cold.|لا أحب البرد.', 'What’s the weather like?|كيف الطقس؟', 'It’s a beautiful day.|إنه يوم جميل.', 'Take an umbrella, it’s cloudy.|خذ مظلة، الجو غائم.', 'Summer is my favourite season.|الصيف فصلي المفضل.']],
  ['At the hotel', 'في الفندق', 'تدرّب على حجز غرفة بصوت عالٍ.', 'airport', ['I have a reservation.|لدي حجز.', 'A room for two nights, please.|غرفة لليلتين من فضلك.', 'What time is breakfast?|متى الفطور؟', 'The air conditioning doesn’t work.|المكيّف لا يعمل.', 'Can I check out at noon?|هل أغادر عند الظهر؟', 'Is there a lift?|هل يوجد مصعد؟', 'Can I have a towel, please?|هل يمكنني الحصول على منشفة من فضلك؟']],
  ['Review 4 · Talk to a friend', 'مراجعة 4 · حديث مع صديق', 'سجّل مكالمة قصيرة تخطط فيها للقاء.', 'talk', ['Hi! Are you free on Saturday?|مرحبًا! هل أنت متفرغ يوم السبت؟', 'Yes, I love to meet. Where shall we go?|نعم أحب اللقاء. أين نذهب؟', 'Let’s have a coffee at six.|لنشرب قهوة في السادسة.', 'Great idea. See you there!|فكرة رائعة. نلتقي هناك!', 'Don’t be late!|لا تتأخر!', 'Can I bring my sister?|هل يمكنني إحضار أختي؟', 'It’s her birthday on Sunday.|عيد ميلادها يوم الأحد.']],
  // Week 5 · my story
  ['Yesterday', 'البارحة', 'احكِ بثلاث جمل ماذا فعلت أمس.', 'desk', ['Yesterday I woke up early.|البارحة استيقظت باكرًا.', 'I went to work by bus.|ذهبت إلى العمل بالحافلة.', 'I met my friend for lunch.|التقيت صديقي على الغداء.', 'We watched a match.|شاهدنا مباراة.', 'It was a good day.|كان يومًا جيدًا.', 'We ate at a small restaurant.|أكلنا في مطعم صغير.', 'I stayed at home in the evening.|بقيت في البيت في المساء.']],
  ['My plans', 'خططي', 'قل ما ستفعله في عطلة نهاية الأسبوع.', 'airport', ['I’m going to travel next month.|سأسافر الشهر القادم.', 'I want to visit my cousin.|أريد زيارة ابن عمي.', 'I’m going to study English.|سأدرس الإنجليزية.', 'Maybe I’ll move to another city.|ربما أنتقل إلى مدينة أخرى.', 'I can’t wait!|لا أطيق الانتظار!', 'I’m going to take a plane.|سأركب الطائرة.', 'I want to save some money.|أريد أن أدّخر بعض المال.']],
  ['My opinion', 'رأيي', 'قل رأيك في شيء بجملة وسببها.', 'talk', ['I think it’s a good idea.|أظن أنها فكرة جيدة.', 'I don’t agree with you.|لا أتفق معك.', 'In my opinion, it’s too expensive.|في رأيي هو غالٍ جدًا.', 'That’s true.|هذا صحيح.', 'It depends.|ذلك يعتمد.', 'I’m not sure.|لا أعرف بالتأكيد.', 'Let’s choose together.|لنختر معًا.']],
  ['Problems', 'مشاكل', 'تدرّب على الشكوى بأدب بجملتين.', 'desk', ['I have a problem.|عندي مشكلة.', 'This doesn’t work.|هذا لا يعمل.', 'Can I speak to the manager?|هل أتحدث إلى المدير؟', 'I’d like a refund, please.|أريد استرجاع المال من فضلك.', 'I’m sorry for the trouble.|آسف على الإزعاج.', 'Can I exchange it?|هل يمكنني استبداله؟', 'Can I talk to customer service?|هل يمكنني التحدث مع خدمة الزبناء؟']],
  ['My city', 'مدينتي', 'احكِ عن مدينتك لمدة 30 ثانية.', 'souk', ['I live in a big city.|أسكن في مدينة كبيرة.', 'It’s famous for its old market.|مشهورة بسوقها القديم.', 'The people are friendly.|الناس ودودون.', 'You should visit in spring.|عليك أن تزور في الربيع.', 'I really love my city.|أحب مدينتي كثيرًا.', 'There is a beautiful garden.|هناك حديقة جميلة.', 'Visit the old medina.|زُر المدينة القديمة.']],
  ['Final · My 60-second video', 'النهاية · فيديو الـ 60 ثانية', 'سجّل فيديو 60 ثانية تقدّم فيه نفسك ومدينتك وخططك.', 'talk', ['Hello, my name is… and I’m from…|مرحبًا اسمي… وأنا من…', 'I live in… and I work as…|أسكن في… وأعمل…', 'Yesterday I… and tomorrow I’m going to…|البارحة… وغدًا سأ…', 'I like… and I don’t like…|أحب… ولا أحب…', 'Thank you for watching!|شكرًا على المشاهدة!', 'I’m proud of my progress.|أفتخر بتقدّمي.', 'I can speak English now!|أستطيع التكلّم بالإنجليزية الآن!']],
]

export const DAYS: ShortcutDay[] = ROWS.map(([title, ar, task, art, ss], i) => ({
  day: i + 1, title, ar, task, art, week: Math.floor(i / 6), review: (i + 1) % 6 === 0,
  sentences: ss.map(s => { const [en, a] = s.split('|'); return { en, ar: a } }),
}))

export const dayOf = (n: number) => DAYS[n - 1]
