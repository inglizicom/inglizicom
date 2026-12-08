import { script, words, type BusinessUnit } from './types.ts'

/** Units 14–17: Part 4, teamwork (day to day, instructions, meetings, projects). */

export const BUSINESS_14_17: BusinessUnit[] = [
  {
    n: 14, titleEn: 'Office Day to Day', titleAr: 'العمل اليومي', icons: ['🤝', '📅'],
    goal: 'اطلب المساعدة من زميل أو اعرضها، واقترح، وتحدّث عن خطط الغد.',
    vocab: words('🆘 help = يساعد | 🙏 favour = معروف | 📤 send = يرسل | 📥 print = يطبع | 📄 copy = ينسخ | 🔎 check = يراجع | 📅 plan = خطة | 🗓️ tomorrow = غدًا | 🧾 busy = مشغول | 💡 idea = فكرة | 👍 suggest = يقترح | ⏰ deadline = موعد نهائي'),
    expressions: [
      ['Can you help me, please?', 'Sure. What do you need?', 'هل تستطيع مساعدتي، من فضلك؟', 'بالتأكيد. ماذا تحتاج؟'],
      ['Could you print this for me?', 'Of course. How many copies?', 'هل يمكنك طباعة هذا لي؟', 'بالطبع. كم نسخة؟'],
      ['Do you need any help?', 'Yes, thanks. Can you check this file?', 'هل تحتاج إلى مساعدة؟', 'نعم، شكرًا. هل تراجع هذا الملف؟'],
      ['What are you doing tomorrow?', 'I\'m meeting a client at ten.', 'ماذا ستفعل غدًا؟', 'سألتقي بزبون في العاشرة.'],
      ['Why don\'t we meet at three?', 'Good idea. See you then.', 'ما رأيك أن نلتقي في الثالثة؟', 'فكرة جيدة. إلى اللقاء حينها.'],
      ['I\'m sorry, I\'m busy now.', 'No problem. Maybe later?', 'آسف، أنا مشغول الآن.', 'لا مشكلة. ربما لاحقًا؟'],
    ],
    talk: script(`
      LINA: Hi Karim. Are you busy?
      KARIM: A little. What's up?
      LINA: Can you help me, please? I have a problem with the printer.
      KARIM: Sure. Let me look. Oh, there's no paper.
      LINA: Oh no. Is there more paper?
      KARIM: Yes, in the cupboard. Here you are.
      LINA: Thank you! Are you free tomorrow?
      KARIM: I'm meeting a client at ten, but I'm free in the afternoon.
      LINA: Why don't we plan the new project at three?
      KARIM: Good idea. See you at three in the meeting room.
      LINA: Great. Thanks again for your help.
      KARIM: No problem. That's what teams are for.
    `),
    reading: { title: 'A Team Helps', body: [
      'In a good team, people help each other. Lina needs help with a printer, and Karim helps her. Tomorrow, maybe Lina helps Karim with a report.',
      'To ask for help, say, "Can you help me, please?" or "Could you check this?" To offer help, say, "Do you need any help?" To say no politely, say, "I\'m sorry, I\'m busy now. Maybe later?"',
      'Small words like "please" and "thank you" make the team stronger every day.',
    ] },
    yours: [
      'Ask a colleague for help with three different things. - اطلب مساعدة زميل في ثلاثة أشياء مختلفة.',
      'Suggest a time to meet: "Why don\'t we meet at…?" - اقترح وقتًا للقاء.',
      'Say your plans for tomorrow with "I\'m meeting…", "I\'m going to…". - قل خططك لغد.',
    ],
    notice: [
      "Can you help me? Could you check this? - للطلب نستعمل Can you أو Could you.",
      "Why don't we meet at three? - لاقتراح نقول Why don't we ثم الفعل.",
    ],
    tf: [['There is no paper in the printer.', true], ['Karim is free tomorrow morning.', false], ['They plan to meet at three.', true]],
    questions: [['What is the problem with the printer?', 'There is no paper.'], ['When is Karim free tomorrow?', 'In the afternoon.'], ['How do you say no politely?', '"I\'m sorry, I\'m busy now. Maybe later?"']],
  },

  {
    n: 15, titleEn: 'Instructions and Procedures', titleAr: 'التعليمات والإجراءات', icons: ['📋', '1️⃣'],
    goal: 'اشرح خطوات عمل واحدة تلو الأخرى، وتأكد أن الآخر فهم.',
    vocab: words('1️⃣ first = أولًا | 2️⃣ then = ثم | 🔚 finally = أخيرًا | 🔘 press = يضغط | 🔌 plug in = يوصل بالكهرباء | 💾 save = يحفظ | 🖨️ print = يطبع | 🔒 lock = يقفل | 📂 open = يفتح | ❌ close = يغلق | ⚠️ careful = حذر | ❓ understand = يفهم'),
    expressions: [
      ['How do I turn on the machine?', 'First, plug it in. Then press the green button.', 'كيف أشغّل الآلة؟', 'أولًا، صلها بالكهرباء. ثم اضغط الزر الأخضر.'],
      ['What do I do next?', 'Next, put the paper in here.', 'ماذا أفعل بعد ذلك؟', 'بعد ذلك، ضع الورق هنا.'],
      ['Don\'t forget to save the file.', 'Thanks for reminding me.', 'لا تنسَ حفظ الملف.', 'شكرًا على التذكير.'],
      ['Be careful. It\'s hot.', 'OK. Thank you.', 'احذر. إنه ساخن.', 'حسنًا. شكرًا.'],
      ['Do you understand?', 'Yes, I do. Can you show me once more?', 'هل فهمت؟', 'نعم. هل تريني مرة أخرى؟'],
      ['Finally, close all the windows and lock the door.', 'Right. I\'ll do that.', 'أخيرًا، أغلق كل النوافذ وأقفل الباب.', 'حسنًا. سأفعل ذلك.'],
    ],
    talk: script(`
      FARID: Welcome. Today I'm going to show you how to use the machine.
      RANIA: Thank you. It looks complicated.
      FARID: Not at all. First, plug it in.
      RANIA: OK. It's plugged in.
      FARID: Then press the green button and wait for the light.
      RANIA: The light is on.
      FARID: Next, put the paper in here. Be careful. Don't touch the hot part.
      RANIA: Got it. What do I do after that?
      FARID: Press "Start". When it finishes, take the copies out.
      RANIA: And at the end of the day?
      FARID: Finally, turn it off and unplug it. Do you understand?
      RANIA: Yes, I do. Can I try now?
      FARID: Of course. I'm here if you need me.
    `),
    reading: { title: 'Closing the Shop', body: [
      'Every evening, Youssef closes his small shop in the same way. First, he counts the money and writes the total. Then he puts it in the safe.',
      'Next, he switches off the lights and the computer. After that, he checks the windows. Finally, he locks the door and sets the alarm.',
      'He wrote the steps on a card, and every new employee gets a copy. "Follow the steps, and there are no problems," he says.',
    ] },
    yours: [
      'Explain one task at your work in three steps: first, then, finally. - اشرح مهمة في عملك بثلاث خطوات.',
      'Write the steps to open or close your shop or office. - اكتب خطوات فتح أو إغلاق متجرك أو مكتبك.',
      'Ask "Do you understand?" and listen to the answer. - اسأل «هل فهمت؟» واستمع للجواب.',
    ],
    notice: [
      "Press the button. Do not touch it. - الأمر بدون فاعل، والنهي بـ Do not.",
      "First, then, next, finally. - كلمات تربط الخطوات بالترتيب.",
    ],
    tf: [['Youssef counts the money first.', true], ['The shop has no alarm.', false], ['New employees get a copy of the steps.', true]],
    questions: [['What does Youssef do after he counts the money?', 'He puts it in the safe.'], ['What does Farid say before the machine is hot?', '"Be careful. Don\'t touch the hot part."'], ['Why does Youssef write the steps on a card?', 'So every new employee can follow them.']],
  },

  {
    n: 16, titleEn: 'Meetings', titleAr: 'الاجتماعات', icons: ['👥', '🗣️'],
    goal: 'شارك في اجتماع قصير: افتح، وأبدِ رأيك، ووافق أو خالف بلباقة.',
    vocab: words('👥 meeting = اجتماع | 📋 agenda = جدول الأعمال | 🧑‍💼 chair = رئيس الاجتماع | 📝 notes = ملاحظات | 🗣️ opinion = رأي | 👍 agree = يوافق | 👎 disagree = يخالف | 💡 point = نقطة | ❓ ask = يسأل | ⏳ minutes = محضر | 🔚 finish = ينهي | ⏰ on time = في الوقت'),
    expressions: [
      ['Let\'s start. Thank you for coming.', 'Thank you.', 'لنبدأ. شكرًا لحضوركم.', 'شكرًا.'],
      ['What do you think?', 'I think we need more time.', 'ما رأيك؟', 'أعتقد أننا نحتاج إلى مزيد من الوقت.'],
      ['I agree with you.', 'Thanks. Does everyone agree?', 'أوافقك.', 'شكرًا. هل يوافق الجميع؟'],
      ['I\'m sorry, I don\'t agree.', 'Why not?', 'آسف، لا أوافق.', 'لماذا؟'],
      ['Could you say that again, please?', 'Sure. I said we need more time.', 'هل يمكنك أن تعيد ذلك، من فضلك؟', 'بالتأكيد. قلت إننا نحتاج مزيدًا من الوقت.'],
      ['OK, that\'s everything. Thank you all.', 'Thank you. See you next week.', 'حسنًا، هذا كل شيء. شكرًا للجميع.', 'شكرًا. نراكم الأسبوع القادم.'],
    ],
    talk: script(`
      HODA: Good morning, everyone. Let's start. Today we have two points.
      SAMI: Good morning, Hoda.
      HODA: First, the new price list. Sami, what do you think?
      SAMI: I think the prices are too high. Our customers want lower prices.
      OMAR: I agree with Sami. But our costs are higher too.
      HODA: That's a good point, Omar. Lina, do you agree?
      LINA: I'm sorry, I don't agree. I think we can keep the prices and offer a small gift.
      HODA: Interesting. Could you say a little more?
      LINA: Yes. A free bag for every order over one thousand dirhams.
      SAMI: That's a good idea.
      HODA: OK. Let's try it for one month. Second point: the next meeting.
      OMAR: Can we meet on Monday at ten?
      HODA: Perfect. Thank you all. See you on Monday.
    `),
    reading: { title: 'A Short, Good Meeting', body: [
      'A good meeting is short. It starts on time, it has an agenda, and everybody has a chance to speak. The chair says, "Let\'s start," and presents the first point.',
      'Then people give their opinions: "I think…", "In my opinion…". If you agree, say, "I agree." If you do not, say, "I\'m sorry, I don\'t agree. I think…" and give a reason.',
      'At the end, somebody writes the notes: what we decided, who does what, and the next meeting. Then everyone leaves on time.',
    ] },
    yours: [
      'Give your opinion on a work question with "I think…". - أبدِ رأيك في مسألة عمل بـ I think.',
      'Agree and disagree politely with a classmate. - وافق وخالف زميلًا بلباقة.',
      'Write the notes of a meeting: decision, who, when. - اكتب ملاحظات اجتماع: القرار ومن ومتى.',
    ],
    notice: [
      "I think we need more time. - نقول I think قبل الرأي.",
      "I am sorry, I do not agree. - نبدأ بـ I am sorry لنخالف بلباقة.",
    ],
    tf: [['Sami thinks the prices are too high.', true], ['Lina agrees with Sami.', false], ['They try the free bag for one month.', true]],
    questions: [['What are the two points of the meeting?', 'The new price list and the next meeting.'], ['What is Lina\'s idea?', 'A free bag for every order over one thousand dirhams.'], ['When is the next meeting?', 'On Monday at ten.']],
  },

  {
    n: 17, titleEn: 'Projects and Deadlines', titleAr: 'المشاريع والمواعيد النهائية', icons: ['🏗️', '⏳'],
    goal: 'قل ما أُنجز وما سيأتي بعده، وتحدّث عن المواعيد وعن أي تأخر.',
    vocab: words('🏗️ project = مشروع | ✅ finish = ينهي | 🔄 start = يبدأ | ⏳ deadline = موعد نهائي | 🕒 late = متأخر | 🔜 next = التالي | 🏁 ready = جاهز | 🗒️ report = تقرير | 🧱 stage = مرحلة | 📈 progress = تقدّم | ⛔ delay = تأخير | 🧑‍🤝‍🧑 team leader = قائد الفريق'),
    expressions: [
      ['How is the project going?', 'It\'s going well. We finished the first stage.', 'كيف يسير المشروع؟', 'يسير جيدًا. أنهينا المرحلة الأولى.'],
      ['What did you do yesterday?', 'I wrote the report and sent it to the client.', 'ماذا فعلت أمس؟', 'كتبت التقرير وأرسلته إلى الزبون.'],
      ['When is the deadline?', 'It\'s next Friday.', 'متى الموعد النهائي؟', 'يوم الجمعة القادم.'],
      ['Is it ready?', 'Not yet. It will be ready on Thursday.', 'هل هو جاهز؟', 'ليس بعد. سيكون جاهزًا يوم الخميس.'],
      ['Sorry, we are late.', 'How late are you?', 'آسف، نحن متأخرون.', 'كم أنتم متأخرون؟'],
      ['There\'s a delay with the delivery.', 'When will it arrive?', 'هناك تأخير في التسليم.', 'متى سيصل؟'],
    ],
    talk: script(`
      HODA: Hi Karim. How is the project going?
      KARIM: It's going well. We finished the design yesterday.
      HODA: Great. What is the next stage?
      KARIM: We start the building on Monday.
      HODA: And when is the deadline?
      KARIM: The end of the month. But there is a small problem.
      HODA: What is it?
      KARIM: The materials arrived two days late. So we are a little behind.
      HODA: How late will the project be?
      KARIM: Maybe two days, if the weather is good.
      HODA: Please tell the client today. Say sorry and give the new date.
      KARIM: I will call him this afternoon.
      HODA: Good. Keep me informed.
    `),
    reading: { title: 'A Report to the Boss', body: [
      'Every Friday, Karim writes a short report on the project. He says what the team finished this week, what they are doing now and what comes next.',
      'This week, the team finished the design and ordered the materials. The materials arrived two days late, so the building starts on Wednesday and not on Monday.',
      'Karim tells the client at once and gives a new date. The client is not happy, but he says thank you for the honest news.',
    ] },
    yours: [
      'Say three things you finished this week. - قل ثلاثة أشياء أنهيتها هذا الأسبوع.',
      'Say what you do next, and when the deadline is. - قل ما ستفعله بعد ذلك ومتى الموعد النهائي.',
      'Write two sentences to tell a client about a delay. - اكتب جملتين لإخبار زبون بتأخير.',
    ],
    notice: [
      "We finished the design. I wrote the report. - الماضي: finish تصير finished، وwrite تصير wrote.",
      "We are a little behind. - معناها نحن متأخرون قليلًا عن الخطة.",
    ],
    tf: [['The team finished the design.', true], ['The materials arrived on time.', false], ['The client is happy about the delay.', false]],
    questions: [['What is the next stage?', 'The building. It starts on Wednesday, not on Monday.'], ['Why is the project late?', 'The materials arrived two days late.'], ['What does Karim do about the delay?', 'He tells the client at once and gives a new date.']],
  },
]
