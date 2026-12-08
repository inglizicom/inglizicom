/**
 * What the PIIRMI vocabulary book adds to each unit beyond the word cards: six "word partners" (the verbs and
 * little words that go with the unit's vocabulary, as a learner would say them) and five common mistakes that
 * Arabic and Darija speakers make with that vocabulary, each with its correction and a one-line reason in Arabic.
 * Plain data, no React: buildPiirmiWordbookPages lays them out on the unit's second and fourth pages.
 */
export interface VocabNotes {
  /** [phrase, Arabic] */
  partners: [string, string][]
  /** [wrong, right, why in Arabic] */
  mistakes: [string, string, string][]
}

export const VOCAB_NOTES: Record<number, VocabNotes> = {
  1: {
    partners: [['skip breakfast', 'أتخطّى الفطور'], ['take a quick shower', 'آخذ دوشًا سريعًا'], ['clean my teeth', 'أنظّف أسناني'], ['put on my clothes', 'أرتدي ملابسي'], ['leave for work', 'أغادر إلى العمل'], ['be late for school', 'أتأخر عن المدرسة']],
    mistakes: [
      ['I am wake up at seven.', 'I wake up at seven.', 'لا نضع am قبل الفعل الرئيسي.'],
      ['I take my breakfast.', 'I have breakfast.', 'نقول have breakfast، وبدون my.'],
      ['I make a shower.', 'I take a shower.', 'الدوش يُؤخذ: take أو have a shower.'],
      ['I open the light.', 'I turn on the light.', 'open للأبواب والنوافذ، و turn on للأضواء.'],
      ['I go to the work at eight.', 'I go to work at eight.', 'لا نضع the قبل work في هذا المعنى.'],
    ],
  },
  2: {
    partners: [['order a coffee', 'أطلب قهوة'], ['tap to pay', 'أدفع بلمس البطاقة'], ['pay in cash', 'أدفع نقدًا'], ['a cup of tea', 'فنجان شاي'], ['a slice of cake', 'قطعة كعك'], ['keep the change', 'احتفظ بالباقي']],
    mistakes: [
      ['I want a coffee.', 'Can I have a coffee, please?', 'الطلب بصيغة سؤال أكثر لباقة.'],
      ['Give me the bill.', 'Could I have the bill, please?', 'Give me مباشرة قد تبدو فظّة.'],
      ['How much it is?', 'How much is it?', 'في السؤال يأتي الفعل قبل الفاعل.'],
      ['I want it for take away.', 'To go, please.', 'نقول to go أو takeaway.'],
      ['A coffee with sugar no.', 'No sugar, please.', 'ترتيب الكلمات: no sugar.'],
    ],
  },
  3: {
    partners: [['boil water', 'أغلي الماء'], ['fry an egg', 'أقلي بيضة'], ['chop an onion', 'أقطّع بصلة'], ['add salt', 'أضيف الملح'], ['turn on the stove', 'أشغّل الموقد'], ['serve the food', 'أقدّم الطعام']],
    mistakes: [
      ['I cook the water.', 'I boil the water.', 'الماء يُغلى: boil.'],
      ['I open the stove.', 'I turn on the stove.', 'الموقد يُشغَّل: turn on.'],
      ['How much eggs do we have?', 'How many eggs do we have?', 'البيض يُعدّ، فنقول how many.'],
      ['There is not salt.', "There isn't any salt.", 'في النفي نستعمل any.'],
      ['Where are the knifes?', 'Where are the knives?', 'جمع knife هو knives.'],
    ],
  },
  4: {
    partners: [['rinse my mouth', 'أتمضمض'], ['take a bath', 'آخذ حمّامًا'], ['wash my hands', 'أغسل يديّ'], ['dry my hair', 'أجفّف شعري'], ['shave my beard', 'أحلق لحيتي'], ['flush the toilet', 'أسحب ماء المرحاض']],
    mistakes: [
      ['I wash my teeth.', 'I brush my teeth.', 'الأسنان تُنظَّف بالفرشاة: brush.'],
      ['I make a bath.', 'I take a bath.', 'نقول take a bath أو have a bath.'],
      ['My hairs are wet.', 'My hair is wet.', 'hair اسم غير معدود في الغالب.'],
      ['Give me the towel.', 'Can you pass me the towel?', 'الطلب بصيغة سؤال ألطف.'],
      ['I dry me with the towel.', 'I dry myself with the towel.', 'نستعمل myself عندما يعود الفعل على الفاعل.'],
    ],
  },
  5: {
    partners: [['do the laundry', 'أغسل الغسيل'], ['iron a shirt', 'أكوي قميصًا'], ['fold the clothes', 'أطوي الملابس'], ['hang the clothes', 'أنشر الملابس'], ['remove a stain', 'أزيل بقعة'], ['dry-clean a jacket', 'أنظّف سترة تنظيفًا جافًا']],
    mistakes: [
      ['I make the laundry.', 'I do the laundry.', 'الغسيل يُعمل بـ do.'],
      ['There is a stain in the sleeve.', 'There is a stain on the sleeve.', 'البقعة تكون on لا in.'],
      ['It is shrinked.', 'It has shrunk.', 'شكل الفعل: shrink، shrank، shrunk.'],
      ['Can you iron me this shirt?', 'Can you iron this shirt for me?', 'نقول for me بعد المفعول.'],
      ['When it is ready?', 'When will it be ready?', 'السؤال عن المستقبل يحتاج will.'],
    ],
  },
  6: {
    partners: [['book a table', 'أحجز طاولة'], ['order a starter', 'أطلب مقبّلات'], ['share a dish', 'نتشارك طبقًا'], ['ask for the bill', 'أطلب الفاتورة'], ['leave a tip', 'أترك بقشيشًا'], ['a table for two', 'طاولة لشخصين']],
    mistakes: [
      ['I want to reserve a table to eight.', "I'd like to book a table for eight o'clock.", 'الوقت مع at والمدّة مع for، والحجز book.'],
      ['We are four.', 'A table for four, please.', 'هكذا نطلب الطاولة.'],
      ['What do you have for eat?', 'What do you have to eat?', 'بعد to يأتي الفعل: to eat.'],
      ['The soup is too much salty.', 'The soup is too salty.', 'too وحدها تكفي قبل الصفة.'],
      ['Bring me the bill.', 'Could we have the bill, please?', 'الطلب بصيغة سؤال أكثر لباقة.'],
    ],
  },
  7: {
    partners: [['push a cart', 'أدفع العربة'], ['stand in the queue', 'أقف في الطابور'], ['pay at the checkout', 'أدفع عند الصندوق'], ['scan the barcode', 'أمسح الباركود'], ['check the expiry date', 'أتفقّد تاريخ الانتهاء'], ['bring a reusable bag', 'أحضر كيسًا يُعاد استعماله']],
    mistakes: [
      ['Where I can find the milk?', 'Where can I find the milk?', 'في السؤال يأتي can قبل I.'],
      ['How much costs this?', 'How much does this cost?', 'السؤال يحتاج does قبل الفاعل.'],
      ['I need some breads.', 'I need some bread.', 'bread اسم غير معدود، لا نجمعه.'],
      ['Is it in offer?', 'Is it on offer?', 'نقول on offer.'],
      ['I am in the queue since ten minutes.', "I've been in the queue for ten minutes.", 'for مع المدّة، و since مع نقطة البداية.'],
    ],
  },
  8: {
    partners: [['a loaf of bread', 'رغيف خبز'], ['bake a cake', 'أخبز كعكة'], ['a dozen croissants', 'دزينة كرواسون'], ['fresh bread', 'خبز طازج'], ['a bag of rolls', 'كيس خبز صغير'], ['warm from the oven', 'دافئ من الفرن']],
    mistakes: [
      ['Give me two breads.', "I'd like two loaves of bread.", 'bread لا يُجمع، نعدّ الأرغفة: loaves.'],
      ['A dozen of croissants.', 'A dozen croissants.', 'dozen لا يأخذ of هنا.'],
      ["It's fresh bread?", 'Is it fresh?', 'السؤال: الفعل أولًا.'],
      ['One kilo of croissant.', 'A kilo of croissants.', 'نجمع الشيء المعدود بعد of.'],
      ['I want it cutted.', 'Could you slice it, please?', 'cut شكله ثابت، والأفضل slice.'],
    ],
  },
  9: {
    partners: [['try on a jacket', 'أقيس سترة'], ['fit well', 'تناسب جيدًا'], ['on sale', 'في التخفيضات'], ['a size too big', 'مقاس أكبر مما يجب'], ['get a refund', 'أسترجع المال'], ['exchange for a bigger size', 'أبدّل بمقاس أكبر']],
    mistakes: [
      ['How much it costs?', 'How much does it cost?', 'السؤال يحتاج does.'],
      ['I want to try it.', 'Can I try it on?', 'try on خاص بقياس الملابس.'],
      ['Do you have this in bigger?', 'Do you have this in a bigger size?', 'نذكر size بعد الصفة.'],
      ['It is very big for me.', 'It is too big for me.', 'too تعني «أكثر من اللازم».'],
      ['I want to return the money.', "I'd like a refund.", 'نقول refund لاسترجاع المال.'],
    ],
  },
  10: {
    partners: [['catch up with a friend', 'ألتقي صديقًا وأتبادل الأخبار'], ['make plans', 'أضع خططًا'], ['stay in contact', 'أبقى على اتصال'], ['cancel a meeting', 'ألغي موعدًا'], ['look forward to it', 'أتطلع إليه'], ['invite someone round', 'أدعو أحدًا إلى بيتي']],
    mistakes: [
      ['I look forward to see you.', 'I look forward to seeing you.', 'بعد to هنا نضع فعلًا بصيغة ing.'],
      ["Let's us meet.", "Let's meet.", "Let's تعني let us وحدها."],
      ["I'm free in Saturday.", "I'm free on Saturday.", 'مع أيام الأسبوع نستعمل on.'],
      ['See you in the weekend.', 'See you at the weekend.', 'نقول at the weekend (وفي الأمريكية on).'],
      ["I can't to come.", "I can't come.", 'بعد can لا نضع to.'],
    ],
  },
  11: {
    partners: [['have a haircut', 'أحلق شعري'], ['trim my beard', 'أشذّب لحيتي'], ['book an appointment', 'أحجز موعدًا'], ['shave my face', 'أحلق وجهي'], ['cut it short', 'أقصّه قصيرًا'], ['a little off the sides', 'قليلًا من الجانبين']],
    mistakes: [
      ['I want to cut my hair.', "I'd like a haircut.", 'عند الحلاق نطلب haircut.'],
      ['My hairs are long.', 'My hair is long.', 'hair اسم غير معدود في الغالب.'],
      ['Make me a haircut.', 'Can I have a haircut?', 'الطلب بصيغة سؤال، مع have.'],
      ['Cut it more short.', 'Cut it shorter.', 'المقارنة بإضافة er: shorter.'],
      ['I have appointment at ten.', 'I have an appointment at ten.', 'اسم معدود يحتاج an أو a.'],
    ],
  },
  12: {
    partners: [['have a headache', 'عندي صداع'], ['take a tablet', 'آخذ قرصًا'], ['take medicine', 'آخذ دواءً'], ['a bottle of syrup', 'قنينة شراب'], ['twice a day', 'مرتين في اليوم'], ['catch a cold', 'أُصاب بزكام']],
    mistakes: [
      ['I have pain in my head.', 'I have a headache.', 'للصداع كلمة واحدة: headache.'],
      ['I am cold.', 'I have a cold.', 'am cold تعني أشعر بالبرد، و have a cold تعني زكام.'],
      ['My throat hurts me.', 'My throat hurts.', 'الفعل hurt لا يحتاج me.'],
      ['How many times I take it?', 'How often do I take it?', 'نسأل عن التكرار بـ how often.'],
      ['I am having cough.', 'I have a cough.', 'have لا يُستعمل هنا بصيغة المستمر.'],
    ],
  },
  13: {
    partners: [['make an appointment', 'أحجز موعدًا'], ['take your temperature', 'أقيس حرارتك'], ['have a blood test', 'أجري تحليل دم'], ['get a prescription', 'أحصل على وصفة'], ['feel dizzy', 'أشعر بدوار'], ['see a doctor', 'أزور طبيبًا']],
    mistakes: [
      ['I feel me bad.', 'I feel ill.', 'لا نضع me بعد feel.'],
      ['I am sick in my stomach.', 'I have a stomachache.', 'للوجع كلمة واحدة: stomachache.'],
      ['It hurts me here.', 'It hurts here.', 'hurts وحدها تكفي.'],
      ['The doctor said me to rest.', 'The doctor told me to rest.', 'مع المخاطَب نقول told لا said.'],
      ['I have allergic to penicillin.', "I'm allergic to penicillin.", 'allergic صفة، فنقول I am allergic.'],
    ],
  },
  14: {
    partners: [['weigh the tomatoes', 'أزن الطماطم'], ['a kilo of olives', 'كيلو زيتون'], ['a bunch of mint', 'حزمة نعناع'], ['out of season', 'خارج موسمه'], ['haggle over the price', 'أساوم على الثمن'], ['sell by weight', 'يُباع بالوزن']],
    mistakes: [
      ['Give me a half kilo.', 'Half a kilo, please.', 'نقول half a kilo.'],
      ['Two kilos of tomato.', 'Two kilos of tomatoes.', 'بعد of نضع الجمع.'],
      ['Make me a better price.', 'Can you give me a better price?', 'نقول give a price لا make.'],
      ['How many costs this?', 'How much is this?', 'السعر يُسأل عنه بـ how much.'],
      ['I want one kilo tomatoes.', 'I want a kilo of tomatoes.', 'بين الكمية والشيء نضع of.'],
    ],
  },
  15: {
    partners: [['catch a bus', 'أستقل حافلة'], ['get on / get off', 'أصعد / أنزل'], ['buy a return ticket', 'أشتري تذكرة ذهاب وإياب'], ['miss the train', 'تفوتني القطار'], ['book a seat', 'أحجز مقعدًا'], ['check the platform', 'أتحقّق من الرصيف']],
    mistakes: [
      ['I go by the bus.', 'I go by bus.', 'مع وسائل النقل بعد by لا نضع the.'],
      ['I lost the train.', 'I missed the train.', 'فوات القطار يقال miss.'],
      ['The train is delay.', 'The train is delayed.', 'الصفة delayed بحرف ed.'],
      ['What time leaves the train?', 'What time does the train leave?', 'السؤال يحتاج does.'],
      ['Where I must descend?', 'Where should I get off?', 'ننزل من الحافلة: get off.'],
    ],
  },
  16: {
    partners: [['turn left / right', 'انعطف يسارًا / يمينًا'], ['carry on', 'واصل السير'], ['walk along the street', 'امشِ على طول الشارع'], ['go past the bank', 'تجاوز البنك'], ['before the bridge', 'قبل الجسر'], ['by the mosque', 'بجوار المسجد']],
    mistakes: [
      ['Where is the pharmacy near?', 'Where is the nearest pharmacy?', 'نقول the nearest قبل الاسم.'],
      ['Turn at left.', 'Turn left.', 'لا نضع at مع left هنا.'],
      ['It is in front the bank.', 'It is in front of the bank.', 'in front of كاملة.'],
      ['It is next the bank.', 'It is next to the bank.', 'نقول next to.'],
      ['How can I go to the station?', 'How can I get to the station?', 'الوصول إلى مكان: get to.'],
    ],
  },
  17: {
    partners: [['book a room', 'أحجز غرفة'], ['check in', 'أسجّل الدخول'], ['check out', 'أغادر الفندق'], ['a quiet room', 'غرفة هادئة'], ['ask for an extra bed', 'أطلب سريرًا إضافيًا'], ['a room with a view', 'غرفة بإطلالة']],
    mistakes: [
      ['I have a reservation on my name.', 'I have a reservation in my name.', 'نقول in my name.'],
      ['A room for two persons.', 'A room for two people.', 'جمع person المعتاد: people.'],
      ['At what time is the breakfast?', 'What time is breakfast?', 'breakfast بدون the.'],
      ['I want to do the check-out.', "I'd like to check out."  , 'check out فعل، ونقول I would like to.'],
      ['The key card is not working me.', "My key card doesn't work.", 'لا نضع me بعد work.'],
    ],
  },
  18: {
    partners: [['open an account', 'أفتح حسابًا'], ['withdraw cash', 'أسحب نقدًا'], ['make a transfer', 'أجري تحويلًا'], ['check the balance', 'أتفقّد الرصيد'], ['exchange money', 'أصرف عملة'], ['enter your PIN', 'أدخل رمزك السري']],
    mistakes: [
      ['I want to take money.', "I'd like to withdraw some money.", 'السحب من الحساب: withdraw.'],
      ['I want to put money.', "I'd like to deposit some money.", 'الإيداع: deposit.'],
      ['I want to do a transfer.', 'I want to make a transfer.', 'التحويل يُجرى بـ make.'],
      ['What is the change of the euro?', 'What is the exchange rate for the euro?', 'سعر الصرف: exchange rate.'],
      ['I lost my card bank.', 'I lost my bank card.', 'ترتيب الكلمات: bank card.'],
    ],
  },
  19: {
    partners: [['make a call', 'أجري مكالمة'], ['leave a voicemail', 'أترك رسالة صوتية'], ['top up my credit', 'أشحن رصيدي'], ['save a number', 'أحفظ رقمًا'], ['miss a call', 'تفوتني مكالمة'], ['run late', 'أتأخر']],
    mistakes: [
      ['Wait me.', 'Wait for me.', 'wait تحتاج for قبل المفعول.'],
      ['I call you after.', "I'll call you back later.", 'نقول call back و later.'],
      ["I'm in the way.", "I'm on my way.", 'نقول on my way أي في طريقي.'],
      ['My phone is without battery.', 'My phone has no battery.', 'نقول has no battery.'],
      ['Who are you?', "Who's calling, please?", 'للمكالمات نقول who is calling.'],
    ],
  },
}
