import { script, words, type EverydayUnit } from './types.ts'

/** Units 1–7: morning routine, café, kitchen, bathroom, laundry, restaurant, supermarket. */

export const UNITS_1_7: EverydayUnit[] = [
  {
    n: 1, titleEn: 'Morning Routine', titleAr: 'الروتين الصباحي', icons: ['⏰', '☕'],
    goal: 'تحدّث عن روتينك الصباحي وعاداتك اليومية.',
    vocab: words('🔕 Turn off the alarm = أُطفئ المنبّه | 🚶 Get out of bed = أنهض من السرير | 🛏️ Make my bed = أرتّب سريري | 🚪 Go to the bathroom = أذهب إلى الحمّام | 💦 Wash my face = أغسل وجهي | 💇 Comb my hair = أسرّح شعري | 🫖 Make coffee = أُعدّ القهوة | 📱 Check my phone = أتفقّد هاتفي | 👜 Grab my bag = آخذ حقيبتي | 👟 Put on my shoes = ألبس حذائي | 🏠 Leave home = أخرج من البيت | 🔐 Lock the door = أقفل الباب'),
    expressions: [
      ['What time do you usually wake up?', 'I usually wake up at seven.', 'في أي ساعة تستيقظ عادةً؟', 'أستيقظ عادةً في السابعة.'],
      ["What's the first thing you do?", 'I wash my face first.', 'ما أول شيء تفعله؟', 'أغسل وجهي أولًا.'],
      ['Do you take a shower in the morning?', 'Yes, usually. I take a quick shower.', 'هل تستحمّ في الصباح؟', 'نعم، عادةً. أستحمّ بسرعة.'],
      ['What do you do after that?', 'After that, I get dressed and comb my hair.', 'ماذا تفعل بعد ذلك؟', 'بعد ذلك، ألبس ملابسي وأسرّح شعري.'],
      ['What do you usually have for breakfast?', 'I usually have coffee and bread.', 'ماذا تتناول عادةً في الفطور؟', 'أتناول عادةً القهوة والخبز.'],
      ['What do you do before you leave?', 'I check my phone, grab my bag, and put on my shoes.', 'ماذا تفعل قبل أن تخرج؟', 'أتفقّد هاتفي، وآخذ حقيبتي، وألبس حذائي.'],
      ['What time do you leave home?', 'At about eight. What about you?', 'في أي ساعة تخرج من البيت؟', 'حوالي الثامنة. وأنت؟'],
      ['Are you ready to go?', "Yes, I'm ready. Let's go.", 'هل أنت جاهز للخروج؟', 'نعم، أنا جاهز. هيا بنا.'],
    ],
    talk: script(`
      Nour: Morning, Sami! You look wide awake today.
      Sami: I am! I usually wake up at seven.
      Nour: Seven? I'm still half asleep at seven. What's the first thing you do?
      Sami: I wash my face first. It really helps.
      Nour: Do you take a shower in the morning?
      Sami: Yes, usually. I take a quick shower.
      Nour: And what do you do after that?
      Sami: After that, I get dressed and comb my hair. Then I make coffee.
      Nour: What do you usually have for breakfast?
      Sami: I usually have coffee and bread. What about you?
      Sami: What do you do before you leave?
      Nour: I check my phone, grab my bag, and put on my shoes.
      Sami: What time do you leave home?
      Nour: At about eight. What about you?
      Sami: Same. Are you ready to go?
      Nour: Yes, I'm ready. Let's go.
    `),
    reading: { title: 'My Morning Routine', body: [
      "I usually wake up at seven o'clock. My alarm goes off at seven, and I turn it off. I don't always get out of bed right away, but I try not to stay in bed for too long.",
      'First, I go to the bathroom, wash my face, and brush my teeth. Then I take a quick shower, get dressed, and comb my hair.',
      "After that, I make coffee and have breakfast. I usually have coffee and bread. Sometimes I check my phone while I'm having breakfast, but I try to keep it short.",
      "Before I leave home, I grab my bag and put on my shoes. I usually leave at about eight o'clock. When I'm ready on time, my morning feels much easier.",
    ] },
    yours: [
      'Say what time you wake up and leave home. - قل في أي ساعة تستيقظ وتخرج من البيت.',
      'Describe your morning with First, Then, After that. - صِف صباحك بالترتيب: أولًا، ثم، بعد ذلك.',
      'Write five sentences about your own morning routine. - اكتب خمس جمل عن روتينك الصباحي.',
    ],
  },

  {
    n: 2, titleEn: 'At the Café', titleAr: 'في المقهى', icons: ['☕', '🥐'],
    goal: 'تعلّم كيف تطلب المشروبات والوجبات الخفيفة، وتسأل عن الخيارات، وتدفع بطريقة طبيعية.',
    vocab: words('📋 menu = قائمة الطعام | 🧑‍🍳 counter = الكاونتر | ☕ cappuccino = كابتشينو | 🥪 sandwich = شطيرة | 🍰 cheesecake = تشيز كيك | 🍵 mint tea = شاي بالنعناع | 🍊 fresh orange juice = عصير برتقال طازج | 🧊 iced = مثلّج | ☕ extra shot = جرعة إسبريسو إضافية | 🛍️ for here / to go = هنا / للأخذ | 💳 cash / card = نقدًا / بالبطاقة | 🧾 receipt = إيصال'),
    expressions: [
      ['Can I see the menu, please?', 'Sure. Here you are.', 'هل يمكنني رؤية قائمة الطعام، من فضلك؟', 'بالتأكيد. تفضّل.'],
      ['What do you recommend?', 'The cappuccino is very popular.', 'بماذا تنصحني؟', 'الكابتشينو مطلوب جدًا.'],
      ['Can I get a coffee, please?', 'Of course. What kind would you like?', 'هل يمكنني الحصول على قهوة، من فضلك؟', 'بالطبع. أي نوع تريد؟'],
      ['Would you like milk or sugar?', 'Just a little milk, please.', 'هل تريد الحليب أم السكر؟', 'القليل من الحليب فقط، من فضلك.'],
      ['For here or to go?', 'For here, please.', 'هنا أم للأخذ؟', 'هنا، من فضلك.'],
      ['How much is it?', "It's forty dirhams.", 'كم السعر؟', 'السعر أربعون درهمًا.'],
      ['Can I pay by card?', 'Yes, of course.', 'هل يمكنني الدفع بالبطاقة؟', 'نعم، بالطبع.'],
      ['Could I have the receipt, please?', 'Sure. Here you are.', 'هل يمكنني الحصول على الإيصال، من فضلك؟', 'بالتأكيد. تفضّل.'],
    ],
    talk: script(`
      Leila: Good morning. Can I see the menu, please?
      Waiter: Sure. Here you are.
      Leila: What do you recommend?
      Waiter: The cappuccino is very popular.
      Leila: Great. Can I get a coffee, please? A cappuccino.
      Waiter: Of course. What kind would you like?
      Leila: A medium one, hot. Just a little milk, please.
      Waiter: Sure. For here or to go?
      Leila: For here, please.
      Waiter: Anything to eat? We have cheesecake and sandwiches today.
      Leila: Just the cheesecake. How much is it?
      Waiter: It's forty dirhams for both.
      Leila: Can I pay by card?
      Waiter: Yes, of course.
      Leila: Could I have the receipt, please?
      Waiter: Sure. Here you are.
    `),
    reading: { title: "Amine's Coffee Break", body: [
      'Amine works near a café, and he takes a break there every afternoon. The café is usually busy, so he waits at the counter and looks at the menu.',
      'Today the server, Sara, asks him, "What would you like?" Amine orders a medium coffee. He likes it hot, with a little milk and no sugar.',
      'Then Sara asks, "Would you like anything to eat?" Amine is hungry, so he takes a cheese sandwich. Before he pays, he changes his mind and adds a small orange juice too.',
      'It is for here today, because he has time. The coffee and the food are sixty-two dirhams. Amine pays by card and asks for the receipt.',
      'He sits near the window with his coffee. He has twenty minutes before he goes back to work. When he is in a hurry, he takes his coffee to go instead.',
    ] },
    yours: [
      'Order your favourite drink: size, hot or iced, milk or sugar. - اطلب مشروبك المفضّل: الحجم، ساخن أو مثلّج، حليب أو سكر.',
      'Ask the price and how you can pay. - اسأل عن السعر وطريقة الدفع.',
      'Write a short dialogue between you and a server. - اكتب حوارًا قصيرًا بينك وبين النادل.',
    ],
  },

  {
    n: 3, titleEn: 'In the Kitchen', titleAr: 'في المطبخ', icons: ['🍳', '🥗'],
    goal: 'تعلّم أهم كلمات المطبخ والأفعال التي نستعملها أثناء تحضير الطعام.',
    vocab: words('🧊 check the fridge = أتفقّد الثلاجة | 🫖 boil some water = أغلي بعض الماء | 🍳 fry the eggs = أقلي البيض | 🥕 peel the vegetables = أقشّر الخضار | 🔪 cut the bread = أقطع الخبز | 🧂 add some salt = أضيف بعض الملح | ♨️ heat the milk = أسخّن الحليب | 🍽️ set the table = أجهّز الطاولة | 🍳 pan = مقلاة | 🍲 pot = قِدر | 🔪 knife = سكين | 🔥 stove = الموقد'),
    expressions: [
      ['Do we have any eggs?', 'Yes, we have some in the fridge.', 'هل لدينا بيض؟', 'نعم، لدينا بعضه في الثلاجة.'],
      ["We're out of bread.", "That's OK. We can have rice instead.", 'نفد منا الخبز.', 'لا بأس. يمكننا تناول الأرز بدلًا منه.'],
      ['Can you help me?', 'Sure. What do you need?', 'هل يمكنك مساعدتي؟', 'بالتأكيد. ماذا تحتاج؟'],
      ['Can you wash the vegetables?', "Sure. I'll do that.", 'هل يمكنك غسل الخضار؟', 'بالتأكيد. سأفعل ذلك.'],
      ['Can you taste this?', 'It needs a little more salt.', 'هل يمكنك تذوّق هذا؟', 'يحتاج إلى قليل من الملح.'],
      ['Is that enough?', "Yes, that's enough.", 'هل هذا كافٍ؟', 'نعم، هذا كافٍ.'],
      ['Can you set the table?', 'Of course. Anything else?', 'هل يمكنك تجهيز الطاولة؟', 'بالطبع. هل هناك شيء آخر؟'],
      ["The food is ready. Let's eat.", 'Great. It looks really good.', 'الطعام جاهز. لنأكل.', 'رائع. يبدو شهيًّا جدًا.'],
    ],
    talk: script(`
      Mum: Hi, Yassine. I'm making lunch. Can you help me?
      Yassine: Sure. What do you need?
      Mum: Do we have any eggs?
      Yassine: Yes, we have some in the fridge.
      Mum: Good. We're out of bread, though.
      Yassine: That's OK. We can have rice instead.
      Mum: Can you wash the vegetables? Then cut the onions.
      Yassine: Sure. I'll do that. Where's the knife?
      Mum: In the drawer, next to the stove. Careful with the pan, it's hot.
      Yassine: I know. Can you taste this?
      Mum: Mmm. It needs a little more salt.
      Yassine: Here you go. Is that enough?
      Mum: Yes, that's enough. Thanks. Can you set the table?
      Yassine: Of course. Anything else?
      Mum: No. The food is ready. Let's eat.
      Yassine: Great. It looks really good.
    `),
    reading: { title: 'Sami Cooks Lunch', body: [
      'On Friday, Sami cooks lunch for his family: chicken and rice. First he checks the fridge. He has chicken, rice and some vegetables, but there is no bread, so he will buy some later.',
      'Nour helps him. She washes the vegetables and peels them. Sami starts cooking the chicken. He adds a little oil, then a little salt.',
      'He boils some water for the rice. He needs about two cups. While the food is cooking, he mixes it well and tastes it. It is good, but it needs a little more salt.',
      'The chicken is not ready yet, so they wait five more minutes. Nour sets the table and puts some water on it.',
      'Everything smells good, and they are both hungry. When the chicken is ready, they sit down and eat together. After lunch, Sami makes some tea.',
    ] },
    yours: [
      'Ask for help in the kitchen: wash, cut, boil, set the table. - اطلب المساعدة في المطبخ: اغسل، اقطع، اغلِ، جهّز الطاولة.',
      'Explain how you make your favourite dish, step by step. - اشرح طريقة تحضير طبقك المفضّل خطوة بخطوة.',
      'Write what you have in your fridge today. - اكتب ما يوجد في ثلاجتك اليوم.',
    ],
  },

  {
    n: 4, titleEn: 'In the Bathroom', titleAr: 'في الحمّام والعناية الشخصية', icons: ['🪥', '🚿'],
    goal: 'تعلّم أدوات الحمّام والأفعال اليومية المرتبطة بالنظافة والعناية الشخصية.',
    vocab: words('🪥 toothbrush = فرشاة الأسنان | 🦷 toothpaste = معجون الأسنان | 🧼 soap = صابون | 🧺 towel = منشفة | 🧴 shampoo = شامبو | 🧴 conditioner = بلسم الشعر | 🚰 tap = الصنبور | 🚽 toilet = المرحاض | 🛁 bathtub = حوض الاستحمام | 🧴 shower gel = جل الاستحمام | 💨 hairdryer = مجفّف الشعر | 🪮 hairbrush = فرشاة الشعر'),
    expressions: [
      ["Where's my toothbrush?", "It's next to the mirror.", 'أين فرشاة أسناني؟', 'إنها بجانب المرآة.'],
      ['Do we have any toothpaste?', "Yes, there's some under the sink.", 'هل لدينا معجون أسنان؟', 'نعم، يوجد بعضه تحت المغسلة.'],
      ['Can you pass me the towel?', 'Sure. Here you are.', 'هل يمكنك أن تناولني المنشفة؟', 'بالتأكيد. تفضّل.'],
      ['Are you going to take a shower?', 'Yes, I need to wash my hair.', 'هل ستستحمّ؟', 'نعم، أحتاج إلى غسل شعري.'],
      ["Where's the shampoo?", "It's in the shower, next to the conditioner.", 'أين الشامبو؟', 'إنه في الدُّش، بجانب البلسم.'],
      ['Are you going to shave?', "Yes, but I can't find my razor.", 'هل ستحلق؟', 'نعم، لكنني لا أجد شفرة الحلاقة.'],
      ['How long will you be?', 'Give me five minutes.', 'كم ستستغرق؟', 'أمهلني خمس دقائق.'],
      ['Are you almost ready?', 'Almost. I just need to put on deodorant.', 'هل أنت شبه جاهز؟', 'تقريبًا. أحتاج فقط إلى وضع مزيل العرق.'],
    ],
    talk: script(`
      Ali: Morning! Where's my toothbrush?
      Sara: It's next to the mirror.
      Ali: Found it. Do we have any toothpaste?
      Sara: Yes, there's some under the sink. Can you pass me the towel?
      Ali: Sure. Here you are. Are you going to take a shower?
      Sara: Yes, I need to wash my hair. Where's the shampoo?
      Ali: It's in the shower, next to the conditioner.
      Sara: Thanks. Do you need the hairdryer after me?
      Ali: Yes, please. Where is it?
      Sara: In the cupboard. Are you going to shave?
      Ali: Yes, but I can't find my razor.
      Sara: It's on the shelf. How long will you be?
      Ali: Give me five minutes.
      Sara: Are you almost ready?
      Ali: Almost. I just need to put on deodorant.
    `),
    reading: { title: 'Getting Ready in the Morning', body: [
      'Lina and Omar share one bathroom, so the morning is always busy. Omar goes in first. He brushes his teeth, but there is only a little toothpaste left. There is a new tube under the sink. Then he takes a shower and washes his hair with shampoo.',
      'Lina waits outside. She is in a hurry, because she needs the bathroom before they leave. Omar says he will be about five minutes, so she takes a quick shower after him.',
      'She cannot find her comb. It is next to the mirror, where she put it that morning. Her hair is still wet, so she uses the hairdryer from the drawer.',
      'Omar shaves and looks for his razor. It is next to the mirror too. At the end, they both put on deodorant, take a quick look in the mirror, and they are ready.',
    ] },
    yours: [
      'Ask where three bathroom things are, and answer. - اسأل عن مكان ثلاثة أغراض في الحمّام، وأجب.',
      'Describe what you do in the bathroom every morning. - صِف ما تفعله في الحمّام كل صباح.',
      'Write a short list of what you need to buy for the bathroom. - اكتب لائحة قصيرة بما تحتاج شراءه للحمّام.',
    ],
  },

  {
    n: 5, titleEn: 'Laundry & Everyday Services', titleAr: 'الغسيل والخدمات اليومية', icons: ['🧺', '👔'],
    goal: 'تعلّم كيف تطلب خدمات الغسيل والتنظيف، وتسأل عن السعر وموعد الاستلام.',
    vocab: words('🧺 laundry = محل الغسيل | 🏬 dry cleaner = محل التنظيف الجاف | 🟤 stain = بقعة | ♨️ iron = يكوي | 🪝 hanger = علّاقة الملابس | 🌀 tumble dryer = مجفّف الغسيل | 👔 collar = ياقة | 🤐 zip = سحّاب | 👕 sleeve = كُمّ | 👖 pocket = جيب | 🧴 detergent = منظّف الغسيل | 👕 fold = يطوي'),
    expressions: [
      ['How can I help you?', 'Can you clean these clothes, please?', 'كيف يمكنني مساعدتك؟', 'هل يمكنكم تنظيف هذه الملابس، من فضلك؟'],
      ['What do you have?', 'This jacket and these two shirts.', 'ماذا لديك؟', 'هذه السترة وهذان القميصان.'],
      ["There's a stain here.", 'I see it. What is it?', 'هناك بقعة هنا.', 'أراها. ما هي؟'],
      ["I think it's coffee. Can you remove it?", "We'll do our best.", 'أظنها بقعة قهوة. هل يمكنكم إزالتها؟', 'سنبذل ما بوسعنا.'],
      ['How much will it cost?', "It'll be ninety dirhams altogether.", 'كم سيكلّف ذلك؟', 'المجموع تسعون درهمًا.'],
      ['When will it be ready?', "It'll be ready on Tuesday afternoon.", 'متى سيكون جاهزًا؟', 'سيكون جاهزًا يوم الثلاثاء بعد الظهر.'],
      ['Can I pick it up after five?', "Yes, we're open until seven.", 'هل يمكنني استلامه بعد الخامسة؟', 'نعم، نحن مفتوحون حتى السابعة.'],
      ['Thank you. I appreciate it.', "You're welcome. Have a nice day.", 'شكرًا، أقدّر ذلك.', 'على الرحب والسعة. يومًا سعيدًا.'],
    ],
    talk: script(`
      Clerk: Good afternoon. How can I help you?
      Karim: Hi. Can you clean these clothes, please?
      Clerk: Sure. What do you have?
      Karim: This jacket and these two shirts.
      Clerk: Okay. There's a stain here on the sleeve.
      Karim: I know. I think it's coffee. Can you remove it?
      Clerk: We'll do our best. The jacket needs dry cleaning.
      Karim: That's fine. Can you iron the shirts too?
      Clerk: Yes, of course.
      Karim: How much will it cost?
      Clerk: It'll be ninety dirhams altogether.
      Karim: When will it be ready?
      Clerk: On Tuesday afternoon.
      Karim: Can I pick it up after five?
      Clerk: Yes, we're open until seven. Here's your receipt.
      Karim: Thank you. I appreciate it.
    `),
    reading: { title: 'A Visit to the Laundry', body: [
      'On Monday morning, Hoda takes some clothes to the laundry near her house. She has one jacket and two shirts.',
      'There is a stain on the front of the jacket. She thinks it is coffee. Farid, the man at the counter, looks at it and says they will do their best.',
      'The jacket needs dry cleaning, but they can wash the shirts normally. Hoda asks him to iron the shirts too. The jacket is fifty dirhams and the two shirts are forty, so it is ninety altogether.',
      'Farid tells her the clothes will be ready on Tuesday afternoon. The laundry is open until seven, so she can pick them up after work. She does not pay now; she pays when she picks up her clothes.',
      'On Tuesday, the stain is gone and the shirts look good. Hoda pays by card and takes her clothes home.',
    ] },
    yours: [
      'Explain a stain on your clothes and ask if they can remove it. - اشرح بقعة على ملابسك واسأل إن كانوا يستطيعون إزالتها.',
      'Ask the price and when your clothes will be ready. - اسأل عن السعر وموعد جاهزية ملابسك.',
      'Write a short note to leave with your clothes at the laundry. - اكتب ملاحظة قصيرة تتركها مع ملابسك في المصبنة.',
    ],
  },

  {
    n: 6, titleEn: 'At the Restaurant', titleAr: 'في المطعم', icons: ['🍽️', '🍗'],
    goal: 'تعلّم كيف تطلب طاولة، تختار وجبتك، تتفاعل مع النادل وتطلب الفاتورة.',
    vocab: words('📅 booking = حجز | 🥗 starter = مقبّلات | 🍽️ main course = الطبق الرئيسي | 🍰 dessert = حلوى | 🥩 steak = ستيك | 🦐 seafood = مأكولات بحرية | 🍲 couscous = كسكس | 🫕 tagine = طاجين | 🧻 napkin = منديل المائدة | 🧾 bill = الفاتورة | 💰 tip = بقشيش | ⭐ dish of the day = طبق اليوم'),
    expressions: [
      ['How many people?', 'A table for two, please.', 'كم عدد الأشخاص؟', 'طاولة لشخصين، من فضلك.'],
      ['Can we see the menu, please?', 'Certainly. Here you are.', 'هل يمكننا رؤية قائمة الطعام، من فضلك؟', 'بكل تأكيد. تفضّلوا.'],
      ['What do you recommend?', 'The chicken is very popular.', 'بماذا تنصحنا؟', 'الدجاج مطلوب جدًا.'],
      ['Is this spicy?', 'Only a little.', 'هل هذا حارّ؟', 'قليلًا فقط.'],
      ['Are you ready to order?', "I'll have the chicken, please.", 'هل أنتم مستعدّون للطلب؟', 'سآخذ الدجاج، من فضلك.'],
      ['Would you like something to drink?', 'Can I have water, please?', 'هل تريد شيئًا لتشربه؟', 'هل يمكنني الحصول على ماء، من فضلك؟'],
      ['Could we have the bill, please?', 'Of course. One moment, please.', 'هل يمكننا الحصول على الفاتورة، من فضلك؟', 'بالطبع. لحظة من فضلك.'],
      ['Is the tip included?', "No, the tip isn't included.", 'هل الإكرامية مشمولة؟', 'لا، الإكرامية غير مشمولة.'],
    ],
    talk: script(`
      Waiter: Good evening! How many people?
      Rita: A table for two, please.
      Waiter: Certainly. Follow me. Here's the menu.
      Rita: Thank you. What do you recommend?
      Waiter: The chicken tagine is very popular.
      Rita: Is it spicy?
      Waiter: Only a little.
      Rita: Okay, I'll have the chicken tagine, please.
      Waiter: Would you like something to drink?
      Rita: Can I have water, please?
      Waiter: Of course. Would you like a starter or a dessert?
      Rita: No, thanks. That's enough for me.
      Rita: Excuse me, could we have the bill, please?
      Waiter: Of course. One moment, please.
      Rita: Is the tip included?
      Waiter: No, the tip isn't included.
    `),
    reading: { title: 'Dinner at a Restaurant', body: [
      'On Saturday evening, Nadia and Sami go to a restaurant near the market. They ask for a table for two, and the waiter, Karim, shows them the way.',
      'There are a lot of choices on the menu, so they ask Karim what he recommends. He says the chicken is very popular and the fish is also very good. Nadia asks if the chicken is spicy. It is only a little spicy, and it comes with rice and salad.',
      'Nadia orders the chicken and Sami orders the fish. They share one vegetable soup as a starter, and they ask for a bottle of water.',
      'When the food arrives, there is a small problem. Karim brings chicken to Sami, but Sami ordered the fish. Karim says sorry and changes it right away.',
      'After the meal, they do not want dessert. They ask for the bill and pay by card.',
    ] },
    yours: [
      'Book a table, order a starter, a main course and a drink. - احجز طاولة واطلب مقبّلات وطبقًا رئيسيًا ومشروبًا.',
      'There is a problem with your order: explain it politely. - هناك مشكلة في طلبك: اشرحها بأدب.',
      'Write about your favourite restaurant and what you order there. - اكتب عن مطعمك المفضّل وما تطلبه فيه.',
    ],
  },

  {
    n: 7, titleEn: 'At the Supermarket', titleAr: 'في السوبرماركت', icons: ['🛒', '🍎'],
    goal: 'تعلّم كيف تبحث عن المنتجات، تسأل عن الكمية والسعر، وتدفع عند الصندوق.',
    vocab: words('🛒 shopping cart = عربة التسوّق | 🧺 shopping basket = سلّة التسوّق | 🚶 aisle = الممرّ | 🗄️ shelf = الرفّ | 💳 checkout = الدفع | 🧑‍💼 cashier = أمين الصندوق | 🔖 barcode = الباركود | 📅 expiry date = تاريخ الانتهاء | 🏷️ special offer = عرض خاص | 🧊 frozen food = أطعمة مجمّدة | 🛍️ plastic bag = كيس بلاستيكي | 🧍 queue = طابور'),
    expressions: [
      ['Excuse me, where are the baskets?', "They're by the entrance, next to the carts.", 'عذرًا، أين السلال؟', 'إنها عند المدخل، بجانب العربات.'],
      ['Excuse me, where can I find the milk?', "It's in aisle four.", 'عذرًا، أين أجد الحليب؟', 'إنه في الممرّ رقم أربعة.'],
      ['Do you have this in a larger pack?', 'The larger packs are on the bottom shelf.', 'هل لديكم هذا في عبوة أكبر؟', 'العبوات الأكبر في الرفّ السفلي.'],
      ['How much is this?', "It's twenty-five dirhams.", 'بكم هذا؟', 'بخمسة وعشرين درهمًا.'],
      ['Is this on sale?', "Yes, it's twenty percent off.", 'هل عليه تخفيض؟', 'نعم، عليه تخفيض بعشرين في المئة.'],
      ['Do you have a cheaper one?', 'Yes, this one is cheaper.', 'هل لديكم واحد أرخص؟', 'نعم، هذا أرخص.'],
      ['Can I have a bag, please?', 'Would you like a small or a large one?', 'هل يمكنني الحصول على كيس، من فضلك؟', 'هل تريد كيسًا صغيرًا أم كبيرًا؟'],
      ['Can I pay by card?', 'Of course. Please tap your card here.', 'هل يمكنني الدفع بالبطاقة؟', 'بالطبع. مرّر بطاقتك هنا من فضلك.'],
    ],
    talk: script(`
      Hamza: Excuse me, where are the baskets?
      Staff: They're by the entrance, next to the carts.
      Hamza: Thanks. And where can I find the milk?
      Staff: It's in aisle four.
      Hamza: Is this on sale?
      Staff: Yes, it's twenty percent off.
      Hamza: Do you have a cheaper one?
      Staff: Yes, this one is cheaper. The larger packs are on the bottom shelf.
      Hamza: Great. How much is this?
      Staff: It's twenty-five dirhams.
      Hamza: Thanks for your help.
      Cashier: Hello. Is that everything?
      Hamza: Yes. Can I have a bag, please?
      Cashier: Would you like a small or a large one?
      Hamza: A large one. Can I pay by card?
      Cashier: Of course. Please tap your card here.
    `),
    reading: { title: "Amine's Weekly Shopping", body: [
      'Amine goes to the supermarket once a week, usually on Saturday. He takes a shopping cart and starts with the milk.',
      'The milk is in aisle four, on the left. The eggs are in the same aisle, on the shelf next to the milk. He needs rice too, but rice is in aisle six, near the bottled water.',
      'There is a five-kilo pack of rice on the bottom shelf. That is too much for Amine, so he takes the smaller one.',
      'The bakery section is at the back of the store, and the fruit and vegetables are straight ahead. Tomatoes are fifteen dirhams a kilo today, and he takes one kilo. The chicken is on sale with a twenty percent discount, so he takes that too.',
      'At the checkout, Youssef tells him the total is two hundred and forty-seven dirhams. Amine pays by card and asks for the receipt.',
    ] },
    yours: [
      'Ask where three products are in the supermarket. - اسأل عن مكان ثلاثة منتجات في السوبرماركت.',
      'Ask for a cheaper product or a larger pack. - اطلب منتجًا أرخص أو عبوة أكبر.',
      'Write your shopping list for this week in English. - اكتب لائحة مشترياتك لهذا الأسبوع بالإنجليزية.',
    ],
  },
]
