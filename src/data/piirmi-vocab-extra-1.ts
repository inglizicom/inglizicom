import type { ExtraVocab } from './piirmi-vocab-extra.ts'

/** Units 1–7: words and sentences that are not in the Student's Book (see piirmi-vocab-extra.ts). */
export const EXTRA_1: Record<number, ExtraVocab> = {
  1: {
    words: [
      { en: 'Waking up', ar: 'الاستيقاظ', items: [
        ['oversleep', 'أنام أكثر من اللازم', 'I overslept and missed the bus.'], ['snooze button', 'زر الغفوة', 'I hit the snooze button twice.'],
        ['sleep in', 'أنام حتى وقت متأخر', 'On Sundays I sleep in.'], ['yawn', 'أتثاءب', 'I yawn all morning without coffee.'],
        ['wide awake', 'مستيقظ تمامًا', 'After a cold shower I am wide awake.'], ['early bird', 'شخص يستيقظ باكرًا', 'My sister is an early bird.'],
      ] },
      { en: 'Getting ready', ar: 'التجهّز', items: [
        ['pick an outfit', 'أختار ملابسي'], ['button up', 'أزرّر'], ['tie my laces', 'أربط حذائي'], ['put on perfume', 'أضع عطرًا'],
        ['tidy the room', 'أرتّب الغرفة'], ['take my keys', 'آخذ مفاتيحي'], ['check the weather', 'أتفقّد الطقس'],
      ] },
      { en: 'Breakfast', ar: 'الفطور', items: [
        ['yoghurt', 'زبادي'], ['boiled egg', 'بيضة مسلوقة'], ['porridge', 'عصيدة الشوفان'], ['marmalade', 'مربّى البرتقال'],
        ['crumbs', 'فتات'], ['a glass of milk', 'كأس حليب'], ['fruit salad', 'سلطة فواكه'],
      ] },
    ],
    talk: [
      { en: 'At home', ar: 'في البيت', items: [
        ['Did you sleep well?', 'هل نمت جيدًا؟'], ['I slept like a log.', 'نمت نومًا عميقًا.'], ['Time to get up!', 'حان وقت الاستيقاظ!'],
        ['Five more minutes, please.', 'خمس دقائق أخرى من فضلك.'], ['Where did I put my keys?', 'أين وضعت مفاتيحي؟'],
      ] },
      { en: 'In a hurry', ar: 'على عجل', items: [
        ["I'm going to be late.", 'سأتأخر.'], ["Hurry up, we're late!", 'أسرع، لقد تأخرنا!'], ["I'll skip breakfast today.", 'سأتخطى الفطور اليوم.'],
        ['Have you seen my wallet?', 'هل رأيت محفظتي؟'], ["I'll grab something on the way.", 'سآخذ شيئًا في الطريق.'],
      ] },
    ],
  },
  2: {
    words: [
      { en: 'Drinks', ar: 'المشروبات', items: [
        ['flat white', 'قهوة بالحليب المخفوق', 'I will have a flat white, please.'], ['macchiato', 'ماكياتو', 'A macchiato is a small, strong coffee.'],
        ['cold brew', 'قهوة باردة منقوعة', 'A cold brew is smooth and strong.'], ['mineral water', 'ماء معدني', 'Mineral water, with ice, please.'],
        ['still water', 'ماء عادي', 'A bottle of still water, please.'], ['iced tea', 'شاي مثلّج', 'Iced tea is perfect in summer.'],
      ] },
      { en: 'Food', ar: 'الأكل', items: [
        ['scone', 'سكون'], ['brownie', 'براوني'], ['waffle', 'وافل'], ['pancakes', 'فطائر الپانكيك'],
        ['cookie', 'بسكويت'], ['carrot cake', 'كعكة الجزر'], ['toasted sandwich', 'شطيرة محمّصة'],
      ] },
      { en: 'Ordering', ar: 'الطلب', items: [
        ['regular size', 'حجم عادي'], ['no ice', 'بدون ثلج'], ['with oat milk', 'بحليب الشوفان'], ['on the side', 'على الجانب'],
        ['a refill', 'إعادة تعبئة'], ['the usual', 'المعتاد'], ['sugar-free', 'بدون سكر'],
      ] },
    ],
    talk: [
      { en: 'Ordering', ar: 'الطلب', items: [
        ['What can I get you?', 'ماذا أقدّم لك؟'], ['Anything else?', 'شيء آخر؟'], ['Would you like it hot or iced?', 'ساخنًا أم مثلّجًا؟'],
        ["I'll have the same.", 'سآخذ الشيء نفسه.'], ['Can I have it with oat milk?', 'هل يمكن بحليب الشوفان؟'],
      ] },
      { en: 'Problems and paying', ar: 'مشاكل وأداء', items: [
        ["This isn't what I ordered.", 'هذا ليس ما طلبته.'], ['Could you warm it up, please?', 'هل يمكنك تسخينه من فضلك؟'], ['The card machine is down.', 'جهاز البطاقة معطّل.'],
        ['Is the Wi-Fi free?', 'هل الواي فاي مجاني؟'], ['Could we have separate bills?', 'هل يمكن فواتير منفصلة؟'],
      ] },
    ],
  },
  3: {
    words: [
      { en: 'Cooking verbs', ar: 'أفعال الطبخ', items: [
        ['chop', 'أقطّع قطعًا صغيرة', 'Chop the onions finely.'], ['dice', 'أقطّع مكعبات', 'Dice the potatoes and the carrots.'],
        ['mix', 'أخلط', 'Mix the flour and the eggs.'], ['pour', 'أصبّ', 'Pour the soup into a bowl.'],
        ['simmer', 'أتركه يغلي بهدوء', 'Let the sauce simmer for ten minutes.'], ['roast', 'أشوي في الفرن', 'We roast the chicken for an hour.'],
      ] },
      { en: 'Spices and flavours', ar: 'التوابل والنكهات', items: [
        ['pepper', 'فلفل أسود'], ['cumin', 'كمون'], ['paprika', 'فلفل أحمر حلو'], ['turmeric', 'كركم'],
        ['garlic', 'ثوم'], ['ginger', 'زنجبيل'], ['saffron', 'زعفران'],
      ] },
      { en: 'Kitchen things', ar: 'أغراض المطبخ', items: [
        ['microwave', 'ميكروويف'], ['blender', 'خلّاط'], ['dishwasher', 'غسّالة الصحون'], ['cupboard', 'خزانة'],
        ['drawer', 'درج'], ['tablespoon', 'ملعقة كبيرة'], ['oven glove', 'قفاز الفرن'],
      ] },
    ],
    talk: [
      { en: 'Cooking together', ar: 'نطبخ معًا', items: [
        ['Can you pass me the salt?', 'هل تناولني الملح؟'], ['Is it ready yet?', 'هل هو جاهز بعد؟'], ['It smells delicious.', 'رائحته لذيذة.'],
        ["Be careful, it's hot!", 'احذر، إنه ساخن!'], ['Let me taste it.', 'دعني أذوقه.'],
      ] },
      { en: 'Recipe steps', ar: 'خطوات الوصفة', items: [
        ['First, chop the onions.', 'أولًا قطّع البصل.'], ['Then add a little oil.', 'ثم أضف قليلًا من الزيت.'], ['Cook for ten minutes.', 'اطبخ عشر دقائق.'],
        ['Leave it to cool.', 'اتركه يبرد.'], ['Serve it hot.', 'قدّمه ساخنًا.'],
      ] },
    ],
  },
  4: {
    words: [
      { en: 'Washing verbs', ar: 'أفعال النظافة', items: [
        ['rinse', 'أشطف', 'Rinse your hair well.'], ['lather', 'أُرغي', 'Lather the soap between your hands.'],
        ['scrub', 'أفرك', 'Scrub your hands for twenty seconds.'], ['moisturise', 'أرطّب', 'I moisturise my face every morning.'],
        ['dry off', 'أجفّف جسمي', 'Dry off before you leave the bathroom.'], ['wipe', 'أمسح', 'Wipe the mirror with a cloth.'],
      ] },
      { en: 'Skin and body care', ar: 'العناية بالبشرة والجسم', items: [
        ['face wash', 'غسول الوجه'], ['moisturiser', 'مرطّب'], ['perfume', 'عطر'], ['nail file', 'مبرد أظافر'],
        ['make-up remover', 'مزيل المكياج'], ['cologne', 'كولونيا'],
      ] },
      { en: 'Around the bathroom', ar: 'في الحمّام', items: [
        ['plug', 'سدّادة'], ['drain', 'مصرف'], ['scales', 'ميزان'], ['medicine cabinet', 'خزانة الأدوية'],
        ['light switch', 'مفتاح الإضاءة'], ['bucket', 'دلو'], ['mop', 'ممسحة'],
      ] },
    ],
    talk: [
      { en: 'Sharing a bathroom', ar: 'حمّام مشترك', items: [
        ['Is anyone in the bathroom?', 'هل أحد في الحمّام؟'], ["I'll be out in five minutes.", 'سأخرج بعد خمس دقائق.'], ['Can I use your bathroom?', 'هل يمكنني استعمال حمّامكم؟'],
        ['Please turn off the light.', 'أطفئ الضوء من فضلك.'], ['Wash your hands before you eat.', 'اغسل يديك قبل الأكل.'],
      ] },
      { en: 'Problems', ar: 'أعطال ومشاكل', items: [
        ['The water is freezing!', 'الماء بارد جدًا!'], ['The shower is not working.', 'الدوش لا يعمل.'], ["There's no hot water.", 'لا يوجد ماء ساخن.'],
        ['The sink is blocked.', 'المغسلة مسدودة.'], ['Can you fix it today?', 'هل تصلحه اليوم؟'],
      ] },
    ],
  },
  5: {
    words: [
      { en: 'Laundry verbs', ar: 'أفعال الغسيل', items: [
        ['soak', 'أنقع', 'Soak the shirt in cold water.'], ['wring out', 'أعصر', 'Wring out the wet towel.'],
        ['hand wash', 'أغسل باليد', 'Hand wash this sweater in cold water.'], ['press', 'أكوي بالبخار', 'Please press the suit.'],
        ['mend', 'أرقّع', 'My mother can mend any hole.'], ['sew', 'أخيط', 'I can sew a button.'],
      ] },
      { en: 'Fabrics and problems', ar: 'الأقمشة والمشاكل', items: [
        ['silk', 'حرير'], ['linen', 'كتان'], ['polyester', 'بوليستر'], ['faded', 'باهت اللون'],
        ['torn', 'ممزّق'], ['loose thread', 'خيط مفكوك'], ['missing button', 'زرّ مفقود'],
      ] },
      { en: 'People who help', ar: 'أصحاب الخدمات', items: [
        ['tailor', 'خيّاط'], ['plumber', 'سبّاك'], ['electrician', 'كهربائي'], ['locksmith', 'صانع أقفال'],
        ['courier', 'ساعي توصيل'], ['shoe repairer', 'مصلح أحذية'], ['alterations', 'تعديلات'],
      ] },
    ],
    talk: [
      { en: 'At the dry cleaner’s', ar: 'عند المنظّف', items: [
        ['When can I collect it?', 'متى أستلمها؟'], ["It'll be ready on Thursday.", 'ستكون جاهزة يوم الخميس.'], ['Will this stain come out?', 'هل ستزول هذه البقعة؟'],
        ['Do you do alterations?', 'هل تقومون بالتعديلات؟'], ['How much for a suit?', 'بكم تنظيف بدلة؟'],
      ] },
      { en: 'Calling for repairs', ar: 'طلب إصلاح', items: [
        ["There's a leak in the kitchen.", 'هناك تسرّب في المطبخ.'], ['Can you come today?', 'هل تستطيع المجيء اليوم؟'], ['How long will it take?', 'كم سيستغرق؟'],
        ['Is that the final price?', 'هل هذا السعر النهائي؟'], ['Could I have an invoice?', 'هل يمكنني الحصول على فاتورة؟'],
      ] },
    ],
  },
  6: {
    words: [
      { en: 'How it is cooked', ar: 'طريقة الطهي', items: [
        ['well done', 'مطهوّ جيدًا', 'I like my steak well done.'], ['rare', 'قليل الطهي', 'He eats beef rare.'],
        ['spicy', 'حارّ', 'The sauce is very spicy.'], ['mild', 'خفيف الحرارة', 'Choose the mild one if you do not like spice.'],
        ['crispy', 'مقرمش', 'The chips are crispy.'], ['creamy', 'كريمي', 'The soup is creamy and warm.'],
      ] },
      { en: 'On the menu', ar: 'في القائمة', items: [
        ['broth', 'مرق'], ['lamb', 'لحم الضأن'], ['beef', 'لحم البقر'], ['mixed grill', 'مشاوي مشكّلة'],
        ['kebab', 'كباب'], ['roast chicken', 'دجاج مشوي في الفرن'], ['pastilla', 'بسطيلة'],
      ] },
      { en: 'Dining out', ar: 'تناول الطعام خارج البيت', items: [
        ['waiter', 'نادل'], ['waitress', 'نادلة'], ['gluten-free', 'خالٍ من الغلوتين'], ['portion', 'حصّة'],
        ['service charge', 'رسوم الخدمة'], ['leftovers', 'بقايا الطعام'], ['for two', 'لشخصين'],
      ] },
    ],
    talk: [
      { en: 'Ordering', ar: 'الطلب', items: [
        ['Are you ready to order?', 'هل أنتم مستعدون للطلب؟'], ['What do you recommend?', 'ماذا تنصحنا؟'], ["I'll have the lamb, please.", 'سآخذ لحم الضأن من فضلك.'],
        ['How would you like it cooked?', 'كيف تريده مطهوًّا؟'], ['Is it spicy?', 'هل هو حارّ؟'],
      ] },
      { en: 'During and after', ar: 'أثناء الوجبة وبعدها', items: [
        ['Could we have some more bread?', 'هل نستطيع مزيدًا من الخبز؟'], ['Everything was delicious.', 'كان كل شيء لذيذًا.'], ['Could we split the bill?', 'هل نقسم الفاتورة؟'],
        ['Is service included?', 'هل الخدمة محتسبة؟'], ["We're ready for dessert.", 'نحن مستعدون للحلوى.'],
      ] },
    ],
  },
  7: {
    words: [
      { en: 'Quantities', ar: 'الكميات', items: [
        ['a packet of', 'علبة / كيس من', 'a packet of biscuits'], ['a bottle of', 'قنينة من', 'a bottle of water'],
        ['a jar of', 'برطمان من', 'a jar of honey'], ['a tin of', 'علبة معدنية من', 'a tin of beans'],
        ['a pack of six', 'عبوة من ستّة', 'a pack of six yoghurts'], ['a litre of', 'لتر من', 'a litre of milk'],
      ] },
      { en: 'Sections and products', ar: 'الأقسام والمنتجات', items: [
        ['butcher’s counter', 'قسم الجزّار'], ['fish counter', 'قسم السمك'], ['household goods', 'أدوات منزلية'], ['toiletries', 'مستلزمات النظافة'],
        ['fresh produce', 'الخضر والفواكه الطازجة'], ['snacks', 'وجبات خفيفة'], ['pet food', 'طعام الحيوانات'],
      ] },
      { en: 'Shopping words', ar: 'كلمات التسوّق', items: [
        ['compare prices', 'أقارن الأسعار'], ['check the label', 'أقرأ الملصق'], ['loyalty card', 'بطاقة الولاء'], ['voucher', 'قسيمة شراء'],
        ['in stock', 'متوفّر'], ['sold out', 'نفد'], ['total', 'المجموع'],
      ] },
    ],
    talk: [
      { en: 'Finding things', ar: 'البحث عن الأشياء', items: [
        ['Excuse me, where is the rice?', 'عفوًا، أين الأرز؟'], ['Is this in stock?', 'هل هذا متوفّر؟'], ["We've run out of that.", 'نفد هذا عندنا.'],
        ["It's in aisle five.", 'إنه في الممرّ الخامس.'], ['Do you have this in a smaller size?', 'هل لديكم هذا بحجم أصغر؟'],
      ] },
      { en: 'At the checkout', ar: 'عند الصندوق', items: [
        ['Do you need a bag?', 'هل تحتاج كيسًا؟'], ['Do you have a loyalty card?', 'هل لديك بطاقة ولاء؟'], ['Can you scan it again?', 'هل تمسحه مجددًا؟'],
        ['I think the price is wrong.', 'أظن أن السعر خاطئ.'], ['Can I pay by card?', 'هل يمكنني الدفع بالبطاقة؟'],
      ] },
    ],
  },
}
