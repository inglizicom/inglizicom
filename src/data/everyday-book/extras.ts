/**
 * What fills each unit's expression and reading pages around the core
 * content, in the Level 1 book's manner: a «Notice - لاحظ» box (how the
 * unit's expressions work), six extra words for the curious (their photos
 * go in public/everyday-book/extra/uNN/<word>.png), a «Tip - نصيحة» box of
 * real-life advice, and, under the reading, its own «Notice» and four
 * comprehension questions.
 *
 * Lines are "English - العربية" (printed on two lines) or Arabic only.
 * An Arabic half never ends on an English word: its full stop would land on
 * the wrong side of the line.
 */

import { ROUND2 } from './round2-data.ts'

export interface UnitExtras {
  /** «Your turn»: three questions the student answers about their own life. */
  yourTurn: string[]
  notice: string[]
  /** [picture, English, Arabic] */
  extra: [string, string, string][]
  tip: string[]
  readNotice: string[]
  questions: string[]
  /** The answers to `questions`, for the answer key. */
  answers: string[]
}

export const EXTRAS: Record<number, UnitExtras> = {
  1: {
    yourTurn: ['What time do you wake up on Saturdays?', 'What do you usually have for breakfast?', 'What do you do before you leave home?'],
    notice: [
      'What time do you wake up? — At seven. / At about eight.',
      'I usually / always / sometimes have breakfast at home.',
      'كلمات التكرار usually و always و sometimes تأتي قبل الفعل.',
    ],
    extra: [['⏰','set the alarm','أضبط المنبّه'],['🍵','drink tea','أشرب الشاي'],['👓','put on my glasses','ألبس نظاراتي'],['🎒','pack my bag','أجهّز حقيبتي'],['🚌','catch the bus','ألحق بالحافلة'],['😴','take a nap','آخذ قيلولة']],
    tip: [
      'Say your routine out loud every morning in English. - قل روتينك بالإنجليزية بصوت مرتفع كل صباح.',
      'Connect your sentences with first, then, after that. - اربط جملك بكلمات الترتيب.',
    ],
    readNotice: ["Most people / Many people / Some people…", "First… Then… After that… Before…", "They leave at about eight o'clock."],
    questions: ["What do most people do when the alarm goes off?", "What do many people have for breakfast?", "What do people do before they leave home?", "When do many people leave home in big cities?"],
    answers: ["They turn it off and get out of bed.", "Bread, eggs and olive oil, with coffee.", "They grab their bag, put on their shoes and lock the door.", "At about eight o'clock."],
  },
  2: {
    yourTurn: ['What is your favourite drink at a café?', 'Do you prefer hot or iced drinks?', 'Do you usually pay in cash or by card?'],
    notice: [
      "I'd like a coffee, please. - أطلب بأدب.",
      'Can I have…? / Could I have…? / Can I get…? - كلها للطلب.',
      'Small, medium or large? Hot or iced? For here or to go?',
    ],
    extra: [['🧁','muffin','كعكة صغيرة'],['🍽️','tray','صينية'],['🥄','teaspoon','ملعقة صغيرة'],['🍬','sugar','سكر'],['🥤','straw','مصّاصة'],['🥡','takeaway cup','كوب للأخذ']],
    tip: [
      'Say please and thank you: it makes every order friendly. - قل من فضلك وشكرًا: يصبح طلبك ألطف.',
      'Not sure? Ask: What do you recommend? - لست متأكدًا؟ اسأل عمّا ينصحك به.',
    ],
    readNotice: ["People go there in the morning.", "For here or to go?", "You can pay in cash or by card."],
    questions: ["When do people go to a café?", "What does the server ask after you order?", "How can you pay?", "What do some people ask for in their coffee?"],
    answers: ["In the morning, at lunchtime or in the evening.", "\"For here or to go?\"", "In cash or by card.", "An extra shot."],
  },
  3: {
    yourTurn: ['What can you cook?', 'Who cooks in your family?', 'What is your favourite dish?'],
    notice: [
      'Can you wash the vegetables? - لطلب المساعدة بأدب.',
      'Do we have any eggs? — Yes, we have some. - any في السؤال، و some في الجواب المثبت.',
      "We're out of bread. - نفد منّا الخبز.",
    ],
    extra: [['🥣','bowl','وعاء'],['🍴','fork','شوكة'],['🫖','kettle','غلّاية'],['🍽️','plate','طبق'],['🪵','chopping board','لوح التقطيع'],['🥔','peeler','مقشّرة']],
    tip: [
      'Name the things in your kitchen in English while you cook. - سمِّ أشياء مطبخك بالإنجليزية وأنت تطبخ.',
      'Read a short recipe in English and follow it. - اقرأ وصفة قصيرة بالإنجليزية واتّبعها.',
    ],
    readNotice: ["Before cooking, people check the fridge.", "They boil some water, fry the eggs…", "It is a good habit."],
    questions: ["What do people do before cooking?", "What are the most useful kitchen tools?", "What do cooks do at the end?", "Why is eating together a good habit?"],
    answers: ["They check the fridge.", "A knife, a pan and a pot.", "They add some salt and taste the food.", "The family is together, and it saves money."],
  },
  4: {
    yourTurn: ['Do you take a shower in the morning or at night?', 'How long do you spend in the bathroom in the morning?', 'What do you need to buy for the bathroom?'],
    notice: [
      "Where's my toothbrush? — It's next to the mirror.",
      'under the sink · in the drawer · next to the mirror - حروف المكان.',
      'Have you seen my comb? - هل رأيت مشطي؟',
    ],
    extra: [['🚰','tap','الصنبور'],['🧻','toilet paper','ورق المرحاض'],['💅','nail clippers','قصّاصة الأظافر'],['🚰','sink','المغسلة'],['🧽','sponge','إسفنجة'],['🧴','body lotion','مرطّب الجسم']],
    tip: [
      'Stick small notes with English words on things in your bathroom. - ألصق أوراقًا صغيرة بأسماء الأشياء على أغراض حمّامك.',
      'Describe what you are doing while you do it. - صِف ما تفعله وأنت تفعله.',
    ],
    readNotice: ["Most people brush their teeth twice a day.", "They use shampoo for their hair.", "A tidy bathroom saves time."],
    questions: ["What are four important things in a bathroom?", "When do most people brush their teeth?", "What do people use for their hair in the shower?", "Why is a tidy bathroom useful?"],
    answers: ["A toothbrush, toothpaste, soap and a clean towel.", "In the morning and again before bed.", "Shampoo, and sometimes conditioner.", "It saves time, especially when people share it."],
  },
  5: {
    yourTurn: ['Do you wash your clothes at home or at the laundry?', 'Who irons the clothes in your house?', 'Which of your clothes need dry cleaning?'],
    notice: [
      "It'll be ready on Tuesday. - نستعمل on مع الأيام.",
      'Can I pick it up after five? - pick up تعني يستلم.',
      'Do I need to pay now? - هل عليّ أن أدفع الآن؟',
    ],
    extra: [['🧥','coat','معطف'],['🧣','scarf','وشاح'],['🛏️','sheets','أغطية السرير'],['🔘','button','زر'],['🛌','pillowcases','أغلفة الوسائد'],['🛌','blanket','بطانية']],
    tip: [
      'Keep your receipt: you need it to pick up your clothes. - احتفظ بالإيصال: تحتاجه لاستلام ملابسك.',
      'Show the stain and say what it is: coffee, tea, oil. - أشر إلى البقعة وقل ما هي.',
    ],
    readNotice: ["It is better to clean a stain quickly.", "A good jacket goes to the dry cleaner.", "They iron the shirt and use a hanger."],
    questions: ["What do people use to wash clothes?", "Where does a good jacket usually go?", "Why should you clean a stain quickly?", "What do people do with a shirt before wearing it?"],
    answers: ["Some detergent.", "To the dry cleaner.", "It is easier before it dries.", "They iron it and put it on a hanger."],
  },
  6: {
    yourTurn: ['What is your favourite restaurant?', 'What do you usually order there?', 'Do you like spicy food?'],
    notice: [
      "I'll have the chicken. / I'd like the fish. - لتطلب طبقك.",
      'Is it spicy? Does it come with rice? - لتسأل عن الطبق.',
      'Could we have the bill, please? - لتطلب الفاتورة.',
    ],
    extra: [['🍟','chips','بطاطس مقلية'],['🧂','salt and pepper','الملح والفلفل'],['🍹','fresh juice','عصير طازج'],['🥄','spoon','ملعقة'],['🥫','mayonnaise','مايونيز'],['🍅','ketchup','كاتشب']],
    tip: [
      'Wait for the waiter to show you to a table. - انتظر النادل ليرشدك إلى طاولة.',
      'If there is a problem, say it politely: Excuse me, I ordered the fish. - إن كانت هناك مشكلة، قلها بأدب.',
    ],
    readNotice: ["You make a booking for a table.", "A starter, a main course and a dessert.", "Most people leave a tip."],
    questions: ["How do people get a table?", "What does a normal meal have?", "What do you ask for at the end?", "How much is a normal tip?"],
    answers: ["They make a booking or just walk in.", "A starter, a main course and a dessert.", "The bill.", "About ten percent."],
  },
  7: {
    yourTurn: ['How often do you go to the supermarket?', 'What do you always buy?', 'Do you take a basket or a cart?'],
    notice: [
      "Where can I find the milk? — It's in aisle four.",
      'Do you have this in a larger pack? - لتطلب عبوة أكبر.',
      "It's twenty percent off. - عليه تخفيض بعشرين في المئة.",
    ],
    extra: [['🧈','butter','زبدة'],['🫒','olive oil','زيت الزيتون'],['🧼','washing powder','مسحوق الغسيل'],['🥫','a can of tomatoes','علبة طماطم'],['🤧','tissues','مناديل ورقية'],['🗑️','bin bags','أكياس القمامة']],
    tip: [
      'Write your shopping list in English before you go. - اكتب لائحة مشترياتك بالإنجليزية قبل أن تذهب.',
      'Read the labels on the shelves: price, kilo, discount. - اقرأ الملصقات على الرفوف: الثمن والكيلو والتخفيض.',
    ],
    readNotice: ["Customers take a cart or a basket.", "Look at the price and the expiry date.", "You can pay by card."],
    questions: ["What do customers take at the entrance?", "What do smart shoppers look at?", "What does the cashier scan?", "What can people do when there is a queue?"],
    answers: ["A shopping cart or a basket.", "The price and the expiry date.", "The barcode of each item.", "Use the self-checkout."],
  },
  8: {
    yourTurn: ['What bread do you usually buy?', 'How many loaves does your family eat every day?', 'What is your favourite pastry?'],
    notice: [
      "What's fresh today? - ما الطازج اليوم؟",
      "They're six dirhams each. - each تعني للواحدة.",
      "We're out of it today. - نفد اليوم.",
    ],
    extra: [['👨‍🍳','baker','الخبّاز'],['🔥','oven','فرن'],['🥖','crust','القشرة'],['🌾','flour','دقيق'],['🍪','biscuits','بسكويت'],['🧁','cupcake','كعكة صغيرة']],
    tip: [
      'Go early: the bread is freshest in the morning. - اذهب باكرًا: الخبز أطزج في الصباح.',
      'Count with the baker: one loaf, two loaves, six croissants. - تدرّب على العدّ مع الخبّاز.',
    ],
    readNotice: ["A bakery opens very early.", "A baguette, a loaf, sesame bread…", "People buy it by the loaf or by the slice."],
    questions: ["Why does a bakery open early?", "What kinds of bread do bakeries sell?", "What does a good loaf have?", "How do people buy bread?"],
    answers: ["People want fresh bread for breakfast.", "A baguette, a loaf, whole-wheat bread and sesame bread.", "A crisp crust and a soft inside.", "By the loaf or by the slice."],
  },
  9: {
    yourTurn: ['What size do you usually wear?', 'What colour do you like for your clothes?', 'Where do you buy your clothes?'],
    notice: [
      'Can I try it on? - هل يمكنني تجربتها؟',
      "It's a little too small. - too قبل الصفة تعني مشكلة.",
      'It looks good on you. - تبدو جميلة عليك.',
    ],
    extra: [['🧢','cap','قبّعة'],['🩳','shorts','سروال قصير'],['👜','handbag','حقيبة يد'],['🧤','gloves','قفّازات'],['👛','wallet','محفظة'],['🪢','belt','حزام']],
    tip: [
      'Know your size before you go: S, M, L, XL. - اعرف مقاسك قبل أن تذهب.',
      'Always keep the receipt for an exchange or a refund. - احتفظ دائمًا بالإيصال للاستبدال أو الاسترجاع.',
    ],
    readNotice: ["Always try on the clothes.", "It is too small. / Do you have a larger size?", "Keep the receipt."],
    questions: ["What helps when you buy clothes?", "Where do people try on clothes?", "What can you do when an item is too small?", "Why should you keep the receipt?"],
    answers: ["Knowing your size.", "In the fitting room.", "Ask for another size.", "To get a refund or to exchange the item."],
  },
  10: {
    yourTurn: ['Where do you meet your friends?', 'What do you do together at the weekend?', 'When did you last see an old friend?'],
    notice: [
      "It's been a while! - مضت مدة!",
      "How have you been? — I've been good, thanks.",
      'Are you free this weekend? - لتقترح لقاءً.',
    ],
    extra: [['🎂','birthday','عيد ميلاد'],['⚽','football','كرة القدم'],['🎉','party','حفلة'],['📸','photo','صورة'],['🎤','concert','حفل موسيقي'],['💒','wedding','عرس']],
    tip: [
      'Answer, then ask back: And you? What about you? - أجب، ثم اسأل صديقك أيضًا.',
      'End politely: I should get going. Take care! - أنهِ الحديث بلطف.',
    ],
    readNotice: ["Keep in touch. / Catch up. / Hang out.", "It is polite to cancel early.", "Let's reschedule for another day."],
    questions: ["How do many people keep in touch?", "What do friends talk about when they catch up?", "What is polite when plans change?", "What is a good surprise for a friend?"],
    answers: ["With a short message or a call.", "Work, family and plans for the weekend.", "To cancel early and reschedule.", "An invitation."],
  },
  11: {
    yourTurn: ['How often do you get a haircut?', 'How do you like your hair?', 'How much is a haircut in your town?'],
    notice: [
      'Just a little shorter, please. - أقصر قليلًا فقط، من فضلك.',
      'Shorter on the sides, longer on top. - أقصر على الجانبين، أطول في الأعلى.',
      'Not too short, please. - ليس قصيرًا جدًا، من فضلك.',
    ],
    extra: [['🌊','wavy','مموّج'],['🎀','ponytail','ذيل الحصان'],['🪮','comb','مشط'],['💨','hair spray','بخّاخ الشعر'],['🧔','sideburns','السوالف'],['🧴','hair wax','شمع الشعر']],
    tip: [
      'Show a photo of the haircut you want. - أرِ الحلاق صورة للقصّة التي تريدها.',
      'Look in the mirror and ask for small changes. - انظر في المرآة واطلب تعديلات صغيرة.',
    ],
    readNotice: ["Book an appointment.", "Shorter on the sides, longer on top.", "Say so politely."],
    questions: ["What is better to do before going to a busy salon?", "What does the barber ask?", "What do many men do with their beard?", "What can you do if the haircut is not right?"],
    answers: ["Book an appointment.", "How you want your hair.", "They trim it or have a shave.", "Say so politely, and the barber will fix it."],
  },
  12: {
    yourTurn: ['What do you do when you have a cold?', 'Is there a pharmacy near your house?', 'Do you prefer tablets or syrup?'],
    notice: [
      "I've had it for three days. - نستعمل for مع المدة.",
      'How often should I take it? — Three times a day.',
      "Don't drive after you take it. - لا تَقُد السيارة بعد تناوله.",
    ],
    extra: [['😷','face mask','كمّامة'],['🧶','cotton wool','قطن طبي'],['🧴','mouthwash','غسول الفم'],['🍬','cough drops','حلوى السعال'],['💄','lip balm','مرطّب الشفاه'],['🧴','hand sanitiser','معقّم اليدين']],
    tip: [
      'Always read the label before you take a medicine. - اقرأ دائمًا الملصق قبل تناول أي دواء.',
      'Tell the pharmacist about your other medicines and allergies. - أخبر الصيدلي بأدويتك الأخرى وبالحساسية.',
    ],
    readNotice: ["How long have you had it?", "Three times a day, after meals.", "If you do not feel better, see a doctor."],
    questions: ["Where do many people go for a small health problem?", "What should you tell the pharmacist?", "What does the dose tell you?", "What needs a prescription?"],
    answers: ["To the pharmacy.", "How long you have had the problem and if you have a fever.", "How much to take and when.", "An antibiotic."],
  },
  13: {
    yourTurn: ['When did you last see a doctor?', 'Do you have any allergies?', 'What do you do when you have a fever?'],
    notice: [
      "I'd like to make an appointment. - أودّ حجز موعد.",
      'It started three days ago. - مع الماضي نستعمل ago بعد المدة.',
      'Does it hurt here? — Yes, a little.',
    ],
    extra: [['💉', 'injection', 'حقنة'], ['🩻', 'X-ray', 'صورة بالأشعة'], ['🦷', 'dentist', 'طبيب الأسنان'], ['🚑', 'ambulance', 'سيارة إسعاف'], ['🩹', 'bandage', 'ضمادة'], ['🫁', 'breathe', 'يتنفّس']],
    tip: [
      'Before you go, write your symptoms in English. - قبل أن تذهب، اكتب أعراضك بالإنجليزية.',
      'Say when it started: two days ago, last night. - قل متى بدأ: منذ يومين، البارحة ليلًا.',
    ],
    readNotice: ["Call the clinic and make an appointment.", "When did it start?", "Take the prescription to the pharmacy."],
    questions: ["What is the first step when you are not feeling well?", "What does the nurse check?", "What does the doctor ask about?", "What do you take to the pharmacy?"],
    answers: ["Call the clinic and make an appointment.", "Your temperature and blood pressure.", "Your symptoms, when they started and any allergy.", "The prescription."],
  },
  14: {
    yourTurn: ['Do you prefer the market or the supermarket?', 'What do you usually buy at the market?', 'Do you ask for a better price?'],
    notice: [
      'How much are these? — Twenty-five dirhams a kilo.',
      'Give me half a kilo, please. - أعطني نصف كيلوغرام، من فضلك.',
      'Can you make it fifty? - هل يمكنك أن تجعله خمسين؟',
    ],
    extra: [['🥔','potatoes','بطاطس'],['🧅','onions','بصل'],['🥕','carrots','جزر'],['🍌','bananas','موز'],['🍊','oranges','برتقال'],['🌿','mint','نعناع']],
    tip: [
      'Ask the price first, then decide the quantity. - اسأل عن الثمن أولًا، ثم حدّد الكمية.',
      'Smile and stay polite when you ask for a better price. - ابتسم وكن مهذّبًا عندما تطلب سعرًا أفضل.',
    ],
    readNotice: ["Can you give me a better price?", "A kilo or half a kilo.", "A good bargain makes everyone happy."],
    questions: ["What do stalls sell?", "What can you do about the price?", "What do you check about the fruit?", "What should you look at when the seller weighs the fruit?"],
    answers: ["Tomatoes, olives, spices, mint and fruit.", "Haggle and ask for a better price.", "That it is ripe.", "The scale."],
  },
  15: {
    yourTurn: ['How do you go to work or school?', 'Do you prefer the bus, the train or a taxi?', 'Where would you like to go by train?'],
    notice: [
      'How much is the fare? - كم ثمن الرحلة؟',
      "I'd like a return ticket to Rabat. - أريد تذكرة ذهاب وإياب إلى الرباط.",
      'Where should I get off? - أين يجب أن أنزل؟',
    ],
    extra: [['🧍','passenger','راكب'],['🚉','station','المحطة'],['📟','meter','العدّاد'],['🚲','bike','درّاجة'],['⛑️','helmet','خوذة'],['🚇','subway','مترو الأنفاق']],
    tip: [
      'Check the departure board for your platform. - تحقّق من لوحة المغادرة لتعرف رصيفك.',
      'Ask the driver to tell you when to get off. - اطلب من السائق أن يخبرك متى تنزل.',
    ],
    readNotice: ["A single ticket / A return ticket.", "Check the timetable and the platform.", "Listen for the next stop."],
    questions: ["What does a taxi fare depend on?", "Where can you buy a train ticket?", "What should you check before a train?", "What do you do on a bus to get off?"],
    answers: ["On the meter, or on the price you agree.", "At the ticket office or at a ticket machine.", "The timetable and the platform.", "Listen for the next stop and press the button early."],
  },
  16: {
    yourTurn: ['What is the nearest shop to your house?', 'How do you get there from your home?', 'How long does it take you on foot?'],
    notice: [
      'Go straight. Turn left. Turn right. - امشِ إلى الأمام، انعطف يسارًا، انعطف يمينًا.',
      "It's next to the hotel, opposite the café. - بجانب الفندق، مقابل المقهى.",
      "You can't miss it. - لن تخطئه.",
    ],
    extra: [['🌉','bridge','جسر'],['🚇','tunnel','نفق'],['⛲','fountain','نافورة'],['🟦','square','ساحة'],['💡','lamp post','عمود إنارة'],['🏛️','town hall','دار البلدية']],
    tip: [
      'Repeat the directions to check you understand. - كرّر التعليمات لتتأكّد أنك فهمت.',
      'Use landmarks: the hotel, the bank, the traffic lights. - استعمل المعالم: الفندق والبنك وإشارة المرور.',
    ],
    readNotice: ["Where is the nearest pharmacy?", "Turn left at the traffic lights.", "Can you say that again, please?"],
    questions: ["How do people usually start to ask for directions?", "What do people listen for?", "What do you do at a dead end?", "What can you do if you do not understand?"],
    answers: ["With \"Excuse me, where is the nearest…\"", "Landmarks: a corner, a roundabout, a junction or the traffic lights.", "Turn around.", "Ask the person to say it again, slowly."],
  },
  17: {
    yourTurn: ['When did you last stay at a hotel?', 'What do you need in a hotel room?', 'Do you like a hotel with breakfast included?'],
    notice: [
      "I'd like to check in, please. - أودّ تسجيل الدخول، من فضلك.",
      'Is breakfast included? - هل الفطور مشمول؟',
      "The air conditioning isn't working. - مكيّف الهواء لا يعمل.",
    ],
    extra: [['🛎️','room service','خدمة الغرف'],['🌆','view','إطلالة'],['🧳','suitcase','حقيبة سفر'],['⏰','wake-up call','مكالمة إيقاظ'],['🧺','towels','مناشف'],['🍫','minibar','ميني بار']],
    tip: [
      'Keep your room number and your key card with you. - احتفظ برقم غرفتك وبطاقتها معك.',
      'Call reception when something is not working. - اتصل بالاستقبال عندما لا يعمل شيء ما.',
    ],
    readNotice: ["I have a reservation.", "Breakfast is included.", "Check-out is at twelve."],
    questions: ["What do you receive at the reception?", "What does housekeeping do?", "What should you do if something does not work?", "When is check-out usually?"],
    answers: ["A key card.", "It cleans the room every day.", "Call the reception and explain the problem.", "At twelve."],
  },
  18: {
    yourTurn: ['Do you prefer to pay in cash or by card?', 'How often do you use an ATM?', 'What do you do to keep your card safe?'],
    notice: [
      "I'd like to withdraw / deposit / transfer money. - أريد أن أسحب / أودع / أحوّل المال.",
      'Is there a fee for the transfer? - هل توجد رسوم على التحويل؟',
      'Where do I sign? — At the bottom.',
    ],
    extra: [['📝','form','استمارة'],['🪪','ID','بطاقة الهوية'],['🪙','coins','قطع نقدية'],['💵','banknotes','أوراق نقدية'],['💶','euros','يورو'],['🏦','branch','فرع البنك']],
    tip: [
      'Never tell anyone your PIN. - لا تخبر أحدًا برقمك السري أبدًا.',
      'Keep your receipts and check your balance. - احتفظ بإيصالاتك وتحقّق من رصيدك.',
    ],
    readNotice: ["I'd like to withdraw / deposit…", "Is there a fee for the transfer?", "Never share your PIN."],
    questions: ["What can people do at an ATM?", "What do you need to deposit money?", "Is there a fee for a transfer?", "What should you never share?"],
    answers: ["Withdraw cash or check their balance.", "A form and your ID.", "Often there is a small fee.", "Your PIN."],
  },
  19: {
    yourTurn: ['Do you prefer calls or messages?', 'Who do you call every day?', 'What do you say when you are running late?'],
    notice: [
      'Is this Sara? — Yes, speaking.',
      "I'll call you back in a minute. - سأعاود الاتصال بك بعد دقيقة.",
      "I'm running late. I'm on my way. - أنا متأخّر. أنا في الطريق.",
    ],
    extra: [['🔋', 'battery', 'بطارية'], ['🔌', 'charger', 'شاحن'], ['🎤', 'voice message', 'رسالة صوتية'], ['📹', 'video call', 'مكالمة فيديو'], ['👥', 'group chat', 'مجموعة دردشة'], ['😀', 'emoji', 'رمز تعبيري']],
    tip: [
      'Send short, clear messages: On my way. See you at eight. - أرسل رسائل قصيرة وواضحة.',
      'On the phone, give your name with This is… - في الهاتف، قدّم نفسك بعبارة This is ثم اسمك.',
    ],
    readNotice: ["Is now a good time to talk?", "I'll call you back.", "I'm running late. / I'm on my way."],
    questions: ["How does a good call start?", "What do people say when the connection is bad?", "What can people send instead of a long text?", "What do people send when they are late?"],
    answers: ["With \"Is now a good time to talk?\"", "\"I'll call you back.\"", "A voice message.", "Their location."],
  },
}

// Round two: six more extra words a unit (the vocabulary page holds twelve).
for (const [n, r] of Object.entries(ROUND2)) EXTRAS[Number(n)].extra = [...EXTRAS[Number(n)].extra, ...r.extraAdd]
