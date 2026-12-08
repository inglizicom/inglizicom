/**
 * LA KAART vocabulary book, extra words: Starter 1-8 and Lessons 1-8. Every unit adds new words in
 * three groups (the first with a sentence each), more words, six useful sentences, six questions
 * and answers, word partners and the mistakes Arabic speakers make. Nothing here is a word of the
 * LA KAART course book or of PIIRMI (a unit test checks).
 */
import type { KUnit } from './lakart-vocab-types.ts'

export const K1: Record<number, KUnit> = {
  101: {
    g1: [['rag', 'خرقة', 'The rag is on the mat.'], ['mat', 'حصيرة', 'The cat is on the mat.'], ['tub', 'حوض', 'The tub is full.'], ['jar', 'برطمان', 'The jam is in the jar.'], ['wax', 'شمع', 'The wax is soft.'], ['bat', 'مضرب', 'He has a bat.']],
    g2: [['net', 'شبكة'], ['vet', 'طبيب بيطري'], ['peg', 'مشبك'], ['pet', 'حيوان أليف'], ['pin', 'دبوس'], ['kid', 'طفل'], ['dish', 'صحن'], ['chip', 'رقاقة']],
    g3: [['log', 'جذع'], ['mop', 'ممسحة'], ['pot', 'قدر'], ['tin', 'علبة معدنية'], ['mug', 'كوب'], ['rug mat', 'سجادة صغيرة'], ['nut', 'جوزة'], ['sack', 'كيس كبير']],
    more: [['rat', 'جرذ'], ['hop', 'يقفز'], ['dig', 'يحفر'], ['hug', 'عناق'], ['tap', 'صنبور'], ['nap', 'غفوة'], ['wig', 'شعر مستعار'], ['bun', 'كعكة صغيرة']],
    talk: [['This is my hat.', 'هذه قبعتي.'], ['I have a pet.', 'عندي حيوان أليف.'], ['The mug is hot.', 'الكوب ساخن.'], ['Dig, dig, dig!', 'احفر، احفر!'], ['I can hop.', 'أستطيع القفز.'], ['The pot is on the log.', 'القدر على الجذع.']],
    qa: [['What is this?', 'It is a hat.', 'ما هذا؟', 'إنها قبعة.'], ['Is it a pet?', 'Yes, it is.', 'هل هو حيوان أليف؟', 'نعم.'], ['What is in the jar?', 'Jam.', 'ما الذي في البرطمان؟', 'مربى.'], ['Can you hop?', 'Yes, I can.', 'هل تستطيع القفز؟', 'نعم أستطيع.'], ['Is the mug hot?', 'No, it is cold.', 'هل الكوب ساخن؟', 'لا، إنه بارد.'], ['What is on the mat?', 'A cat.', 'ما الذي على الحصيرة؟', 'قطة.']],
    partners: [['a hot mug', 'كوب ساخن'], ['a pot of tea', 'إبريق شاي'], ['hop and skip', 'قفز ونط'], ['a big hug', 'عناق كبير'], ['a sun hat', 'قبعة شمس'], ['a pet vet', 'طبيب الحيوان']],
    mistakes: [['I have a pet cat. I like him.', 'I like her / it.', 'نستعمل it للحيوان الأليف عادةً.'], ['This is hat.', 'This is a hat.', 'نضع a قبل الاسم المفرد.'], ['I can to hop.', 'I can hop.', 'بعد can نستعمل الفعل مباشرة.']],
  },
  102: {
    g1: [['snail', 'حلزون', 'The snail is slow.'], ['sleigh', 'مزلجة', 'The sleigh is red.'], ['spoon', 'ملعقة', 'Take a spoon.'], ['star', 'نجمة', 'I can see a star.'], ['plum', 'برقوق', 'The plum is sweet.'], ['grass', 'عشب', 'The grass is green.']],
    g2: [['sled', 'مزلجة'], ['skip', 'يقفز بالحبل'], ['smoke', 'دخان'], ['bud', 'برعم'], ['trunk', 'خرطوم'], ['stamp', 'طابع'], ['brick', 'طوب'], ['glove', 'قفاز']],
    g3: [['prawn', 'قمبري'], ['grass snake', 'ثعبان العشب'], ['skip rope', 'حبل القفز'], ['plant pot', 'أصيص'], ['brush', 'فرشاة'], ['seedling', 'شتلة'], ['tractor', 'جرار'], ['blue sky', 'سماء زرقاء']],
    more: [['plate', 'صحن مسطح'], ['slim', 'نحيف'], ['skin', 'جلد'], ['spin', 'يدور'], ['trap', 'فخ'], ['crisp', 'مقرمش'], ['frost', 'صقيع'], ['stick', 'عصا']],
    talk: [['The snail is slow.', 'الحلزون بطيء.'], ['Stand and clap!', 'قف وصفّق!'], ['I like plums.', 'أحب البرقوق.'], ['Look at the stars.', 'انظر إلى النجوم.'], ['I can skip.', 'أستطيع القفز بالحبل.'], ['It is a black truck.', 'إنها شاحنة سوداء.']],
    qa: [['What can you see?', 'I can see a star.', 'ماذا ترى؟', 'أرى نجمة.'], ['Can you swim?', 'Yes, I can.', 'هل تسبح؟', 'نعم.'], ['Is the snail fast?', 'No, it is slow.', 'هل الحلزون سريع؟', 'لا، إنه بطيء.'], ['What colour is the grass?', 'It is green.', 'ما لون العشب؟', 'أخضر.'], ['Is the plum sweet?', 'Yes, it is.', 'هل البرقوق حلو؟', 'نعم.'], ['What is in the sky?', 'A star.', 'ما في السماء؟', 'نجمة.']],
    partners: [['a spoon and a fork', 'ملعقة وشوكة'], ['green grass', 'عشب أخضر'], ['a blue sky', 'سماء زرقاء'], ['a sweet plum', 'برقوقة حلوة'], ['a slow snail', 'حلزون بطيء'], ['swim and skip', 'يسبح ويقفز']],
    mistakes: [['I can swimming.', 'I can swim.', 'بعد can نستعمل الفعل بدون ing.'], ['The grass is a green.', 'The grass is green.', 'لا نضع a قبل الصفة.'], ['Two snail.', 'Two snails.', 'نضيف s للجمع.']],
  },
}
