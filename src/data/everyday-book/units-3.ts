import { script, words, type EverydayUnit } from './types.ts'

/** Units 14–19: market, transport, directions, hotel, bank, phone & WhatsApp. */

export const UNITS_14_19: EverydayUnit[] = [
  {
    n: 14, titleEn: 'At the Traditional Market', titleAr: 'في السوق التقليدي', icons: ['🍅', '⚖️'],
    goal: 'تعلّم كيف تسأل عن الأسعار والكميات، وتتفاوض على السعر بطريقة بسيطة ومهذّبة.',
    vocab: words('🍅 tomatoes = طماطم | 🥔 potatoes = بطاطس | 🧅 onions = بصل | ⚖️ kilo = كيلو | ½ half a kilo = نصف كيلو | 🏷️ discount = تخفيض | 💰 bargain = صفقة رابحة | 🗣️ haggle = يساوم | ⚖️ scale = الميزان | 🌿 spices = توابل | 🫒 olives = زيتون | 🏪 stall = بسطة'),
    expressions: [
      ['Do you have any fresh tomatoes?', 'Yes. How much would you like?', 'هل لديك طماطم طازجة؟', 'نعم. كم تريد؟'],
      ['How much are these?', "They're twenty-five dirhams a kilo.", 'بكم هذه؟', 'بخمسة وعشرين درهمًا للكيلوغرام.'],
      ["I'd like one kilo, please.", 'Is that enough?', 'أريد كيلوغرامًا واحدًا، من فضلك.', 'هل هذه الكمية كافية؟'],
      ['How much is a kilo of onions?', "It's twenty dirhams.", 'بكم كيلوغرام البصل؟', 'بعشرين درهمًا.'],
      ['Can you give me a better price?', 'I can make it fifty-five.', 'هل يمكنك أن تعطيني سعرًا أفضل؟', 'يمكنني أن أجعله خمسة وخمسين.'],
      ['Can you make it fifty?', 'Fifty-five is my best price.', 'هل يمكنك أن تجعله خمسين؟', 'خمسة وخمسون هو أفضل سعر عندي.'],
      ["Okay, deal. I'll take it.", 'Great. Anything else?', 'حسنًا، اتّفقنا. سآخذه.', 'رائع. هل تريد شيئًا آخر؟'],
      ["Here's one hundred. Do you have change?", "Yes. Here's your change.", 'تفضّل مئة درهم. هل لديك الباقي؟', 'نعم. تفضّل الباقي.'],
    ],
    talk: script(`
      Seller: Good morning! What can I get you?
      Sofia: Do you have any fresh tomatoes?
      Seller: Yes, they're very good today. How much would you like?
      Sofia: How much are they?
      Seller: They're twenty dirhams a kilo.
      Sofia: That's a little expensive. Can you give me a better price?
      Seller: For you, eighteen dirhams a kilo.
      Sofia: Okay, I'll take two kilos, please.
      Seller: Anything else?
      Sofia: Yes, half a kilo of onions. How much are they?
      Seller: They're ten dirhams a kilo, so five dirhams.
      Sofia: Great. How much is that altogether?
      Seller: Two kilos of tomatoes is thirty-six, plus five. That's forty-one dirhams.
      Sofia: Here's fifty. Do you have change?
      Seller: Yes. Here's your change, nine dirhams.
      Sofia: Thank you. Have a nice day!
    `),
    reading: { title: 'Buying Vegetables at the Market', body: [
      'On Friday morning, Nadia goes to the market. She needs tomatoes and onions.',
      'Karim tells her the tomatoes are very fresh — they came in this morning. They are twenty-five dirhams a kilo, and Nadia takes two kilos. The onions are twenty dirhams a kilo, and she asks for half a kilo.',
      'Karim adds it up: the tomatoes and onions come to sixty dirhams. Nadia thinks that is a little expensive, so she asks for a better price.',
      'Karim says he can make it fifty-five. Nadia asks if he can make it fifty, but he says fifty is too low, and fifty-five is his best price. In the end, they agree on fifty-five.',
      'Karim also offers her a kilo of potatoes, but she already has some at home. She gives him one hundred dirhams, takes her change and a bag, and goes home.',
    ] },
    yours: [
      'Ask the price of two vegetables and choose the quantity. - اسأل عن ثمن نوعين من الخضر واختر الكمية.',
      'Ask politely for a better price and agree on a deal. - اطلب بأدب سعرًا أفضل واتّفقا على الثمن.',
      'Write your market list with quantities: one kilo, half a kilo… - اكتب لائحة السوق مع الكميات.',
    ],
  },

  {
    n: 15, titleEn: 'Taxis, Buses & Trains', titleAr: 'سيارات الأجرة والحافلات والقطارات', icons: ['🚕', '🚆'],
    goal: 'تعلّم كيف تسأل عن الوجهة والوقت والسعر، تشتري تذكرة، وتسأل عن الرصيف ومكان النزول.',
    vocab: words('🚕 taxi driver = سائق التاكسي | 💵 fare = أجرة الركوب | 🎫 ticket machine = آلة التذاكر | 🎫 return ticket = تذكرة ذهاب وإياب | 🎟️ single ticket = تذكرة ذهاب فقط | 🚏 platform = الرصيف | 🗓️ timetable = جدول المواعيد | ⏱️ delayed = متأخّر | 🧍 passenger = راكب | 🚉 station = المحطة | ⏭️ next stop = المحطة القادمة | 📟 meter = العدّاد'),
    expressions: [
      ['Can you take me to the train station?', 'Sure. Which station?', 'هل يمكنك أن توصلني إلى محطة القطار؟', 'بالتأكيد. أي محطة؟'],
      ['How much is the fare?', "It's about forty dirhams.", 'كم ثمن الرحلة؟', 'حوالي أربعين درهمًا.'],
      ['Where can I buy a ticket?', 'You can buy one here.', 'أين يمكنني شراء تذكرة؟', 'يمكنك شراء واحدة هنا.'],
      ["I'd like a return ticket, please.", 'What time would you like to leave?', 'أريد تذكرة ذهاب وإياب، من فضلك.', 'في أي وقت تريد المغادرة؟'],
      ['What time does the next train leave?', 'The next one leaves at eight thirty.', 'متى يغادر القطار التالي؟', 'يغادر التالي في الثامنة والنصف.'],
      ['Which platform is it?', 'It leaves from platform two.', 'من أي رصيف؟', 'يغادر من الرصيف رقم اثنين.'],
      ['How many stops is it to the city centre?', "It's about four stops from here.", 'كم محطة إلى وسط المدينة؟', 'حوالي أربع محطات من هنا.'],
      ['Where should I get off?', 'Get off at the third stop.', 'أين يجب أن أنزل؟', 'انزل في المحطة الثالثة.'],
    ],
    talk: script(`
      Driver: Hello. Where to?
      Youssef: Can you take me to the train station?
      Driver: Sure. Which station?
      Youssef: The main station, please. How much is the fare?
      Driver: It's about forty dirhams.
      Youssef: That's fine, thanks. Hello, where can I buy a ticket?
      Clerk: You can buy one here.
      Youssef: I'd like a return ticket, please. What time does the next train leave?
      Clerk: The next one leaves at eight thirty.
      Youssef: Which platform is it?
      Clerk: It leaves from platform two.
      Youssef: Thanks. Now I need a bus. How many stops is it to the city centre?
      Passenger: It's about four stops from here.
      Youssef: Where should I get off?
      Passenger: Get off at the third stop.
    `),
    reading: { title: 'Getting to Rabat', body: [
      'Omar needs to take a train to Rabat, so he takes a taxi to the main train station. He asks the driver, Karim, to stop at the main entrance.',
      'Karim tells him the station is about twenty minutes away and the fare is about forty dirhams. Omar wants to take the eight-thirty train.',
      "At the station, Omar asks for a return ticket to Rabat. Unfortunately, the eight-thirty train is full. There are seats on the nine o'clock train instead, so he takes that one. The ticket is one hundred and twenty dirhams, and he pays by card.",
      'The train leaves from platform two. Huda tells him to go straight ahead and he will see it on his left.',
      'On the train, Omar finds a free seat next to Sami, who is also going to Rabat.',
    ] },
    yours: [
      'Take a taxi: say where you are going and ask the fare. - استقلّ سيارة أجرة: قل إلى أين تذهب واسأل عن الثمن.',
      'Buy a train ticket and ask about the time and the platform. - اشترِ تذكرة قطار واسأل عن الوقت والرصيف.',
      'Write how you go to work or school every day. - اكتب كيف تذهب إلى العمل أو الدراسة كل يوم.',
    ],
  },

  {
    n: 16, titleEn: 'Asking for Directions', titleAr: 'السؤال عن الاتجاهات', icons: ['🧭', '🚦'],
    goal: 'تعلّم كيف تسأل عن الطريق، تفهم تعليمات بسيطة، تستعمل المعالم القريبة، وتتأكّد أنك في الاتجاه الصحيح.',
    vocab: words('📍 the nearest = الأقرب | ↪️ corner = ناصية | 🚦 traffic lights = إشارات المرور | 🚸 crossing = ممرّ المشاة | 🔄 roundabout = دوّار | ✖️ junction = مفترق الطرق | 🏛️ landmark = معلم بارز | 🚶 pavement = الرصيف | 🚫 dead end = طريق مسدود | ➡️ go past = تجاوز | 🔙 turn around = ارجع | ⚡ a shortcut = طريق مختصر'),
    expressions: [
      ["Sorry, I'm lost. Can you help me?", 'Of course. Where are you trying to go?', 'عذرًا، لقد تهت. هل يمكنك مساعدتي؟', 'بالطبع. إلى أين تريد أن تذهب؟'],
      ['Excuse me, how can I get to the bank?', 'Go straight and turn left at the traffic lights.', 'عفوًا، كيف أصل إلى البنك؟', 'امشِ إلى الأمام وانعطف يسارًا عند إشارة المرور.'],
      ['Where is the nearest pharmacy?', "It's not far from here. Take the second street on the right.", 'أين أقرب صيدلية؟', 'ليست بعيدة من هنا. خذ الشارع الثاني على اليمين.'],
      ['And then?', "Keep going until you reach the corner. It's on your right.", 'ثم؟', 'واصل السير حتى تصل إلى الزاوية. إنها على يمينك.'],
      ['Is it next to the hotel?', "Yes. It's next to the hotel, opposite the café.", 'هل هي بجانب الفندق؟', 'نعم. إنها بجانب الفندق، مقابل المقهى.'],
      ['Can I walk there?', "Yes, it's close enough to walk.", 'هل يمكنني الذهاب إلى هناك سيرًا؟', 'نعم، إنه قريب بما يكفي للمشي.'],
      ['Sorry, can you say that again?', "Sure. Turn left at the traffic lights. You can't miss it.", 'عذرًا، هل يمكنك أن تعيد ذلك؟', 'بالتأكيد. انعطف يسارًا عند إشارة المرور. لن تخطئه.'],
      ['Thanks a lot for your help.', "You're welcome. Have a nice day.", 'شكرًا جزيلًا على مساعدتك.', 'على الرحب والسعة. يومًا سعيدًا.'],
    ],
    talk: script(`
      Tourist: Excuse me, I'm lost. Can you help me?
      Man: Of course. Where are you trying to go?
      Tourist: How can I get to the bank?
      Man: Go straight and turn left at the traffic lights.
      Tourist: Sorry, can you say that again?
      Man: Sure. Turn left at the traffic lights. You can't miss it.
      Tourist: Thank you. Where is the nearest pharmacy, too?
      Man: It's not far from here. Take the second street on the right.
      Tourist: And then?
      Man: Keep going until you reach the corner. It's on your right.
      Tourist: Is it next to the hotel?
      Man: Yes. It's next to the hotel, opposite the café.
      Tourist: Is it far from here? Can I walk there?
      Man: Yes, it's close enough to walk. It's only about five minutes.
      Tourist: Thanks a lot for your help.
      Man: You're welcome. Have a nice day.
    `),
    reading: { title: 'Finding the Bank', body: [
      'Salma is a little lost. She is looking for the bank on Green Street, so she stops a man in the street and asks for help.',
      'Amine knows the street. He tells her it is not far from here. She should go straight down the street until she reaches the traffic lights, and then turn left.',
      "After the lights, she keeps going until she reaches a large hotel. The bank is next to the hotel, on her right, and it is opposite a café. Amine says she can't miss it.",
      'Salma asks if it is far on foot. It is only about five minutes, so she decides to walk.',
      'Before she goes, she asks one more thing. She needs a pharmacy too. There is one behind the bank — she just has to walk past the bank and she will see it.',
    ] },
    yours: [
      'Ask how to get to a place near your home. - اسأل عن الطريق إلى مكان قريب من بيتك.',
      'Give directions with straight, left, right, next to and opposite. - صِف الطريق بكلمات الاتجاهات: إلى الأمام، يسار، يمين، بجانب، مقابل.',
      'Write the way from your home to the nearest shop. - اكتب الطريق من بيتك إلى أقرب متجر.',
    ],
  },

  {
    n: 17, titleEn: 'At the Hotel', titleAr: 'في الفندق', icons: ['🏨', '🛎️'],
    goal: 'تعلّم كيف تسجّل الدخول، تسأل عن الغرفة والخدمات، تشرح مشكلة بسيطة، وتسجّل المغادرة.',
    vocab: words('📅 reservation = حجز | ✅ check-in = تسجيل الوصول | 🚪 check-out = تسجيل المغادرة | 🛏️ single room = غرفة فردية | 🛌 double room = غرفة مزدوجة | 🛏️ extra bed = سرير إضافي | 💳 key card = بطاقة المفتاح | 📶 Wi-Fi password = كلمة سرّ الواي فاي | ❄️ air conditioning = تكييف الهواء | 🧹 housekeeping = خدمة التنظيف | 🈵 fully booked = محجوز بالكامل | 🏢 ground floor = الطابق الأرضي'),
    expressions: [
      ["I'd like to check in, please.", 'Of course. Do you have a reservation?', 'أودّ تسجيل الدخول، من فضلك.', 'بالطبع. هل لديك حجز؟'],
      ['Yes, I have a reservation.', 'What name is the reservation under?', 'نعم، لديّ حجز.', 'باسم من الحجز؟'],
      ['The reservation is under Layla Hamdan.', 'Could I see your passport, please?', 'الحجز باسم ليلى حمدان.', 'هل يمكنني رؤية جواز سفرك، من فضلك؟'],
      ['What floor is my room on?', "It's on the third floor. Here's your key card.", 'في أي طابق غرفتي؟', 'في الطابق الثالث. تفضّلي بطاقة الغرفة.'],
      ['Is breakfast included?', 'Yes. Breakfast is included.', 'هل الفطور مشمول؟', 'نعم. الفطور مشمول.'],
      ["What's the Wi-Fi password?", "It's on a card in your room.", 'ما كلمة سرّ الواي فاي؟', 'إنها على بطاقة في غرفتك.'],
      ["The air conditioning isn't working.", "I'm sorry about that. I'll send someone up.", 'مكيّف الهواء لا يعمل.', 'آسف لذلك. سأرسل شخصًا إلى غرفتك.'],
      ['What time is check-out?', "Check-out is at twelve.", 'متى موعد تسجيل المغادرة؟', 'تسجيل المغادرة في الثانية عشرة.'],
    ],
    talk: script(`
      Layla: Hello. I'd like to check in, please.
      Receptionist: Of course. Do you have a reservation?
      Layla: Yes, I have a reservation.
      Receptionist: What name is the reservation under?
      Layla: The reservation is under Layla Hamdan.
      Receptionist: Could I see your passport, please? Thank you.
      Layla: What floor is my room on?
      Receptionist: It's on the third floor. Here's your key card.
      Layla: Is breakfast included?
      Receptionist: Yes. Breakfast is from seven to ten, on the ground floor.
      Layla: Great. What's the Wi-Fi password?
      Receptionist: It's on a card in your room.
      Layla: Thanks. Oh, one more thing. The air conditioning isn't working.
      Receptionist: I'm sorry about that. I'll send someone up.
      Layla: Thank you. What time is check-out?
      Receptionist: Check-out is at twelve.
    `),
    reading: { title: 'Three Nights at the Hotel', body: [
      'Layla arrives at the hotel in the evening and goes to reception. She has a reservation for three nights, under the name Layla Hamdan. Sami asks for her passport and checks the booking: a double room for three nights.',
      'He gives her a key card. Her room is 302, on the third floor. Breakfast is included and is served from seven to ten, on the ground floor next to reception. The Wi-Fi password is on a card in her room.',
      'Later that evening, Layla calls reception. The air conditioning in her room is not working. She has tried it twice, but nothing happens. Sami says he will send someone up in about ten minutes. She also asks for an extra towel.',
      'When she checks out, the problem has been fixed and everything was great. She pays the bill by card and leaves her luggage at reception until five.',
    ] },
    yours: [
      'Check in: give your name, show your passport, ask about breakfast. - سجّل الدخول: قدّم اسمك وجوازك واسأل عن الفطور.',
      'Call reception about a problem in your room. - اتصل بالاستقبال بخصوص مشكلة في غرفتك.',
      'Write a short review of a hotel you stayed in. - اكتب تقييمًا قصيرًا لفندق أقمت فيه.',
    ],
  },

  {
    n: 18, titleEn: 'At the Bank', titleAr: 'في البنك', icons: ['🏦', '💳'],
    goal: 'تعلّم كيف تسحب المال وتودعه وتحوّله، وتطلب المساعدة عند وجود مشكلة في البطاقة.',
    vocab: words('🏧 ATM = الصرّاف الآلي | 🏦 account = حساب | 💸 withdraw = يسحب | 📥 deposit = يودع | 🔁 transfer = يحوّل | 💲 fee = رسوم | 🔢 PIN = الرقم السرّي | 📝 form = استمارة | 💰 balance = الرصيد | 📄 bank statement = كشف الحساب | ✍️ signature = توقيع | 🪪 ID = بطاقة الهوية'),
    expressions: [
      ['Good morning. Could you help me, please?', 'Of course. How can I help you?', 'صباح الخير. هل يمكنك مساعدتي، من فضلك؟', 'بالطبع. كيف يمكنني مساعدتك؟'],
      ['How much would you like to withdraw?', "I'd like to withdraw five hundred dirhams.", 'كم تريد أن تسحب؟', 'أريد سحب خمسمئة درهم.'],
      ["I'd like to deposit one thousand dirhams.", 'Sure. Could you fill in this form, please?', 'أريد إيداع ألف درهم.', 'بالتأكيد. هل يمكنك ملء هذه الاستمارة، من فضلك؟'],
      ['Where do I sign?', 'Please sign at the bottom.', 'أين أوقّع؟', 'وقّع في الأسفل، من فضلك.'],
      ["I'd also like to make a transfer.", 'Of course. How much would you like to transfer?', 'أريد أيضًا إجراء تحويل.', 'بالطبع. كم تريد أن تحوّل؟'],
      ['Is there a fee for the transfer?', "Yes, it's ten dirhams.", 'هل توجد رسوم على التحويل؟', 'نعم، عشرة دراهم.'],
      ["My card isn't working.", 'What seems to be the problem?', 'بطاقتي لا تعمل.', 'ما المشكلة؟'],
      ['Would you like a receipt?', 'Yes, please.', 'هل تريد إيصالًا؟', 'نعم، من فضلك.'],
    ],
    talk: script(`
      Clerk: Good morning. How can I help you?
      Hassan: Good morning. I'd like to withdraw five hundred dirhams, please.
      Clerk: Of course. Could I see your ID, please?
      Hassan: Here you are. I'd also like to deposit one thousand dirhams.
      Clerk: Sure. Could you fill in this form, please?
      Hassan: Where do I sign?
      Clerk: Please sign at the bottom.
      Hassan: Thanks. I'd also like to make a transfer.
      Clerk: Of course. How much would you like to transfer?
      Hassan: Two thousand dirhams. Is there a fee?
      Clerk: Yes, it's ten dirhams.
      Hassan: How long will the transfer take?
      Clerk: The money arrives today.
      Hassan: One more thing. My card isn't working.
      Clerk: Let me check. Your card is blocked, but I can order a new one.
      Hassan: Thank you. Could I have a receipt, please?
    `),
    reading: { title: 'A Problem at the Bank', body: [
      'Karim goes to the bank because the ATM outside kept his card this morning. He thinks he entered the wrong PIN three times.',
      'He explains the problem to Salma at the counter. She asks to see his ID and checks his details. The bank has his card, so he fills in a form, signs at the bottom, and gets his card back.',
      'Karim also needs some cash, so he withdraws five hundred dirhams at the counter.',
      "Then he transfers one thousand dirhams to his sister's account. The fee is ten dirhams, and the money arrives today, because her account is with the same bank. Karim checks the details, and the transfer is complete.",
      'He asks for a receipt for the cash and one for the transfer. Before he leaves, he asks how to change his PIN. He can change it at the ATM.',
    ] },
    yours: [
      'Ask to withdraw, deposit or transfer an amount of money. - اطلب سحب مبلغ أو إيداعه أو تحويله.',
      'Explain a problem with your card at the counter. - اشرح مشكلة في بطاقتك عند الشبّاك.',
      'Write the steps you follow to transfer money. - اكتب الخطوات التي تتبعها لتحويل المال.',
    ],
  },

  {
    n: 19, titleEn: 'Phone & WhatsApp English', titleAr: 'الإنجليزية في الهاتف وواتساب', icons: ['📱', '💬'],
    goal: 'تعلّم كيف تبدأ مكالمة، تتعامل مع سوء الاتصال، تغيّر موعدًا، وتستعمل عبارات يومية في المكالمات وواتساب.',
    vocab: words('📵 a bad connection = اتصال سيئ | ☎️ a missed call = مكالمة فائتة | 🔁 call you back = يعاود الاتصال بك | 💬 send a message = يرسل رسالة | ↩️ reply to a message = يردّ على رسالة | ⏰ running late = متأخّر | 🚗 on my way = في الطريق | ✋ wait for me = انتظرني | 🕖 meet at seven = نلتقي في السابعة | 📍 send your location = أرسل موقعك | 🏁 almost there = أوشكت على الوصول | 🔋 charge my phone = أشحن هاتفي'),
    expressions: [
      ['Hi, is this Sara?', 'Yes, speaking.', 'مرحبًا، هل هذه سارة؟', 'نعم، أنا سارة.'],
      ['Is now a good time to talk?', "I'm a little busy right now.", 'هل الوقت مناسب للحديث الآن؟', 'أنا مشغولة قليلًا الآن.'],
      ['Can you hear me?', 'Not very well. The connection is bad.', 'هل تسمعني؟', 'ليس جيدًا. الاتصال سيئ.'],
      ['Sorry, I missed your call.', 'No problem. I just wanted to ask you something.', 'آسف، فاتتني مكالمتك.', 'لا مشكلة. أردت فقط أن أسألك عن شيء.'],
      ['Are we still meeting at seven?', 'Could we make it eight instead?', 'هل ما زلنا سنلتقي في السابعة؟', 'هل يمكن أن نجعلها الثامنة بدلًا من ذلك؟'],
      ['What time works for you?', 'Eight works for me.', 'أي وقت يناسبك؟', 'الثامنة تناسبني.'],
      ['Where should we meet?', "Let's meet at the café near the station.", 'أين نلتقي؟', 'لنلتقِ في المقهى القريب من المحطة.'],
      ['Where are you?', "I'm outside the café.", 'أين أنت؟', 'أنا خارج المقهى.'],
    ],
    talk: script(`
      Nabil: Hi, is this Sara?
      Sara: Yes, speaking.
      Nabil: Is now a good time to talk?
      Sara: I'm a little busy right now. Can you hear me?
      Nabil: Not very well. The connection is bad.
      Sara: Let me call you back in a minute.
      Nabil: Okay, no problem.
      Sara: Hi again. Is this better?
      Nabil: Yes, much better. Are we still meeting at seven?
      Sara: Could we make it eight instead? I'm running late.
      Nabil: Eight works for me. Where should we meet?
      Sara: Let's meet at the café near the station.
      Nabil: Sure. Let me know when you leave.
      Sara: I'm on my way. Where are you?
      Nabil: I'm outside the café.
      Sara: Got it. I'm almost there. See you in a minute.
    `),
    reading: { title: 'A Change of Plan', body: [
      'Omar sees a missed call from Sara, so he calls her back. He asks if it is a good time to talk. Sara says yes — she wants to check their plans for tonight.',
      'At first the connection is bad, and Omar cannot hear her very well. He tells her he will call her back in a minute. The second time, the line is much better.',
      'They were meeting at seven, but Sara asks if they can make it eight instead. Eight works for Omar. They decide to meet at the café near the station, and Sara sends him the location.',
      'In the evening, Omar is running late — about ten minutes. He sends a message to say he is on his way, and Sara says she will wait inside.',
      'When he arrives, he cannot find her. He calls again, and she comes out to meet him.',
    ] },
    yours: [
      'Call a friend, check the plan and change the time. - اتصل بصديق، تأكّد من الموعد وغيّر الوقت.',
      'Send a voice message: you are running late. - أرسل رسالة صوتية: أنت متأخّر.',
      'Write three WhatsApp messages to plan a meeting. - اكتب ثلاث رسائل واتساب لتنظيم لقاء.',
    ],
  },
]
