import type { WordGroup } from './piirmi-vocab-extra.ts'

/**
 * What completes the units' pages to full rows: two more words with an example in the first group (eight
 * cards, four to a row), enough words for the second and third groups to reach ten (five to a row), one more
 * sentence in each of the two sentence groups (six, three to a row) and six question-and-answer cards that get
 * a page of their own. Each unit lists its additions group by group, in the same order as piirmi-vocab-extra*.ts.
 */
export interface UnitPlus {
  /** Added to the three word groups. */
  words: [WordGroup['items'], WordGroup['items'], WordGroup['items']]
  /** Added to the two sentence groups. */
  talk: [WordGroup['items'][number], WordGroup['items'][number]]
  /** Question, answer, Arabic question, Arabic answer. */
  qa: [string, string, string, string][]
}

export const PLUS: Record<number, UnitPlus> = {
  1: {
    words: [
      [['duvet cover', 'غطاء اللحاف', 'I change my duvet cover every week.'], ['rub my eyes', 'أفرك عينيّ', 'I rub my eyes and get up slowly.']],
      [['fasten my belt', 'أشدّ حزامي'], ['tuck in my shirt', 'أُدخل القميص في البنطال'], ['zip up my jacket', 'أغلق سحّاب السترة']],
      [['cereal', 'حبوب الإفطار'], ['cream cheese', 'جبن كريمي'], ['peanut butter', 'زبدة الفول السوداني']],
    ],
    talk: [['Did the alarm wake you?', 'هل أيقظك المنبّه؟'], ["Don't forget your phone.", 'لا تنسَ هاتفك.']],
    qa: [
      ['What time do you wake up?', 'I wake up at seven.', 'في أي ساعة تستيقظ؟', 'أستيقظ في السابعة.'],
      ['Do you have breakfast at home?', 'Yes, I have yoghurt and tea.', 'هل تفطر في البيت؟', 'نعم، آكل زبادي وأشرب شايًا.'],
      ['Why are you late?', 'I overslept.', 'لماذا تأخرت؟', 'نمت أكثر من اللازم.'],
      ['What do you wear to work?', 'A shirt and trousers.', 'ماذا تلبس للعمل؟', 'قميصًا وبنطالًا.'],
      ['How do you get to work?', 'I take the bus.', 'كيف تذهب إلى العمل؟', 'أركب الحافلة.'],
      ['Are you an early bird?', 'No, I like to sleep in.', 'هل تستيقظ باكرًا؟', 'لا، أحب النوم حتى وقت متأخر.'],
    ],
  },
  2: {
    words: [
      [['pomegranate juice', 'عصير الرمان', 'Pomegranate juice is sweet and fresh.'], ['ginger tea', 'شاي الزنجبيل', 'Ginger tea is good when you have a cold.']],
      [['tart', 'تارت'], ['pie', 'فطيرة'], ['shortbread', 'بسكويت الزبدة']],
      [['extra hot', 'ساخن جدًا'], ['light ice', 'ثلج قليل'], ['large size', 'حجم كبير']],
    ],
    talk: [['Is that for here or to go?', 'هنا أم للخارج؟'], ['Keep the change.', 'احتفظ بالباقي.']],
    qa: [
      ['What size would you like?', 'A regular, please.', 'أي حجم تريد؟', 'عادي من فضلك.'],
      ['Would you like sugar?', 'No, sugar-free, please.', 'هل تريد سكرًا؟', 'لا، بدون سكر من فضلك.'],
      ['Can I see the menu?', 'Of course, here you are.', 'هل يمكنني رؤية القائمة؟', 'طبعًا، تفضّل.'],
      ['Do you have oat milk?', 'Yes, we do.', 'هل عندكم حليب الشوفان؟', 'نعم، عندنا.'],
      ['How much is it?', "It's twenty dirhams.", 'بكم هذا؟', 'عشرون درهمًا.'],
      ['Would you like a refill?', 'Yes, please.', 'هل تريد إعادة تعبئة؟', 'نعم من فضلك.'],
    ],
  },
  3: {
    words: [
      [['grate', 'أبشر', 'Grate the cheese over the pasta.'], ['peel', 'أقشّر', 'Peel the potatoes first.']],
      [['nutmeg', 'جوزة الطيب'], ['cloves', 'قرنفل'], ['cardamom', 'هيل']],
      [['sieve', 'غربال'], ['kitchen scissors', 'مقصّ المطبخ'], ['skewer', 'سيخ']],
    ],
    talk: [['Stir it, please.', 'حرّكه من فضلك.'], ['Taste it and add salt.', 'ذُقه وأضف الملح.']],
    qa: [
      ['Where is the salt?', "It's in the cupboard.", 'أين الملح؟', 'إنه في الخزانة.'],
      ['Do you like spicy food?', 'A little, not too hot.', 'هل تحب الأكل الحار؟', 'قليلًا، ليس حارًا جدًا.'],
      ['How long do I cook it?', 'Ten minutes.', 'كم أطبخه؟', 'عشر دقائق.'],
      ['What are you cooking?', 'Chicken with cumin and garlic.', 'ماذا تطبخ؟', 'دجاجًا بالكمون والثوم.'],
      ['Is it ready?', 'Almost. Let it simmer.', 'هل هو جاهز؟', 'تقريبًا. اتركه يغلي بهدوء.'],
      ['Can I help?', 'Yes, please chop the onions.', 'هل أساعدك؟', 'نعم، قطّع البصل من فضلك.'],
    ],
  },
  4: {
    words: [
      [['pat dry', 'أُجفّف بالتربيت', 'Pat your face dry with a soft towel.'], ['squeeze', 'أعصر', 'Squeeze a little cream onto your hand.']],
      [['hand cream', 'كريم اليدين'], ['hair oil', 'زيت الشعر'], ['eyebrow pencil', 'قلم الحواجب'], ['cotton pad', 'قطن للوجه']],
      [['soap dispenser', 'موزّع الصابون'], ['toilet roll', 'ورق المرحاض'], ['bathroom shelf', 'رفّ الحمّام']],
    ],
    talk: [['Knock before you come in.', 'اطرق الباب قبل الدخول.'], ['Could you send a plumber?', 'هل يمكنك إرسال سبّاك؟']],
    qa: [
      ['Is the bathroom free?', 'Yes, go ahead.', 'هل الحمّام فارغ؟', 'نعم، تفضّل.'],
      ['Where is the towel?', "It's on the rail.", 'أين المنشفة؟', 'إنها على الحامل.'],
      ['Is there hot water?', 'Yes, turn the tap to the left.', 'هل يوجد ماء ساخن؟', 'نعم، أدر الصنبور إلى اليسار.'],
      ['What do you use for your face?', 'A face wash and a moisturiser.', 'ماذا تستعملين لوجهك؟', 'غسول وجه ومرطّبًا.'],
      ['How often do you take a shower?', 'Every morning.', 'كم مرة تستحم؟', 'كل صباح.'],
      ['Why is the floor wet?', 'The sink is blocked.', 'لماذا الأرض مبلّلة؟', 'المغسلة مسدودة.'],
    ],
  },
  5: {
    words: [
      [['darn', 'أرقّع', 'My grandmother can darn socks.'], ['unpick', 'أفتق', 'Unpick the stitches and start again.']],
      [['leather', 'جلد'], ['denim', 'جينز'], ['velvet', 'مخمل']],
      [['carpenter', 'نجّار'], ['painter', 'صبّاغ'], ['cobbler', 'إسكافي']],
    ],
    talk: [['Can you remove this stain?', 'هل يمكنك إزالة هذه البقعة؟'], ['Do you give a guarantee?', 'هل تعطون ضمانًا؟']],
    qa: [
      ['Where can I clean this suit?', 'At the dry cleaner’s.', 'أين أنظّف هذه البدلة؟', 'عند المصبغة.'],
      ['Is the shirt dry yet?', 'Not yet. It is still wet.', 'هل جفّ القميص؟', 'ليس بعد. ما زال مبلّلًا.'],
      ['Who can fix the tap?', 'A plumber can.', 'من يصلح الصنبور؟', 'السبّاك يستطيع.'],
      ['What is it made of?', 'It is made of wool.', 'مما صُنع؟', 'مصنوع من الصوف.'],
      ['Can you shorten these trousers?', 'Yes, they will be ready on Friday.', 'هل يمكنك تقصير هذا البنطال؟', 'نعم، سيكونان جاهزين يوم الجمعة.'],
      ['How much will it cost?', 'About a hundred dirhams.', 'كم ستكلّف؟', 'حوالي مئة درهم.'],
    ],
  },
  6: {
    words: [
      [['grilled', 'مشوي', 'I would like the fish grilled.'], ['fried', 'مقلي', 'Fried potatoes are my favourite.']],
      [['harira', 'حريرة'], ['lentil soup', 'شوربة العدس'], ['grilled fish', 'سمك مشوي']],
      [['place mat', 'مفرش صغير'], ['pepper mill', 'مطحنة الفلفل'], ['table number', 'رقم الطاولة']],
    ],
    talk: [['Could we have some water?', 'هل يمكن بعض الماء؟'], ['Could I have the bill, please?', 'هل يمكنني الحصول على الفاتورة؟']],
    qa: [
      ['Do you have a table for two?', 'Yes, this way, please.', 'هل لديكم طاولة لشخصين؟', 'نعم، من هنا من فضلك.'],
      ['What would you like to drink?', 'Water, please.', 'ماذا تريد أن تشرب؟', 'ماء من فضلك.'],
      ['How would you like the meat?', 'Well done, please.', 'كيف تريد اللحم؟', 'مطهوًّا جيدًا من فضلك.'],
      ['Is the meat halal?', 'Yes, all our meat is halal.', 'هل اللحم حلال؟', 'نعم، كل لحومنا حلال.'],
      ['Would you like a starter?', 'Yes, a lentil soup, please.', 'هل تريد مقبّلات؟', 'نعم، شوربة عدس من فضلك.'],
      ['How was everything?', 'It was delicious, thank you.', 'كيف كان كل شيء؟', 'كان لذيذًا، شكرًا.'],
    ],
  },
  7: {
    words: [
      [['a bunch of', 'حزمة من', 'I need a bunch of parsley.'], ['a carton of', 'علبة كرتون من', 'A carton of milk, please.']],
      [['dairy', 'منتجات الألبان'], ['cleaning products', 'منتجات التنظيف'], ['baby products', 'منتجات الأطفال']],
      [['trolley', 'عربة'], ['basket', 'سلّة'], ['best before', 'يُفضّل قبل']],
    ],
    talk: [['Is there a discount on this?', 'هل هناك تخفيض على هذا؟'], ['Could I have a receipt?', 'هل يمكنني الحصول على وصل؟']],
    qa: [
      ['Where can I find the milk?', 'In the dairy aisle.', 'أين أجد الحليب؟', 'في ممرّ الألبان.'],
      ['How much is this?', 'It is ten dirhams.', 'بكم هذا؟', 'عشرة دراهم.'],
      ['Do you need a bag?', 'No, thanks. I have my own.', 'هل تحتاج كيسًا؟', 'لا شكرًا، معي كيسي.'],
      ['Is this on offer?', 'Yes, two for the price of one.', 'هل هذا في عرض؟', 'نعم، اثنان بسعر واحد.'],
      ['Does this have sugar?', 'Check the label.', 'هل فيه سكر؟', 'اقرأ الملصق.'],
      ['Can I pay by card?', 'Yes, at checkout two.', 'هل يمكنني الدفع بالبطاقة؟', 'نعم، عند الصندوق الثاني.'],
    ],
  },
  8: {
    words: [
      [['bake', 'أخبز', 'We bake fresh bread every morning.'], ['spread', 'أدهن', 'Spread butter on the toast.']],
      [['baking powder', 'بيكنج باودر'], ['vanilla', 'فانيليا'], ['cocoa', 'كاكاو']],
      [['fluffy', 'هش'], ['flaky', 'مورّق'], ['chewy', 'مطاطي']],
    ],
    talk: [['Is it gluten-free?', 'هل هو خالٍ من الغلوتين؟'], ['Could I have it without sugar?', 'هل يمكن بدون سكر؟']],
    qa: [
      ['What time does the bakery open?', 'At six in the morning.', 'متى يفتح المخبز؟', 'في السادسة صباحًا.'],
      ['Is the bread still warm?', 'Yes, it just came out of the oven.', 'هل الخبز ما زال دافئًا؟', 'نعم، خرج للتو من الفرن.'],
      ['What is in this cake?', 'Flour, eggs and almonds.', 'ما في هذه الكعكة؟', 'دقيق وبيض ولوز.'],
      ['Would you like it sliced?', 'Yes, please.', 'هل تريده مقطّعًا؟', 'نعم من فضلك.'],
      ['Can I order a birthday cake?', 'Of course. For when?', 'هل يمكنني طلب كعكة عيد ميلاد؟', 'طبعًا. لأي يوم؟'],
      ['How much is a dozen?', 'Thirty dirhams.', 'بكم الدزينة؟', 'ثلاثون درهمًا.'],
    ],
  },
  9: {
    words: [
      [['woollen', 'صوفي', 'A woollen jumper keeps me warm.'], ['long-sleeved', 'طويل الأكمام', 'She wears long-sleeved tops.']],
      [['waistcoat', 'صدرية'], ['cardigan', 'كارديجان'], ['jumper', 'سترة صوفية']],
      [['shop assistant', 'بائع'], ['cash desk', 'صندوق الدفع'], ['carrier bag', 'كيس حمل']],
    ],
    talk: [['Where is the fitting room?', 'أين غرفة القياس؟'], ['Can I exchange it?', 'هل يمكنني استبداله؟']],
    qa: [
      ['What size are you?', 'I am a medium.', 'ما مقاسك؟', 'مقاسي متوسط.'],
      ['Can I try it on?', 'Yes, the fitting room is over there.', 'هل يمكنني قياسه؟', 'نعم، غرفة القياس هناك.'],
      ['Does it fit?', 'It is a bit tight.', 'هل يناسبك؟', 'إنه ضيّق قليلًا.'],
      ['What colour would you like?', 'Navy blue, please.', 'أي لون تريد؟', 'أزرق داكن من فضلك.'],
      ['How much is this jacket?', 'It is four hundred dirhams.', 'بكم هذه السترة؟', 'أربعمئة درهم.'],
      ['Would you like a bag?', 'Yes, please.', 'هل تريد كيسًا؟', 'نعم من فضلك.'],
    ],
  },
  10: {
    words: [
      [['delighted', 'مسرور', 'I am delighted to see you.'], ['annoyed', 'منزعج', 'She is annoyed because he is late.']],
      [['have lunch together', 'نتغدّى معًا'], ['go shopping', 'نتسوّق'], ['play chess', 'نلعب الشطرنج']],
      [['postpone', 'أؤجّل'], ['on time', 'في الوقت المحدّد'], ['next weekend', 'نهاية الأسبوع القادمة']],
    ],
    talk: [['It has been ages!', 'مرّ زمن طويل!'], ['Shall we meet at six?', 'هل نلتقي في السادسة؟']],
    qa: [
      ['What have you been doing?', 'Working a lot.', 'ماذا كنت تفعل؟', 'أعمل كثيرًا.'],
      ['Are you free tonight?', 'Yes, what do you have in mind?', 'هل أنت متفرّغ الليلة؟', 'نعم، ماذا تقترح؟'],
      ['Where shall we meet?', 'At the café near the park.', 'أين نلتقي؟', 'في المقهى قرب الحديقة.'],
      ['What time?', 'At seven.', 'في أي ساعة؟', 'في السابعة.'],
      ['Why were you late?', 'The traffic was terrible.', 'لماذا تأخرت؟', 'الازدحام كان فظيعًا.'],
      ['Shall we do something next week?', 'Yes, let us go for a walk.', 'هل نفعل شيئًا الأسبوع القادم؟', 'نعم، لنذهب في نزهة.'],
    ],
  },
  11: {
    words: [
      [['blow-dry', 'أجفّف بالمجفف', 'She blow-dries her hair every morning.'], ['tie back', 'أربط للخلف', 'She ties back her hair for work.']],
      [['straight', 'ناعم'], ['hairspray', 'بخاخ الشعر'], ['scalp', 'فروة الرأس']],
      [['undercut', 'حلاقة جانبية'], ['bob', 'قصّة بوب'], ['hair dryer', 'مجفف الشعر']],
    ],
    talk: [['Could you use the clippers?', 'هل يمكنك استعمال الماكينة؟'], ['Do you want some gel?', 'هل تريد جل الشعر؟']],
    qa: [
      ['How would you like your hair?', 'Short at the sides, please.', 'كيف تريد شعرك؟', 'قصيرًا من الجانبين من فضلك.'],
      ['Do you want a shave?', 'Just the neckline.', 'هل تريد حلاقة؟', 'فقط خط الرقبة.'],
      ['How much is a haircut?', 'Fifty dirhams.', 'بكم قصّة الشعر؟', 'خمسون درهمًا.'],
      ['Is it too short?', 'No, it is perfect.', 'هل هو قصير جدًا؟', 'لا، إنه ممتاز.'],
      ['Do you have an appointment?', 'Yes, at four o’clock.', 'هل عندك موعد؟', 'نعم، في الرابعة.'],
      ['Would you like some gel?', 'No, thanks.', 'هل تريد جل الشعر؟', 'لا شكرًا.'],
    ],
  },
  12: {
    words: [
      [['bleed', 'أنزف', 'My finger is bleeding.'], ['faint', 'يُغمى عليّ', 'I felt faint in the heat.']],
      [['capsules', 'كبسولات'], ['cough syrup', 'شراب السعال'], ['lozenges', 'أقراص المصّ']],
      [['side effects', 'آثار جانبية'], ['dosage', 'الجرعة'], ['allergic', 'لديه حساسية']],
    ],
    talk: [['Do you have a prescription?', 'هل معك وصفة طبية؟'], ['Are there any side effects?', 'هل هناك آثار جانبية؟']],
    qa: [
      ['What is the matter?', 'I have a headache.', 'ما المشكلة؟', 'عندي صداع.'],
      ['How long have you had it?', 'Since yesterday.', 'منذ متى؟', 'منذ أمس.'],
      ['Are you allergic to anything?', 'Yes, to penicillin.', 'هل لديك حساسية من شيء؟', 'نعم، من البنسلين.'],
      ['How often do I take it?', 'Twice a day, after meals.', 'كم مرة آخذه؟', 'مرتين في اليوم بعد الأكل.'],
      ['Do you have anything for a cough?', 'Yes, this syrup.', 'هل عندكم شيء للسعال؟', 'نعم، هذا الشراب.'],
      ['Can I buy it without a prescription?', 'Yes, you can.', 'هل أشتريه بدون وصفة؟', 'نعم، يمكنك.'],
    ],
  },
  13: {
    words: [
      [['receptionist', 'موظف الاستقبال', 'The receptionist gives me a form.'], ['paediatrician', 'طبيب أطفال', 'The paediatrician sees my daughter.']],
      [['elbow', 'مرفق'], ['spine', 'عمود فقري'], ['hip', 'ورك']],
      [['diagnosis', 'تشخيص'], ['pulse', 'نبض'], ['medical record', 'سجل طبي']],
    ],
    talk: [['Have you had this before?', 'هل أصبت بهذا من قبل؟'], ['I would like to make an appointment.', 'أريد حجز موعد.']],
    qa: [
      ['Do you have an appointment?', 'Yes, at ten thirty.', 'هل عندك موعد؟', 'نعم، في العاشرة والنصف.'],
      ['Where does it hurt?', 'Here, in my lower back.', 'أين الألم؟', 'هنا في أسفل ظهري.'],
      ['How long have you had the pain?', 'About a week.', 'منذ متى الألم؟', 'منذ أسبوع تقريبًا.'],
      ['Are you taking any medicine?', 'Only vitamins.', 'هل تتناول دواء؟', 'فيتامينات فقط.'],
      ['Do I need an X-ray?', 'Yes, we will do it now.', 'هل أحتاج أشعة؟', 'نعم، سنجريها الآن.'],
      ['When should I come back?', 'In two weeks.', 'متى أعود؟', 'بعد أسبوعين.'],
    ],
  },
  14: {
    words: [
      [['fresh', 'طازج', 'The mint is fresh today.'], ['seasonal', 'موسمي', 'Strawberries are seasonal fruit.']],
      [['beetroot', 'شمندر'], ['okra', 'باميا'], ['artichoke', 'قوق']],
      [['crowded', 'مزدحم'], ['spice seller', 'بائع التوابل'], ['donkey cart', 'عربة حمار']],
    ],
    talk: [['What is your best price?', 'ما أفضل سعر عندك؟'], ['Give me half a kilo, please.', 'أعطني نصف كيلو من فضلك.']],
    qa: [
      ['How much is a kilo?', 'Twenty dirhams.', 'بكم الكيلو؟', 'عشرون درهمًا.'],
      ['Are these sweet?', 'Yes, try one.', 'هل هذه حلوة؟', 'نعم، جرّب واحدة.'],
      ['Can you do it for less?', 'Okay, eighteen.', 'هل تنقص السعر؟', 'حسنًا، ثمانية عشر.'],
      ['How many do you want?', 'A kilo, please.', 'كم تريد؟', 'كيلو من فضلك.'],
      ['Is this local?', 'Yes, from my farm.', 'هل هذا محلّي؟', 'نعم، من مزرعتي.'],
      ['Anything else?', 'Some mint, please.', 'شيء آخر؟', 'بعض النعناع من فضلك.'],
    ],
  },
  15: {
    words: [
      [['miss', 'أفوّت', 'I missed my bus this morning.'], ['catch', 'ألحق', 'We caught the last train.']],
      [['underground', 'مترو الأنفاق'], ['lorry', 'شاحنة'], ['train station', 'محطة القطار']],
      [['delay', 'تأخير'], ['seat reservation', 'حجز مقعد'], ['platform number', 'رقم الرصيف']],
    ],
    talk: [['Could you put the meter on?', 'هل يمكنك تشغيل العدّاد؟'], ['Where do I change trains?', 'أين أغيّر القطار؟']],
    qa: [
      ['Where to?', 'To the airport, please.', 'إلى أين؟', 'إلى المطار من فضلك.'],
      ['How much is a single ticket?', 'Ten dirhams.', 'بكم تذكرة الذهاب؟', 'عشرة دراهم.'],
      ['Is this the right platform?', 'Yes, the train leaves in five minutes.', 'هل هذا هو الرصيف الصحيح؟', 'نعم، يغادر القطار بعد خمس دقائق.'],
      ['Is the bus late?', 'Yes, by ten minutes.', 'هل الحافلة متأخرة؟', 'نعم، بعشر دقائق.'],
      ['Where do I get off?', 'At the next stop.', 'أين أنزل؟', 'في المحطة القادمة.'],
      ['Do you have change?', 'Sorry, only a fifty.', 'هل معك فكّة؟', 'آسف، معي ورقة خمسين فقط.'],
    ],
  },
  16: {
    words: [
      [['go straight', 'أسير مباشرة', 'Go straight for two hundred metres.'], ['go along', 'أسير على امتداد', 'Go along this road.']],
      [['alley', 'زقاق'], ['pedestrian crossing', 'معبر المشاة'], ['street corner', 'زاوية الشارع']],
      [['cross', 'أعبر'], ['distance', 'مسافة'], ['uphill', 'صعودًا']],
    ],
    talk: [['Which way is the mosque?', 'أين اتجاه المسجد؟'], ['Turn right at the traffic lights.', 'انعطف يمينًا عند الإشارة.']],
    qa: [
      ['Where is the post office?', 'Straight ahead, then left.', 'أين مكتب البريد؟', 'مباشرة ثم يسارًا.'],
      ['Is it far?', 'No, five minutes on foot.', 'هل هو بعيد؟', 'لا، خمس دقائق مشيًا.'],
      ['Which bus goes to the centre?', 'Number twelve.', 'أي حافلة تذهب إلى الوسط؟', 'رقم اثني عشر.'],
      ['Can I walk there?', 'Yes, it is close.', 'هل أمشي إلى هناك؟', 'نعم، إنه قريب.'],
      ['Where is the nearest pharmacy?', 'Next to the bank.', 'أين أقرب صيدلية؟', 'بجانب البنك.'],
      ['Am I going the right way?', 'Yes, keep going.', 'هل أسير في الطريق الصحيح؟', 'نعم، واصل.'],
    ],
  },
  17: {
    words: [
      [['sauna', 'ساونا', 'The sauna is open until ten.'], ['luggage storage', 'حفظ الأمتعة', 'Luggage storage is free for guests.']],
      [['twin beds', 'سريران'], ['en suite', 'بحمّام خاص'], ['clean', 'نظيف']],
      [['room key', 'مفتاح الغرفة'], ['late checkout', 'مغادرة متأخرة'], ['complimentary', 'مجّاني']],
    ],
    talk: [['I have a reservation.', 'لدي حجز.'], ['What time is checkout?', 'متى موعد المغادرة؟']],
    qa: [
      ['Do you have a reservation?', 'Yes, under the name Ahmed.', 'هل لديك حجز؟', 'نعم، باسم أحمد.'],
      ['How many nights?', 'Three nights.', 'كم ليلة؟', 'ثلاث ليالٍ.'],
      ['What time is breakfast?', 'From seven to ten.', 'متى الفطور؟', 'من السابعة إلى العاشرة.'],
      ['Is the Wi-Fi free?', 'Yes, the password is on the card.', 'هل الواي فاي مجاني؟', 'نعم، كلمة المرور على البطاقة.'],
      ['Can I have a late checkout?', 'Until one o’clock.', 'هل يمكن مغادرة متأخرة؟', 'حتى الواحدة.'],
      ['Could I have an extra towel?', 'Of course, right away.', 'هل يمكنني منشفة إضافية؟', 'طبعًا، فورًا.'],
    ],
  },
  18: {
    words: [
      [['pay in', 'أدفع في الحساب', 'I pay in my salary on Friday.'], ['fill in', 'أملأ', 'Please fill in this form.']],
      [['savings', 'مدّخرات'], ['cash', 'نقد'], ['pension', 'معاش التقاعد']],
      [['bank account', 'حساب بنكي'], ['current account', 'حساب جاري'], ['teller', 'موظف الصندوق']],
    ],
    talk: [['I would like to open an account.', 'أريد فتح حساب.'], ['Could you change this note?', 'هل يمكنك صرف هذه الورقة؟']],
    qa: [
      ['How can I help you?', 'I would like to open an account.', 'كيف أساعدك؟', 'أريد فتح حساب.'],
      ['Do you have your ID?', 'Yes, here it is.', 'هل معك بطاقة الهوية؟', 'نعم، تفضّل.'],
      ['How much would you like to withdraw?', 'Two thousand dirhams.', 'كم تريد أن تسحب؟', 'ألفا درهم.'],
      ['What is the exchange rate today?', 'Ten dirhams to the dollar.', 'ما سعر الصرف اليوم؟', 'عشرة دراهم للدولار.'],
      ['Could you sign here?', 'Of course.', 'هل توقّع هنا؟', 'طبعًا.'],
      ['Is there a fee?', 'Yes, ten dirhams a month.', 'هل هناك رسوم؟', 'نعم، عشرة دراهم شهريًا.'],
    ],
  },
  19: {
    words: [
      [['call back', 'أعاود الاتصال', 'I will call you back in ten minutes.'], ['swipe', 'أمرّر', 'Swipe left to delete.']],
      [['wallpaper', 'خلفية الشاشة'], ['screen protector', 'واقي الشاشة'], ['airplane mode', 'وضع الطيران']],
      [['read receipt', 'علامة القراءة'], ['last seen', 'آخر ظهور'], ['link', 'رابط']],
    ],
    talk: [['Who is calling, please?', 'من المتّصل من فضلك؟'], ['Send me your location.', 'أرسل لي موقعك.']],
    qa: [
      ['Who is calling?', 'It is Sara.', 'من المتّصل؟', 'أنا سارة.'],
      ['Can you hear me?', 'Yes, but the line is bad.', 'هل تسمعني؟', 'نعم، لكن الخط سيّئ.'],
      ['What is your phone number?', 'It is zero six one two, three four five.', 'ما رقم هاتفك؟', 'صفر ستة واحد اثنان، ثلاثة أربعة خمسة.'],
      ['Did you get my voice message?', 'Yes, I will reply soon.', 'هل وصلتك رسالتي الصوتية؟', 'نعم، سأردّ قريبًا.'],
      ['Why did you not answer?', 'My phone was on silent.', 'لماذا لم تردّ؟', 'كان هاتفي على الصامت.'],
      ['Is your battery low?', 'Yes, I need a charger.', 'هل بطاريتك ضعيفة؟', 'نعم، أحتاج شاحنًا.'],
    ],
  },
}
