/**
 * What a Shortcut day adds to its sentences (days.ts): WORDS with a picture and a CONVERSATION (two speakers,
 * A and B; the student takes one role and films it), both growing so the student feels the progress: 8 words and 6
 * lines in week 1, 10 words and 8 lines on days 7-18, 12 words and 10 lines from day 19 (every word has one of the
 * book's drawings; added lines go in A/B pairs, before the goodbye), and a SPEECH topic with three cue words. The
 * speech grows from 20 seconds on day 1 to 60 on day 30 (speechSeconds). Rows: words "en|ar|emoji", talk lines
 * "en|ar" (A speaks first, then B, and so on), speech "topic|arabic topic|cue; cue; cue".
 */

export interface Word { en: string; ar: string; pic: string; /** the book's own drawing of the word, when it has one */ img?: string }
export interface Line { who: 'A' | 'B'; en: string; ar: string }
export interface DayContent { words: Word[]; talk: Line[]; speech: { topic: string; ar: string; cues: string[] }; seconds: number; scene: string }

import { BOOK_PICTURES } from '../book-pictures'
const slug = (w: string) => w.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-')

/** The wide scene drawn for each day's conversation: LA KAART's t01–t34 and PIIRMI's p01–p19 (public/books/lakaart/talks). */
const SCENES = ['t01', 't04', 't06', 't07', 't31', 't08', 't10', 'p02', 'p06', 't28', 'p14', 'p09', 'p16', 'p15', 't25', 'p12', 'p13', 't26', 'p19', 't30', 't24', 't22', 'p17', 'p10', 't19', 't27', 't32', 'p18', 't21', 't33']

/** 20 seconds on day 1, 60 on day 30, in steps of five. */
export const speechSeconds = (day: number) => Math.round((20 + ((day - 1) * 40) / 29) / 5) * 5

