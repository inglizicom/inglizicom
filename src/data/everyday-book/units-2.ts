import { script, words, type EverydayUnit } from './types.ts'

/** Units 8–13: bakery, clothes shop, meeting a friend, barber, pharmacy, clinic. */

export const UNITS_8_13: EverydayUnit[] = [
  {
    n: 8, titleEn: 'At the Bakery', titleAr: 'في المخبزة', icons: ['🥖', '🥐'],
    goal: 'تعلّم كيف تسأل عن أنواع الخبز والمعجّنات والكميات والأسعار، وما هو طازج اليوم.',
    vocab: words('🥖 baguette = باغيت | 🍞 whole-wheat bread = خبز القمح الكامل | 🍞 loaf = رغيف | 🥐 croissant = كرواسون | 🥧 pastry = معجّنات | 🫓 sesame bread = خبز بالسمسم | 🔢 dozen = دزينة | 🔥 oven = فرن | 👨‍🍳 baker = الخبّاز | 🥖 crust = القشرة | ✂️ slice = شريحة | 🌾 flour = دقيق'),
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
      Baker: Sorry, we're out of it today.
      Salma: Do you have anything similar?
      Baker: We have this fresh loaf instead.
      Salma: That looks good. I'll take one. Are the croissants fresh?
      Baker: Yes, they were made this morning.
      Salma: How much is one?
      Baker: They're six dirhams each.
      Salma: Four, please.
      Baker: How much is it altogether? That comes to seventy-five dirhams.
      Salma: Here you are. Thank you.
    `),
    reading: { title: 'Fresh from the Bakery', body: [
      'Rania goes to the bakery near her house most mornings. The first thing she asks is, "What\'s fresh today?"',
      'Today the baguettes are fresh and still warm, so she takes two. She also wants whole-wheat bread, but Hakim is out of it today. Instead, he shows her a fresh loaf that was made this morning. It looks good, so she takes one.',
      'The croissants are fresh too. They are six dirhams each, and Rania takes four. Then she changes her mind and asks for two more, so that is six croissants altogether.',
      'Hakim has chocolate cake and vanilla cake. He says the chocolate one is very popular, so Rania takes a small piece.',
      'Everything comes to seventy-five dirhams. She pays by card and asks for a bag.',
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
    vocab: words('👕 T-shirt = تيشيرت | 🧥 jacket = جاكيت | 👖 trousers = بنطلون | 👗 dress = فستان | 🧥 hoodie = هودي | 🪢 belt = حزام | 👔 tie = ربطة عنق | 🛌 pyjamas = بيجاما | 🚪 fitting room = غرفة القياس | 📏 size = المقاس | 💸 refund = استرجاع المبلغ | 🏷️ sale = تخفيضات'),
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
      Amine: I usually wear a medium.
      Amine: Can I try it on?
      Assistant: Of course. The fitting rooms are over there.
      Assistant: How does it fit?
      Amine: It's a little too small.
      Assistant: Would you like a larger size?
      Amine: Yes. Can I try the large?
      Assistant: Of course. It looks good on you.
      Amine: Great. I'll take it. How much is it?
      Assistant: It's three hundred and fifty dirhams.
    `),
    reading: { title: 'Karim Buys a Jacket', body: [
      'Karim needs a jacket for everyday use — something simple and comfortable. He goes to a clothes shop after work, and Hala helps him.',
      'She shows him a jacket, and Karim likes the style. He asks if they have it in black. They do, so he tries it on. The fitting rooms are next to the mirror.',
      'The medium is a little too small, so he asks for a large. Unfortunately, they do not have the large in black. They only have it in white and grey.',
      'Karim looks at the grey one. He actually likes that colour too, so he tries it on again. This time it fits him well, and Hala says it looks good on him.',
      'The normal price is three hundred and fifty dirhams, but today there is twenty percent off. Karim pays two hundred and eighty dirhams and keeps the receipt.',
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
    reading: { title: 'An Old Friend in the Street', body: [
      'Karim is walking to the shops when he sees Salma. They have not seen each other for a long time, so they stop to talk.',
      'Both of them are busy. Salma has a lot of work, and she says she has not had much free time. Karim feels the same. He is working on a new project, and it is keeping him busy.',
      "They talk about their families. Salma's sister started university this year. She loves it, but she says she has a lot of work. Karim's brother started a new job. He likes it, and he is still learning a lot.",
      "They decide to meet again and catch up properly. Saturday is not good for Karim, because he is visiting his family, but Sunday afternoon works for both of them. They agree on four o'clock.",
      'Then Salma looks at the time. Her class starts in ten minutes, so she says goodbye and goes.',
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
    vocab: words('💈 barber = الحلّاق | 🏠 hair salon = صالون الحلاقة | 📅 appointment = موعد | ✂️ haircut = قصّة شعر | ✂️ trim = تقليم | 🧔 beard = لحية | ↔️ sides = الجانبان | 🌊 wavy = مموّج | 🌀 curly = مجعّد | 🎀 ponytail = ذيل الحصان | 🪒 shave = حلاقة | 🔌 clippers = ماكينة الحلاقة'),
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
    reading: { title: 'A Haircut on a Busy Day', body: [
      'Rania does not have an appointment, but she goes to the hair salon anyway. Karim tells her there is a short wait — about ten minutes. That is fine, so she sits down and waits.',
      'When it is her turn, Karim asks what she would like today. Rania wants a haircut, but not a big change. She asks for it just a little shorter.',
      'She wants the sides a little shorter and the back short too, but she asks Karim to leave the top a little longer. Not too short, she says.',
      'First Karim washes her hair. While he is cutting, he stops and asks how the length looks. The top looks good, but Rania asks him to make the sides a little shorter.',
      'At the end, she takes a look in the mirror. It is exactly what she wanted. The haircut is one hundred and twenty dirhams, and she pays by card.',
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
    reading: { title: 'At the Pharmacy', body: [
      'Salma has a sore throat and a cough. She has had them for about three days. She does not have a fever, but the cough is worse at night, and she cannot sleep well.',
      'She goes to the pharmacy near her house and explains the problem. The pharmacist asks if she is taking any other medicine or has any allergies. She is not, and she has no allergies.',
      'The pharmacist shows her a cough medicine. There are tablets and there is syrup, and Salma prefers syrup. She takes one spoon three times a day, after meals. The instructions are on the label.',
      'The syrup can make her a little sleepy, so she should not drive after she takes it. The pharmacist also tells her to drink a lot of water and rest. If she is not better in three days, she should see a doctor.',
      'The syrup is forty-five dirhams. Salma pays by card and goes home to rest.',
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
    reading: { title: 'Nadia Sees the Doctor', body: [
      "Nadia has not been feeling well for a few days, so she calls the clinic near her house. She asks for an appointment, and the receptionist gives her one at four o'clock the same day.",
      'When she arrives, she gives her name and takes a seat in the waiting room. The wait is not long, and soon the doctor calls her in.',
      'Nadia explains her symptoms. She has a cough and a headache, and she feels very tired. The cough started about three days ago, and it is about the same now.',
      'The doctor asks if she has a fever. Nadia is not sure, but she felt hot last night, so the doctor checks her temperature. Her stomach also hurts a little on one side.',
      'The doctor asks if Nadia takes any medication or has any allergies. She does not. Her temperature is thirty-eight, so she has a fever. The doctor thinks it is the flu, gives her a prescription, and tells her to rest at home and drink a lot of water.',
    ] },
    yours: [
      'Call the clinic and book an appointment for today. - اتصل بالعيادة واحجز موعدًا لليوم.',
      'Answer the doctor: your symptoms, since when, any allergies. - أجب الطبيب: أعراضك، منذ متى، وهل لديك حساسية.',
      'Write a short note about how you feel today. - اكتب ملاحظة قصيرة عن شعورك اليوم.',
    ],
  },
]
