import type { ExtraVocab } from './piirmi-vocab-extra.ts'

/** Units 8–13: words and sentences that are not in the Student's Book (see piirmi-vocab-extra.ts). */
export const EXTRA_2: Record<number, ExtraVocab> = {
  8: {
    words: [
      { en: 'Baking verbs', ar: 'أفعال الخَبز', items: [
        ['knead', 'أعجن', 'Knead the dough for ten minutes.'], ['rise', 'ينتفخ العجين', 'The dough needs an hour to rise.'],
        ['sprinkle', 'أرشّ', 'Sprinkle some sugar on top.'], ['glaze', 'أطلي بطبقة لامعة', 'We glaze the tart with apricot jam.'],
        ['fill', 'أحشو', 'They fill the croissants with chocolate.'], ['melt', 'أذوّب', 'Melt the chocolate slowly.'],
      ] },
      { en: 'Ingredients', ar: 'المكوّنات', items: [
        ['yeast', 'خميرة'], ['dough', 'عجين'], ['icing', 'تزيين سكّري'], ['chocolate chips', 'رقائق الشوكولاتة'],
        ['raisins', 'زبيب'], ['walnuts', 'جوز'], ['sesame seeds', 'بذور السمسم'],
      ] },
      { en: 'Describing bread and cakes', ar: 'وصف الخبز والكعك', items: [
        ['stale', 'متيبّس'], ['soft', 'طري'], ['crunchy', 'مقرمش'], ['golden', 'ذهبي اللون'],
        ['savoury', 'مالح (غير حلو)'], ['freshly baked', 'مخبوز طازجًا'], ['homemade', 'منزلي الصنع'],
      ] },
    ],
    talk: [
      { en: 'Buying', ar: 'الشراء', items: [
        ["What's fresh today?", 'ما الطازج اليوم؟'], ['Is it still warm?', 'هل ما زال دافئًا؟'], ["I'd like it sliced, please.", 'أريده مقطّعًا من فضلك.'],
        ['Could you put it in a bag?', 'هل تضعه في كيس؟'], ["I'll take two of those.", 'سآخذ اثنين من هذه.'],
      ] },
      { en: 'Asking the baker', ar: 'أسئلة للخبّاز', items: [
        ['Is this sweet or savoury?', 'هل هذا حلو أم مالح؟'], ['Do you have anything without nuts?', 'هل لديكم شيء بلا مكسّرات؟'], ['Do you bake every morning?', 'هل تخبزون كل صباح؟'],
        ['What time do you close?', 'متى تغلقون؟'], ['Can I order a cake for Saturday?', 'هل أطلب كعكة ليوم السبت؟'],
      ] },
    ],
  },
  9: {
    words: [
      { en: 'Describing clothes', ar: 'وصف الملابس', items: [
        ['plain', 'سادة', 'I prefer plain shirts.'], ['patterned', 'مزخرف', 'She bought a patterned scarf.'],
        ['checked', 'مربّعات', 'He wears a checked shirt.'], ['fashionable', 'عصري', 'Those shoes are very fashionable.'],
        ['formal', 'رسمي', 'You need formal clothes for the interview.'], ['casual', 'غير رسمي', 'On Fridays we wear casual clothes.'],
      ] },
      { en: 'More clothes', ar: 'ملابس أخرى', items: [
        ['suit', 'بدلة'], ['skirt', 'تنورة'], ['blouse', 'بلوزة'], ['pyjamas', 'بيجامة'],
        ['underwear', 'ملابس داخلية'], ['uniform', 'زيّ موحّد'], ['swimsuit', 'لباس سباحة'],
      ] },
      { en: 'In the shop', ar: 'في المتجر', items: [
        ['new arrivals', 'وصل حديثًا'], ['out of stock', 'غير متوفّر'], ['mannequin', 'عارضة أزياء'], ['window display', 'واجهة العرض'],
        ['clearance', 'تصفية'], ['gift card', 'بطاقة هدية'], ['size chart', 'جدول المقاسات'],
      ] },
    ],
    talk: [
      { en: 'Choosing', ar: 'الاختيار', items: [
        ['Do you have this in blue?', 'هل لديكم هذا باللون الأزرق؟'], ['Can I see the next size up?', 'هل أرى المقاس الأكبر؟'], ['Does it come in other colours?', 'هل يتوفّر بألوان أخرى؟'],
        ["It doesn't suit me.", 'لا يناسبني.'], ["I'll think about it.", 'سأفكّر في الأمر.'],
      ] },
      { en: 'Paying and returning', ar: 'الدفع والإرجاع', items: [
        ['Is there a student discount?', 'هل يوجد تخفيض للطلبة؟'], ['Can I pay in instalments?', 'هل يمكن الدفع بالتقسيط؟'], ['What is your return policy?', 'ما سياسة الإرجاع عندكم؟'],
        ["I've lost the receipt.", 'ضاع الإيصال.'], ['Could you wrap it as a gift?', 'هل تغلّفه كهدية؟'],
      ] },
    ],
  },
  10: {
    words: [
      { en: 'Feelings', ar: 'المشاعر', items: [
        ['thrilled', 'سعيد جدًا', 'I was thrilled to see him again.'], ['exhausted', 'مرهق', 'After the journey we were exhausted.'],
        ['bored', 'ملول', 'I get bored at home all day.'], ['nervous', 'متوتّر', 'She feels nervous before exams.'],
        ['relieved', 'مرتاح', 'I am relieved that you arrived safely.'], ['proud', 'فخور', 'My parents are proud of me.'],
      ] },
      { en: 'Things to do together', ar: 'أنشطة مشتركة', items: [
        ['go for a walk', 'أتمشّى'], ['grab a coffee', 'أشرب قهوة سريعة'], ['watch a film', 'أشاهد فيلمًا'], ['play cards', 'ألعب الورق'],
        ['cook together', 'نطبخ معًا'], ['visit relatives', 'أزور الأقارب'], ['go for a drive', 'أخرج في جولة بالسيارة'],
      ] },
      { en: 'Making plans', ar: 'وضع الخطط', items: [
        ['free time', 'وقت فراغ'], ['last minute', 'في اللحظة الأخيرة'], ['meeting point', 'مكان اللقاء'], ['turn up', 'أحضر'],
        ['make it', 'أتمكّن من الحضور'], ['as soon as possible', 'في أقرب وقت'], ['in a while', 'بعد قليل'],
      ] },
    ],
    talk: [
      { en: 'Greeting a friend', ar: 'تحيّة صديق', items: [
        ['Long time no see!', 'لم نلتقِ منذ زمن!'], ['How have you been?', 'كيف كانت أحوالك؟'], ["You haven't changed a bit.", 'لم تتغيّر أبدًا.'],
        ['What are you up to these days?', 'ماذا تفعل هذه الأيام؟'], ['Say hello to your family.', 'سلّم لي على عائلتك.'],
      ] },
      { en: 'Arranging', ar: 'الترتيب للقاء', items: [
        ['Are you free on Friday?', 'هل أنت متفرّغ يوم الجمعة؟'], ["I can't make it, sorry.", 'لا أستطيع الحضور، آسف.'], ["Let's meet at the café.", 'لنلتقِ في المقهى.'],
        ["I'll text you the details.", 'سأرسل لك التفاصيل برسالة.'], ['It was great to see you.', 'سعدت برؤيتك.'],
      ] },
    ],
  },
  11: {
    words: [
      { en: 'Hair verbs', ar: 'أفعال الشعر', items: [
        ['dye', 'أصبغ', 'She wants to dye her hair brown.'], ['braid', 'أضفّر', 'My mother braids my sister’s hair.'],
        ['straighten', 'أفرد', 'They straighten her hair with a hot iron.'], ['curl', 'أجعّد', 'I curl my hair for parties.'],
        ['style', 'أصفّف', 'He styles his hair every morning.'], ['thin out', 'أخفّف الشعر', 'Please thin out the top a little.'],
      ] },
      { en: 'Hair words', ar: 'كلمات عن الشعر', items: [
        ['dandruff', 'قشرة'], ['split ends', 'أطراف متقصّفة'], ['highlights', 'خصلات مصبوغة'], ['parting', 'فرق الشعر'],
        ['roots', 'جذور الشعر'], ['bun', 'كعكة شعر'], ['greasy', 'دهني'],
      ] },
      { en: 'Cuts and styles', ar: 'القصّات والتسريحات', items: [
        ['fade', 'تدرّج'], ['buzz cut', 'حلاقة بالماكينة'], ['crew cut', 'قصّة عسكرية'], ['side parting', 'فرق جانبي'],
        ['neat', 'مرتّب'], ['layered', 'متدرّج الطبقات'], ['shoulder-length', 'بطول الكتف'],
      ] },
    ],
    talk: [
      { en: 'In the chair', ar: 'على الكرسي', items: [
        ['How would you like it?', 'كيف تريده؟'], ['Just a trim, please.', 'تشذيب فقط من فضلك.'], ['A bit shorter on the top.', 'أقصر قليلًا من الأعلى.'],
        ['Not too short at the front.', 'ليس قصيرًا جدًا من الأمام.'], ['Can you leave it longer?', 'هل تتركه أطول؟'],
      ] },
      { en: 'Finishing', ar: 'اللمسات الأخيرة', items: [
        ['Is that okay?', 'هل هذا مناسب؟'], ['Could you do my neckline?', 'هل تهذّب خط رقبتي؟'], ['Can you show me the back?', 'هل تريني الخلف؟'],
        ['That looks great, thanks.', 'يبدو رائعًا، شكرًا.'], ['How long will it take?', 'كم سيستغرق؟'],
      ] },
    ],
  },
  12: {
    words: [
      { en: 'Symptoms', ar: 'الأعراض', items: [
        ['sneeze', 'أعطس', 'I sneeze a lot in spring.'], ['shiver', 'أرتجف', 'I shiver when I have a fever.'],
        ['itchy', 'مثير للحكّة', 'My eyes are red and itchy.'], ['swollen', 'متورّم', 'His ankle is swollen.'],
        ['rash', 'طفح جلدي', 'The baby has a rash on his arm.'], ['nausea', 'غثيان', 'I feel nausea in the car.'],
      ] },
      { en: 'Medicine words', ar: 'كلمات الدواء', items: [
        ['eye drops', 'قطرة للعين'], ['ear drops', 'قطرة للأذن'], ['inhaler', 'بخّاخ الربو'], ['antiseptic', 'مطهّر'],
        ['pills', 'حبوب'], ['gel', 'جل'], ['throat spray', 'بخّاخ للحلق'],
      ] },
      { en: 'On the box', ar: 'على العلبة', items: [
        ['on an empty stomach', 'على معدة فارغة'], ['once a day', 'مرة في اليوم'], ['every eight hours', 'كل ثماني ساعات'], ['shake well', 'رجّ جيدًا'],
        ['out of reach of children', 'بعيدًا عن متناول الأطفال'], ['do not exceed the dose', 'لا تتجاوز الجرعة'], ['for adults only', 'للكبار فقط'],
      ] },
    ],
    talk: [
      { en: 'Telling the pharmacist', ar: 'تخبر الصيدلاني', items: [
        ["I've had a cough for three days.", 'أعاني من السعال منذ ثلاثة أيام.'], ['I feel weak and tired.', 'أشعر بالضعف والتعب.'], ['Is it serious?', 'هل هو خطير؟'],
        ['Do you have something for a sore stomach?', 'هل لديكم دواء لوجع المعدة؟'], ['Can I take it with food?', 'هل آخذه مع الطعام؟'],
      ] },
      { en: 'Advice', ar: 'نصائح', items: [
        ['Drink plenty of water.', 'اشرب كثيرًا من الماء.'], ['Get some rest.', 'ارتَح قليلًا.'], ['Come back if it gets worse.', 'عد إن ساءت الحال.'],
        ['Take one tablet twice a day.', 'خذ قرصًا مرتين في اليوم.'], ["Don't drive after taking this.", 'لا تقد السيارة بعد تناوله.'],
      ] },
    ],
  },
  13: {
    words: [
      { en: 'Doctors and helpers', ar: 'الأطباء والمساعدون', items: [
        ['surgeon', 'جرّاح', 'The surgeon will see you at nine.'], ['specialist', 'أخصائي', 'I need to see a specialist.'],
        ['paramedic', 'مسعف', 'A paramedic came in two minutes.'], ['midwife', 'قابلة', 'The midwife visits her every week.'],
        ['optician', 'أخصائي بصريات', 'The optician tests my eyes.'], ['physiotherapist', 'معالج فيزيائي', 'The physiotherapist helps my back.'],
      ] },
      { en: 'The body', ar: 'الجسم', items: [
        ['chest', 'صدر'], ['shoulder', 'كتف'], ['knee', 'ركبة'], ['ankle', 'كاحل'],
        ['wrist', 'معصم'], ['muscle', 'عضلة'], ['joint', 'مفصل'],
      ] },
      { en: 'Treatment', ar: 'العلاج', items: [
        ['operation', 'عملية جراحية'], ['stitches', 'غرز'], ['scan', 'تصوير بالأشعة'], ['recovery', 'تعافٍ'],
        ['sick leave', 'إجازة مرضية'], ['medical certificate', 'شهادة طبية'], ['referral', 'إحالة'],
      ] },
    ],
    talk: [
      { en: 'Telling the doctor', ar: 'تخبر الطبيب', items: [
        ["I've been feeling dizzy since yesterday.", 'أشعر بدوار منذ أمس.'], ['It hurts when I breathe.', 'يؤلمني عندما أتنفّس.'], ['It started two days ago.', 'بدأ قبل يومين.'],
        ['I have trouble sleeping.', 'أجد صعوبة في النوم.'], ["I've hurt my back.", 'أصبت ظهري.'],
      ] },
      { en: 'What the doctor says', ar: 'ما يقوله الطبيب', items: [
        ['Open your mouth, please.', 'افتح فمك من فضلك.'], ['Take a deep breath.', 'خذ نفسًا عميقًا.'], ['Does it hurt here?', 'هل يؤلمك هنا؟'],
        ['You need to rest for a week.', 'تحتاج إلى الراحة أسبوعًا.'], ["I'll write you a sick note.", 'سأكتب لك شهادة مرضية.'],
      ] },
    ],
  },
}
