/**
 * «Vocabulary in context»: the unit's key sentences as patterns. Each pattern is one sentence on a big picture
 * card with its changing part marked (`slot`), and four other words or phrases that fit the same place, as small
 * picture cards. The student sees that one sentence does many jobs: change the slot, keep the rest.
 * Every picture is a drawing from the book's set (src/data/book-pictures.ts); a test checks each one exists.
 */

export interface Pattern {
  q: string
  qAr: string
  /** The part of `q` that changes (printed marked). */
  slot: string
  /** The big card's drawing. */
  pic: string
  /** A natural reply, when the sentence is a question. */
  a?: string
  /** [what goes in the slot, Arabic, drawing] */
  options: [en: string, ar: string, pic: string][]
}

export const PATTERNS: Record<number, Pattern[]> = {
  1: [
    { q: 'What time do you wake up?', qAr: 'في أي ساعة تستيقظ؟', slot: 'wake up', pic: 'wake-up', a: 'I usually wake up at seven.',
      options: [['get up', 'تنهض', 'get-up'], ['leave home', 'تغادر المنزل', 'leave-home'], ['have breakfast', 'تتناول الفطور', 'have-breakfast'], ['go to bed', 'تنام', 'go-to-bed']] },
    { q: 'I check my phone before I leave.', qAr: 'أتفقّد هاتفي قبل أن أغادر.', slot: 'check my phone', pic: 'check-my-phone',
      options: [['grab my bag', 'آخذ حقيبتي', 'grab-my-bag'], ['put on my shoes', 'ألبس حذائي', 'put-on-my-shoes'], ['lock the door', 'أقفل الباب', 'lock-the-door'], ['make my bed', 'أرتّب سريري', 'make-my-bed']] },
    { q: 'I usually have coffee for breakfast.', qAr: 'أتناول القهوة عادةً في الفطور.', slot: 'coffee', pic: 'coffee',
      options: [['tea', 'شاي', 'tea'], ['eggs', 'بيض', 'eggs'], ['cereal', 'رقائق الذرة', 'cereal'], ['orange juice', 'عصير برتقال', 'orange-juice']] },
  ],
  2: [
    { q: 'Can I get a cappuccino, please?', qAr: 'هل يمكنني الحصول على كابتشينو من فضلك؟', slot: 'a cappuccino', pic: 'cappuccino', a: 'Of course. What size would you like?',
      options: [['a mint tea', 'شاي بالنعناع', 'mint-tea'], ['a fresh orange juice', 'عصير برتقال طازج', 'fresh-orange-juice'], ['an extra shot', 'جرعة إضافية', 'extra-shot'], ['a sandwich', 'شطيرة', 'sandwich']] },
    { q: 'How much is the cheesecake?', qAr: 'بكم قطعة التشيز كيك؟', slot: 'the cheesecake', pic: 'cheesecake', a: "It's thirty dirhams.",
      options: [['the sandwich', 'الشطيرة', 'sandwich'], ['the muffin', 'المافن', 'muffin'], ['the iced coffee', 'القهوة المثلّجة', 'iced-coffee'], ['the cappuccino', 'الكابتشينو', 'cappuccino']] },
    { q: 'Could I have the receipt, please?', qAr: 'هل يمكنني الحصول على الإيصال من فضلك؟', slot: 'the receipt', pic: 'receipt', a: 'Sure. Here you are.',
      options: [['the menu', 'قائمة الطعام', 'menu'], ['the bill', 'الفاتورة', 'bill'], ['a takeaway cup', 'كوبًا للأخذ', 'takeaway-cup'], ['a glass of water', 'كأس ماء', 'glass-of-water']] },
  ],
  3: [
    { q: 'Do we have any eggs?', qAr: 'هل لدينا بيض؟', slot: 'eggs', pic: 'eggs', a: 'Yes, we have some in the fridge.',
      options: [['milk', 'حليب', 'milk'], ['bread', 'خبز', 'bread'], ['rice', 'أرز', 'rice'], ['olive oil', 'زيت الزيتون', 'olive-oil']] },
    { q: 'Can you cut the bread?', qAr: 'هل يمكنك تقطيع الخبز؟', slot: 'cut the bread', pic: 'cut-the-bread', a: 'Sure. Where is the knife?',
      options: [['wash the vegetables', 'تغسل الخضار', 'wash-the-vegetables'], ['peel the vegetables', 'تقشّر الخضار', 'peel-the-vegetables'], ['set the table', 'تُحضّر المائدة', 'set-the-table'], ['check the fridge', 'تتفقّد الثلاجة', 'check-the-fridge']] },
    { q: "Where's the knife?", qAr: 'أين السكين؟', slot: 'the knife', pic: 'knife', a: "It's in the drawer, next to the stove.",
      options: [['the pan', 'المقلاة', 'pan'], ['the pot', 'القدر', 'pot'], ['the kettle', 'الغلّاية', 'kettle'], ['the chopping board', 'لوح التقطيع', 'chopping-board']] },
  ],
  4: [
    { q: "Where's my toothbrush?", qAr: 'أين فرشاة أسناني؟', slot: 'my toothbrush', pic: 'toothbrush', a: "It's next to the mirror.",
      options: [['my towel', 'منشفتي', 'towel'], ['my razor', 'شفرة الحلاقة', 'razor'], ['my hairbrush', 'فرشاة شعري', 'hairbrush'], ['the shampoo', 'الشامبو', 'shampoo']] },
    { q: 'Do we have any toothpaste?', qAr: 'هل لدينا معجون أسنان؟', slot: 'toothpaste', pic: 'toothpaste', a: "Yes, there's some under the sink.",
      options: [['soap', 'صابون', 'soap'], ['shampoo', 'شامبو', 'shampoo'], ['toilet paper', 'ورق المرحاض', 'toilet-paper'], ['shower gel', 'جل الاستحمام', 'shower-gel']] },
    { q: 'Can you pass me the towel?', qAr: 'هل يمكنك أن تناولني المنشفة؟', slot: 'the towel', pic: 'towel', a: 'Sure. Here you are.',
      options: [['the soap', 'الصابون', 'soap'], ['the hairdryer', 'مجفّف الشعر', 'hairdryer'], ['the sponge', 'الإسفنجة', 'sponge'], ['the shower gel', 'جل الاستحمام', 'shower-gel']] },
  ],
  5: [
    { q: 'Can you clean this jacket, please?', qAr: 'هل يمكنك تنظيف هذه السترة من فضلك؟', slot: 'this jacket', pic: 'jacket', a: 'Sure. It needs dry cleaning.',
      options: [['these shirts', 'هذه القمصان', 'shirt'], ['this coat', 'هذا المعطف', 'coat'], ['this scarf', 'هذا الوشاح', 'scarf'], ['these trousers', 'هذا السروال', 'trousers']] },
    { q: "There's a stain on the sleeve.", qAr: 'هناك بقعة على الكمّ.', slot: 'the sleeve', pic: 'stain',
      options: [['the collar', 'الياقة', 'collar'], ['the pocket', 'الجيب', 'pocket'], ['the zip', 'السحّاب', 'zip'], ['the dress', 'الفستان', 'dress']] },
    { q: 'Can you iron the shirt?', qAr: 'هل يمكنك كيّ القميص؟', slot: 'the shirt', pic: 'iron', a: 'Yes, of course.',
      options: [['the sheets', 'الأغطية', 'sheets'], ['the trousers', 'السروال', 'trousers'], ['the pillowcases', 'أكياس الوسائد', 'pillowcases'], ['the dress', 'الفستان', 'dress']] },
  ],
  6: [
    { q: "I'll have the chicken, please.", qAr: 'سآخذ الدجاج من فضلك.', slot: 'the chicken', pic: 'chicken', a: 'Would you like something to drink?',
      options: [['the steak', 'شريحة اللحم', 'steak'], ['the tagine', 'الطاجين', 'tagine'], ['the couscous', 'الكسكس', 'couscous'], ['the seafood', 'المأكولات البحرية', 'seafood']] },
    { q: 'Would you like a starter?', qAr: 'هل تريد مقبّلات؟', slot: 'a starter', pic: 'starter', a: 'No, thank you. Just the main course.',
      options: [['a dessert', 'حلوى', 'dessert'], ['a drink', 'مشروبًا', 'drink'], ['a salad', 'سلطة', 'salad'], ['the dish of the day', 'طبق اليوم', 'dish-of-the-day']] },
    { q: 'Could we have the bill, please?', qAr: 'هل يمكننا الحصول على الفاتورة من فضلك؟', slot: 'the bill', pic: 'bill', a: 'Of course. One moment, please.',
      options: [['the menu', 'قائمة الطعام', 'menu'], ['some bread', 'بعض الخبز', 'bread'], ['a napkin', 'منديلًا', 'napkin'], ['some water', 'بعض الماء', 'glass-of-water']] },
  ],
  7: [
    { q: 'Where can I find the milk?', qAr: 'أين أجد الحليب؟', slot: 'the milk', pic: 'milk', a: "It's in aisle four.",
      options: [['the bread', 'الخبز', 'bread'], ['the butter', 'الزبدة', 'butter'], ['the frozen food', 'الأطعمة المجمّدة', 'frozen-food'], ['the olive oil', 'زيت الزيتون', 'olive-oil']] },
    { q: 'Excuse me, where are the baskets?', qAr: 'عفوًا، أين السلال؟', slot: 'the baskets', pic: 'shopping-basket', a: "They're by the entrance.",
      options: [['the carts', 'العربات', 'shopping-cart'], ['the checkout', 'الصندوق', 'checkout'], ['the cashier', 'الصندوق (الكاشير)', 'cashier'], ['the toilets', 'دورات المياه', 'toilet']] },
    { q: 'How much is the olive oil?', qAr: 'بكم زيت الزيتون؟', slot: 'the olive oil', pic: 'olive-oil', a: "It's forty dirhams.",
      options: [['the butter', 'الزبدة', 'butter'], ['the cheese', 'الجبن', 'cheese'], ['the washing powder', 'مسحوق الغسيل', 'washing-powder'], ['the rice', 'الأرز', 'rice']] },
  ],
  8: [
    { q: "I'd like two baguettes, please.", qAr: 'أريد باغيتين من فضلك.', slot: 'two baguettes', pic: 'baguette', a: 'Of course. Anything else?',
      options: [['a loaf', 'رغيفًا', 'loaf'], ['four croissants', 'أربع كرواصان', 'croissant'], ['a sesame bread', 'خبز بالسمسم', 'sesame-bread'], ['a dozen msemen', 'اثنتي عشرة مسمّنة', 'msemen']] },
    { q: 'Do you have whole-wheat bread?', qAr: 'هل لديكم خبز القمح الكامل؟', slot: 'whole-wheat bread', pic: 'whole-wheat-bread', a: "Sorry, we're out of it today.",
      options: [['sliced bread', 'خبز مقطّع', 'sliced-bread'], ['pain au chocolat', 'بان أو شوكولا', 'pain-au-chocolat'], ['cupcakes', 'كعك صغير', 'cupcake'], ['doughnuts', 'دوناتس', 'doughnut']] },
    { q: 'How much is a croissant?', qAr: 'بكم الكرواصان؟', slot: 'a croissant', pic: 'croissant', a: "It's six dirhams.",
      options: [['a pastry', 'معجّنة', 'pastry'], ['a doughnut', 'دوناتس', 'doughnut'], ['the loaf', 'الرغيف', 'loaf'], ['the biscuits', 'البسكويت', 'biscuits']] },
  ],
  9: [
    { q: "I'm looking for a jacket.", qAr: 'أبحث عن سترة.', slot: 'a jacket', pic: 'jacket', a: 'What size do you wear?',
      options: [['a dress', 'فستان', 'dress'], ['a hoodie', 'هودي', 'hoodie'], ['trousers', 'سروال', 'trousers'], ['a T-shirt', 'تي شيرت', 't-shirt']] },
    { q: 'Do you have it in a larger size?', qAr: 'هل لديكم مقاس أكبر؟', slot: 'a larger size', pic: 'large-l', a: 'Let me check for you.',
      options: [['a smaller size', 'مقاس أصغر', 'smaller-size'], ['a small', 'مقاس صغير', 'small-s'], ['a medium', 'مقاس متوسط', 'medium-m'], ['a different size', 'مقاسًا آخر', 'size']] },
    { q: 'Can I try these on?', qAr: 'هل يمكنني تجربة هذه؟', slot: 'these', pic: 'try-on', a: 'Of course. The fitting rooms are over there.',
      options: [['the jeans', 'الجينز', 'jeans'], ['the sweater', 'السترة الصوفية', 'sweater'], ['the shoes', 'الحذاء', 'shoes'], ['the boots', 'الجزمة', 'boots']] },
  ],
  10: [
    { q: 'Are you free this weekend?', qAr: 'هل أنت متفرّغ نهاية هذا الأسبوع؟', slot: 'this weekend', pic: 'weekend', a: 'I think so. What do you have in mind?',
      options: [['tonight', 'الليلة', 'tonight'], ['tomorrow', 'غدًا', 'tomorrow'], ['next week', 'الأسبوع القادم', 'next-week'], ['on Saturday', 'يوم السبت', 'on-saturday']] },
    { q: 'Do you want to get a coffee?', qAr: 'هل تريد أن نشرب قهوة؟', slot: 'get a coffee', pic: 'coffee', a: "I'd love to!",
      options: [['have lunch', 'نتغدّى', 'have-lunch'], ['have dinner', 'نتعشّى', 'dinner'], ['go to the cinema', 'نذهب إلى السينما', 'cinema'], ['play football', 'نلعب كرة القدم', 'football']] },
    { q: "How's your family?", qAr: 'كيف حال عائلتك؟', slot: 'your family', pic: 'family', a: "They're doing well, thanks.",
      options: [['your job', 'عملك', 'job'], ['your work', 'شغلك', 'work'], ['your friend', 'صديقك', 'friend'], ['your school', 'مدرستك', 'school']] },
  ],
  11: [
    { q: 'Can you trim my beard?', qAr: 'هل يمكنك تهذيب لحيتي؟', slot: 'my beard', pic: 'beard', a: 'Of course. A little shorter?',
      options: [['my sides', 'جوانب الشعر', 'sides'], ['my fringe', 'الغرّة', 'fringe'], ['my moustache', 'شاربي', 'moustache'], ['my sideburns', 'السوالف', 'sideburns']] },
    { q: "I'd like a haircut, please.", qAr: 'أريد قصّة شعر من فضلك.', slot: 'a haircut', pic: 'haircut', a: 'How would you like it?',
      options: [['a trim', 'تهذيبًا خفيفًا', 'trim'], ['a shave', 'حلاقة', 'shave'], ['a hair colour', 'صبغة', 'hair-colour'], ['some hair wax', 'شمع للشعر', 'hair-wax']] },
    { q: 'Can I make an appointment for tomorrow?', qAr: 'هل يمكنني حجز موعد لغد؟', slot: 'tomorrow', pic: 'appointment', a: 'Yes. What time works for you?',
      options: [['tonight', 'الليلة', 'tonight'], ['next week', 'الأسبوع القادم', 'next-week'], ['on Saturday', 'يوم السبت', 'on-saturday'], ['in the morning', 'في الصباح', 'morning']] },
  ],
  12: [
    { q: 'I have a sore throat.', qAr: 'عندي ألم في الحلق.', slot: 'a sore throat', pic: 'sore-throat', a: 'How long have you had it?',
      options: [['a headache', 'صداع', 'headache'], ['a cough', 'سعال', 'cough'], ['a fever', 'حمّى', 'fever'], ['a stomach ache', 'ألم في المعدة', 'stomach-ache']] },
    { q: 'Do you have any painkillers?', qAr: 'هل لديكم مسكّنات؟', slot: 'painkillers', pic: 'painkiller', a: 'Yes. They are on the shelf.',
      options: [['cough drops', 'أقراص للسعال', 'cough-drops'], ['eye drops', 'قطرة للعين', 'eye-drops'], ['ointment', 'مرهمًا', 'ointment'], ['plasters', 'لصقات', 'plaster']] },
    { q: 'Take it three times a day.', qAr: 'تناوله ثلاث مرات في اليوم.', slot: 'three times a day', pic: 'three-times-a-day',
      options: [['after meals', 'بعد الأكل', 'after-meals'], ['before meals', 'قبل الأكل', 'before-meals'], ['every morning', 'كل صباح', 'morning'], ['with water', 'مع الماء', 'glass-of-water']] },
  ],
  13: [
    { q: "I'd like to make an appointment.", qAr: 'أريد أن أحجز موعدًا.', slot: 'make an appointment', pic: 'appointment', a: 'Of course. What day works for you?',
      options: [['see a doctor', 'أزور الطبيب', 'doctor'], ['see a dentist', 'أزور طبيب الأسنان', 'dentist'], ['have a blood test', 'أُجري تحليل دم', 'blood-test'], ['have a check-up', 'أُجري فحصًا', 'check-up']] },
    { q: 'Do I need an X-ray?', qAr: 'هل أحتاج إلى أشعّة؟', slot: 'an X-ray', pic: 'x-ray', a: 'No, not today.',
      options: [['a blood test', 'تحليل دم', 'blood-test'], ['a prescription', 'وصفة طبية', 'prescription'], ['an injection', 'حقنة', 'injection'], ['a sick note', 'شهادة مرضية', 'sick-note']] },
    { q: 'Where is the reception?', qAr: 'أين الاستقبال؟', slot: 'the reception', pic: 'reception', a: "It's on the left.",
      options: [['the waiting room', 'قاعة الانتظار', 'waiting-room'], ['the pharmacy', 'الصيدلية', 'pharmacy'], ['the nurse', 'الممرّضة', 'nurse'], ['the toilets', 'دورات المياه', 'toilet']] },
  ],
  14: [
    { q: 'Do you have any fresh tomatoes?', qAr: 'هل عندك طماطم طازجة؟', slot: 'tomatoes', pic: 'tomatoes', a: 'Yes. How much would you like?',
      options: [['potatoes', 'بطاطس', 'potatoes'], ['onions', 'بصل', 'onions'], ['peppers', 'فلفل', 'peppers'], ['carrots', 'جزر', 'carrots']] },
    { q: "I'd like a kilo of oranges, please.", qAr: 'أريد كيلو من البرتقال من فضلك.', slot: 'oranges', pic: 'oranges', a: 'Is that enough?',
      options: [['bananas', 'موز', 'bananas'], ['grapes', 'عنب', 'grapes'], ['apples', 'تفّاح', 'apple'], ['olives', 'زيتون', 'olives']] },
    { q: "I'll take half a kilo of dates.", qAr: 'سآخذ نصف كيلو من التمر.', slot: 'dates', pic: 'dates', a: 'Anything else?',
      options: [['figs', 'تين', 'fig'], ['mint', 'نعناع', 'mint'], ['spices', 'توابل', 'spices'], ['olives', 'زيتون', 'olives']] },
  ],
  15: [
    { q: "I'd like a return ticket, please.", qAr: 'أريد تذكرة ذهاب وإياب من فضلك.', slot: 'a return ticket', pic: 'return-ticket', a: 'What time would you like to leave?',
      options: [['a single ticket', 'تذكرة ذهاب', 'single-ticket'], ['a bus ticket', 'تذكرة حافلة', 'bus'], ['a tram ticket', 'تذكرة ترامواي', 'tram'], ['a metro ticket', 'تذكرة مترو', 'metro']] },
    { q: 'Can you take me to the train station?', qAr: 'هل يمكنك أن توصلني إلى محطة القطار؟', slot: 'the train station', pic: 'taxi', a: 'Sure. Get in.',
      options: [['the bus station', 'محطة الحافلات', 'bus-station'], ['the hotel', 'الفندق', 'hotel'], ['the city centre', 'وسط المدينة', 'city-centre'], ['the hospital', 'المستشفى', 'hospital']] },
    { q: 'What time does the next train leave?', qAr: 'متى يغادر القطار القادم؟', slot: 'train', pic: 'train', a: 'The next one leaves at eight thirty.',
      options: [['bus', 'الحافلة', 'bus'], ['tram', 'الترامواي', 'tram'], ['metro', 'المترو', 'metro'], ['boat', 'القارب', 'boat']] },
  ],
  16: [
    { q: 'Where is the nearest pharmacy?', qAr: 'أين أقرب صيدلية؟', slot: 'pharmacy', pic: 'pharmacy', a: "It's not far from here.",
      options: [['bank', 'بنك', 'bank'], ['post office', 'مكتب بريد', 'post-office'], ['supermarket', 'سوبرماركت', 'supermarket'], ['bus stop', 'موقف حافلات', 'bus-stop']] },
    { q: 'Turn left at the traffic lights.', qAr: 'انعطف يسارًا عند إشارة المرور.', slot: 'the traffic lights', pic: 'traffic-lights',
      options: [['the roundabout', 'الدوّار', 'roundabout'], ['the corner', 'الزاوية', 'corner'], ['the junction', 'التقاطع', 'junction'], ['the crossing', 'ممرّ المشاة', 'crossing']] },
    { q: "It's next to the hotel.", qAr: 'إنه بجانب الفندق.', slot: 'next to the hotel', pic: 'hotel',
      options: [['opposite the park', 'مقابل الحديقة', 'park'], ['next to the café', 'بجانب المقهى', 'cafe'], ['behind the school', 'خلف المدرسة', 'school'], ['across from the museum', 'قبالة المتحف', 'museum']] },
  ],
  17: [
    { q: "I'd like a single room, please.", qAr: 'أريد غرفة فردية من فضلك.', slot: 'a single room', pic: 'single-room', a: 'For how many nights?',
      options: [['a double room', 'غرفة مزدوجة', 'double-room'], ['an extra bed', 'سريرًا إضافيًا', 'extra-bed'], ['a room with a view', 'غرفة بإطلالة', 'view'], ['a room on the ground floor', 'غرفة في الطابق الأرضي', 'ground-floor']] },
    { q: 'What time is check-out?', qAr: 'متى موعد المغادرة؟', slot: 'check-out', pic: 'check-out', a: 'Check-out is at twelve.',
      options: [['check-in', 'تسجيل الدخول', 'check-in'], ['breakfast', 'الفطور', 'breakfast'], ['dinner', 'العشاء', 'dinner'], ['room service', 'خدمة الغرف', 'room-service']] },
    { q: 'Can I have a towel, please?', qAr: 'هل يمكنني الحصول على منشفة من فضلك؟', slot: 'a towel', pic: 'towels', a: "Of course. I'll send one up.",
      options: [['a blanket', 'بطانية', 'blanket'], ['a spare key', 'مفتاحًا إضافيًا', 'spare-key'], ['a wake-up call', 'مكالمة إيقاظ', 'wake-up-call'], ['a key card', 'بطاقة الغرفة', 'key-card']] },
  ],
  18: [
    { q: "I'd like to withdraw five hundred dirhams.", qAr: 'أريد أن أسحب خمسمئة درهم.', slot: 'withdraw', pic: 'withdraw', a: 'Could I see your ID, please?',
      options: [['deposit', 'أودِع', 'deposit'], ['make a transfer', 'أُجري تحويلًا', 'transfer'], ['open an account', 'أفتح حسابًا', 'account'], ['check my balance', 'أتحقّق من رصيدي', 'balance']] },
    { q: "My card isn't working.", qAr: 'بطاقتي لا تعمل.', slot: 'My card', pic: 'bank-card', a: 'Let me check.',
      options: [['The ATM', 'الصرّاف الآلي', 'atm'], ['My PIN', 'رمزي السرّي', 'pin'], ['My online banking', 'الخدمة البنكية عبر الإنترنت', 'online-banking'], ['The app', 'التطبيق', 'app']] },
    { q: 'Is there a fee for the transfer?', qAr: 'هل هناك رسوم على التحويل؟', slot: 'the transfer', pic: 'fee', a: "Yes, it's ten dirhams.",
      options: [['the card', 'البطاقة', 'bank-card'], ['the account', 'الحساب', 'account'], ['the ATM', 'الصرّاف الآلي', 'atm'], ['changing euros', 'صرف اليورو', 'euros']] },
  ],
  19: [
    { q: 'Can you call me back?', qAr: 'هل يمكنك أن تعاود الاتصال بي؟', slot: 'call me back', pic: 'call-you-back', a: 'Sure. I will call you in a minute.',
      options: [['send me a message', 'ترسل لي رسالة', 'send-a-message'], ['send me your location', 'ترسل لي موقعك', 'send-your-location'], ['send me a voice message', 'ترسل لي رسالة صوتية', 'voice-message'], ['text me', 'تراسلني', 'text']] },
    { q: "I'm running late.", qAr: 'أنا متأخّر.', slot: "running late", pic: 'running-late',
      options: [['on my way', 'في طريقي', 'on-my-way'], ['almost there', 'أوشكت على الوصول', 'almost-there'], ['outside', 'في الخارج', 'outside'], ['at the station', 'في المحطة', 'station']] },
    { q: 'I need to charge my phone.', qAr: 'أحتاج إلى شحن هاتفي.', slot: 'charge my phone', pic: 'charge-my-phone',
      options: [['find a charger', 'أجد شاحنًا', 'charger'], ['check my battery', 'أتفقّد البطارية', 'battery'], ['send a message', 'أرسل رسالة', 'send-a-message'], ['make a video call', 'أُجري مكالمة فيديو', 'video-call']] },
  ],
}
