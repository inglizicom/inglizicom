import { script, words, type BusinessUnit } from './types.ts'

/** Units 10–13: Part 3, customers (helping, products and services, selling, problems). */

export const BUSINESS_10_13: BusinessUnit[] = [
  {
    n: 10, titleEn: 'Helping Customers', titleAr: 'خدمة الزبائن', icons: ['🛎️', '🙂'],
    goal: 'رحّب بالزبون، واسأله ماذا يريد، وعرض مساعدتك.',
    vocab: words('🙋 customer = زبون | 🛎️ service = خدمة | 🆘 help = مساعدة | 🔍 look for = يبحث عن | 🛒 buy = يشتري | 📦 stock = المخزون | 🧭 directions = اتجاهات | 🙂 polite = مؤدب | 🧑‍💼 assistant = مساعد / بائع | ⏱️ wait = ينتظر | 🔙 return = يعيد | 🎁 gift = هدية'),
    expressions: [
      ['Good morning. Can I help you?', 'Yes, please. I\'m looking for a laptop bag.', 'صباح الخير. هل أستطيع مساعدتك؟', 'نعم، من فضلك. أبحث عن حقيبة حاسوب.'],
      ['What kind are you looking for?', 'A black one, not too big.', 'أي نوع تبحث عنه؟', 'واحدة سوداء، ليست كبيرة جدًا.'],
      ['Would you like to try it?', 'Yes, please. Thank you.', 'هل تريد أن تجرّبه؟', 'نعم، من فضلك. شكرًا.'],
      ['I\'m sorry, we don\'t have that in stock.', 'When will you have it?', 'آسف، ليس متوفرًا لدينا الآن.', 'متى سيتوفر؟'],
      ['Please wait a moment. I\'ll check.', 'Thank you. I\'m not in a hurry.', 'انتظر لحظة من فضلك. سأتحقق.', 'شكرًا. لست مستعجلًا.'],
      ['Is there anything else I can help you with?', 'No, that\'s all, thank you.', 'هل هناك شيء آخر أستطيع مساعدتك فيه؟', 'لا، هذا كل شيء، شكرًا.'],
    ],
    talk: script(`
      SELLER: Good morning, madam. Can I help you?
      LAYLA: Good morning. I'm looking for a gift for my boss.
      SELLER: Of course. What does he like?
      LAYLA: He likes tea. He drinks it all day.
      SELLER: Then, how about this tea set? It's very popular.
      LAYLA: It's nice. How much is it?
      SELLER: It's four hundred and fifty dirhams.
      LAYLA: Hmm, that's a little expensive. Do you have something cheaper?
      SELLER: Yes. This one is two hundred and eighty dirhams.
      LAYLA: Perfect. Can you put it in a gift box?
      SELLER: Certainly. Is there anything else I can help you with?
      LAYLA: No, that's all, thank you.
      SELLER: Thank you, madam. Have a nice day.
    `),
    reading: { title: 'The Customer Comes First', body: [
      'In a shop, the first minute is the most important. A good seller smiles, says "Good morning" and asks, "Can I help you?" The customer feels welcome.',
      'Then the seller listens. "What are you looking for?" The seller shows two or three products, not twenty. If the shop does not have the product, the seller says, "I\'m sorry, we don\'t have it, but I can order it for you."',
      'At the end, the seller says, "Is there anything else?" and "Thank you." A polite seller gets customers again.',
    ] },
    yours: [
      'Role-play: you are the seller and a customer asks for something. - مثّل الدور: أنت البائع وزبون يطلب شيئًا.',
      'Write five polite sentences a seller can say. - اكتب خمس جمل مؤدبة يقولها البائع.',
      'Say what to do when a product is not in stock. - قل ماذا تفعل عندما لا يتوفر المنتج.',
    ],
    notice: [
      "Can I help you? Would you like a tea? - نعرض المساعدة بـ Can I وWould you like.",
      "It is a little expensive. - a little قبل الصفة تعني قليلًا، وcheaper تعني أرخص.",
    ],
    tf: [['Layla looks for a gift for her boss.', true], ['The tea set costs 280 dirhams.', false], ['Layla buys the cheaper tea set.', true]],
    questions: [['What does Layla\'s boss like?', 'He likes tea.'], ['Why does Layla not buy the first tea set?', 'It is a little expensive.'], ['What does a good seller say at the end?', '"Is there anything else?" and "Thank you."']],
  },

  {
    n: 11, titleEn: 'Products and Services', titleAr: 'المنتجات والخدمات', icons: ['📦', '🧰'],
    goal: 'صِف منتجًا أو خدمة، وقارن بين منتجين.',
    vocab: words('📦 product = منتج | 🧰 service = خدمة | 📏 size = حجم / مقاس | 🎨 colour = لون | ⚖️ weight = وزن | 🧱 material = مادة | ⭐ quality = جودة | 🔋 battery = بطارية | 💪 strong = قوي | 🪶 light = خفيف | 🆕 new = جديد | 🛠️ repair = إصلاح'),
    expressions: [
      ['What is it made of?', 'It\'s made of leather.', 'مم هو مصنوع؟', 'إنه مصنوع من الجلد.'],
      ['How big is it?', 'It\'s thirty centimetres long.', 'ما حجمه؟', 'طوله ثلاثون سنتيمترًا.'],
      ['What colours do you have?', 'We have it in black, brown and blue.', 'ما الألوان المتوفرة لديكم؟', 'لدينا الأسود والبني والأزرق.'],
      ['What is the difference between these two?', 'This one is lighter, and that one is stronger.', 'ما الفرق بين هذين؟', 'هذا أخف وذاك أقوى.'],
      ['What does the service include?', 'It includes delivery and installation.', 'ماذا تشمل الخدمة؟', 'تشمل التوصيل والتركيب.'],
      ['Is there a guarantee?', 'Yes, two years.', 'هل هناك ضمان؟', 'نعم، سنتان.'],
    ],
    talk: script(`
      NOUR: Good afternoon. I'm interested in your printers.
      STAFF: Of course. We have two models. This one is the Basic, and this one is the Pro.
      NOUR: What's the difference?
      STAFF: The Pro is faster and bigger. The Basic is smaller and cheaper.
      NOUR: How much is the Pro?
      STAFF: It's two thousand five hundred dirhams. The Basic is one thousand two hundred.
      NOUR: Is there a guarantee?
      STAFF: Yes, two years for both. And we offer a free repair service in the first year.
      NOUR: Does the price include delivery?
      STAFF: Yes, delivery is free in Casablanca.
      NOUR: Good. My office is small, so I think the Basic is better.
      STAFF: A good choice. It is light and easy to use.
      NOUR: I'll take it.
    `),
    reading: { title: 'Two Phones, One Choice', body: [
      'Hamza sells phones in a small shop in Tangier. He has two models. The first one is cheaper and has a strong battery. The second is more expensive, but the camera is better.',
      'Customers always ask the same questions: "How much is it? What colours do you have? Is there a guarantee?" Hamza answers them with simple, clear words.',
      'He also sells a service: for a small price, his shop repairs a broken screen in one day. Many customers come back because of that.',
    ] },
    yours: [
      'Describe a product from your work: size, colour, material, price. - صِف منتجًا من عملك: الحجم واللون والمادة والسعر.',
      'Compare two products with "cheaper", "bigger", "better". - قارن بين منتجين بـ cheaper وbigger وbetter.',
      'Write three sentences about a service your business gives. - اكتب ثلاث جمل عن خدمة يقدمها عملك.',
    ],
    notice: [
      "This one is cheaper. That one is lighter. - نضيف er إلى الصفة القصيرة للمقارنة.",
      "This one is more expensive. - مع الصفة الطويلة نضع more قبلها.",
    ],
    tf: [['The Pro printer is faster than the Basic.', true], ['Delivery costs extra in Casablanca.', false], ['Nour chooses the Basic printer.', true]],
    questions: [['What is the difference between the two printers?', 'The Pro is faster and bigger. The Basic is smaller and cheaper.'], ['How long is the guarantee?', 'Two years.'], ['What service does Hamza\'s shop offer?', 'It repairs a broken screen in one day.']],
  },

  {
    n: 12, titleEn: 'Buying and Selling', titleAr: 'البيع والشراء', icons: ['🛒', '🤝'],
    goal: 'قدّم عرضًا بسعر، وأجب عن أسئلة الزبون، وخذ طلبًا، وحدّد التسليم.',
    vocab: words('🛒 order = طلب (أو يطلب) | 📦 delivery = توصيل | 🚚 deliver = يوصّل | 📅 deadline = موعد نهائي | 💵 offer = عرض | 🏷️ special price = سعر خاص | 📊 quantity = كمية | ✍️ sign = يوقّع | 📃 contract = عقد | 💳 deposit = عربون | ✅ in stock = متوفر | ⏳ out of stock = غير متوفر'),
    expressions: [
      ['How many do you need?', 'I need fifty.', 'كم تحتاج؟', 'أحتاج خمسين.'],
      ['The price is twenty dirhams each.', 'Is there a special price for fifty?', 'السعر عشرون درهمًا للقطعة.', 'هل هناك سعر خاص لخمسين؟'],
      ['For fifty, I can offer eighteen dirhams each.', 'That sounds good.', 'لخمسين قطعة أستطيع أن أعرض ثمانية عشر درهمًا.', 'يبدو ذلك جيدًا.'],
      ['When can you deliver?', 'We can deliver on Friday.', 'متى تستطيع التوصيل؟', 'نستطيع التوصيل يوم الجمعة.'],
      ['Do you need a deposit?', 'Yes. Thirty percent now, the rest on delivery.', 'هل تحتاجون عربونًا؟', 'نعم. ثلاثون بالمئة الآن والباقي عند التسليم.'],
      ['Shall I confirm the order?', 'Yes, please. Send me the invoice.', 'هل أؤكد الطلب؟', 'نعم، من فضلك. أرسل لي الفاتورة.'],
    ],
    talk: script(`
      AMINE: Good morning, Mr Alami. How can I help you?
      KARIM: Good morning. I need chairs for my new café.
      AMINE: How many chairs do you need?
      KARIM: Forty. What's the price?
      AMINE: Each chair is two hundred dirhams.
      KARIM: That's a lot. Is there a special price for forty?
      AMINE: Yes. For forty, I can offer one hundred and eighty each.
      KARIM: One hundred and seventy?
      AMINE: I'm sorry, one hundred and eighty is my best price. But delivery is free.
      KARIM: OK. When can you deliver?
      AMINE: On Friday morning.
      KARIM: Perfect. Do you need a deposit?
      AMINE: Yes, thirty percent now, and the rest on delivery.
      KARIM: Fine. Let's sign the order.
    `),
    reading: { title: 'A Good Deal', body: [
      'Amine sells furniture to cafés and offices. Every customer asks about the price. Amine always says the price first, and then he says what the price includes: delivery, a guarantee, or a small gift.',
      'If the customer buys a big quantity, Amine offers a special price. But he never goes too low. He says, "This is my best price."',
      'Before he finishes, he repeats the order: the product, the quantity, the price, the delivery date. Then the customer signs. Everybody is happy.',
    ] },
    yours: [
      'Role-play: a customer asks for the price of 100 items. - مثّل الدور: زبون يسأل عن سعر مئة قطعة.',
      'Write an order: product, quantity, price, delivery day. - اكتب طلبًا: المنتج والكمية والسعر ويوم التسليم.',
      'Say three sentences to offer a special price. - قل ثلاث جمل لتقديم سعر خاص.',
    ],
    notice: [
      "I can offer eighteen dirhams. - نقول I can offer لتقديم السعر.",
      "We deliver on Friday. We deliver in two days. - on مع اليوم، وin مع المدة.",
    ],
    tf: [['Tazi needs chairs for a café.', true], ['Amine gives him the price of 170 dirhams.', false], ['The deposit is thirty percent.', true]],
    questions: [['How many chairs does Tazi need?', 'Forty.'], ['What is the special price for forty?', 'One hundred and eighty dirhams each.'], ['When can Amine deliver?', 'On Friday morning.']],
  },

  {
    n: 13, titleEn: 'Problems and Solutions', titleAr: 'المشاكل والحلول', icons: ['⚠️', '🛠️'],
    goal: 'قل ما المشكلة، واعتذر، واقترح حلًّا بهدوء.',
    vocab: words('⚠️ problem = مشكلة | 😠 complaint = شكوى | 🙏 sorry = آسف | 🔧 fix = يصلح | 🔁 replace = يستبدل | 💸 refund = استرجاع المال | 🕒 late = متأخر | 💔 broken = مكسور / معطل | ❌ wrong = خاطئ | 📦 damaged = تالف | 🧑‍💼 manager = مدير | 🙂 solution = حلّ'),
    expressions: [
      ['What\'s the problem?', 'It doesn\'t work.', 'ما المشكلة؟', 'إنه لا يعمل.'],
      ['I\'m sorry about that.', 'That\'s OK. Can you fix it?', 'أنا آسف على ذلك.', 'لا بأس. هل تستطيع إصلاحه؟'],
      ['I\'d like a refund, please.', 'Of course. Do you have the receipt?', 'أريد استرجاع ثمنه، من فضلك.', 'بالطبع. هل معك الوصل؟'],
      ['The order is late.', 'I\'m very sorry. Let me check.', 'الطلب تأخر.', 'أنا آسف جدًا. دعني أتحقق.'],
      ['We can replace it for you.', 'Thank you. When can I have it?', 'نستطيع استبداله لك.', 'شكرًا. متى أحصل عليه؟'],
      ['What do you suggest?', 'I suggest we send a new one tomorrow.', 'ماذا تقترح؟', 'أقترح أن نرسل واحدًا جديدًا غدًا.'],
    ],
    talk: script(`
      KARIM: Hello. I have a problem with my order.
      SAMI: I'm sorry to hear that. What's the problem?
      KARIM: The screen is broken. It came damaged.
      SAMI: I'm very sorry. Do you have the order number?
      KARIM: Yes, it's 4 5 7 2.
      SAMI: Thank you. Let me check. Yes, I can see it.
      KARIM: I need it for work. It's urgent.
      SAMI: I understand. We can replace it for you.
      KARIM: How long will it take?
      SAMI: We can send a new one tomorrow, and it's free.
      KARIM: And the broken one?
      SAMI: Our driver will take it back. You don't need to do anything.
      KARIM: That's good. Thank you for your help.
      SAMI: You're welcome. Sorry again for the problem.
    `),
    reading: { title: 'Say Sorry, Then Solve It', body: [
      'Every business has problems. A product is late, a bill is wrong, a machine does not work. The customer is not happy. What do you do?',
      'First, listen. Do not interrupt. Second, say sorry: "I\'m sorry about that." Third, ask for the details: "What\'s the problem? What\'s your order number?" Fourth, offer a solution: "We can fix it" or "We can replace it".',
      'Stay calm and polite, even if the customer is angry. A problem solved well makes a loyal customer.',
    ] },
    yours: [
      'Role-play: a customer has a broken product. Say sorry and offer a solution. - مثّل الدور: زبون عنده منتج معطل. اعتذر وقدّم حلًّا.',
      'Write four sentences to say sorry. - اكتب أربع جمل للاعتذار.',
      'Say what you do when you have a complaint in your work. - قل ماذا تفعل عندما تتلقى شكوى في عملك.',
    ],
    notice: [
      "I am sorry about the delay. - بعد sorry about نضع المشكلة.",
      "We can fix it. We can replace it. - بعد can يأتي الفعل: fix أو replace أو refund.",
    ],
    tf: [['The screen came damaged.', true], ['The customer has to take the broken screen back.', false], ['The new screen is free.', true]],
    questions: [['What is wrong with the order?', 'The screen is broken.'], ['What does Sami offer?', 'A new screen tomorrow, for free.'], ['What are the four steps in the reading?', 'Listen, say sorry, ask for details, offer a solution.']],
  },
]
