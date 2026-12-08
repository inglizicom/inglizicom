import { script, words, type BusinessUnit } from './types.ts'

/** Units 18–23: Part 5, the big moments (travel, small talk, company story, interview, presentation, negotiation). */

export const BUSINESS_18_23: BusinessUnit[] = [
  {
    n: 18, titleEn: 'Business Travel', titleAr: 'السفر للعمل', icons: ['✈️', '🏨'],
    goal: 'سافر للعمل: سجّل في المطار والفندق، واسأل عن الطريق، وحلّ مشكلة صغيرة.',
    vocab: words('✈️ flight = رحلة جوية | 🧳 luggage = أمتعة | 🛂 passport = جواز سفر | 🎫 boarding pass = بطاقة الصعود | 🛄 check in = يسجّل الوصول | 🏨 hotel = فندق | 🛏️ reservation = حجز | 🔑 key = مفتاح | 🚕 taxi = سيارة أجرة | 🚉 station = محطة | 🗺️ map = خريطة | 🕒 delayed = متأخرة'),
    expressions: [
      ['Can I see your passport, please?', 'Here you are.', 'هل أستطيع رؤية جواز سفرك، من فضلك؟', 'تفضّل.'],
      ['Do you have any luggage to check in?', 'Yes, one suitcase.', 'هل لديك أمتعة للتسجيل؟', 'نعم، حقيبة واحدة.'],
      ['I have a reservation under the name Alami.', 'Yes, Mr Alami. Room 304.', 'لدي حجز باسم العلمي.', 'نعم يا سيد العلمي. الغرفة 304.'],
      ['What time is breakfast?', 'From seven to ten.', 'متى الفطور؟', 'من السابعة إلى العاشرة.'],
      ['Excuse me, how do I get to the station?', 'Go straight, then turn left.', 'عفوًا، كيف أصل إلى المحطة؟', 'امش مباشرة ثم انعطف يسارًا.'],
      ['The flight is delayed.', 'How long is the delay?', 'الرحلة متأخرة.', 'كم مدة التأخير؟'],
    ],
    talk: script(`
      RECEPTIONIST: Good evening. Welcome to Hotel Atlas.
      KARIM: Good evening. I have a reservation under the name Alami.
      RECEPTIONIST: Yes, Mr Alami. A single room for three nights. Can I see your passport, please?
      KARIM: Here you are.
      RECEPTIONIST: Thank you. Your room is 304, on the third floor.
      KARIM: What time is breakfast?
      RECEPTIONIST: From seven to ten, in the restaurant.
      KARIM: Is there Wi-Fi in the room?
      RECEPTIONIST: Yes. The password is on this card.
      KARIM: Thank you. And how do I get to the conference centre tomorrow?
      RECEPTIONIST: It's ten minutes by taxi. I can call one for you.
      KARIM: That would be great. At eight, please.
      RECEPTIONIST: Of course. Here is your key. Enjoy your stay.
    `),
    reading: { title: 'A Trip to Dubai', body: [
      'Salma travels to Dubai for a trade fair. At the airport, she checks in her suitcase and shows her passport. She gets her boarding pass and goes to the gate.',
      'The flight is one hour late, so she calls the hotel to say, "I\'ll arrive late tonight." At the hotel, she gives her name, and the receptionist gives her the key.',
      'The next morning, she takes a taxi to the fair. She is tired, but happy. She has a lot of meetings, and she has her business cards ready.',
    ] },
    yours: [
      'Role-play: check in at a hotel with a reservation. - مثّل الدور: سجّل الدخول في فندق بحجز.',
      'Ask for directions to a station or a hotel. - اسأل عن الطريق إلى محطة أو فندق.',
      'Write a message to say your flight is late. - اكتب رسالة تقول فيها إن رحلتك متأخرة.',
    ],
    notice: [
      "I have a reservation. - نقول I have a reservation لحجز باسمنا.",
      "Go straight. Turn left. - للاتجاهات: go straight وturn left وturn right.",
    ],
    tf: [['Karim stays three nights.', true], ['Breakfast is from eight to ten.', false], ['The flight to Dubai is one hour late.', true]],
    questions: [['What room does Karim get?', 'Room 304, on the third floor.'], ['How does Karim go to the conference centre?', 'By taxi, in about ten minutes.'], ['Why does Salma call the hotel?', 'To say she will arrive late.']],
  },

  {
    n: 19, titleEn: 'Small Talk and Socialising', titleAr: 'الحديث الودّي والمناسبات', icons: ['☕', '🍽️'],
    goal: 'ابدأ حديثًا قصيرًا ودّيًا، ولبِّ دعوة أو ارفضها، واطلب في مطعم.',
    vocab: words('☕ small talk = حديث ودّي | 🌤️ weather = طقس | 🧳 trip = رحلة | 👨‍👩‍👧 family = عائلة | 🍽️ lunch = غداء | 🥗 menu = قائمة الطعام | 🍵 mint tea = شاي بالنعناع | 🎉 invite = يدعو | 😊 enjoy = يستمتع | 🙏 thank = يشكر | 🤝 pleasure = سرور | 🥂 event = مناسبة'),
    expressions: [
      ['How was your trip?', 'It was good, thank you. A little long.', 'كيف كانت رحلتك؟', 'كانت جيدة، شكرًا. طويلة قليلًا.'],
      ['Is this your first time in Casablanca?', 'No, I come here every year.', 'هل هذه أول مرة لك في الدار البيضاء؟', 'لا، آتي إلى هنا كل سنة.'],
      ['Would you like to have lunch with us?', 'Yes, I\'d love to. Thank you.', 'هل تحب أن تتناول الغداء معنا؟', 'نعم، يسعدني ذلك. شكرًا.'],
      ['I\'m sorry, I can\'t. I have another meeting.', 'That\'s OK. Maybe next time.', 'آسف، لا أستطيع. عندي اجتماع آخر.', 'لا بأس. ربما في المرة القادمة.'],
      ['Are you ready to order?', 'Yes. I\'ll have the chicken tagine, please.', 'هل أنت جاهز للطلب؟', 'نعم. سآخذ طاجين الدجاج، من فضلك.'],
      ['It was a pleasure to meet you.', 'The pleasure was mine. Safe journey!', 'سررت بلقائك.', 'بل سروري أنا. رحلة سعيدة!'],
    ],
    talk: script(`
      NADIA: Welcome to Marrakech, Mr Dubois. How was your flight?
      DUBOIS: It was good, thank you. A little long.
      NADIA: Is this your first time in Morocco?
      DUBOIS: No, I come every year. I love the food.
      NADIA: Then you must try our tagine at lunch. Would you like to join us?
      DUBOIS: Yes, I'd love to. Thank you.
      NADIA: The weather is lovely today, isn't it?
      DUBOIS: It is. It's cold in Paris right now.
      NADIA: Here we are. The menu, Mr Dubois.
      DUBOIS: What do you recommend?
      NADIA: The chicken tagine with lemon. And mint tea after.
      DUBOIS: Perfect. I'll have that.
      NADIA: Excellent. It's a pleasure to have you here.
    `),
    reading: { title: 'Why Small Talk Matters', body: [
      'Before a business meeting, people often talk about easy things: the trip, the weather, food, family, football. This is small talk. It is not "small" for business. It makes people feel comfortable.',
      'Ask open, friendly questions: "How was your trip?" "Is this your first time here?" Listen, smile and answer in a few words.',
      'Avoid private subjects like salary, politics and religion. And at the end, say, "It was a pleasure to meet you."',
    ] },
    yours: [
      'Start a small talk with three questions to a guest. - ابدأ حديثًا ودّيًا بثلاثة أسئلة لضيف.',
      'Invite someone to lunch, and accept or refuse an invitation. - ادعُ شخصًا للغداء ولبِّ دعوة أو ارفضها.',
      'Order a meal in English with three sentences. - اطلب وجبة بالإنجليزية في ثلاث جمل.',
    ],
    notice: [
      "Would you like to join us? - للدعوة Would you like to، وللقبول I would love to.",
      "How was your trip? - سؤال مفتوح يبدأ الحديث، وجوابه أطول من Yes أو No.",
    ],
    tf: [['Mr Dubois comes to Morocco every year.', true], ['It is hot in Paris.', false], ['Small talk makes people feel comfortable.', true]],
    questions: [['What does Mr Dubois order?', 'The chicken tagine with lemon.'], ['Name two good small-talk subjects.', 'The trip, the weather, food, family, football.'], ['Which subjects should you avoid?', 'Salary, politics and religion.']],
  },

  {
    n: 20, titleEn: 'Telling My Company\'s Story', titleAr: 'قصة شركتي', icons: ['📖', '🏢'],
    goal: 'احكِ كيف بدأت شركة وماذا تفعل اليوم بالأرقام والتواريخ.',
    vocab: words('🏢 founded = تأسست | 🗓️ in 2015 = في عام 2015 | 🚀 start = يبدأ | 📈 grow = ينمو | 👥 employees = موظفون | 🌍 customers = زبائن | 🏭 open = يفتح (فرعًا) | 🌍 export = يصدّر | 🏆 win = يفوز | 🧑‍💼 founder = مؤسس | 📊 today = اليوم | 🎯 goal = هدف'),
    expressions: [
      ['When did the company start?', 'It started in 2015.', 'متى بدأت الشركة؟', 'بدأت عام 2015.'],
      ['Who started it?', 'My father and my uncle started it.', 'من أسسها؟', 'أسسها أبي وعمي.'],
      ['How many people work there now?', 'About forty. At the start, there were only three.', 'كم شخصًا يعمل هناك الآن؟', 'نحو أربعين. في البداية كان هناك ثلاثة فقط.'],
      ['Where did you open your second shop?', 'We opened it in Rabat in 2019.', 'أين فتحتم متجركم الثاني؟', 'فتحناه في الرباط عام 2019.'],
      ['What do you sell today?', 'We sell olive oil in Morocco and in France.', 'ماذا تبيعون اليوم؟', 'نبيع زيت الزيتون في المغرب وفي فرنسا.'],
      ['What is your goal for next year?', 'We want to open a third shop.', 'ما هدفكم للسنة القادمة؟', 'نريد فتح متجر ثالث.'],
    ],
    talk: script(`
      LAYLA: Omar, tell me about your company.
      OMAR: Of course. We sell olive oil. We started in 2012.
      LAYLA: Who started it?
      OMAR: My father. He had one small shop in Meknes.
      LAYLA: How many people worked there at the start?
      OMAR: Only three. My father, my mother and me.
      LAYLA: And now?
      OMAR: Now we have forty employees and three shops.
      LAYLA: That's a big change! When did you start to export?
      OMAR: In 2018. We sent our first boxes to France.
      LAYLA: Wonderful. What is your goal for next year?
      OMAR: We want to sell in Spain and Germany too.
      LAYLA: I'm sure you can do it. Thank you for your time.
    `),
    reading: { title: 'From One Shop to Three', body: [
      'In 2012, Omar\'s father opened a small shop in Meknes. He sold olive oil from his family farm. At first, there were only three people in the shop.',
      'The oil was very good, and customers told their friends. In 2016, the family opened a second shop in Fès. In 2018, they sent their first boxes to France.',
      'Today, the company has forty employees and three shops. Omar says, "We started small. We worked hard, and we never stopped learning."',
    ] },
    yours: [
      'Tell the story of your company, or a company you know, with dates. - احكِ قصة شركتك أو شركة تعرفها بالتواريخ.',
      'Say how many people work there now and at the start. - قل كم شخصًا يعمل فيها الآن وفي البداية.',
      'Write five sentences: Started in… Opened… Today… - اكتب خمس جمل: بدأت في… فتحت… اليوم…',
    ],
    notice: [
      "The company started in 2012. - الماضي: start تصير started، وopen تصير opened.",
      "in 2012. at the start. - نقول in مع السنة، وat the start في البداية.",
    ],
    tf: [['Omar\'s father opened a shop in Meknes.', true], ['They sent boxes to Spain in 2018.', false], ['Today there are three shops.', true]],
    questions: [['What does the company sell?', 'Olive oil.'], ['How many people worked there at the start?', 'Three.'], ['What is the family\'s goal for next year?', 'To sell in Spain and Germany.']],
  },

  {
    n: 21, titleEn: 'Job Interview', titleAr: 'مقابلة العمل', icons: ['💼', '🙋'],
    goal: 'أجب عن أسئلة مقابلة بسيطة: عنك وخبرتك ومهاراتك، واسأل مُحاورك سؤالًا.',
    vocab: words('💼 interview = مقابلة | 📄 CV = سيرة ذاتية | 🧑‍💼 candidate = مرشّح | 🎓 degree = شهادة جامعية | 🧰 experience = خبرة | 💪 strength = نقطة قوة | 🎯 goal = هدف | 💰 salary = راتب | 🕘 full-time = دوام كامل | 🕐 part-time = دوام جزئي | 🤝 hire = يوظّف | 🙏 thank you for your time = شكرًا على وقتكم'),
    expressions: [
      ['Tell me about yourself.', 'I\'m Salma. I\'m an accountant with three years of experience.', 'حدّثني عن نفسك.', 'أنا سلمى. محاسبة بخبرة ثلاث سنوات.'],
      ['Why do you want this job?', 'I like your company, and I want to learn more.', 'لماذا تريد هذه الوظيفة؟', 'أحب شركتكم وأريد أن أتعلم أكثر.'],
      ['What are your strengths?', 'I\'m organised, and I work well in a team.', 'ما نقاط قوتك؟', 'أنا منظّمة وأعمل جيدًا في فريق.'],
      ['Can you work on Saturdays?', 'Yes, I can.', 'هل تستطيع العمل أيام السبت؟', 'نعم، أستطيع.'],
      ['Do you have any questions for us?', 'Yes. What does a normal day look like?', 'هل لديك أسئلة لنا؟', 'نعم. كيف يبدو يوم عادي؟'],
      ['Thank you for coming. We\'ll call you next week.', 'Thank you for your time.', 'شكرًا لحضورك. سنتصل بك الأسبوع القادم.', 'شكرًا على وقتكم.'],
    ],
    talk: script(`
      MANAGER: Good morning, Ms Benjelloun. Please sit down.
      SARA: Good morning. Thank you.
      MANAGER: Tell me about yourself.
      SARA: I'm Sara. I'm an accountant, and I have three years of experience in a small company in Rabat.
      MANAGER: Why do you want to work here?
      SARA: I like your company. It is growing, and I want to learn more.
      MANAGER: What are your strengths?
      SARA: I'm organised, and I work well in a team.
      MANAGER: Can you speak English?
      SARA: Yes, I can. I write emails and talk to clients in English.
      MANAGER: Can you start next month?
      SARA: Yes, I can. Can I ask a question?
      MANAGER: Of course.
      SARA: What does a normal day look like in your team?
      MANAGER: Good question. Let me tell you.
    `),
    reading: { title: 'Getting Ready for an Interview', body: [
      'Before an interview, prepare three things. First, learn about the company: what does it do? Second, prepare your answers to simple questions: "Tell me about yourself" and "Why do you want this job?"',
      'On the day, arrive ten minutes early. Smile, shake hands and sit up straight. Speak slowly. If you do not understand a question, say, "Could you repeat that, please?"',
      'At the end, ask one question and say, "Thank you for your time." After the interview, send a short thank-you email.',
    ] },
    yours: [
      'Say your answer to "Tell me about yourself" in four sentences. - أجب عن «حدّثني عن نفسك» بأربع جمل.',
      'Say two strengths: "I\'m… and I\'m good at…". - قل نقطتي قوة.',
      'Write one question to ask at the end of an interview. - اكتب سؤالًا تطرحه في نهاية المقابلة.',
    ],
    notice: [
      "I am organised. I can work in a team. - جمل قصيرة وواضحة عن نقاط قوتك.",
      "Yes, I can. I write emails in English. - لا نجب بـ Yes فقط بل نضيف جملة قصيرة.",
    ],
    tf: [['Sara has three years of experience.', true], ['Sara cannot speak English.', false], ['She asks a question at the end.', true]],
    questions: [['Why does Sara want to work there?', 'She likes the company, and she wants to learn more.'], ['What are Sara\'s strengths?', 'She is organised, and she works well in a team.'], ['What should you do after an interview?', 'Send a short thank-you email.']],
  },

  {
    n: 22, titleEn: 'Short Presentation', titleAr: 'عرض قصير', icons: ['🎤', '📊'],
    goal: 'قدّم نفسك أو منتجك أو شركتك في دقيقتين: افتح، وانتقل بين النقاط، وصِف أرقامًا، وأجب عن سؤال.',
    vocab: words('🎤 presentation = عرض تقديمي | 🖥️ slide = شريحة | 📊 chart = رسم بياني | 📈 increase = يزيد | 📉 decrease = ينقص | 🔢 percent = بالمئة | 🗣️ topic = موضوع | 🔜 next = التالي | 🙋 question = سؤال | 🙏 audience = الحضور | 🏁 conclusion = خاتمة | ⏱️ minute = دقيقة'),
    expressions: [
      ['Good morning, everyone. My name is Karim.', 'Welcome, Karim.', 'صباح الخير للجميع. اسمي كريم.', 'أهلاً بك يا كريم.'],
      ['Today, I\'m going to talk about our new product.', 'Great. We are ready.', 'اليوم سأتحدث عن منتجنا الجديد.', 'رائع. نحن مستعدون.'],
      ['First, I\'ll talk about the market. Then, the price.', 'OK.', 'أولًا سأتحدث عن السوق. ثم عن السعر.', 'حسنًا.'],
      ['As you can see, sales increased by twenty percent.', 'That\'s impressive.', 'كما ترون، زادت المبيعات بنسبة عشرين بالمئة.', 'هذا مؤثر.'],
      ['Now, let\'s look at the next slide.', 'Yes, please go on.', 'والآن لننتقل إلى الشريحة التالية.', 'نعم، تابع من فضلك.'],
      ['Thank you for listening. Do you have any questions?', 'Yes, I have one question.', 'شكرًا لإصغائكم. هل لديكم أسئلة؟', 'نعم، لدي سؤال.'],
    ],
    talk: script(`
      KARIM: Good morning, everyone. My name is Karim, and I work in sales.
      KARIM: Today, I'm going to talk about our results for this year. First, sales. Then, our customers.
      KARIM: Let's start with sales. As you can see on this chart, sales increased by twenty percent.
      KARIM: This is good news. In the second half of the year, they increased even more.
      KARIM: Now, let's look at our customers. We have two hundred new customers this year.
      KARIM: Most of them are small companies in Casablanca and Rabat.
      KARIM: So, to finish. Sales are up, and we have new customers. Next year, we want more.
      KARIM: Thank you for listening. Do you have any questions?
      SALMA: Yes. How many customers do you want next year?
      KARIM: Good question. Our goal is three hundred new customers.
      SALMA: Thank you.
    `),
    reading: { title: 'A Two-Minute Presentation', body: [
      'A short presentation has three parts: a beginning, a middle and an end. At the beginning, say hello, say your name and say your topic. "Today, I\'m going to talk about…"',
      'In the middle, give two or three points. Use words like "first", "then", "next". Show a chart and say what it shows: "Sales increased by twenty percent."',
      'At the end, say a short conclusion and ask, "Do you have any questions?" Practise at home. Speak slowly, look at the audience and smile.',
    ] },
    yours: [
      'Prepare a two-minute presentation about yourself or your business. - حضّر عرضًا من دقيقتين عن نفسك أو عملك.',
      'Describe a chart with "increased" and "decreased". - صِف رسمًا بيانيًا بـ increased وdecreased.',
      'Write the first three sentences of your presentation. - اكتب أول ثلاث جمل من عرضك.',
    ],
    notice: [
      "Today I am going to talk about sales. - نقول هذا لبدء العرض.",
      "Sales increased by twenty percent. - increased by تعني زادت بنسبة.",
    ],
    tf: [['Karim works in sales.', true], ['Sales decreased this year.', false], ['The goal for next year is three hundred new customers.', true]],
    questions: [['What are the two parts of Karim\'s talk?', 'Sales, and customers.'], ['How many new customers did the company get this year?', 'Two hundred.'], ['What are the three parts of a short presentation?', 'A beginning, a middle and an end.']],
  },

  {
    n: 23, titleEn: 'Negotiating Simply', titleAr: 'التفاوض البسيط', icons: ['🤝', '💵'],
    goal: 'قدّم عرضًا وعرضًا مضادًّا، وقل نعم ولا وربما بلباقة، وأكّد ما اتُّفق عليه.',
    vocab: words('🤝 deal = صفقة | 💵 offer = عرض | 🔁 counter-offer = عرض مضاد | 🏷️ discount = تخفيض | 📦 quantity = كمية | ⏱️ delivery = تسليم | 💳 payment = دفع | 📃 agree = يتفق | ❌ refuse = يرفض | 🤔 maybe = ربما | ⚖️ fair = عادل | ✅ agreed = اتفقنا'),
    expressions: [
      ['What\'s your best price?', 'For this quantity, I can offer eighteen dirhams each.', 'ما أفضل سعر لديك؟', 'لهذه الكمية أستطيع أن أعرض ثمانية عشر درهمًا.'],
      ['That\'s too high for us. Can you do seventeen?', 'I\'m sorry, I can\'t. But I can give free delivery.', 'هذا مرتفع بالنسبة لنا. هل تستطيع بسبعة عشر؟', 'آسف، لا أستطيع. لكن أستطيع التوصيل مجانًا.'],
      ['If you order more, I can give a discount.', 'How much for a hundred?', 'إذا طلبتم أكثر أعطيتكم تخفيضًا.', 'كم للمئة قطعة؟'],
      ['Let me think about it.', 'Of course. Call me tomorrow.', 'دعني أفكر في الأمر.', 'بالطبع. اتصل بي غدًا.'],
      ['That sounds fair.', 'So, do we have a deal?', 'هذا يبدو عادلًا.', 'إذن، هل اتفقنا؟'],
      ['So, to confirm: one hundred pieces, seventeen dirhams, delivery on Friday.', 'Yes, agreed. Let\'s sign.', 'للتأكيد: مئة قطعة بسبعة عشر درهمًا والتسليم الجمعة.', 'نعم، اتفقنا. لنوقّع.'],
    ],
    talk: script(`
      AMINE: Thank you for coming, Mr Benani. Let's talk about the price.
      BENANI: Thank you. What is your best price for two hundred boxes?
      AMINE: For two hundred, I can offer twenty-two dirhams each.
      BENANI: That's too high for us. Can you do twenty?
      AMINE: I'm sorry, twenty is too low. How about twenty-one?
      BENANI: Twenty-one with free delivery?
      AMINE: Free delivery, yes. But you pay half now.
      BENANI: Let me think about it. Can I call you tomorrow?
      AMINE: Of course. But the offer is only until Friday.
      BENANI: That's fair. OK, I think it's a good deal. Twenty-one dirhams, two hundred boxes.
      AMINE: To confirm: two hundred boxes, twenty-one each, free delivery, half now.
      BENANI: Yes, agreed.
      AMINE: Wonderful. I'll send the contract today.
    `),
    reading: { title: 'A Fair Deal', body: [
      'In a negotiation, both sides want a good result. The seller wants a high price. The buyer wants a low price. A fair deal is in the middle.',
      'A good negotiator is polite and stays calm. They say, "That\'s too high for us," not "That\'s crazy!" They make an offer and give a reason. They are ready to say, "Let me think about it."',
      'At the end, they repeat the deal to be sure: the quantity, the price, the delivery and the payment. Then both sides sign.',
    ] },
    yours: [
      'Role-play: you are a buyer. Ask for a lower price and give a reason. - مثّل الدور: أنت مشترٍ. اطلب سعرًا أقل وأعط سببًا.',
      'Make an offer and a counter-offer with a partner. - قدّم عرضًا وعرضًا مضادًّا مع زميل.',
      'Write the final confirmation: quantity, price, delivery, payment. - اكتب التأكيد النهائي.',
    ],
    notice: [
      "If you order more, I can give a discount. - جملة شرطية بسيطة: if ثم الشرط.",
      "That is too high for us. That sounds fair. - عبارات لبقة للتفاوض.",
    ],
    tf: [['Amine\'s first price is twenty-two dirhams.', true], ['Farid pays everything on delivery.', false], ['Amine sends the contract.', true]],
    questions: [['What is the final price?', 'Twenty-one dirhams for each box.'], ['What does Farid get for free?', 'Delivery.'], ['What do negotiators repeat at the end?', 'The quantity, the price, the delivery and the payment.']],
  },
]
