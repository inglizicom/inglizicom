import { script, words, type EverydayUnit } from './types.ts'

/** Units 8–13: bakery, clothes shop, meeting a friend, barber, pharmacy, clinic. */

export const UNITS_8_13: EverydayUnit[] = [
  {
    n: 8, titleEn: 'At the Bakery', titleAr: 'في المخبزة', icons: ['🥖', '🥐'],
    goal: 'تعلّم كيف تسأل عن أنواع الخبز والمعجّنات والكميات والأسعار، وما هو طازج اليوم.',
    vocab: words('🥖 baguette = باغيت | 🍞 whole-wheat bread = خبز القمح الكامل | 🍞 loaf = رغيف | 🥐 croissant = كرواسون | 🥐 pain au chocolat = خبز بالشوكولاتة | 🫓 msemen = مسمّن | 🫓 sesame bread = خبز بالسمسم | 🥧 pastry = معجّنات | 🍩 doughnut = دونات | 🔢 dozen = دزينة | ✂️ slice = شريحة | 🍞 sliced bread = خبز مقطّع'),
    expressions: [
      ['Good morning. What can I get you?', "Good morning. What's fresh today?", 'صباح الخير. ماذا تريد؟', 'صباح الخير. ما الطازج اليوم؟'],
      ['The baguettes are fresh and still warm.', "I'd like two baguettes, please.", 'الباغيت طازج وما زال دافئًا.', 'أريد قطعتين من الباغيت، من فضلك.'],
      ['Of course. Anything else?', 'Do you have whole-wheat bread?', 'بالطبع. هل تريد شيئًا آخر؟', 'هل لديكم خبز القمح الكامل؟'],
      ["Sorry, we're out of it today.", 'Do you have anything similar?', 'عذرًا، لقد نفد اليوم.', 'هل لديكم شيء مشابه؟'],
      ['We have this fresh loaf instead.', "That looks good. I'll take one.", 'لدينا هذا الرغيف الطازج بدلًا منه.', 'يبدو جيدًا. سآخذ واحدًا.'],
      ['Are the croissants fresh?', 'Yes, they were made this morning.', 'هل الكرواسون طازج؟', 'نعم، حُضّر هذا الصباح.'],
      ['How much is one?', "They're six dirhams each.", 'بكم الواحدة؟', 'ستة دراهم للواحدة.'],
      ['How much is it altogether?', 'That comes to seventy-five dirhams.', 'كم المجموع؟', 'المجموع خمسة وسبعون درهمًا.'],
    ],
    talk: script(`
      Baker: Good morning. What can I get you?
      Salma: Good morning. What's fresh today?
      Baker: The baguettes are fresh and still warm.
      Salma: I'd like two baguettes, please.
      Baker: Of course. Anything else?
      Salma: Do you have whole-wheat bread?
      Baker: Sorry, we're out of it today. We have this fresh loaf instead.
      Salma: That looks good. I'll take one. Are the croissants fresh?
      Baker: Yes, they were made this morning.
      Salma: How much is one?
      Baker: They're six dirhams each.
      Salma: Four, please.
      Baker: Anything else?
      Salma: No, that's all. How much is it altogether?
      Baker: That comes to thirty-five dirhams.
      Salma: Here you are. Thank you.
    `),
    reading: { title: "The Neighbourhood Bakery", body: [
      "A bakery opens very early, because people want fresh bread for breakfast. The baker works at the oven all night, and the first baguettes are warm at six o'clock.",
      "Most bakeries sell many kinds of bread: a baguette, a loaf, whole-wheat bread and sesame bread. There are also croissants, pain au chocolat, msemen and a pastry or a doughnut for the sweet tooth. Some people buy a dozen at once.",
      "A good loaf has a crisp crust and a soft inside. People buy it by the loaf or by the slice, and they eat it the same day.",
    ] },
    yours: [
      'Ask what is fresh today and order your bread. - اسأل عن الطازج اليوم واطلب خبزك.',
      'Ask the price of one item, then the total. - اسأل عن ثمن قطعة واحدة، ثم عن المجموع.',
      'Write what you usually buy at the bakery. - اكتب ما تشتريه عادةً من المخبزة.',
    ],
  },

  {
    n: 9, titleEn: 'At the Clothes Shop', titleAr: 'في متجر الملابس', icons: ['👕', '🛍️'],
    goal: 'تعلّم كيف تسأل عن المقاس واللون والسعر، تجرّب الملابس، وتطلب مقاسًا أو لونًا آخر.',
    vocab: words('👕 T-shirt = تيشيرت | 🧥 jacket = جاكيت | 👖 trousers = بنطلون | 👗 dress = فستان | 🧥 hoodie = هودي | 🧶 sweater = كنزة | 🚪 fitting room = غرفة القياس | 📏 size = المقاس | 👗 try on = أجرّب | 📏 too small = صغير جدًا | 💸 refund = استرجاع المبلغ | 🏷️ sale = تخفيضات'),
    expressions: [
      ['Hello. Can I help you?', "Yes, I'm looking for a jacket.", 'مرحبًا. هل يمكنني مساعدتك؟', 'نعم، أبحث عن سترة.'],
      ['How about this one?', 'I like it. Do you have it in my size?', 'ما رأيك في هذه؟', 'تعجبني. هل لديكم منها بمقاسي؟'],
      ['What size do you usually wear?', 'I usually wear a medium.', 'ما المقاس الذي ترتديه عادةً؟', 'أرتدي عادةً المقاس المتوسط.'],
      ['Can I try it on?', 'Of course. The fitting rooms are over there.', 'هل يمكنني تجربتها؟', 'بالطبع. غرف القياس هناك.'],
      ['How does it fit?', "It's a little too small.", 'هل مقاسها مناسب؟', 'إنها صغيرة قليلًا.'],
      ['Would you like a larger size?', 'Yes. Can I try the large?', 'هل تريد مقاسًا أكبر؟', 'نعم. هل يمكنني تجربة المقاس الكبير؟'],
      ['It looks good on you.', "Great. I'll take it.", 'تبدو جميلة عليك.', 'رائع. سآخذها.'],
      ["Can I exchange it if there's a problem?", 'Yes. Just keep the receipt.', 'هل يمكنني استبدالها إن كانت هناك مشكلة؟', 'نعم. فقط احتفظ بالإيصال.'],
    ],
    talk: script(`
      Assistant: Hello. Can I help you?
      Amine: Yes, I'm looking for a jacket.
      Assistant: How about this one?
      Amine: I like it. Do you have it in my size?
      Assistant: What size do you usually wear?
      Amine: I usually wear a medium. Can I try it on?
      Assistant: Of course. The fitting rooms are over there.
      Amine: It's a little too small.
      Assistant: Would you like a larger size?
      Amine: Yes, please. Can I try the large?
      Assistant: Of course. How does it fit?
      Amine: It fits well. I like it.
      Assistant: It looks good on you.
      Amine: Great. I'll take it. How much is it?
      Assistant: It's three hundred and fifty dirhams.
      Amine: Perfect. Can I pay by card?
    `),
    reading: { title: "Choosing Clothes", body: [
      "Buying clothes is easier when you know your size. In a shop, you can pick a T-shirt, a jacket, trousers or a dress and take them to the fitting room.",
      "Always try on the clothes before you buy them. If an item is too small or too big, ask for another size. A sweater or a hoodie that fits well is more comfortable and lasts longer.",
      "Look for a sale to save money, and keep the receipt. Most shops give a refund or let you exchange an item within a few days.",
    ] },
    yours: [
      'Ask for an item in your size and your favourite colour. - اطلب قطعة بمقاسك ولونك المفضّل.',
      "Say it doesn't fit and ask for another size. - قل إنها لا تناسبك واطلب مقاسًا آخر.",
      'Write about the clothes you are wearing today. - اكتب عن الملابس التي ترتديها اليوم.',
    ],
  },

  {
    n: 10, titleEn: 'Meeting a Friend', titleAr: 'لقاء صديق', icons: ['🤝', '☕'],
    goal: 'تعلّم كيف تبدأ محادثة ودّية، تسأل عن الأخبار والحياة اليومية، وتقترح لقاءً بطريقة طبيعية.',
    vocab: words('🤝 catch up = نتحدّث ونتبادل الأخبار | 🧑‍🤝‍🧑 hang out = نقضي وقتًا معًا | 🎉 get together = نلتقي معًا | 📲 keep in touch = لنبقَ على تواصل | 📅 plans = خطط | 😮‍💨 busy = مشغول | 🗓️ weekend = عطلة نهاية الأسبوع | 💌 invitation = دعوة | ❌ cancel = يلغي | 🔁 reschedule = يعيد تحديد الموعد | 🎁 surprise = مفاجأة | 🧓 old friend = صديق قديم'),
    expressions: [
      ["Hey! It's good to see you.", "You too! It's been a while.", 'أهلًا! سعيد برؤيتك.', 'وأنا أيضًا! مضت مدة.'],
      ['How have you been?', "I've been good, thanks. What about you?", 'كيف حالك هذه الأيام؟', 'بخير، شكرًا. وأنت؟'],
      ['What have you been up to?', "I've been busy with work.", 'ماذا كنت تفعل مؤخرًا؟', 'كنت مشغولًا بالعمل.'],
      ['Anything new with you?', 'Actually, I started a new job.', 'هل من جديد عندك؟', 'في الحقيقة، بدأت عملًا جديدًا.'],
      ['Are you free this weekend?', 'I think so. What do you have in mind?', 'هل أنت متفرّغ في عطلة نهاية الأسبوع؟', 'أظن ذلك. ماذا تقترح؟'],
      ['What time works for you?', 'How about Saturday afternoon?', 'ما الوقت المناسب لك؟', 'ما رأيك في السبت بعد الظهر؟'],
      ['Sunday works for me.', 'Great. See you on Sunday.', 'الأحد يناسبني.', 'رائع. أراك يوم الأحد.'],
      ['Take care.', "You too. I'll text you.", 'اعتنِ بنفسك.', 'وأنت أيضًا. سأراسلك.'],
    ],
    talk: script(`
      Omar: Hey, Yassir! It's good to see you.
      Yassir: You too! It's been a while.
      Omar: How have you been?
      Yassir: I've been good, thanks. What about you?
      Omar: I've been busy with work. How's your family?
      Yassir: They're doing well, thanks. Actually, I started a new job.
      Omar: Really? That's great!
      Yassir: Thanks. I'm really happy about it. Are you free this weekend?
      Omar: I think so. What do you have in mind?
      Yassir: Do you want to get a coffee? We can catch up properly.
      Omar: I'd love to. What time works for you?
      Yassir: How about Saturday afternoon?
      Omar: I'd love to, but I'm busy then. What about Sunday?
      Yassir: Sunday works for me. Great. See you on Sunday.
      Omar: Take care.
      Yassir: You too. I'll text you.
    `),
    reading: { title: "Staying in Touch", body: [
      "Friends are important, but busy lives make it hard to meet. That is why many people try to keep in touch with a short message or a call. A small message can make an old friend very happy.",
      "When friends finally get together, they catch up on news: work, family and plans for the weekend. They hang out in a café, go for a walk or have lunch together.",
      "Sometimes plans change. It is polite to cancel early and to reschedule for another day. A surprise invitation is always a good way to say, \"I'm thinking of you.\"",
    ] },
    yours: [
      'Greet a friend you have not seen for a while and ask for news. - حيِّ صديقًا لم تره منذ مدة واسأله عن أخباره.',
      'Suggest a day and a time to meet, then agree. - اقترح يومًا ووقتًا للقاء، ثم اتّفقا.',
      'Write a message to invite a friend for coffee. - اكتب رسالة تدعو فيها صديقًا لشرب القهوة.',
    ],
  },

  {
    n: 11, titleEn: 'At the Barber / Hair Salon', titleAr: 'عند الحلاق / صالون الشعر', icons: ['💈', '✂️'],
    goal: 'تعلّم كيف تشرح قصّة الشعر التي تريدها، تسأل عن الطول والتفاصيل، وتسأل عن السعر.',
    vocab: words('💈 barber = الحلّاق | 🏠 hair salon = صالون الحلاقة | 📅 appointment = موعد | ✂️ haircut = قصّة شعر | ✂️ trim = تقليم | 🧔 beard = لحية | ↔️ sides = الجانبان | 🪒 shave = حلاقة | 🔌 clippers = ماكينة الحلاقة | 💇 fringe = غُرّة | 🎨 hair colour = صبغة الشعر | 🌀 curly = مجعّد'),
    expressions: [
      ['Hello. Do you have an appointment?', "No, I don't. Is that OK?", 'مرحبًا. هل لديك موعد؟', 'لا. هل هذا مناسب؟'],
      ['How would you like it?', 'Just a little shorter, please.', 'كيف تريد قصّة شعرك؟', 'أقصر قليلًا فقط، من فضلك.'],
      ['How about the sides?', 'Shorter on the sides, please.', 'وماذا عن الجانبين؟', 'أقصر على الجانبين، من فضلك.'],
      ['Would you like me to wash your hair first?', 'Yes, please.', 'هل تريد أن أغسل شعرك أولًا؟', 'نعم، من فضلك.'],
      ['Would you like anything else?', 'Can you trim my beard too?', 'هل تريد شيئًا آخر؟', 'هل يمكنك تشذيب لحيتي أيضًا؟'],
      ['Take a look in the mirror.', 'Can you make it a little shorter here?', 'ألقِ نظرة في المرآة.', 'هل يمكنك أن تقصّره قليلًا هنا؟'],
      ['Is that better?', "Yes, that's perfect.", 'هل هذا أفضل؟', 'نعم، هذا ممتاز.'],
      ['How much is it?', "It's one hundred and twenty dirhams.", 'كم السعر؟', 'السعر مئة وعشرون درهمًا.'],
    ],
    talk: script(`
      Barber: Hello. Do you have an appointment?
      Adam: No, I don't. Is that OK?
      Barber: That's fine. The wait is about ten minutes.
      Adam: That's fine. I'll wait.
      Barber: Okay, come and sit. How would you like it?
      Adam: Just a little shorter, please.
      Barber: How about the sides?
      Adam: Shorter on the sides, please. Leave the top a little longer.
      Barber: Would you like me to wash your hair first?
      Adam: Yes, please. Can you trim my beard too?
      Barber: Of course. Take a look in the mirror.
      Adam: Can you make it a little shorter here?
      Barber: Here?
      Adam: Yes, exactly. Yes, that's perfect.
      Barber: It's one hundred and twenty dirhams.
      Adam: Thanks. I'm happy with it.
    `),
    reading: { title: "A Visit to the Barber", body: [
      "A good haircut starts with an appointment. In a busy barber shop or hair salon, it is better to book a time, especially on Fridays and before holidays.",
      "The barber asks how you want it: a trim or a short cut, shorter on the sides or longer on top. Many men also trim their beard or have a shave. The clippers make the lines clean.",
      "At the end, you look in the mirror and say if you like it. If it is not right, say so politely, and the barber will fix it. The price is usually fixed, and a small tip is welcome.",
    ] },
    yours: [
      'Describe the haircut you want: sides, back and top. - صِف القصّة التي تريدها: الجانبان والخلف والأعلى.',
      'Ask for a small change after looking in the mirror. - اطلب تعديلًا صغيرًا بعد النظر في المرآة.',
      'Write how you usually like your hair. - اكتب كيف تحبّ شعرك عادةً.',
    ],
  },

  {
    n: 12, titleEn: 'At the Pharmacy', titleAr: 'في الصيدلية', icons: ['💊', '🩺'],
    goal: 'تعلّم كيف تصف مشكلة صحية بسيطة، تسأل عن دواء، وتفهم التعليمات الأساسية بطريقة آمنة.',
    vocab: words('🤕 headache = صداع | 😷 sore throat = التهاب الحلق | 😮‍💨 cough = سعال | 🤧 cold = زكام | 🌡️ fever = حمّى | 💊 pharmacist = الصيدلي | 🥄 dose = جرعة | 🤢 stomach ache = ألم المعدة | 💊 painkiller = مسكّن للألم | 💊 antibiotic = مضادّ حيوي | ⚠️ side effect = أثر جانبي | 🧴 ointment = مرهم'),
    expressions: [
      ['How can I help you?', 'I have a sore throat.', 'كيف يمكنني مساعدتك؟', 'عندي التهاب في الحلق.'],
      ['How long have you had it?', "I've had it for three days.", 'منذ متى وأنت تشعر به؟', 'منذ ثلاثة أيام.'],
      ['Do you have any other symptoms?', 'I have a cough too, but no fever.', 'هل لديك أعراض أخرى؟', 'عندي سعال أيضًا، لكن بدون حمّى.'],
      ['Do you prefer tablets or syrup?', 'Syrup, please.', 'هل تفضّل الأقراص أم الشراب؟', 'الشراب، من فضلك.'],
      ['How often should I take it?', 'Three times a day, after meals.', 'كم مرة يجب أن أتناوله؟', 'ثلاث مرات في اليوم، بعد الأكل.'],
      ['How much should I take?', "One spoon each time. It's on the label.", 'ما الكمية التي أتناولها؟', 'ملعقة واحدة في كل مرة. مكتوب على العلبة.'],
      ["What if I don't feel better?", "If you're not better in three days, see a doctor.", 'ماذا أفعل إذا لم أتحسّن؟', 'إذا لم تتحسّن خلال ثلاثة أيام، راجع طبيبًا.'],
      ['Thank you for your help.', "You're welcome. Get well soon.", 'شكرًا على مساعدتك.', 'على الرحب والسعة. شفاك الله.'],
    ],
    talk: script(`
      Pharmacist: Good morning. How can I help you?
      Nadia: I have a sore throat.
      Pharmacist: How long have you had it?
      Nadia: I've had it for three days.
      Pharmacist: Do you have any other symptoms?
      Nadia: I have a cough too, but no fever.
      Pharmacist: Okay. We have tablets or syrup.
      Nadia: Syrup, please. How often should I take it?
      Pharmacist: Three times a day, after meals.
      Nadia: How much should I take?
      Pharmacist: One spoon each time. It's on the label.
      Nadia: What if I don't feel better?
      Pharmacist: If you're not better in three days, see a doctor.
      Nadia: Thank you for your help.
      Pharmacist: You're welcome. Get well soon.
    `),
    reading: { title: "A Trip to the Pharmacy", body: [
      "The pharmacy is the first place many people go for a small health problem, such as a headache, a sore throat or a cough. The pharmacist listens, asks a few questions and suggests a medicine.",
      "It is important to say how long you have had the problem and if you have a fever. The pharmacist then gives the right dose and explains when to take it: for example, three times a day, after meals.",
      "Read the label, and ask about side effects. A painkiller is not right for every problem, and an antibiotic needs a prescription. If you do not feel better in a few days, see a doctor.",
    ] },
    yours: [
      'Describe a small health problem and how long you have had it. - صِف مشكلة صحية بسيطة ومنذ متى تعاني منها.',
      'Ask how and when to take a medicine. - اسأل كيف ومتى تتناول دواءً.',
      'Write three questions to ask a pharmacist. - اكتب ثلاثة أسئلة تطرحها على الصيدلي.',
    ],
  },

  {
    n: 13, titleEn: 'At the Clinic', titleAr: 'في العيادة', icons: ['🏥', '🩺'],
    goal: 'تعلّم كيف تحجز موعدًا، تصف أعراضك ومنذ متى بدأت، وتجيب عن أسئلة الطبيب.',
    vocab: words('🏥 clinic = عيادة | 🩺 doctor = طبيب | 🛎️ reception = الاستقبال | 👩‍⚕️ nurse = ممرّضة | 🪑 waiting room = قاعة الانتظار | 🌡️ temperature = درجة الحرارة | 🤧 allergy = حساسية | 📝 prescription = وصفة طبية | 💓 blood pressure = ضغط الدم | 🤒 symptoms = الأعراض | 🩺 check-up = فحص عام | 🩸 blood test = تحليل الدم'),
    expressions: [
      ["I'd like to make an appointment.", 'Of course. What day works for you?', 'أودّ حجز موعد.', 'بالطبع. أي يوم يناسبك؟'],
      ['Do you have anything available today?', 'We have an appointment at four.', 'هل لديكم موعد متاح اليوم؟', 'لدينا موعد في الساعة الرابعة.'],
      ['How can I help you today?', "I'm not feeling well.", 'كيف يمكنني مساعدتك اليوم؟', 'لا أشعر أنني بخير.'],
      ['What symptoms are you having?', 'I have a cough and a headache.', 'ما الأعراض التي تشعر بها؟', 'عندي سعال وصداع.'],
      ['When did it start?', 'It started about three days ago.', 'متى بدأ؟', 'بدأ منذ حوالي ثلاثة أيام.'],
      ['Do you have a fever?', "No, I don't.", 'هل لديك حمّى؟', 'لا.'],
      ['What should I do?', 'Rest at home and drink a lot of water.', 'ماذا يجب أن أفعل؟', 'ارتح في البيت واشرب الكثير من الماء.'],
      ['Do I need a prescription?', 'Yes. Take this to the pharmacy.', 'هل أحتاج إلى وصفة طبية؟', 'نعم. خذ هذه إلى الصيدلية.'],
    ],
    talk: script(`
      Receptionist: Good morning. How can I help you?
      Hind: I'd like to make an appointment.
      Receptionist: Of course. What day works for you?
      Hind: Do you have anything available today?
      Receptionist: We have an appointment at four.
      Hind: Perfect. It's Hind Alaoui.
      Receptionist: Please take a seat in the waiting room. The doctor will see you soon.
      Doctor: Hello, Hind. How can I help you today?
      Hind: I'm not feeling well.
      Doctor: What symptoms are you having?
      Hind: I have a cough and a headache.
      Doctor: When did it start?
      Hind: It started about three days ago.
      Doctor: Do you have a fever?
      Hind: No, I don't.
      Doctor: Rest at home and drink a lot of water. Take this prescription to the pharmacy.
    `),
    reading: { title: "Seeing a Doctor", body: [
      "When you are not feeling well, the first step is to call the clinic and make an appointment. At the reception, you give your name and wait in the waiting room.",
      "The nurse checks your temperature and blood pressure. Then the doctor asks about your symptoms, when they started and if you have any allergy.",
      "After the check-up, the doctor may ask for a blood test or write a prescription. Take it to the pharmacy and follow the instructions. Rest and drinking water help more than people think.",
    ] },
    yours: [
      'Call the clinic and book an appointment for today. - اتصل بالعيادة واحجز موعدًا لليوم.',
      'Answer the doctor: your symptoms, since when, any allergies. - أجب الطبيب: أعراضك، منذ متى، وهل لديك حساسية.',
      'Write a short note about how you feel today. - اكتب ملاحظة قصيرة عن شعورك اليوم.',
    ],
  },
]
