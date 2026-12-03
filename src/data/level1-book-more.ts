import type { Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, Lessons 20–24 and Reviews 5–6:
 * the lessons that come after the nineteen recorded ones (level1-book-v2.ts).
 *
 * They replace the old "expanded" edition, whose practice pages were filler
 * (the Starter's all repeated Lesson 1's, most were a few rows on an empty
 * page). These are whole lessons in the v2 shape: picture words, word groups,
 * one grammar point with its rule in Arabic, a conversation, a reading, and
 * exercises that go to the answer key. Each runs over three pages.
 *
 * They build on what the book already teaches rather than repeat it: the
 * Starter has the seasons and basic weather (S5), Lessons 3 and 18 the jobs,
 * Lesson 15 this / that. Grammar stays within Level 1: present simple,
 * imperatives, can, and the present continuous (introduced in Lesson 22).
 * No audio is recorded for them yet, so they print without a QR code.
 */

const lines = (s: string) => s.trim().split('\n').map(l => l.trim()).filter(Boolean)
const TF = ['True', 'False']

export const LEVEL1_MORE_LESSONS: Lesson[] = [
  /* ── 20 · Health ─────────────────────────────────────────────────── */
  { n: 20, titleAr: "الصحة + What's the matter?", titleEn: 'Health', blocks: [
    { t: 'banner', title: 'Health - الصحة', icons: ['🤒', '💊'] },
    { t: 'cards', items: [
      ['🤒', 'sick', 'مريض'], ['🤕', 'a headache', 'صداع (وجع الراس)'], ['🤧', 'a cold', 'زكام (رواح)'], ['🌡️', 'a fever', 'حمّى (سخانة)'],
      ['😷', 'a cough', 'سعال (كحّة)'], ['🦷', 'a toothache', 'ألم الأسنان'], ['🤢', 'a stomach ache', 'ألم البطن'], ['💊', 'medicine', 'دواء'],
      ['💉', 'an injection', 'حقنة (إبرة)'], ['🩹', 'a plaster', 'لصقة طبية'], ['🧑‍⚕️', 'a doctor', 'طبيب'], ['🏥', 'a clinic', 'مصحّة'],
    ] },
    { t: 'bar', title: 'The body - الجسم' },
    { t: 'pairs', cols: 5, items: [
      ['head', 'رأس'], ['throat', 'حلق'], ['stomach', 'بطن'], ['back', 'ظهر'], ['arm', 'ذراع'],
      ['leg', 'ساق (رجل)'], ['foot', 'قدم'], ['hand', 'يد'], ['ear', 'أذن'], ['eye', 'عين'],
    ] },
    { t: 'bar', title: 'At the pharmacy - في الصيدلية' },
    { t: 'pairs', cols: 4, items: [
      ['a pharmacist', 'صيدلي'], ['tablets', 'أقراص (فنيد)'], ['syrup', 'شراب (دوا الكحة)'], ['cream', 'مرهم (بوماضة)'],
      ['drops', 'قطرات'], ['before meals', 'قبل الأكل'], ['after meals', 'بعد الأكل'], ['three times a day', 'ثلاث مرات في اليوم'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: "What's the matter? - ما بك؟" },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [
        ["What's the matter?", 'I have a headache.', 'ما بك؟', 'عندي صداع.'],
        ['Where does it hurt?', 'My back hurts.', 'أين يؤلمك؟', 'ظهري يؤلمني.'],
        ['Do you have a fever?', "No, I don't.", 'هل عندك حمّى؟', 'لا.'],
      ] }],
      [{ t: 'bullets', box: true, tick: true, size: 11.5, items: [
        'I have a + المرض: I have a cold. — I have a cough.',
        'My … hurts: My leg hurts. — My eyes hurt.',
        'مع he / she نستعمل has: She has a fever ✓ — She have a fever ✗',
      ] }],
    ] },
    { t: 'bar', title: 'Advice - نصائح' },
    { t: 'bullets', box: true, cols: 2, size: 12.5, items: [
      'Take this medicine. - خذ هذا الدواء.', 'Drink a lot of water. - اشرب الكثير من الماء.',
      'Rest at home. - ارتح في البيت.', 'Go to the doctor. - اذهب إلى الطبيب.',
      "Don't go to work today. - لا تذهب إلى العمل اليوم.", "Don't eat sweets. - لا تأكل الحلويات.",
    ] },
    { t: 'callout', text: "للنصيحة نبدأ بالفعل مباشرة: Take… Drink… Rest… وللنهي نضع Don't قبله: Don't eat…" },
    { t: 'talk', title: 'At the pharmacy', cols: 2, art: '💊', size: 11.5, lines: lines(`
      Pharmacist: Good morning. Can I help you?
      Yassine: Yes, please. I have a headache and a sore throat.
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
      Pharmacist: You're welcome. Get well soon!`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read - اقرأ' },
    { t: 'text', label: 'A visit to the doctor', plain: true, size: 13, body: "Amine is twelve. Today he is sick. He has a bad headache and a fever, so he doesn't go to school. In the afternoon, his mother takes him to the doctor. The doctor asks him questions. She checks his throat and his ears. Amine has an ear infection. The doctor writes a prescription. 'Take this medicine after meals, rest at home for two days and drink a lot of water,' she says. Amine is happy: no school for two days!" },
    { t: 'exercise', title: 'True or false? - صحيح أم خطأ؟', cols: 1, items: [
      { q: 'Amine goes to school today.', a: 'False', options: TF },
      { q: 'The doctor is a woman.', a: 'True', options: TF },
      { q: 'Amine has a stomach ache.', a: 'False', options: TF },
      { q: 'He rests at home for two days.', a: 'True', options: TF },
    ] },
    { t: 'exercise', title: "What's the matter? - ما به؟", bank: ['headache', 'fever', 'toothache', 'stomach ache'], cols: 1, items: [
      { q: 'My head hurts. I have a ___.', a: 'headache' },
      { q: 'My tooth hurts. I have a ___.', a: 'toothache' },
      { q: 'My stomach hurts. I have a ___.', a: 'stomach ache' },
      { q: "It's 39 degrees! I have a ___.", a: 'fever' },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ['What do you do when you have a cold?', 'Is there a pharmacy near your house?', 'Do you like going to the doctor?'] },
  ] },

  /* ── 21 · Clothes and shopping ───────────────────────────────────── */
  { n: 21, titleAr: 'الملابس والتسوق + How much is / are…?', titleEn: 'Clothes and shopping', blocks: [
    { t: 'banner', title: 'Clothes - الملابس', icons: ['👕', '🛍️'] },
    { t: 'cards', items: [
      ['👕', 'a T-shirt', 'تيشيرت'], ['👔', 'a shirt', 'قميص (قاميجة)'], ['👖', 'jeans', 'جينز (سروال دجين)'], ['👗', 'a dress', 'فستان (كسوة)'],
      ['🧥', 'a jacket', 'سترة (جاكيط)'], ['🧣', 'a scarf', 'وشاح (شال)'], ['🧦', 'socks', 'جوارب (تقاشر)'], ['👟', 'trainers', 'حذاء رياضي (سبرديلة)'],
      ['👞', 'shoes', 'حذاء (صبّاط)'], ['🧢', 'a cap', 'قبعة (كاسكيطة)'], ['🥻', 'a djellaba', 'جلابة'], ['👜', 'a bag', 'حقيبة (صاك)'],
    ] },
    { t: 'bar', title: 'In the shop - في المتجر' },
    { t: 'pairs', cols: 5, items: [
      ['small (S)', 'صغير'], ['medium (M)', 'متوسط'], ['large (L)', 'كبير'], ['too big', 'كبير جدًا'], ['too small', 'صغير جدًا'],
      ['cheap', 'رخيص'], ['expensive', 'غالٍ'], ['striped', 'مخطّط'], ['a fitting room', 'غرفة القياس'], ['a receipt', 'وصل'],
    ] },
    { t: 'bar', title: 'Shopping verbs - أفعال التسوق' },
    { t: 'pairs', cols: 4, items: [
      ['try on', 'يقيس (يجرّب)'], ['buy', 'يشتري'], ['wear', 'يلبس'], ['pay', 'يدفع (يخلّص)'],
      ['pay by card', 'يدفع بالبطاقة'], ['pay cash', 'يدفع نقدًا'], ['return', 'يُرجع'], ['exchange', 'يبدّل'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'How much…? - بكم…؟' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [
        ['How much is this shirt?', "It's 120 dirhams.", 'بكم هذا القميص؟', 'بـ 120 درهمًا.'],
        ['How much are these shoes?', "They're 300 dirhams.", 'بكم هذا الحذاء؟', 'بـ 300 درهم.'],
        ['Can I try it on?', 'Sure. The fitting room is there.', 'هل يمكنني قياسه؟', 'طبعًا. غرفة القياس هناك.'],
      ] }],
      [{ t: 'bullets', box: true, tick: true, size: 11.5, items: [
        'How much is + شيء واحد: How much is this dress?',
        'How much are + أكثر من شيء: How much are these socks?',
        'jeans / shoes / socks دائمًا بالجمع: These jeans are… ✓ — This jeans is… ✗',
      ] }],
    ] },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', box: true, heading: 'this - هذا (واحد)', size: 12.5, items: ['this T-shirt', 'this bag', 'this djellaba'] }],
      [{ t: 'bullets', box: true, heading: 'these - هذه (أكثر من واحد)', size: 12.5, items: ['these socks', 'these trainers', 'these jeans'] }],
    ] },
    { t: 'talk', title: 'In a clothes shop', cols: 2, art: '👖', size: 11.5, lines: lines(`
      Assistant: Hello! Can I help you?
      Karim: Yes, please. I'm looking for jeans.
      Assistant: What size are you?
      Karim: Medium, I think.
      Assistant: What colour do you like?
      Karim: Blue or black.
      Assistant: These blue jeans are very nice.
      Karim: Can I try them on?
      Assistant: Sure. The fitting room is over there.
      Karim: They're too big. Do you have a small?
      Assistant: Yes. Here you are.
      Karim: Perfect! How much are they?
      Assistant: They're 230 dirhams.
      Karim: Can I pay by card?
      Assistant: Yes, of course.`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read - اقرأ' },
    { t: 'text', label: 'Shopping for Eid', plain: true, size: 13, body: "Next week is Eid. The whole family goes to the old medina to buy new clothes. My mother buys a blue djellaba. My father buys a white shirt and a grey jacket. My little brother wants black trainers and a red cap. I choose a green sweater and a striped scarf. We try everything on. The jacket is too small for my father, so he exchanges it. The clothes are not cheap, but everyone is happy for Eid!" },
    { t: 'exercise', title: 'True or false? - صحيح أم خطأ؟', cols: 1, items: [
      { q: 'They buy new clothes for Eid.', a: 'True', options: TF },
      { q: 'The mother buys a dress.', a: 'False', options: TF },
      { q: 'The little brother wants a red cap.', a: 'True', options: TF },
      { q: 'The jacket is too big for the father.', a: 'False', options: TF },
    ] },
    { t: 'exercise', title: 'is or are?', cols: 2, items: [
      { q: 'How much ___ this scarf?', a: 'is' }, { q: 'How much ___ these socks?', a: 'are' },
      { q: 'This dress ___ too small.', a: 'is' }, { q: 'These jeans ___ expensive.', a: 'are' },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ['What clothes do you wear on Friday?', 'What is your favourite colour for clothes?', 'Do you pay by card or cash?'] },
  ] },

  /* ── 22 · Phones and the internet ────────────────────────────────── */
  { n: 22, titleAr: "الهاتف والإنترنت + I'm …ing (الآن)", titleEn: 'Phones and the internet', blocks: [
    { t: 'banner', title: 'Technology - التكنولوجيا', icons: ['📱', '💻'] },
    { t: 'cards', items: [
      ['📱', 'a smartphone', 'هاتف ذكي'], ['💻', 'a laptop', 'حاسوب محمول'], ['🔋', 'a battery', 'بطارية'], ['🔌', 'a charger', 'شاحن (شارجور)'],
      ['📶', 'Wi-Fi', 'الويفي'], ['📷', 'a photo', 'صورة (تصويرة)'], ['🤳', 'a selfie', 'سيلفي'], ['💬', 'a message', 'رسالة (ميساج)'],
      ['📹', 'a video call', 'مكالمة فيديو'], ['🔐', 'a password', 'كلمة السر'], ['📲', 'an app', 'تطبيق'], ['🔔', 'a notification', 'إشعار'],
    ] },
    { t: 'bar', title: 'Phone actions - أفعال الهاتف' },
    { t: 'pairs', cols: 5, items: [
      ['call', 'يتصل'], ['send', 'يرسل (يصيفط)'], ['charge', 'يشحن'], ['download', 'يحمّل'], ['open', 'يفتح'],
      ['close', 'يغلق'], ['delete', 'يحذف (يمسح)'], ['search', 'يبحث'], ['share', 'يشارك'], ['turn off', 'يطفئ'],
    ] },
    { t: 'bar', title: 'Online safety - الأمان على الإنترنت' },
    { t: 'pairs', cols: 4, items: [
      ['private', 'خاص'], ['a stranger', 'شخص غريب'], ['fake', 'مزيّف'], ['a scam', 'احتيال (نصب)'],
      ['block', 'يحظر (يبلوكي)'], ['careful', 'حذر'], ['personal information', 'معلومات شخصية'], ['safe', 'آمن'],
    ] },
    { t: 'callout', text: 'لا ترسل كلمة السر أو رمز البطاقة لأي أحد: Never share your password!' },
    { t: 'pageBreak' },
    { t: 'bar', title: "Now: I'm …ing - ماذا تفعل الآن؟" },
    { t: 'row', widths: '1fr 1fr 1fr', blocks: [
      [{ t: 'sub', text: '+ Positive - الإثبات' }, { t: 'pairs', cols: 1, side: true, size: 11, items: [["I'm calling", 'أنا أتصل'], ["You're calling", 'أنت تتصل'], ["He's calling", 'هو يتصل'], ["She's calling", 'هي تتصل'], ["We're calling", 'نحن نتصل'], ["They're calling", 'هم يتصلون']] }],
      [{ t: 'sub', text: '− Negative - النفي' }, { t: 'pairs', cols: 1, side: true, size: 11, items: [["I'm not calling", 'لا أتصل'], ["You aren't calling", 'لا تتصل'], ["He isn't calling", 'لا يتصل'], ["She isn't calling", 'لا تتصل'], ["We aren't calling", 'لا نتصل'], ["They aren't calling", 'لا يتصلون']] }],
      [{ t: 'sub', text: '? Question - السؤال' }, { t: 'pairs', cols: 1, side: true, size: 11, items: [['Am I calling?', 'هل أتصل؟'], ['Are you calling?', 'هل تتصل؟'], ['Is he calling?', 'هل يتصل؟'], ['Is she calling?', 'هل تتصل؟'], ['Are we calling?', 'هل نتصل؟'], ['Are they calling?', 'هل يتصلون؟']] }],
    ] },
    { t: 'bullets', box: true, tick: true, size: 11.5, items: [
      'لما يحدث الآن: am / is / are + الفعل + ing — What are you doing? I\'m sending a message.',
      'فعل ينتهي بـ e نحذف e: write → writing ✓ — writeing ✗',
    ] },
    { t: 'talk', title: 'A video call', cols: 2, art: '📹', size: 11.5, lines: lines(`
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
      Mum: Thank you, my son. Bye!`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read - اقرأ' },
    { t: 'text', label: "Grandpa's first smartphone", plain: true, size: 13, body: "My grandfather Hassan is seventy years old. This month, he has his first smartphone. At first, he is afraid of it. My cousin Karim shows him how to make a video call. Now Grandpa calls us every evening on WhatsApp. He takes photos of his garden and sends them to the family. He also listens to the Quran on YouTube. He says, 'Technology is not only for young people. It helps me stay close to my family!'" },
    { t: 'exercise', title: 'True or false? - صحيح أم خطأ؟', cols: 1, items: [
      { q: 'Grandpa is seventy.', a: 'True', options: TF },
      { q: 'Karim is his son.', a: 'False', options: TF },
      { q: 'Grandpa calls the family every evening.', a: 'True', options: TF },
      { q: 'He takes photos of his car.', a: 'False', options: TF },
    ] },
    { t: 'exercise', title: 'What are they doing? - ماذا يفعلون؟', cols: 1, items: [
      { q: 'I ___ a message. (send)', a: 'am sending' },
      { q: 'She ___ a video. (watch)', a: 'is watching' },
      { q: 'They ___ video games. (play)', a: 'are playing' },
      { q: 'He ___ his phone. (charge)', a: 'is charging' },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ['What apps do you use every day?', 'Who do you call on video?', 'What are you doing now?'] },
  ] },

  /* ── 23 · Weather and seasons ────────────────────────────────────── */
  { n: 23, titleAr: "الطقس في المغرب + What's the weather like?", titleEn: 'Weather and seasons', blocks: [
    { t: 'banner', title: 'The weather - الطقس', icons: ['🌦️', '🌡️'] },
    { t: 'cards', items: [
      ['🌫️', 'foggy', 'ضبابي'], ['⛈️', 'stormy', 'عاصف (فيه العاصفة)'], ['⚡', 'lightning', 'برق'], ['🌩️', 'thunder', 'رعد'],
      ['🌈', 'a rainbow', 'قوس قزح'], ['🌡️', 'degrees', 'درجات'], ['📺', 'the weather forecast', 'النشرة الجوية'], ['☂️', 'an umbrella', 'مظلّة (مضلّة)'],
      ['🧥', 'a raincoat', 'معطف المطر'], ['🕶️', 'sunglasses', 'نظارات شمسية'], ['🧴', 'sun cream', 'واقي الشمس'], ['🥾', 'boots', 'جزمة (بوط)'],
    ] },
    { t: 'bar', title: 'Morocco - المغرب' },
    { t: 'pairs', cols: 5, items: [
      ['the coast', 'الساحل'], ['the mountains', 'الجبال'], ['the desert', 'الصحراء'], ['the north', 'الشمال'], ['the south', 'الجنوب'],
      ['a beach', 'شاطئ (بحر)'], ['snow', 'ثلج'], ['sand', 'رمل'], ['dry', 'جاف'], ['wet', 'مبلّل'],
    ] },
    { t: 'bar', title: 'Activities - أنشطة' },
    { t: 'pairs', cols: 4, items: [
      ['go to the beach', 'يذهب إلى الشاطئ'], ['go skiing', 'يتزلّج'], ['go hiking', 'يتجوّل في الجبال'], ['stay at home', 'يبقى في البيت'],
      ['drink hot tea', 'يشرب شايًا ساخنًا'], ['have a picnic', 'يقوم بنزهة'], ['pick olives', 'يجني الزيتون'], ['fly a kite', 'يطيّر طائرة ورقية'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: "What's the weather like? - كيف الطقس؟" },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [
        ["What's the weather like in Ifrane?", "It's snowing.", 'كيف الطقس في إفران؟', 'إنها تثلج.'],
        ["What's the temperature in Marrakech?", "It's 40 degrees!", 'كم درجة الحرارة في مراكش؟', '40 درجة!'],
        ['Is it raining in Tangier?', 'Yes, it is. Take an umbrella!', 'هل تمطر في طنجة؟', 'نعم. خذ مظلّة!'],
      ] }],
      [{ t: 'bullets', box: true, tick: true, size: 11.5, items: [
        "الآن: It's raining. — It's snowing. (مثل الدرس 22)",
        'عادةً: It rains a lot in winter. — It snows in Ifrane.',
        "الحرارة: How many degrees? — It's 25 degrees.",
      ] }],
    ] },
    { t: 'callout', text: "مع الطقس نبدأ دائمًا بـ It: It's cold. — It's foggy. — It's raining. وليس Is cold ✗" },
    { t: 'talk', title: 'A weekend in Chefchaouen', cols: 2, art: '⛰️', size: 11.5, lines: lines(`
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
      Fatima: Great. Let's go on Saturday morning.`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read - اقرأ' },
    { t: 'text', label: "Morocco's weather", plain: true, size: 13, body: "Morocco has many kinds of weather. On the coast, in Casablanca and Rabat, the weather is mild: it isn't very hot in summer or very cold in winter. In the mountains, in Ifrane and Azilal, it snows in winter, and people go skiing. In the south, in Zagora and Merzouga, it is very hot and dry. The desert is beautiful, but it is cold at night. In the north, in Tangier and Tetouan, it rains a lot in winter. Every region has its own weather!" },
    { t: 'exercise', title: 'True or false? - صحيح أم خطأ؟', cols: 1, items: [
      { q: 'It snows in Ifrane in winter.', a: 'True', options: TF },
      { q: 'Casablanca is very hot in summer.', a: 'False', options: TF },
      { q: 'The desert is cold at night.', a: 'True', options: TF },
      { q: 'It rains a lot in Zagora.', a: 'False', options: TF },
    ] },
    { t: 'exercise', title: 'What do you take? - ماذا تأخذ؟', bank: ['umbrella', 'sunglasses', 'coat', 'sun cream'], cols: 1, items: [
      { q: "It's raining. Take an ___.", a: 'umbrella' },
      { q: "It's very sunny. Wear your ___.", a: 'sunglasses' },
      { q: "It's cold. Wear a ___.", a: 'coat' },
      { q: "We're going to the beach. Take the ___.", a: 'sun cream' },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ["What's the weather like today in your city?", 'What do you do on a rainy day?', 'Where do you go in summer?'] },
  ] },

  /* ── 24 · Work ───────────────────────────────────────────────────── */
  { n: 24, titleAr: 'العمل + I want to be…', titleEn: 'Work', blocks: [
    { t: 'banner', title: 'Work - العمل', icons: ['💼', '🏢'] },
    { t: 'cards', items: [
      ['🏢', 'an office', 'مكتب (بيرو)'], ['🏭', 'a factory', 'مصنع (معمل)'], ['🏪', 'a shop', 'متجر (حانوت)'], ['🏨', 'a hotel', 'فندق (أوطيل)'],
      ['🧑‍💼', 'a manager', 'مدير'], ['🤝', 'a colleague', 'زميل في العمل'], ['📄', 'a CV', 'سيرة ذاتية'], ['🗣️', 'an interview', 'مقابلة عمل'],
      ['💰', 'a salary', 'راتب (خلصة)'], ['📝', 'a contract', 'عقد'], ['🏖️', 'a day off', 'يوم عطلة'], ['🎯', 'a goal', 'هدف'],
    ] },
    { t: 'bar', title: 'At work - في العمل' },
    { t: 'pairs', cols: 5, items: [
      ['start', 'يبدأ'], ['finish', 'ينهي (يسالي)'], ['work hard', 'يعمل بجدّ'], ['earn', 'يكسب'], ['apply for', 'يتقدّم لـ'],
      ['meet', 'يلتقي'], ['answer emails', 'يرد على الرسائل'], ['help customers', 'يساعد الزبائن'], ['have a break', 'يأخذ استراحة'], ['go home', 'يعود إلى البيت'],
    ] },
    { t: 'bar', title: 'A good worker - عامل جيد' },
    { t: 'pairs', cols: 4, items: [
      ['punctual', 'منضبط في الوقت'], ['hardworking', 'مجتهد'], ['friendly', 'ودود'], ['patient', 'صبور'],
      ['honest', 'صادق'], ['creative', 'مبدع'], ['organised', 'منظّم'], ['polite', 'مؤدّب'],
    ] },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Where do you work? - أين تعمل؟' },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'qa', rows: [
        ['Where do you work?', 'I work in an office.', 'أين تعمل؟', 'أعمل في مكتب.'],
        ['What time do you start work?', 'I start at eight.', 'متى تبدأ العمل؟', 'أبدأ في الثامنة.'],
        ['What do you want to be?', 'I want to be a nurse.', 'ماذا تريد أن تصبح؟', 'أريد أن أصبح ممرّضًا.'],
      ] }],
      [{ t: 'bullets', box: true, tick: true, size: 11.5, items: [
        'work in + مكان: I work in a bank / in a hotel.',
        'work for + شركة: She works for Royal Air Maroc.',
        'want to be + مهنة: I want to be a pilot ✓ — I want be a pilot ✗',
      ] }],
    ] },
    { t: 'row', widths: '1fr 1fr', blocks: [
      [{ t: 'bullets', box: true, heading: 'My job - عملي', size: 12.5, items: ["I'm a receptionist.", 'I work in a hotel in Agadir.', 'I start at eight and finish at four.', 'I like my job.'] }],
      [{ t: 'bullets', box: true, heading: 'My dream - حلمي', size: 12.5, items: ['I want to be a manager.', 'I want to work in a big company.', 'I want to speak English at work.', 'I want to travel for my job.'] }],
    ] },
    { t: 'talk', title: 'A job interview', cols: 2, art: '💼', size: 11.5, lines: lines(`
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
      Sara: Thank you very much!`) },
    { t: 'pageBreak' },
    { t: 'bar', title: 'Read - اقرأ' },
    { t: 'text', label: "Youssef's goal", plain: true, size: 13, body: "Youssef is twenty-four. He is an intern in a small company in Tangier. He starts work at eight and finishes at five. He is punctual and hardworking, and he always asks questions. He learns a lot from his colleagues. In the evening, he takes English classes online. His manager is very happy with him. Youssef has a goal: he wants to be a project manager. He says, 'I learn something new every day.'" },
    { t: 'exercise', title: 'True or false? - صحيح أم خطأ؟', cols: 1, items: [
      { q: 'Youssef works in Tangier.', a: 'True', options: TF },
      { q: 'He finishes work at six.', a: 'False', options: TF },
      { q: 'He takes English classes in the morning.', a: 'False', options: TF },
      { q: 'He wants to be a project manager.', a: 'True', options: TF },
    ] },
    { t: 'exercise', title: 'in, for, at or to be?', bank: ['in', 'for', 'at', 'to be'], cols: 1, items: [
      { q: 'I work ___ a bank.', a: 'in' },
      { q: 'She works ___ Maroc Telecom.', a: 'for' },
      { q: 'He starts work ___ eight o\'clock.', a: 'at' },
      { q: 'I want ___ a doctor.', a: 'to be' },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ['Where do you work or study?', 'What time do you start and finish?', 'What do you want to be?'] },
  ] },
]

/** A review after every three lessons, as in level1-book-extra.ts (Reviews 1–4). */
export const LEVEL1_MORE_REVIEWS: { after: number; lesson: Lesson }[] = [
  { after: 22, lesson: { n: 205, tag: 'Review 5', titleAr: 'مراجعة الدروس 20–22', titleEn: 'Review: lessons 20–22', blocks: [
    { t: 'banner', title: 'Review 5 - مراجعة الدروس 20 – 22', icons: ['✅', '🏆'] },
    { t: 'exercise', title: 'At the doctor - عند الطبيب', bank: ['headache', 'medicine', 'pharmacy', 'fever'], cols: 1, items: [
      { q: 'My head hurts. I have a ___.', a: 'headache' }, { q: 'Take this ___ after meals.', a: 'medicine' },
      { q: "It's 39 degrees! You have a ___.", a: 'fever' }, { q: 'I buy tablets at the ___.', a: 'pharmacy' },
    ] },
    { t: 'exercise', title: 'How much is / are?', cols: 2, items: [
      { q: 'How much ___ these trainers?', a: 'are' }, { q: 'How much ___ this bag?', a: 'is' },
      { q: 'How much ___ the socks?', a: 'are' }, { q: 'How much ___ the djellaba?', a: 'is' },
    ] },
    { t: 'exercise', title: "I'm …ing", cols: 1, items: [
      { q: 'She ___ her mum. (call)', a: 'is calling' }, { q: 'We ___ a film. (watch)', a: 'are watching' },
      { q: 'I ___ a message. (write)', a: 'am writing' }, { q: 'He ___ a photo. (send)', a: 'is sending' },
    ] },
    { t: 'exercise', title: 'Advice - نصائح', cols: 1, items: [
      { q: 'You have a cold. ___ hot tea.', a: 'Drink', options: ['Drink', 'Drinks', 'Drinking'] },
      { q: "You have a toothache. ___ eat sweets!", a: "Don't", options: ["Don't", 'Not', 'No'] },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ['What do you buy at the pharmacy?', 'How much is a T-shirt in your town?', 'What are you doing now?'] },
  ] } },
  { after: 24, lesson: { n: 206, tag: 'Review 6', titleAr: 'مراجعة الدرسين 23–24', titleEn: 'Review: lessons 23–24', blocks: [
    { t: 'banner', title: 'Review 6 - مراجعة الدرسين 23 – 24', icons: ['✅', '🏆'] },
    { t: 'exercise', title: 'The weather - الطقس', bank: ['foggy', 'rainbow', 'forecast', 'degrees'], cols: 1, items: [
      { q: "I can't see the road. It's ___.", a: 'foggy' }, { q: 'Look! A ___ after the rain!', a: 'rainbow' },
      { q: 'Watch the weather ___ on TV.', a: 'forecast' }, { q: "It's 35 ___ in Marrakech.", a: 'degrees' },
    ] },
    { t: 'exercise', title: 'Work - العمل', bank: ['in', 'for', 'at', 'to be'], cols: 1, items: [
      { q: 'My sister works ___ a hospital.', a: 'in' }, { q: 'I want ___ a teacher.', a: 'to be' },
      { q: 'We finish work ___ six.', a: 'at' }, { q: 'He works ___ a big company.', a: 'for' },
    ] },
    { t: 'exercise', title: 'Choose - اختر', cols: 1, items: [
      { q: 'Take an umbrella. It ___ now.', a: 'is raining', options: ['is raining', 'rains', 'rain'] },
      { q: "A good worker is ___. He is never late.", a: 'punctual', options: ['punctual', 'tired', 'expensive'] },
      { q: 'In Ifrane, it ___ in winter.', a: 'snows', options: ['snows', 'snowing', 'snow'] },
    ] },
    { t: 'bar', title: 'About you - عنك' },
    { t: 'answers', items: ["What's the weather like in your city in winter?", 'What is your dream job?', 'What do you take on a trip?'] },
  ] } },
]
