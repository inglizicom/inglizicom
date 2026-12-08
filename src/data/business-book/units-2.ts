import { script, words, type BusinessUnit } from './types.ts'

/** Units 6–9: Part 2, the tools of the job (money, time, phone, email). */

export const BUSINESS_6_9: BusinessUnit[] = [
  {
    n: 6, titleEn: 'Numbers, Prices and Money', titleAr: 'الأرقام والأسعار والمال', icons: ['💰', '🔢'],
    goal: 'قل الأرقام والأسعار والمبالغ، واسأل عن الثمن، وتحدّث عن الدفع.',
    vocab: words('💵 price = ثمن | 🏷️ discount = تخفيض | 🧾 invoice = فاتورة | 🧾 receipt = وصل | 💳 card = بطاقة | 💵 cash = نقدًا | 🏦 bank = بنك | 🧮 total = المجموع | 💶 pay = يدفع | 📈 expensive = غالٍ | 📉 cheap = رخيص | ➕ tax = ضريبة'),
    expressions: [
      ['How much is it?', 'It\'s one hundred and fifty dirhams.', 'بكم هو؟', 'مئة وخمسون درهمًا.'],
      ['How much are they?', 'They are twenty dirhams each.', 'بكم هي؟', 'عشرون درهمًا للقطعة.'],
      ['What\'s the total?', 'The total is three thousand two hundred dirhams.', 'كم المجموع؟', 'المجموع ثلاثة آلاف ومئتا درهم.'],
      ['Can I pay by card?', 'Yes, of course. Or cash, if you prefer.', 'هل أستطيع الدفع بالبطاقة؟', 'بالطبع. أو نقدًا إن شئت.'],
      ['Is tax included?', 'Yes, the price includes tax.', 'هل الضريبة مشمولة؟', 'نعم، الثمن يشمل الضريبة.'],
      ['Can I have a receipt, please?', 'Here you are.', 'هل أحصل على وصل، من فضلك؟', 'تفضّل.'],
    ],
    talk: script(`
      CASHIER: Hello. Did you find everything you need?
      KARIM: Yes, thank you. How much is the total?
      CASHIER: Let me see. The printer is one thousand two hundred dirhams.
      KARIM: And the paper?
      CASHIER: Five packets, thirty-five dirhams each. That's one hundred and seventy-five.
      KARIM: So the total is one thousand three hundred and seventy-five?
      CASHIER: Yes, that's right. Including tax.
      KARIM: Is there a discount for companies?
      CASHIER: Yes. Ten percent. So it's one thousand two hundred and thirty-seven dirhams, fifty.
      KARIM: Great. Can I pay by card?
      CASHIER: Of course. Please enter your PIN.
      KARIM: Done. Can I have an invoice for my company?
      CASHIER: Yes. What is the company name?
    `),
    reading: { title: 'Reading Prices', body: [
      'In a business, numbers are everywhere. A shop writes a price on every product. A workshop writes the cost of the parts and the cost of the work on an invoice.',
      'When you say a price in English, say the number and then the money: "one hundred and twenty dirhams". For a big number, say "thousand": 3,200 is "three thousand two hundred".',
      'Always check the total, the tax and the discount before you pay. And always ask for a receipt.',
    ] },
    yours: [
      'Say these prices aloud: 45, 250, 1,800, 12,500 dirhams. - انطق هذه الأسعار بصوت مرتفع.',
      'Ask the price of three things in your shop or office. - اسأل عن ثمن ثلاثة أشياء في متجرك أو مكتبك.',
      'Write an invoice with two items, a total and tax. - اكتب فاتورة فيها غرضان ومجموع وضريبة.',
    ],
    notice: [
      "How much is it? How much are they? - نقول is مع المفرد، وare مع الجمع.",
      "250 is two hundred and fifty. - نقول and قبل آخر رقمين.",
    ],
    tf: [['The printer is 1,200 dirhams.', true], ['The company gets a twenty percent discount.', false], ['Karim wants an invoice.', true]],
    questions: [['How much are five packets of paper?', 'One hundred and seventy-five dirhams.'], ['What should you do before you pay?', 'Check the total, the tax and the discount.'], ['How does Karim pay?', 'By card.']],
  },

  {
    n: 7, titleEn: 'Time and Appointments', titleAr: 'الوقت والمواعيد', icons: ['🗓️', '⏰'],
    goal: 'قل الساعة والأيام والتواريخ، واحجز موعدًا أو أجّله بلباقة.',
    vocab: words('🗓️ appointment = موعد | 📆 date = تاريخ | 🕘 o\'clock = تمامًا (الساعة) | ⏰ half past = والنصف | 🌅 morning = صباح | 🌇 afternoon = بعد الظهر | 🌙 evening = مساء | 📅 next week = الأسبوع القادم | ❌ cancel = يلغي | 🔁 change = يغيّر | ✅ confirm = يؤكد | 🕒 free = متفرغ'),
    expressions: [
      ['Can we meet on Tuesday?', 'Yes. What time is good for you?', 'هل نلتقي يوم الثلاثاء؟', 'نعم. ما الوقت المناسب لك؟'],
      ['Are you free at half past ten?', 'No, sorry. I\'m busy then. How about eleven?', 'هل أنت متفرغ في العاشرة والنصف؟', 'آسف، مشغول وقتها. ماذا عن الحادية عشرة؟'],
      ['What\'s the date today?', 'It\'s the fifteenth of March.', 'ما تاريخ اليوم؟', 'إنه الخامس عشر من مارس.'],
      ['I\'d like to make an appointment.', 'Certainly. When would you like to come?', 'أود أن أحجز موعدًا.', 'بالتأكيد. متى تحب أن تأتي؟'],
      ['Sorry, I need to change the time.', 'No problem. What day is better?', 'آسف، أحتاج إلى تغيير الوقت.', 'لا مشكلة. أي يوم أفضل؟'],
      ['So, Thursday at nine. Is that right?', 'Yes, that\'s right. See you then.', 'إذن الخميس في التاسعة. هل هذا صحيح؟', 'نعم، صحيح. إلى اللقاء حينها.'],
    ],
    talk: script(`
      RECEPTIONIST: Good morning, Dr Alaoui's office.
      SARA: Good morning. I'd like to make an appointment, please.
      RECEPTIONIST: Of course. What day would you like?
      SARA: Next Tuesday, if possible.
      RECEPTIONIST: Tuesday is full. Is Wednesday OK?
      SARA: Wednesday is fine. What times are free?
      RECEPTIONIST: Nine o'clock or half past eleven.
      SARA: Half past eleven, please.
      RECEPTIONIST: Can I have your name and phone number?
      SARA: Sara Benjelloun. My number is zero six, one two, three four, five six, seven eight.
      RECEPTIONIST: Thank you. So, Wednesday the twentieth, at half past eleven.
      SARA: That's right. Thank you. See you then.
      RECEPTIONIST: Goodbye, Ms Benjelloun.
    `),
    reading: { title: 'Planning the Week', body: [
      'Yasmine manages a small clinic. Every Monday, she plans the week. She writes every appointment in a big calendar.',
      'Patients call and say, "Can I come on Tuesday at ten?" Yasmine checks the calendar. If the time is free, she says, "Yes, that\'s fine." If not, she suggests another time.',
      'Sometimes a patient cancels or changes the time. Yasmine says, "No problem," and writes the new time. Then she confirms it by message.',
    ] },
    yours: [
      'Say today\'s date and the date of your next appointment. - قل تاريخ اليوم وتاريخ موعدك القادم.',
      'Role-play: make an appointment, then change it. - مثّل الدور: احجز موعدًا ثم غيّره.',
      'Write a message to confirm a meeting for Thursday at 3 p.m. - اكتب رسالة تؤكد اجتماعًا يوم الخميس الثالثة بعد الظهر.',
    ],
    notice: [
      "at nine. on Tuesday. in March. - نستعمل at مع الساعة، وon مع اليوم، وin مع الشهر.",
      "10:30 is half past ten. - نقول half past للنصف، وquarter past للربع، وquarter to إلا ربعًا.",
    ],
    tf: [['Tuesday is full at the doctor\'s office.', true], ['Sara chooses nine o\'clock.', false], ['Yasmine writes the appointments in a calendar.', true]],
    questions: [['What day does Sara book?', 'Wednesday the twentieth.'], ['What does Yasmine do every Monday?', 'She plans the week.'], ['What does Yasmine do after a change?', 'She writes the new time and confirms it by message.']],
  },

  {
    n: 8, titleEn: 'On the Phone', titleAr: 'على الهاتف', icons: ['📞', '💬'],
    goal: 'أجرِ مكالمة عمل أو أجب عنها، وخذ رسالة، واطلب التكرار.',
    vocab: words('📞 call = مكالمة | ☎️ hold on = انتظر قليلًا | 🔁 repeat = يكرر | 🔊 louder = بصوت أعلى | 🐢 slowly = ببطء | 💬 message = رسالة | 📵 busy = مشغول | 🔤 spell = يتهجّى | 🔢 extension = رقم داخلي | 📲 call back = يعاود الاتصال | ❌ wrong number = رقم خاطئ | 🔌 line = خط'),
    expressions: [
      ['Good morning, Atlas Trading. How can I help you?', 'Good morning. Can I speak to Mr Idrissi, please?', 'صباح الخير، أطلس للتجارة. كيف أساعدك؟', 'صباح الخير. هل أستطيع التحدث إلى السيد إدريسي؟'],
      ['Who\'s calling, please?', 'This is Salma Tazi from Maroc Print.', 'من المتصل، من فضلك؟', 'معك سلمى التازي من «ماروك برينت».'],
      ['I\'m sorry, he\'s not here. Can I take a message?', 'Yes, please. Can he call me back?', 'آسف، إنه غير موجود. هل آخذ رسالة؟', 'نعم، من فضلك. هل يستطيع الاتصال بي؟'],
      ['Could you repeat that, please?', 'Of course. My number is 0661 23 45 67.', 'هل يمكنك أن تكرر ذلك، من فضلك؟', 'بالطبع. رقمي 0661 23 45 67.'],
      ['Could you speak more slowly, please?', 'Sure. Sorry about that.', 'هل يمكنك أن تتكلم ببطء أكثر؟', 'بالتأكيد. آسف.'],
      ['Hold on, please. I\'ll put you through.', 'Thank you.', 'انتظر من فضلك. سأحوّلك.', 'شكرًا.'],
    ],
    talk: script(`
      FARID: Good afternoon, Atlas Trading. How can I help you?
      SALMA: Good afternoon. Can I speak to Mr Idrissi, please?
      FARID: I'm sorry, he's in a meeting. Can I take a message?
      SALMA: Yes, please. This is Salma Tazi from Maroc Print.
      FARID: Could you spell your surname, please?
      SALMA: T-A-Z-I.
      FARID: Thank you. And your phone number?
      SALMA: It's zero six, six one, two three, four five, six seven.
      FARID: Could you repeat that more slowly, please?
      SALMA: Sure. Zero six, six one…
      FARID: Got it. I'll give him your message.
      SALMA: Thank you very much. Goodbye.
      FARID: Goodbye, Ms Tazi. Have a nice day.
    `),
    reading: { title: 'A Good Phone Call', body: [
      'A phone call is difficult in English because you cannot see the other person. But a few simple sentences help a lot.',
      'Start with a greeting and your name: "Good morning, this is Salma Tazi." Say why you call: "I\'m calling about the order." If you do not understand, say: "Could you repeat that, please?"',
      'At the end, thank the person and say goodbye. If you take a message, write the name, the number and the reason for the call.',
    ] },
    yours: [
      'Role-play a call: ask for someone who is not there and leave a message. - مثّل مكالمة: اطلب شخصًا غير موجود واترك رسالة.',
      'Spell your name and say your phone number slowly. - تهجَّ اسمك وقل رقم هاتفك ببطء.',
      'Write a message for your boss: name, number, reason. - اكتب رسالة لرئيسك: الاسم والرقم والسبب.',
    ],
    notice: [
      "Could you repeat that, please? - Could you أكثر لباقة من Can you في الطلب.",
      "zero six six one. - نقرأ أرقام الهاتف رقمًا رقمًا، ونقول zero للصفر.",
    ],
    tf: [['Mr Idrissi is in a meeting.', true], ['Salma works for Atlas Trading.', false], ['Farid asks Salma to repeat her number.', true]],
    questions: [['Why can\'t Salma speak to Mr Idrissi?', 'He is in a meeting.'], ['What does Farid ask Salma to spell?', 'Her surname.'], ['What three things go in a message?', 'The name, the number and the reason for the call.']],
  },

  {
    n: 9, titleEn: 'Emails and Messages', titleAr: 'الرسائل والبريد', icons: ['✉️', '💻'],
    goal: 'اكتب رسالة عمل قصيرة وواضحة: اطلب، واجب، واشكر.',
    vocab: words('✉️ email = بريد إلكتروني | 📨 send = يرسل | 📥 receive = يستقبل | 📎 attachment = مرفق | 📝 subject = الموضوع | 👥 reply = يردّ | ➡️ forward = يحوّل | 🔖 dear = عزيزي / السيد | 🙏 regards = تحياتي | 📄 document = مستند | ⏳ soon = قريبًا | ❓ question = سؤال'),
    expressions: [
      ['Dear Mr Alami,', 'Thank you for your email.', 'عزيزي السيد العلمي،', 'شكرًا على رسالتك.'],
      ['I am writing about the order.', 'Thank you. Please send the details.', 'أكتب بخصوص الطلب.', 'شكرًا. أرسل التفاصيل من فضلك.'],
      ['Please find the document attached.', 'Thank you. I\'ll read it today.', 'تجد المستند مرفقًا.', 'شكرًا. سأقرأه اليوم.'],
      ['Could you send me the price list, please?', 'Yes, of course. I\'ll send it this afternoon.', 'هل يمكنك أن ترسل لي قائمة الأسعار، من فضلك؟', 'نعم، بالطبع. سأرسلها بعد الظهر.'],
      ['Thank you for your help.', 'You\'re welcome.', 'شكرًا على مساعدتك.', 'عفوًا.'],
      ['Best regards, Salma', 'Kind regards, Karim', 'مع أطيب التحيات، سلمى', 'مع خالص التحيات، كريم'],
    ],
    talk: script(`
      NADIA: Hi Omar. Did you get my email?
      OMAR: Which one? The one about the price list?
      NADIA: Yes. I sent it this morning, with an attachment.
      OMAR: I can't find it. What's the subject?
      NADIA: "Price list for March."
      OMAR: Oh, here it is. It was in my spam folder.
      NADIA: Can you reply today, please?
      OMAR: Of course. What do you need?
      NADIA: Please confirm the prices and send me the final document.
      OMAR: OK. I'll write to the client too.
      NADIA: Thank you. Please keep it short and polite.
      OMAR: Don't worry. "Dear Mr Alami, please find the price list attached."
      NADIA: Perfect.
    `),
    reading: { title: 'A Short Email', body: [
      'A good work email is short, clear and polite. Write a clear subject, for example "Meeting on Thursday". Begin with "Dear Mr Alami," or "Hello Karim,".',
      'Say why you write in the first sentence: "I am writing about the invoice." Then write your request: "Could you send it by Friday, please?" Finish with "Thank you" and "Best regards".',
      'Before you send, check the name, the attachment and the spelling.',
    ] },
    yours: [
      'Write a short email to ask for a price list. - اكتب رسالة قصيرة تطلب فيها قائمة أسعار.',
      'Write a reply that says thank you and gives a date. - اكتب ردًّا يشكر ويعطي تاريخًا.',
      'Read your email aloud. Is it short, clear and polite? - اقرأ رسالتك بصوت مرتفع. هل هي قصيرة وواضحة ولبقة؟',
    ],
    notice: [
      "Dear Mr Alami. Best regards. - نبدأ الرسالة بـ Dear وننهيها بـ Best regards.",
      "Thank you for your email. - نقول Thank you for ثم الشيء الذي نشكر عليه.",
    ],
    tf: [['Nadia sent an email with an attachment.', true], ['Omar finds the email in his inbox.', false], ['A good email is long and difficult.', false]],
    questions: [['What is the subject of Nadia\'s email?', '"Price list for March."'], ['Where does Omar find the email?', 'In his spam folder.'], ['What should you check before you send an email?', 'The name, the attachment and the spelling.']],
  },
]
