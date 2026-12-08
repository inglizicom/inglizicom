import type { ExtraVocab } from './piirmi-vocab-extra.ts'

/** Units 14–19: words and sentences that are not in the Student's Book (see piirmi-vocab-extra.ts). */
export const EXTRA_3: Record<number, ExtraVocab> = {
  14: {
    words: [
      { en: 'Describing produce', ar: 'وصف الخضر والفواكه', items: [
        ['rotten', 'فاسد', 'Throw away the rotten apples.'], ['juicy', 'عصيري', 'These oranges are very juicy.'],
        ['sour', 'حامض', 'The lemons are too sour.'], ['bitter', 'مرّ', 'Black olives can taste bitter.'],
        ['raw', 'نيّئ', 'We eat this vegetable raw.'], ['organic', 'عضوي', 'Organic vegetables cost more.'],
      ] },
      { en: 'Fruit and vegetables', ar: 'خضر وفواكه', items: [
        ['lettuce', 'خس'], ['cucumber', 'خيار'], ['aubergine', 'باذنجان'], ['courgette', 'كوسة'],
        ['pumpkin', 'يقطين'], ['watermelon', 'بطيخ أحمر'], ['pomegranate', 'رمّان'],
      ] },
      { en: 'Market words', ar: 'كلمات السوق', items: [
        ['vendor', 'بائع'], ['crate', 'صندوق خشبي'], ['pile', 'كومة'], ['handful', 'حفنة'],
        ['wholesale', 'بالجملة'], ['local produce', 'منتوج محلي'], ['small change', 'فكّة'],
      ] },
    ],
    talk: [
      { en: 'Bargaining', ar: 'المساومة', items: [
        ['How much is this one?', 'بكم هذه؟'], ["That's too expensive for me.", 'هذا غالٍ عليّ.'], ['Can you do it for less?', 'هل يمكنك بأقلّ؟'],
        ['Last price?', 'آخر سعر؟'], ["I'll take it for fifty.", 'آخذه بخمسين.'],
      ] },
      { en: 'Choosing', ar: 'الاختيار', items: [
        ['Are these fresh today?', 'هل هذه طازجة اليوم؟'], ['Can I try one?', 'هل أتذوّق واحدة؟'], ['Choose the best ones for me.', 'اختر لي أحسنها.'],
        ['Put them in a bag, please.', 'ضعها في كيس من فضلك.'], ['Do you have change for a hundred?', 'هل لديك فكّة لمائة؟'],
      ] },
    ],
  },
  15: {
    words: [
      { en: 'Travel verbs', ar: 'أفعال السفر', items: [
        ['overtake', 'أتجاوز سيارة', 'The taxi tried to overtake the bus.'], ['depart', 'تغادر', 'The train departs at nine.'],
        ['arrive', 'تصل', 'We arrive in Fès at noon.'], ['commute', 'أتنقّل يوميًا إلى العمل', 'I commute by train every day.'],
        ['hail a taxi', 'أستوقف سيارة أجرة', 'It is easy to hail a taxi here.'], ['change lines', 'أغيّر الخط', 'You must change lines at the next station.'],
      ] },
      { en: 'Ways to travel', ar: 'وسائل النقل', items: [
        ['cable car', 'تلفريك'], ['ferry', 'عبّارة'], ['coach', 'حافلة سفر'], ['airport', 'مطار'],
        ['departure board', 'لوحة المغادرة'], ['seat belt', 'حزام الأمان'], ['window seat', 'مقعد بجانب النافذة'],
      ] },
      { en: 'Journey words', ar: 'كلمات الرحلة', items: [
        ['journey', 'رحلة'], ['destination', 'الوجهة'], ['connection', 'رحلة ربط'], ['cancelled', 'ملغاة'],
        ['reserved', 'محجوز'], ['season ticket', 'اشتراك'], ['on board', 'على متنها'],
      ] },
    ],
    talk: [
      { en: 'In a taxi', ar: 'في سيارة الأجرة', items: [
        ['To the station, please.', 'إلى المحطة من فضلك.'], ['How much will it be?', 'كم سيكلّف؟'], ['Could you stop here?', 'هل تتوقّف هنا؟'],
        ['Could you drive a bit slower?', 'هل تقود أبطأ قليلًا؟'], ['Can you help me with my bags?', 'هل تساعدني بالحقائب؟'],
      ] },
      { en: 'On the bus and train', ar: 'في الحافلة والقطار', items: [
        ['Which platform does it leave from?', 'من أيّ رصيف يغادر؟'], ['Is this seat taken?', 'هل هذا المقعد محجوز؟'], ['Does this bus go to the airport?', 'هل تذهب هذه الحافلة إلى المطار؟'],
        ['How long is the journey?', 'كم تدوم الرحلة؟'], ['The train has been cancelled.', 'أُلغي القطار.'],
      ] },
    ],
  },
  16: {
    words: [
      { en: 'Where it is', ar: 'أين هو', items: [
        ['beside', 'بجانب', 'The bank is beside the bakery.'], ['across from', 'قبالة', 'The pharmacy is across from the school.'],
        ['on your left', 'على يسارك', 'The station is on your left.'], ['on your right', 'على يمينك', 'The park is on your right.'],
        ['at the end of', 'في نهاية', 'It is at the end of the street.'], ['halfway', 'في منتصف الطريق', 'The café is halfway down the road.'],
      ] },
      { en: 'Roads and areas', ar: 'الطرق والمناطق', items: [
        ['crossroads', 'تقاطع طرق'], ['main road', 'شارع رئيسي'], ['side street', 'شارع جانبي'], ['motorway', 'طريق سيّار'],
        ['ring road', 'طريق دائري'], ['city centre', 'وسط المدينة'], ['old town', 'المدينة القديمة'],
      ] },
      { en: 'Finding the way', ar: 'العثور على الطريق', items: [
        ['follow', 'أتبع'], ['take the second left', 'خذ اليسار الثاني'], ['around the bend', 'بعد المنعطف'], ['a long way', 'طريق طويل'],
        ["I'm lost", 'أنا تائه'], ['five minutes away', 'على بعد خمس دقائق'], ['the right way', 'الطريق الصحيح'],
      ] },
    ],
    talk: [
      { en: 'Asking the way', ar: 'السؤال عن الطريق', items: [
        ['Is this the right way to the station?', 'هل هذا الطريق الصحيح إلى المحطة؟'], ['Is it far from here?', 'هل هو بعيد من هنا؟'], ['Could you show me on the map?', 'هل تريني على الخريطة؟'],
        ['Can I walk there?', 'هل يمكنني الوصول إليه مشيًا؟'], ['I think I am lost.', 'أظنني تائهًا.'],
      ] },
      { en: 'Giving directions', ar: 'وصف الطريق', items: [
        ['Go straight until the end of the street.', 'امشِ مباشرة حتى نهاية الشارع.'], ['Take the second turning on the left.', 'خذ المنعطف الثاني يسارًا.'], ["You'll see it on your right.", 'سترى ذلك على يمينك.'],
        ["It's about five minutes on foot.", 'يبعد حوالي خمس دقائق مشيًا.'], ["You can't miss it.", 'لن تخطئه.'],
      ] },
    ],
  },
  17: {
    words: [
      { en: 'Hotel facilities', ar: 'مرافق الفندق', items: [
        ['rooftop terrace', 'تراس السطح', 'The rooftop terrace has a lovely view.'], ['lift', 'مصعد', 'The lift is next to the lobby.'],
        ['corridor', 'ممرّ', 'Our room is at the end of the corridor.'], ['breakfast buffet', 'بوفيه الفطور', 'The breakfast buffet is open until ten.'],
        ['laundry service', 'خدمة الغسيل', 'There is a laundry service in the hotel.'], ['spa', 'سبا', 'The spa opens at nine.'],
      ] },
      { en: 'Describing a room', ar: 'وصف الغرفة', items: [
        ['spacious', 'واسعة'], ['noisy', 'صاخبة'], ['quiet', 'هادئة'], ['dirty', 'متّسخة'],
        ['cosy', 'دافئة ومريحة'], ['luxurious', 'فاخرة'], ['sea view', 'إطلالة بحرية'],
      ] },
      { en: 'Booking words', ar: 'كلمات الحجز', items: [
        ['vacancy', 'غرفة شاغرة'], ['per night', 'في الليلة'], ['full board', 'إقامة كاملة'], ['half board', 'إقامة نصف كاملة'],
        ['bed and breakfast', 'مبيت وفطور'], ['cancellation', 'إلغاء'], ['booking confirmation', 'تأكيد الحجز'],
      ] },
    ],
    talk: [
      { en: 'Checking in', ar: 'عند الوصول', items: [
        ['Can I see your passport, please?', 'هل أرى جواز سفرك من فضلك؟'], ['How many nights are you staying?', 'كم ليلة ستقيم؟'], ['Breakfast is from seven to ten.', 'الفطور من السابعة إلى العاشرة.'],
        ['Here is your key. Room 204.', 'تفضّل مفتاحك، الغرفة 204.'], ['Is there a lift?', 'هل يوجد مصعد؟'],
      ] },
      { en: 'Problems', ar: 'مشاكل', items: [
        ['The room is too noisy.', 'الغرفة صاخبة جدًا.'], ['Could I change rooms?', 'هل يمكن تغيير الغرفة؟'], ["The TV doesn't work.", 'التلفاز لا يعمل.'],
        ['Could you send someone to fix it?', 'هل ترسل من يصلحه؟'], ['Could you call me a taxi?', 'هل تطلب لي سيارة أجرة؟'],
      ] },
    ],
  },
  18: {
    words: [
      { en: 'Money verbs', ar: 'أفعال المال', items: [
        ['borrow', 'أقترض', 'I borrowed money from my brother.'], ['lend', 'أُقرض', 'Can you lend me fifty dirhams?'],
        ['save', 'أدّخر', 'I save a little every month.'], ['spend', 'أنفق', 'We spend too much on food.'],
        ['owe', 'أدين بـ', 'I owe you twenty dirhams.'], ['pay back', 'أسدّد', 'I will pay you back on Friday.'],
      ] },
      { en: 'Money words', ar: 'كلمات المال', items: [
        ['interest', 'فائدة'], ['debt', 'دَين'], ['cheque', 'شيك'], ['income', 'دخل'],
        ['budget', 'ميزانية'], ['tax', 'ضريبة'], ['overdraft', 'سحب على المكشوف'],
      ] },
      { en: 'Bank services', ar: 'خدمات البنك', items: [
        ['online banking', 'الخدمات البنكية عبر الإنترنت'], ['standing order', 'أمر دفع دائم'], ['wire transfer', 'حوالة بنكية'], ['opening hours', 'ساعات العمل'],
        ['customer service', 'خدمة الزبناء'], ['account number', 'رقم الحساب'], ['lost card', 'بطاقة مفقودة'],
      ] },
    ],
    talk: [
      { en: 'At the counter', ar: 'عند الشبّاك', items: [
        ['How much is the monthly fee?', 'كم الرسوم الشهرية؟'], ['What documents do I need?', 'ما الوثائق التي أحتاجها؟'], ['Could I speak to the manager?', 'هل أتحدّث إلى المدير؟'],
        ['Can I make a transfer abroad?', 'هل يمكنني التحويل إلى الخارج؟'], ['How long does it take?', 'كم يستغرق ذلك؟'],
      ] },
      { en: 'Problems', ar: 'مشاكل', items: [
        ["My card isn't working.", 'بطاقتي لا تعمل.'], ['The ATM kept my card.', 'الصرّاف احتفظ ببطاقتي.'], ['I forgot my PIN.', 'نسيت رمزي السرّي.'],
        ["There's a mistake on my statement.", 'هناك خطأ في كشف حسابي.'], ["I'd like to block my card.", 'أريد إيقاف بطاقتي.'],
      ] },
    ],
  },
  19: {
    words: [
      { en: 'Phone verbs', ar: 'أفعال الهاتف', items: [
        ['dial', 'أطلب الرقم', 'Dial zero to call reception.'], ['text', 'أراسل برسالة نصية', 'I will text you tonight.'],
        ['forward', 'أحوّل رسالة', 'Please forward me that message.'], ['unblock', 'ألغي الحظر', 'I unblocked my cousin yesterday.'],
        ['scroll', 'أمرّر', 'I scroll through photos before bed.'], ['log in', 'أسجّل الدخول', 'I cannot log in to my account.'],
      ] },
      { en: 'Phone words', ar: 'كلمات الهاتف', items: [
        ['signal', 'إشارة'], ['credit', 'رصيد'], ['voicemail', 'بريد صوتي'], ['screen', 'شاشة'],
        ['storage', 'مساحة التخزين'], ['data', 'بيانات الإنترنت'], ['hotspot', 'نقطة اتصال'],
      ] },
      { en: 'Messaging', ar: 'المراسلة', items: [
        ['status', 'حالة'], ['profile picture', 'صورة الملف الشخصي'], ['online', 'متصل'], ['offline', 'غير متصل'],
        ['attachment', 'مرفق'], ['sticker', 'ملصق'], ['mute', 'أكتم'],
      ] },
    ],
    talk: [
      { en: 'Phone calls', ar: 'المكالمات', items: [
        ['Can I speak to Sara, please?', 'هل أستطيع التحدّث إلى سارة؟'], ['Could you speak up, please?', 'هل ترفع صوتك من فضلك؟'], ["I can't hear you.", 'لا أسمعك.'],
        ['The line is breaking up.', 'الخط يتقطّع.'], ['Can I leave a message?', 'هل أترك رسالة؟'],
      ] },
      { en: 'Messages', ar: 'الرسائل', items: [
        ['Did you get my message?', 'هل وصلتك رسالتي؟'], ["I'll send it now.", 'سأرسلها الآن.'], ['Sorry, my battery died.', 'آسف، نفدت بطاريتي.'],
        ['Let me know when you arrive.', 'أخبرني عند وصولك.'], ['Can you send me a photo?', 'هل ترسل لي صورة؟'],
      ] },
    ],
  },
}