type R = [string[], string[], string]
const D: R[] = [
  [['hello|مرحبًا|👋', 'name|اسم|🏷️', 'friend|صديق|🧑‍🤝‍🧑', 'morning|صباح|🌅', 'night|ليل|🌙', 'thanks|شكرًا|🙏', 'fine|بخير|😊', 'tomorrow|غدًا|📅'],
   ['Hello! What’s your name?|مرحبًا! ما اسمك؟', 'My name is Sara. And you?|اسمي سارة. وأنت؟', 'I’m Omar. Nice to meet you.|أنا عمر. تشرفت بمعرفتك.', 'Nice to meet you too. How are you?|وأنا أيضًا. كيف حالك؟', 'I’m fine, thanks. And you?|أنا بخير شكرًا. وأنت؟', 'Fine. See you tomorrow!|بخير. أراك غدًا!'],
   'Introduce yourself|قدّم نفسك|my name; how I am; nice to meet you'],
  [['country|بلد|🌍', 'city|مدينة|🏙️', 'Morocco|المغرب|🇲🇦', 'live|أسكن|🏠', 'speak|أتكلّم|🗣️', 'Arabic|العربية|🔤', 'French|الفرنسية|🥖', 'learn|أتعلّم|📚'],
   ['Where are you from?|من أين أنت؟', 'I’m from Morocco. And you?|أنا من المغرب. وأنت؟', 'I’m from Spain, but I live in Casablanca.|أنا من إسبانيا لكنني أسكن في الدار البيضاء.', 'Do you speak Arabic?|هل تتكلّم العربية؟', 'A little. I’m learning it.|قليلًا. أنا أتعلّمها.', 'That’s great! Good luck.|هذا رائع! بالتوفيق.'],
   'Where I’m from|من أين أنا|my country; my city; languages I speak'],
  [['number|رقم|🔢', 'phone|هاتف|📱', 'old|عمره/كبير|🎂', 'year|سنة|📆', 'one|واحد|1️⃣', 'ten|عشرة|🔟', 'twenty|عشرون|2️⃣', 'repeat|يعيد|🔁'],
   ['What’s your phone number?|ما رقم هاتفك؟', 'It’s zero six, one two, three four.|رقمي صفر ستة، اثنا عشر، أربعة وثلاثون.', 'Can you repeat that, please?|هل يمكن أن تعيد ذلك من فضلك؟', 'Zero six, one two, three four.|صفر ستة، اثنا عشر، أربعة وثلاثون.', 'How old are you?|كم عمرك؟', 'I’m twenty-five years old.|عمري خمسة وعشرون عامًا.'],
   'My age and my number|عمري ورقمي|my age; my phone number; my birthday'],
  [['mother|أم|👩', 'father|أب|👨', 'brother|أخ|👦', 'sister|أخت|👧', 'family|عائلة|👨‍👩‍👧', 'baby|طفل|👶', 'love|أحب|❤️', 'together|معًا|🤝'],
   ['Who is this in the photo?|من هذا في الصورة؟', 'This is my mother. She is a teacher.|هذه أمي. هي معلمة.', 'And who is this?|ومن هذا؟', 'That’s my brother. He is ten.|هذا أخي. عمره عشر سنوات.', 'You have a nice family!|عائلتك جميلة!', 'Thank you. I love them.|شكرًا. أحبهم.'],
   'My family|عائلتي|who is in my family; their jobs; what I love'],
  [['job|عمل|💼', 'student|طالب|🎓', 'teacher|معلم|👩‍🏫', 'shop|محل|🏪', 'office|مكتب|🏢', 'boss|مدير|🧑‍💼', 'start|أبدأ|▶️', 'finish|أنتهي|🏁'],
   ['What do you do?|ماذا تعمل؟', 'I’m a student. I study at university.|أنا طالب. أدرس في الجامعة.', 'What do you study?|ماذا تدرس؟', 'I study business. And you?|أدرس التجارة. وأنت؟', 'I work in a shop. I start at nine.|أعمل في محل. أبدأ في التاسعة.', 'Nice! Do you like your job?|رائع! هل تحب عملك؟'],
   'My work or study|عملي أو دراستي|what I do; where; when I start'],
  [['review|مراجعة|🔄', 'again|مرة أخرى|🔁', 'sister|أخت|👧', 'city|مدينة|🏙️', 'student|طالب|🎓', 'phone|هاتف|📱', 'goodbye|إلى اللقاء|👋', 'thank you|شكرًا|🙏'],
   ['Hi! I’m Omar. Nice to meet you.|مرحبًا! أنا عمر. تشرفت بمعرفتك.', 'Nice to meet you, Omar. I’m Sara.|تشرفت بمعرفتك عمر. أنا سارة.', 'Where are you from, Sara?|من أين أنت سارة؟', 'I’m from Rabat. I’m a student.|أنا من الرباط. أنا طالبة.', 'Great. Can I have your number?|رائع. هل لي برقمك؟', 'Sure! Thank you. Goodbye!|طبعًا! شكرًا. إلى اللقاء!'],
   'Introduce yourself fully|قدّم نفسك كاملًا|name and city; age and family; work or study'],
  [['time|وقت|⏰', 'clock|ساعة|🕒', 'hour|ساعة زمنية|⌛', 'half|نصف|➗', 'early|باكرًا|🌄', 'late|متأخر|🐢', 'lunch|غداء|🍽️', 'sleep|أنام|😴', 'evening|مساء|🌆', 'week|أسبوع|🗓️'],
   ['Excuse me, what time is it?|عفوًا، كم الساعة؟', 'It’s half past eight.|الساعة الثامنة والنصف.', 'Oh no, I’m late for work!|يا إلهي، أنا متأخر عن العمل!', 'What time do you start?|متى تبدأ؟', 'At nine. I wake up at seven.|في التاسعة. أستيقظ في السابعة.', 'Do you work every day?|هل تعمل كل يوم؟', 'Five days a week. I’m free in the evening.|خمسة أيام في الأسبوع. أنا متفرغ في المساء.', 'Good luck! Have a nice day.|بالتوفيق! نهارك سعيد.'],
   'My day|يومي|when I wake up; when I have lunch; when I sleep'],
  [['coffee|قهوة|☕', 'tea|شاي|🍵', 'milk|حليب|🥛', 'sugar|سكر|🍬', 'water|ماء|💧', 'cake|كعكة|🍰', 'bill|حساب|🧾', 'menu|قائمة|📋', 'juice|عصير|🧃', 'croissant|كرواسون|🥐'],
   ['Good morning. What would you like?|صباح الخير. ماذا تريد؟', 'Can I have a coffee, please?|هل لي بقهوة من فضلك؟', 'With milk or without?|بالحليب أم بدونه؟', 'With milk, no sugar. And a cake.|بالحليب بدون سكر. وكعكة.', 'Anything else? We have fresh juice.|شيء آخر؟ عندنا عصير طازج.', 'No, thanks. Maybe a croissant.|لا شكرًا. ربما كرواسون.', 'That’s thirty dirhams.|هذا ثلاثون درهمًا.', 'Here you are. Thank you!|تفضّل. شكرًا!'],
   'At the café|في المقهى|what I order; how I like it; how much|'],
  [['table|طاولة|🪑', 'chicken|دجاج|🍗', 'fish|سمك|🐟', 'salad|سلطة|🥗', 'bread|خبز|🍞', 'delicious|لذيذ|😋', 'hungry|جائع|🤤', 'order|أطلب|📝', 'soup|حساء|🍲', 'waiter|نادل|🧑‍🍳'],
   ['A table for two, please.|طاولة لشخصين من فضلك.', 'Sure. Here is the menu.|طبعًا. هذه القائمة.', 'I’d like the chicken tagine.|أريد طاجين الدجاج.', 'Would you like a soup first?|هل تريد حساءً أولًا؟', 'Yes, a vegetable soup, please.|نعم، حساء خضر من فضلك.', 'And for you, madam?|وأنتِ سيدتي؟', 'The fish and a salad, please.|السمك وسلطة من فضلك.', 'It was delicious. The bill, please.|كان لذيذًا. الحساب من فضلك.'],
   'My favourite meal|وجبتي المفضلة|what I eat; where; why I like it'],
  [['price|ثمن|🏷️', 'cheap|رخيص|👍', 'expensive|غالٍ|💸', 'dirham|درهم|💰', 'buy|أشتري|🛒', 'sell|أبيع|🤝', 'size|مقاس|📏', 'colour|لون|🎨', 'money|مال|💵', 'wallet|محفظة|👛'],
   ['How much is this bag?|بكم هذه الحقيبة؟', 'It’s two hundred dirhams.|مئتا درهم.', 'Is it real leather?|هل هي جلد حقيقي؟', 'Yes, and there’s a wallet inside.|نعم، وفي داخلها محفظة.', 'That’s too expensive.|هذا غالٍ جدًا.', 'For you, one hundred and fifty.|لك بمئة وخمسين.', 'Can you make it one hundred?|هل تجعلها مئة؟', 'OK, one hundred and twenty. Deal?|حسنًا، مئة وعشرون. اتفقنا؟'],
   'Shopping|التسوّق|what I want to buy; the price; my decision'],
  [['market|سوق|🧺', 'shirt|قميص|👕', 'shoes|حذاء|👟', 'big|كبير|⬆️', 'small|صغير|⬇️', 'cash|نقدًا|💵', 'card|بطاقة|💳', 'bag|كيس|🛍️', 'fruit|فاكهة|🍎', 'vegetables|خضر|🥕'],
   ['Hello. Can I help you?|مرحبًا. هل أساعدك؟', 'I’m just looking, thanks.|أنا أتفرّج فقط شكرًا.', 'Do you have this shirt in a bigger size?|هل عندك هذا القميص بمقاس أكبر؟', 'Yes. Do you want to try it on?|نعم. هل تريد تجربته؟', 'Yes, please. I’ll take it.|نعم من فضلك. سآخذه.', 'Anything else? We have fresh fruit too.|شيء آخر؟ عندنا فاكهة طازجة أيضًا.', 'No, thank you. How much is it?|لا شكرًا. بكم هو؟', 'Cash or card?|نقدًا أم بالبطاقة؟'],
   'A day at the market|يوم في السوق|where I go; what I buy; what I like there'],
  [['shopping|تسوّق|🛍️', 'give|أعطي|🎁', 'take|آخذ|✋', 'want|أريد|🙋', 'look|أنظر|👀', 'pay|أدفع|💳', 'change|الباقي|🪙', 'receipt|وصل|🧾', 'customer|زبون|🧍', 'cashier|أمين الصندوق|🧾'],
   ['Good morning. Can I see this, please?|صباح الخير. هل أرى هذا من فضلك؟', 'Of course. It’s eighty dirhams.|طبعًا. ثمنه ثمانون درهمًا.', 'That’s expensive. Can you make it cheaper?|هذا غالٍ. هل تخفّض الثمن؟', 'Seventy, and that’s my last price.|سبعون وهذا آخر ثمن.', 'Sixty? I’m a good customer!|ستون؟ أنا زبون جيد!', 'OK, sixty-five, just for you.|حسنًا، خمسة وستون، لك فقط.', 'OK, I’ll take it. Here you are.|حسنًا سآخذه. تفضّل.', 'Thank you. Have a nice day!|شكرًا. نهارك سعيد!'],
   'Tell a shopping story|احكِ قصة تسوّق|what I bought; how I bargained; the final price'],
  [['street|شارع|🛣️', 'corner|زاوية|↪️', 'left|يسار|⬅️', 'right|يمين|➡️', 'straight|مباشرة|⬆️', 'near|قريب|📍', 'far|بعيد|🛤️', 'station|محطة|🚉', 'bank|بنك|🏦', 'map|خريطة|🗺️'],
   ['Excuse me, where is the station?|عفوًا، أين المحطة؟', 'Go straight, then turn left.|امشِ مباشرة ثم انعطف يسارًا.', 'Is it far from here?|هل هي بعيدة من هنا؟', 'No, it’s five minutes on foot.|لا، خمس دقائق مشيًا.', 'Can you show me on the map?|هل يمكن أن تريني على الخريطة؟', 'Sure. We are here, and the station is here.|طبعًا. نحن هنا والمحطة هنا.', 'Is it next to the bank?|هل هي بجانب البنك؟', 'Yes, you can’t miss it. Thank you!|نعم لن تخطئها. شكرًا!'],
   'Giving directions|إعطاء الاتجاهات|where I start; turn left or right; where it is'],
  [['taxi|طاكسي|🚕', 'driver|سائق|🧑‍✈️', 'airport|مطار|✈️', 'meter|عدّاد|⏱️', 'stop|توقف|🛑', 'fast|سريع|⚡', 'slow|بطيء|🐌', 'minutes|دقائق|🕑', 'address|عنوان|📍', 'traffic|زحمة السير|🚦'],
   ['To the airport, please.|إلى المطار من فضلك.', 'Sure. Get in.|طبعًا. اركب.', 'How long will it take?|كم سيستغرق من الوقت؟', 'About thirty minutes.|حوالي ثلاثين دقيقة.', 'Is there a lot of traffic today?|هل هناك زحمة كبيرة اليوم؟', 'A little, but it’s OK.|قليلًا، لكن لا بأس.', 'Please turn on the meter.|من فضلك شغّل العدّاد.', 'Please stop here. How much is it?|من فضلك توقف هنا. كم الأجرة؟'],
   'A taxi ride|رحلة طاكسي|where I go; how long; how much I pay'],
  [['train|قطار|🚆', 'bus|حافلة|🚌', 'ticket|تذكرة|🎫', 'platform|رصيف|🛤️', 'seat|مقعد|💺', 'leave|يغادر|🚪', 'arrive|يصل|🏁', 'delay|تأخير|⏳', 'passenger|مسافر|🧑‍💼', 'suitcase|حقيبة سفر|🧳'],
   ['One ticket to Marrakech, please.|تذكرة إلى مراكش من فضلك.', 'Single or return?|ذهاب أم ذهاب وإياب؟', 'Return, please. What time does it leave?|ذهاب وإياب. متى يغادر؟', 'At ten past nine, platform three.|التاسعة وعشر دقائق، الرصيف الثالث.', 'Can I take my suitcase on the train?|هل يمكنني أخذ حقيبتي في القطار؟', 'Yes, of course. Have a good trip.|نعم طبعًا. رحلة سعيدة.', 'Excuse me, is this seat free?|عفوًا، هل هذا المقعد فارغ؟', 'Yes. The train is late today.|نعم. القطار متأخر اليوم.'],
   'A trip by train|رحلة بالقطار|where I go; what time; how I feel'],
  [['pharmacy|صيدلية|💊', 'headache|صداع|🤕', 'cold|زكام|🤧', 'cough|سعال|😷', 'medicine|دواء|💉', 'pain|ألم|😣', 'twice|مرتين|✌️', 'safe|آمن|✅', 'tablets|أقراص|💊', 'prescription|وصفة طبية|📄'],
   ['Hello. How can I help you?|مرحبًا. كيف أساعدك؟', 'I have a headache and a cold.|عندي صداع وزكام.', 'Take this medicine twice a day.|خذ هذا الدواء مرتين في اليوم.', 'Before or after meals?|قبل الأكل أم بعده؟', 'After meals. Drink a lot of water.|بعد الأكل. اشرب ماءً كثيرًا.', 'Do I need a prescription?|هل أحتاج وصفة طبية؟', 'No. But if it doesn’t stop, see a doctor.|لا. لكن إن لم يتوقف فاذهب إلى الطبيب.', 'Thank you. How much is it?|شكرًا. كم الثمن؟'],
   'At the pharmacy|في الصيدلية|what hurts; what I need; how I take it'],
  [['doctor|طبيب|🩺', 'fever|حمّى|🌡️', 'stomach|معدة|🫃', 'sick|مريض|🤒', 'allergy|حساسية|🤧', 'rest|راحة|🛌', 'healthy|صحي|🥦', 'hospital|مستشفى|🏥', 'nurse|ممرّض|🧑‍⚕️', 'appointment|موعد|📅'],
   ['Good morning, doctor. I don’t feel well.|صباح الخير دكتور. لا أشعر أنني بخير.', 'What’s the problem?|ما المشكلة؟', 'My stomach hurts and I have a fever.|بطني يؤلمني وعندي حمّى.', 'Since when?|منذ متى؟', 'Since yesterday.|منذ أمس.', 'Do you have an allergy to any medicine?|هل عندك حساسية من دواء ما؟', 'No, I don’t.|لا، ليست عندي.', 'You need rest. Take this and come back.|تحتاج راحة. خذ هذا وعد إليّ.'],
   'I’m not well|لست بخير|what hurts; since when; what I do|'],
  [['lost|تائه|🧭', 'help|مساعدة|🆘', 'problem|مشكلة|⚠️', 'please|من فضلك|🙏', 'sorry|آسف|😔', 'understand|أفهم|💡', 'slowly|ببطء|🐢', 'quickly|بسرعة|🏃', 'emergency|طوارئ|🚨', 'ambulance|سيارة إسعاف|🚑'],
   ['Excuse me, I’m lost. Can you help me?|عفوًا أنا تائه. هل يمكنك مساعدتي؟', 'Of course. Where do you want to go?|طبعًا. أين تريد الذهاب؟', 'To the pharmacy. Is it near?|إلى الصيدلية. هل هي قريبة؟', 'Yes. Turn right, then go straight.|نعم. انعطف يمينًا ثم امشِ مباشرة.', 'Sorry, can you speak slowly?|آسف هل يمكنك أن تتكلم ببطء؟', 'Of course. Turn right. Then straight.|طبعًا. يمينًا. ثم مباشرة.', 'Thank you so much!|شكرًا جزيلًا!', 'You’re welcome. Feel better soon!|عفوًا. أتمنى لك الشفاء العاجل!'],
   'I need help|أحتاج مساعدة|my problem; who I ask; what they say'],
  [['call|اتصال|📞', 'message|رسالة|💬', 'hear|أسمع|👂', 'later|لاحقًا|🕰️', 'busy|مشغول|📵', 'battery|بطارية|🔋', 'signal|شبكة|📶', 'send|أرسل|📤', 'charger|شاحن|🔌', 'app|تطبيق|📲', 'voicemail|بريد صوتي|📼', 'contact|جهة اتصال|👤'],
   ['Hello, who’s calling?|مرحبًا من المتصل؟', 'Hi, it’s Sam. Can I speak to Nora?|مرحبًا أنا سام. هل أتحدث إلى نورة؟', 'Sorry, I can’t hear you well.|آسف لا أسمعك جيدًا.', 'Can you call me back later?|هل يمكنك الاتصال بي لاحقًا؟', 'Why? Is there a problem?|لماذا؟ هل هناك مشكلة؟', 'I’m busy, and the signal is bad here.|عندي شغل والشبكة ضعيفة هنا.', 'OK. Is your battery OK?|حسنًا. هل بطاريتك جيدة؟', 'No, it’s low. I need my charger.|لا، إنها ضعيفة. أحتاج شاحني.', 'Sure. I’ll send you a message.|طبعًا. سأرسل لك رسالة.', 'Thank you. Talk to you later!|شكرًا. نتكلم لاحقًا!'],
   'A phone call|مكالمة هاتفية|who I call; why; what we decide'],
  [['weekend|عطلة الأسبوع|🎉', 'free|متفرغ|🆓', 'meet|نلتقي|🤝', 'plan|خطة|🗓️', 'cinema|سينما|🎬', 'park|حديقة|🌳', 'late|متأخر|⏰', 'idea|فكرة|💡', 'beach|شاطئ|🏖️', 'tonight|الليلة|🌙', 'dinner|عشاء|🍽️', 'meeting point|مكان اللقاء|📍'],
   ['Hi! Are you free on Saturday?|مرحبًا! هل أنت متفرغ يوم السبت؟', 'Yes, I am. What’s the plan?|نعم أنا كذلك. ما الخطة؟', 'Let’s go to the cinema.|لنذهب إلى السينما.', 'Great idea! Where shall we meet?|فكرة رائعة! أين نلتقي؟', 'The film starts at seven.|يبدأ الفيلم في السابعة.', 'OK. Let’s meet early, then.|حسنًا. لنلتقِ باكرًا إذن.', 'And after the film, dinner?|وبعد الفيلم، عشاء؟', 'Yes! I know a nice place near the beach.|نعم! أعرف مكانًا جميلًا قرب الشاطئ.', 'At six, in front of the café.|في السادسة أمام المقهى.', 'Perfect. See you there!|ممتاز. نلتقي هناك!'],
   'My weekend plan|خطتي لعطلة الأسبوع|where I go; with who; what time'],
  [['like|أحب|👍', 'hate|أكره|👎', 'football|كرة القدم|⚽', 'music|موسيقى|🎵', 'spicy|حار|🌶️', 'favourite|مفضل|⭐', 'movie|فيلم|🍿', 'hobby|هواية|🎨', 'reading|القراءة|📖', 'cooking|الطبخ|🍳', 'swimming|السباحة|🏊', 'dancing|الرقص|💃'],
   ['What do you like to do?|ماذا تحب أن تفعل؟', 'I like football. And you?|أحب كرة القدم. وأنت؟', 'I don’t like football. I hate sports on TV.|لا أحب كرة القدم. أكره الرياضة على التلفاز.', 'Really? So what’s your hobby?|حقًا؟ إذن ما هوايتك؟', 'I love music. I play the guitar.|أحب الموسيقى. أعزف الغيتار.', 'Nice! I like reading and cooking.|جميل! أحب القراءة والطبخ.', 'Really? I love cooking too!|حقًا؟ أنا أيضًا أحب الطبخ!', 'What’s your favourite food?|ما طعامك المفضل؟', 'Couscous. I don’t like spicy food.|الكسكس. لا أحب الأكل الحار.', 'Me too! We are the same.|وأنا كذلك! نحن متشابهان.'],
   'What I like|ما أحب|what I like; what I don’t like; my hobby'],
  [['weather|طقس|🌦️', 'hot|حار|🔥', 'cold|بارد|❄️', 'rain|مطر|🌧️', 'sun|شمس|☀️', 'wind|ريح|💨', 'snow|ثلج|⛄', 'season|فصل|🍂', 'cloudy|غائم|☁️', 'warm|دافئ|🌤️', 'umbrella|مظلة|☂️', 'summer|صيف|🌞'],
   ['What’s the weather like today?|كيف الطقس اليوم؟', 'It’s very hot and sunny.|حار جدًا ومشمس.', 'I don’t like the heat.|لا أحب الحرّ.', 'It’s going to rain tomorrow.|ستمطر غدًا.', 'Really? Then I need my umbrella.|حقًا؟ إذن أحتاج مظلتي.', 'Yes, and it’s going to be cloudy and cold.|نعم، وسيكون الجو غائمًا وباردًا.', 'Good. I love the rain.|جيد. أحب المطر.', 'Really? I prefer the sun.|حقًا؟ أنا أفضّل الشمس.', 'What’s your favourite season?|ما فصلك المفضل؟', 'Spring. It’s never too hot or too cold.|الربيع. ليس حارًا جدًا ولا باردًا جدًا.'],
   'The weather|الطقس|today’s weather; my favourite season; why'],
  [['hotel|فندق|🏨', 'room|غرفة|🛏️', 'key|مفتاح|🔑', 'night|ليلة|🌃', 'breakfast|فطور|🥐', 'check in|تسجيل الوصول|🧳', 'wifi|واي فاي|📶', 'floor|طابق|🔼', 'reception|الاستقبال|🛎️', 'towel|منشفة|🧺', 'lift|مصعد|🛗', 'passport|جواز السفر|🛂'],
   ['Good evening. I have a reservation.|مساء الخير. لدي حجز.', 'Your name, please?|اسمك من فضلك؟', 'Omar Alami. A room for two nights.|عمر العلمي. غرفة لليلتين.', 'Here is your key. Room 305.|هذا مفتاحك. غرفة 305.', 'Is there wifi in the room?|هل يوجد واي فاي في الغرفة؟', 'Yes. The password is on the key card.|نعم. كلمة السر على بطاقة المفتاح.', 'Is there a lift?|هل يوجد مصعد؟', 'Yes, on the left, next to reception.|نعم، على اليسار بجانب الاستقبال.', 'What time is breakfast?|متى الفطور؟', 'From seven to ten, on the first floor.|من السابعة إلى العاشرة في الطابق الأول.'],
   'At the hotel|في الفندق|my booking; my room; breakfast time'],
  [['friend|صديق|🧑‍🤝‍🧑', 'call|مكالمة|📞', 'plan|خطة|🗓️', 'weekend|عطلة|🎉', 'coffee|قهوة|☕', 'meet|ألتقي|🤝', 'late|متأخر|⏰', 'great|رائع|🌟', 'invite|أدعو|💌', 'gift|هدية|🎁', 'happy birthday|عيد ميلاد سعيد|🎂', 'cook dinner|أطبخ العشاء|🍲'],
   ['Hi! Are you free on Saturday?|مرحبًا! هل أنت متفرغ يوم السبت؟', 'Yes, I love to meet. Where shall we go?|نعم أحب اللقاء. أين نذهب؟', 'Let’s have a coffee at six.|لنشرب قهوة في السادسة.', 'Great idea. Which café?|فكرة رائعة. أي مقهى؟', 'The one near the station.|الذي قرب المحطة.', 'Can I bring my sister?|هل يمكنني أن أُحضر أختي؟', 'Of course! See you at six.|طبعًا! نلتقي في السادسة.', 'Great. It’s her birthday on Sunday!|رائع. عيد ميلادها يوم الأحد!', 'Happy birthday to her! Let’s buy a small gift.|عيد ميلاد سعيد لها! لنشترِ هدية صغيرة.', 'Perfect. Don’t be late!|ممتاز. لا تتأخر!'],
   'Talk to a friend|حديث مع صديق|how I invite; where we meet; what we do'],
  [['yesterday|أمس|⏪', 'went|ذهبت|🚶', 'met|التقيت|🤝', 'watched|شاهدت|📺', 'ate|أكلت|🍽️', 'woke up|استيقظت|⏰', 'bought|اشتريت|🛍️', 'enjoyed|استمتعت|🎉', 'play football|ألعب كرة القدم|⚽', 'stay at home|أبقى في البيت|🏠', 'cook lunch|أطبخ الغداء|🍳', 'play cards|ألعب الورق|🃏'],
   ['What did you do yesterday?|ماذا فعلت أمس؟', 'I woke up early and went to work.|استيقظت باكرًا وذهبت إلى العمل.', 'And in the evening?|وفي المساء؟', 'I met a friend and we watched a match.|التقيت صديقًا وشاهدنا مباراة.', 'Who won?|من فاز؟', 'Our team won, two to one!|فاز فريقنا، اثنان مقابل واحد!', 'And after the match?|وبعد المباراة؟', 'We ate at a small restaurant, and I bought a new shirt.|أكلنا في مطعم صغير واشتريت قميصًا جديدًا.', 'Did you enjoy it?|هل استمتعت؟', 'Yes, it was a very good day.|نعم كان يومًا جيدًا جدًا.'],
   'Yesterday|البارحة|what I did in the morning; in the evening; how it was'],
  [['plan|خطة|🗓️', 'travel|سفر|🧳', 'visit|زيارة|🏡', 'next|القادم|⏭️', 'month|شهر|🗓️', 'study|أدرس|📚', 'maybe|ربما|🤔', 'dream|حلم|✨', 'holiday|عطلة|🏝️', 'save|أدّخر|🐷', 'plane|طائرة|✈️', 'course|دورة دراسية|🎓'],
   ['What are you going to do next month?|ماذا ستفعل الشهر القادم؟', 'I’m going to travel to Spain.|سأسافر إلى إسبانيا.', 'Wow! Who are you going with?|رائع! مع من ستذهب؟', 'With my cousin. We want to visit Madrid.|مع ابن عمي. نريد زيارة مدريد.', 'How long are you going to stay?|كم ستبقى هناك؟', 'Two weeks. We’re going to take the train.|أسبوعين. سنركب القطار.', 'Are you going to visit Barcelona too?|هل ستزور برشلونة أيضًا؟', 'Yes! It’s my dream to see it.|نعم! حلمي أن أراها.', 'I can’t wait! And after that?|لا أطيق الانتظار! وبعد ذلك؟', 'Maybe I’ll study English abroad.|ربما أدرس الإنجليزية في الخارج.'],
   'My plans|خططي|what I’m going to do; where; why'],
  [['think|أظن|💭', 'agree|أتفق|🤝', 'idea|فكرة|💡', 'true|صحيح|✔️', 'wrong|خطأ|❌', 'important|مهم|❗', 'depends|يعتمد|⚖️', 'because|لأن|🔗', 'sure|متأكد|👍', 'choose|أختار|☝️', 'team|فريق|👥', 'meeting|اجتماع|🗣️'],
   ['What do you think about this idea?|ما رأيك في هذه الفكرة؟', 'I think it’s a good idea.|أظن أنها فكرة جيدة.', 'I don’t agree. It’s too expensive.|لا أتفق. إنها غالية جدًا.', 'That’s true. But it’s important.|هذا صحيح. لكنها مهمة.', 'Why do you think it’s important?|لماذا تظن أنها مهمة؟', 'Because it helps the students.|لأنها تساعد الطلاب.', 'Maybe, but we need more money.|ربما، لكننا نحتاج مالًا أكثر.', 'That’s true. What do you suggest?|هذا صحيح. ماذا تقترح؟', 'It depends. Let’s ask the others.|ذلك يعتمد. لنسأل الآخرين.', 'Good point. Let’s do that.|نقطة جيدة. لنفعل ذلك.'],
   'My opinion|رأيي|what I think; why; what I suggest'],
  [['problem|مشكلة|⚠️', 'broken|معطّل|🔧', 'manager|مدير|🧑‍💼', 'refund|استرجاع|💸', 'wrong|خاطئ|❌', 'wait|أنتظر|⏳', 'sorry|آسف|😔', 'fix|أصلح|🛠️', 'exchange|أستبدل|🔄', 'return item|أُرجع غرضًا|↩️', 'customer service|خدمة الزبناء|🎧', 'missing button|زر ناقص|🔘'],
   ['Excuse me, I have a problem.|عفوًا عندي مشكلة.', 'I’m sorry. What’s wrong?|آسف. ما الخطأ؟', 'This phone doesn’t work.|هذا الهاتف لا يعمل.', 'What’s the problem with it?|ما مشكلته؟', 'The screen is broken. It’s new!|الشاشة معطّلة. إنه جديد!', 'Can we fix it, or do you want a new one?|هل نصلحه أم تريد واحدًا جديدًا؟', 'No, thank you. I don’t want to wait.|لا شكرًا. لا أريد الانتظار.', 'Can I see your receipt?|هل أرى الوصل؟', 'Here it is. I’d like a refund, please.|تفضّل. أريد استرجاع المال من فضلك.', 'No problem. I’m sorry for the trouble.|لا مشكلة. آسف على الإزعاج.'],
   'Solving a problem|حل مشكلة|what was wrong; what I asked; the result'],
  [['famous|مشهور|🌟', 'old|قديم|🏛️', 'people|ناس|👥', 'friendly|ودود|😊', 'beautiful|جميل|🌸', 'visit|أزور|🧳', 'spring|ربيع|🌷', 'food|أكل|🍲', 'museum|متحف|🏛️', 'square|ساحة|⛲', 'garden|بستان|🌳', 'old medina|المدينة القديمة|🕌'],
   ['Tell me about your city.|حدّثني عن مدينتك.', 'It’s big and very beautiful.|كبيرة وجميلة جدًا.', 'What is it famous for?|بماذا تشتهر؟', 'Its old market and its food.|بسوقها القديم وأكلها.', 'What food should I try?|أي أكل يجب أن أجرّب؟', 'Tagine, of course. It’s delicious.|الطاجين طبعًا. إنه لذيذ.', 'And where can I stay?|وأين يمكنني الإقامة؟', 'There are small hotels near the market.|هناك فنادق صغيرة قرب السوق.', 'When should I visit?|متى يجب أن أزور؟', 'In spring. The people are friendly.|في الربيع. الناس ودودون.'],
   'My city|مدينتي|where it is; what it is famous for; why visit'],
  [['final|نهائي|🏁', 'proud|فخور|🏅', 'progress|تقدّم|📈', 'brave|شجاع|🦁', 'story|قصة|📖', 'future|مستقبل|🚀', 'speak|أتكلّم|🎤', 'confident|واثق|💪', 'certificate|شهادة|📜', 'celebrate|أحتفل|🎉', 'practise|أتدرّب|🏋️', 'smile|أبتسم|😊'],
   ['You did it! Thirty days!|فعلتها! ثلاثون يومًا!', 'Yes! I can’t believe it.|نعم! لا أصدّق.', 'How do you feel about English now?|كيف تشعر تجاه الإنجليزية الآن؟', 'I feel confident. I can speak!|أشعر بالثقة. أستطيع التكلّم!', 'What was the hardest part?|ما كان أصعب شيء؟', 'The first video. I was shy.|الفيديو الأول. كنت أخجل.', 'And now?|والآن؟', 'Now I’m proud of my progress.|الآن أفتخر بتقدّمي.', 'What’s your next goal?|ما هدفك التالي؟', 'To speak English every single day.|أن أتكلّم الإنجليزية كل يوم.'],
   'My final video|فيديوي الأخير|who I am and my city; yesterday and my plans; what I like'],
]

import { DAYS } from './days'

export const CONTENT: DayContent[] = D.map(([w, t, s], i) => {
  const [topic, ar, cues] = s.split('|')
  return {
    words: w.map(x => { const [en, a, pic] = x.split('|'); return { en, ar: a, pic, img: BOOK_PICTURES.has(slug(en)) ? `/books/lakaart/pictures/${slug(en)}.webp` : undefined } }),
    talk: t.map((x, k) => { const [en, a] = x.split('|'); return { who: (k % 2 ? 'B' : 'A') as 'A' | 'B', en, ar: a } }),
    speech: { topic, ar, cues: cues.split(';').map(c => c.trim()).filter(Boolean) },
    seconds: speechSeconds(i + 1),
    scene: `/books/lakaart/talks/${SCENES[i]}.webp`,
  }
})

if (CONTENT.length !== DAYS.length) throw new Error(`shortcut content: ${CONTENT.length} days of content for ${DAYS.length} days`)
export const contentOf = (day: number) => CONTENT[day - 1]
