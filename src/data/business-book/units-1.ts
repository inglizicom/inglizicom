import { script, words, type BusinessUnit } from './types.ts'

/** Units 1–5: Part 1, me and my work. */

export const BUSINESS_1_5: BusinessUnit[] = [
  {
    n: 1, titleEn: 'Welcome', titleAr: 'أهلاً وسهلاً', icons: ['👋', '🤝'],
    goal: 'حيِّ زميلًا أو زبونًا، وقدّم نفسك، وتهجَّ اسمك.',
    vocab: words('👋 hello = مرحبًا | 🙋 goodbye = إلى اللقاء | 🤝 nice to meet you = تشرفت بلقائك | 🪪 name = اسم | 🏢 company = شركة | 🧑‍💼 manager = مدير | 👥 colleague = زميل في العمل | 🎫 business card = بطاقة عمل | 📞 phone number = رقم الهاتف | ✉️ email address = عنوان البريد الإلكتروني | 🔤 spell = يتهجّى | 🌍 from = من (بلد أو مدينة)'),
    expressions: [
      ['Hello. I\'m Yassine. Nice to meet you.', 'Nice to meet you too. I\'m Salma.', 'مرحبًا. أنا ياسين. تشرفت بلقائك.', 'وأنا أيضًا تشرفت بلقائك. أنا سلمى.'],
      ['What\'s your name?', 'My name is Karim Alami.', 'ما اسمك؟', 'اسمي كريم العلمي.'],
      ['How do you spell your surname?', 'A-L-A-M-I.', 'كيف تتهجّى اسم عائلتك؟', 'A-L-A-M-I.'],
      ['Where are you from?', 'I\'m from Casablanca.', 'من أين أنت؟', 'أنا من الدار البيضاء.'],
      ['This is my colleague, Nadia.', 'Hello, Nadia. Nice to meet you.', 'هذه زميلتي نادية.', 'مرحبًا يا نادية. تشرفت بلقائك.'],
      ['Here is my business card.', 'Thank you. Here is mine.', 'هذه بطاقة العمل الخاصة بي.', 'شكرًا. وهذه بطاقتي.'],
    ],
    talk: script(`
      SALMA: Good morning. Are you Mr Alami?
      KARIM: Yes, I am. Karim Alami.
      SALMA: Nice to meet you, Mr Alami. I'm Salma Idrissi.
      KARIM: Nice to meet you too. Please, call me Karim.
      SALMA: Of course, Karim. Where are you from?
      KARIM: I'm from Rabat. And you?
      SALMA: I'm from Fès. Here is my business card.
      KARIM: Thank you. Here is mine.
      SALMA: How do you spell your surname?
      KARIM: A-L-A-M-I.
      SALMA: Thank you. This is my colleague, Nadia.
      NADIA: Hello, Karim. Nice to meet you.
      KARIM: Nice to meet you too, Nadia.
    `),
    reading: { title: 'The First Day', body: [
      'Karim starts a new job today. He works at a company in Casablanca. At the door, he meets Salma. She is the office manager.',
      'Salma says, "Welcome!" and gives Karim her business card. Then she introduces him to his colleagues. Karim says his name and spells his surname. He gives his phone number and email address.',
      'At the end of the day, Karim says goodbye to everybody. "See you tomorrow," he says.',
    ] },
    yours: [
      'Say your name, your surname and where you are from. - قل اسمك واسم عائلتك ومن أين أنت.',
      'Spell your name and your email address aloud. - تهجَّ اسمك وبريدك الإلكتروني بصوت مرتفع.',
      'Write your own business card: name, job, phone, email. - اكتب بطاقة العمل الخاصة بك: الاسم والوظيفة والهاتف والبريد.',
    ],
    notice: [
      "My name is Karim. I am from Fès. - نقول My name is قبل الاسم، وfrom قبل المدينة أو البلد.",
      "Mr Alami. Ms Idrissi. - نضع Mr قبل اسم الرجل، وMs قبل اسم المرأة.",
    ],
    tf: [['Karim starts a new job.', true], ['Salma is from Rabat.', false], ['Karim gives Salma his business card.', false]],
    questions: [['Where does Karim work?', 'He works at a company in Casablanca.'], ['Who is Salma?', 'She is the office manager.'], ['What does Karim say at the end of the day?', 'He says goodbye and "See you tomorrow".']],
  },

  {
    n: 2, titleEn: 'My Job', titleAr: 'عملي', icons: ['🧑‍💼', '🏭'],
    goal: 'قل ما هي وظيفتك وأين تعمل وماذا تفعل شركتك.',
    vocab: words('🧑‍💼 manager = مدير | 🧑‍💻 employee = موظف | 🧑‍🔧 mechanic = ميكانيكي | 🧑‍🍳 cook = طاهٍ | 🧑‍🏫 teacher = أستاذ | 📋 accountant = محاسب | 🛒 salesperson = بائع | 🧑‍💼 owner = صاحب العمل | 🏬 shop = متجر | 🏭 factory = مصنع | 🏢 office = مكتب | 🧰 workshop = ورشة'),
    expressions: [
      ['What do you do?', 'I\'m an accountant.', 'ماذا تعمل؟', 'أنا محاسب.'],
      ['Where do you work?', 'I work in an office in Marrakech.', 'أين تعمل؟', 'أعمل في مكتب في مراكش.'],
      ['Who do you work for?', 'I work for a small company.', 'لمصلحة من تعمل؟', 'أعمل لدى شركة صغيرة.'],
      ['What does your company do?', 'It sells furniture.', 'ماذا تفعل شركتك؟', 'تبيع الأثاث.'],
      ['Are you the owner?', 'No, I\'m the manager. The owner is my brother.', 'هل أنت صاحب العمل؟', 'لا، أنا المدير. صاحب العمل أخي.'],
      ['How long do you work there?', 'For five years.', 'منذ متى تعمل هناك؟', 'منذ خمس سنوات.'],
    ],
    talk: script(`
      AMINE: Hi, I'm Amine. What do you do?
      NADIA: I'm an accountant. And you?
      AMINE: I'm a mechanic. I have my own workshop.
      NADIA: Really? Where is it?
      AMINE: It's in Agadir, near the market.
      NADIA: Do you work alone?
      AMINE: No. I have three employees.
      NADIA: That's great. Who are your customers?
      AMINE: Mostly local people and some small companies.
      NADIA: I work for a company that sells furniture.
      AMINE: Oh, nice. Are you the manager?
      NADIA: No, I'm not. I'm only the accountant.
      AMINE: Only? Every company needs an accountant!
    `),
    reading: { title: 'Two Jobs, One Street', body: [
      'Amine and Nadia work on the same street in Agadir. Amine is a mechanic. He is the owner of a small workshop with three employees. He repairs cars and motorbikes.',
      'Nadia is an accountant. She works for a furniture company. She is not the manager, but she knows every number in the company.',
      'Both of them like their jobs. Amine likes working with cars. Nadia likes working with numbers.',
    ] },
    yours: [
      'Say what you do, where you work and who you work for. - قل ماذا تعمل وأين ولمصلحة من.',
      'Say what your company does in one sentence. - قل ماذا تفعل شركتك في جملة واحدة.',
      'Write four sentences about the job of someone you know. - اكتب أربع جمل عن وظيفة شخص تعرفه.',
    ],
    notice: [
      "I am an accountant. I am a mechanic. - نقول an قبل الصوت المتحرك، وa قبل غيره.",
      "I work in an office. I work for a company. - نستعمل in للمكان، وfor للشركة التي نعمل لها.",
    ],
    tf: [['Amine has a workshop in Agadir.', true], ['Nadia is the manager.', false], ['Amine has two employees.', false]],
    questions: [['What does Amine repair?', 'He repairs cars and motorbikes.'], ['Who does Nadia work for?', 'She works for a furniture company.'], ['What does Nadia like?', 'She likes working with numbers.']],
  },

  {
    n: 3, titleEn: 'My Workplace', titleAr: 'مكان عملي', icons: ['🏢', '🖨️'],
    goal: 'صِف مكتبك أو متجرك أو ورشتك وما يوجد فيه.',
    vocab: words('💻 computer = حاسوب | 🖨️ printer = طابعة | 📞 telephone = هاتف | 🗄️ cupboard = خزانة | 🪑 desk = مكتب (طاولة) | 📁 file = ملف | 📎 stationery = أدوات مكتبية | 🚪 reception = الاستقبال | 🛗 lift = مصعد | 🚻 toilets = دورات المياه | 🍽️ kitchen = مطبخ | 🅿️ car park = موقف السيارات'),
    expressions: [
      ['Where is the printer?', 'It\'s next to the photocopier.', 'أين الطابعة؟', 'بجانب آلة التصوير.'],
      ['Is there a meeting room?', 'Yes, there is. It\'s on the second floor.', 'هل توجد قاعة اجتماعات؟', 'نعم. في الطابق الثاني.'],
      ['Are there any toilets on this floor?', 'Yes, they are at the end of the corridor.', 'هل توجد دورات مياه في هذا الطابق؟', 'نعم، في آخر الممر.'],
      ['Where can I find a pen?', 'There are some in the top drawer.', 'أين أجد قلمًا؟', 'يوجد بعضها في الدرج العلوي.'],
      ['Is there a coffee machine?', 'Yes, it\'s in the kitchen.', 'هل توجد آلة قهوة؟', 'نعم، في المطبخ.'],
      ['Where is your desk?', 'It\'s by the window.', 'أين مكتبك؟', 'بجانب النافذة.'],
    ],
    talk: script(`
      LINA: Welcome to our office, Omar. Let me show you around.
      OMAR: Thank you, Lina. It's very big!
      LINA: This is reception. Next to it is the meeting room.
      OMAR: Is there a kitchen?
      LINA: Yes, there is. It's at the end of the corridor.
      OMAR: And where are the toilets?
      LINA: They are opposite the kitchen.
      OMAR: Great. Where is my desk?
      LINA: It's here, by the window. There is a computer and a telephone on it.
      OMAR: Is there a printer?
      LINA: Yes. It's behind you, next to the photocopier.
      OMAR: Perfect. Thank you for the tour.
      LINA: You're welcome. Ask me if you need anything.
    `),
    reading: { title: 'A Small Office in Casablanca', body: [
      'Our office is small, but it is nice. There are six desks, six computers and one printer. There is a meeting room next to reception.',
      'There is a small kitchen with a coffee machine and a fridge. There are two toilets on every floor. There is no lift, so we use the stairs.',
      'My desk is by the window. I can see the street, and I like that.',
    ] },
    yours: [
      'Describe your workplace with there is and there are. - صِف مكان عملك باستعمال there is و there are.',
      'Say where three things are: next to, behind, opposite. - قل أين توجد ثلاثة أشياء.',
      'Draw a map of your workplace and write the names. - ارسم خريطة لمكان عملك واكتب الأسماء.',
    ],
    notice: [
      "There is a printer. There are six desks. - نقول There is مع المفرد، وThere are مع الجمع.",
      "The printer is next to the door. - next to بجانب، وbehind خلف، وopposite مقابل.",
    ],
    tf: [['There are six desks in the office.', true], ['There is a lift.', false], ['The writer\'s desk is by the window.', true]],
    questions: [['What is next to reception?', 'The meeting room.'], ['Where is the coffee machine?', 'It is in the small kitchen.'], ['How many toilets are on each floor?', 'Two.']],
  },

  {
    n: 4, titleEn: 'A Day at Work', titleAr: 'يوم في العمل', icons: ['⏰', '💼'],
    goal: 'تحدّث عن يومك في العمل وعن مهامّك ومدى تكرارها.',
    vocab: words('⏰ start work = أبدأ العمل | 🔚 finish work = أنهي العمل | ☕ coffee break = استراحة القهوة | 🍽️ lunch break = استراحة الغداء | ✉️ answer emails = أردّ على الرسائل | 📞 make calls = أجري مكالمات | 📝 write reports = أكتب تقارير | 🤝 meet clients = ألتقي بالزبائن | 💻 use the computer = أستعمل الحاسوب | 🕗 always = دائمًا | 🔁 usually = عادةً | 🙂 sometimes = أحيانًا'),
    expressions: [
      ['What time do you start work?', 'I usually start at nine.', 'في أي ساعة تبدأ العمل؟', 'أبدأ عادةً في التاسعة.'],
      ['What time do you finish?', 'I finish at six, but sometimes at seven.', 'متى تنهي عملك؟', 'أنهي في السادسة، وأحيانًا في السابعة.'],
      ['What do you do in the morning?', 'I answer emails and make calls.', 'ماذا تفعل في الصباح؟', 'أردّ على الرسائل وأجري مكالمات.'],
      ['Do you work on Saturdays?', 'Yes, I sometimes work on Saturday morning.', 'هل تعمل أيام السبت؟', 'نعم، أعمل أحيانًا صباح السبت.'],
      ['How often do you have meetings?', 'Every Monday.', 'كم مرة تعقدون اجتماعات؟', 'كل يوم اثنين.'],
      ['Who does the accounts?', 'Nadia does. She does them every Friday.', 'من يتولى الحسابات؟', 'نادية. تقوم بها كل يوم جمعة.'],
    ],
    talk: script(`
      SAMI: Hi, Hoda. How's your new job?
      HODA: It's good, thanks. I like it.
      SAMI: What's your day like?
      HODA: I start work at nine. First, I answer emails.
      SAMI: Do you have meetings?
      HODA: Yes, every Monday. On other days, I make calls to clients.
      SAMI: And what time is lunch?
      HODA: We usually have lunch at one. I always eat with my colleagues.
      SAMI: What time do you finish?
      HODA: At six. Sometimes I stay until seven.
      SAMI: Do you work on Saturdays?
      HODA: Never. Saturday and Sunday are free.
      SAMI: Lucky you!
    `),
    reading: { title: 'Hoda\'s Day', body: [
      'Hoda works for an insurance company in Rabat. She starts work at nine o\'clock. First, she makes a coffee. Then she answers her emails.',
      'On Mondays, she has a team meeting. On the other days, she calls clients and writes reports. She has lunch at one with her colleagues.',
      'She finishes work at six. Sometimes she stays until seven, but she never works on the weekend.',
    ] },
    yours: [
      'Say your day at work: first, then, after that. - قل يومك في العمل: أولًا، ثم، بعد ذلك.',
      'Say three things you always, usually and never do at work. - قل ثلاثة أشياء تفعلها دائمًا وعادةً وأبدًا في العمل.',
      'Write five sentences about your week. - اكتب خمس جمل عن أسبوعك.',
    ],
    notice: [
      "I always answer emails. - تأتي always وusually وsometimes وnever قبل الفعل.",
      "She starts at nine. She answers emails. - نضيف s إلى الفعل مع he وshe.",
    ],
    tf: [['Hoda starts work at nine.', true], ['She has a meeting every day.', false], ['She works on the weekend.', false]],
    questions: [['What does Hoda do first in the morning?', 'She makes a coffee, then she answers her emails.'], ['When does she have lunch?', 'She has lunch at one.'], ['When does she stay until seven?', 'Sometimes.']],
  },

  {
    n: 5, titleEn: 'People and Skills', titleAr: 'الناس والمهارات', icons: ['👥', '🛠️'],
    goal: 'تحدّث عن الفريق وعمّا يستطيع كل شخص فعله.',
    vocab: words('🧑‍💼 boss = رئيس | 👥 team = فريق | 🧑‍🎓 trainee = متدرّب | 🗣️ speak = يتكلم | 🧮 count = يحسب | 💻 type = يكتب على الحاسوب | 🚗 drive = يسوق | 🧑‍🏫 train = يدرّب | 🎓 course = دورة | 📜 certificate = شهادة | 💪 good at = ماهر في | 🧠 learn = يتعلم'),
    expressions: [
      ['Can you use a computer?', 'Yes, I can. I can type fast.', 'هل تستطيع استعمال الحاسوب؟', 'نعم. أستطيع الكتابة بسرعة.'],
      ['Can you speak English?', 'A little. I\'m learning.', 'هل تتكلم الإنجليزية؟', 'قليلًا. أنا أتعلم.'],
      ['What are you good at?', 'I\'m good at talking to customers.', 'في ماذا أنت ماهر؟', 'أنا ماهر في التحدث إلى الزبائن.'],
      ['Can you drive?', 'No, I can\'t, but I want to learn.', 'هل تسوق؟', 'لا، لكنني أريد أن أتعلم.'],
      ['Who is the boss of the team?', 'Mrs Bennani. She is very kind.', 'من رئيس الفريق؟', 'السيدة بناني. إنها لطيفة جدًا.'],
      ['Do you have a certificate?', 'Yes, I have a certificate in accounting.', 'هل لديك شهادة؟', 'نعم، لدي شهادة في المحاسبة.'],
    ],
    talk: script(`
      FARID: Welcome to the team, Rania. Tell me about yourself.
      RANIA: Thank you, Farid. I'm a new trainee.
      FARID: What can you do?
      RANIA: I can type fast, and I can use Excel.
      FARID: Very good. Can you speak English?
      RANIA: A little. I'm learning every day.
      FARID: That's useful. Can you drive?
      RANIA: No, I can't. But I can ride a motorbike.
      FARID: OK. What are you good at?
      RANIA: I'm good at talking to people and solving small problems.
      FARID: Excellent. Our boss, Mrs Bennani, is looking for that.
      RANIA: Can I meet her today?
      FARID: Of course. Come with me.
    `),
    reading: { title: 'The New Trainee', body: [
      'Rania is a new trainee in a transport company. She can type fast and she can use Excel. She cannot drive a car, but she is learning English at an evening course.',
      'Rania is good at talking to people. When a customer is angry, she stays calm and helps. Her team leader, Farid, says she learns very quickly.',
      'At the end of the month, the company gives her a certificate. She is proud of her work.',
    ] },
    yours: [
      'Say three things you can do and two you can\'t do at work. - قل ثلاثة أشياء تستطيع فعلها واثنين لا تستطيعهما في العمل.',
      'Say what you are good at. - قل في ماذا أنت ماهر.',
      'Write a short CV line: "I can… I am good at…". - اكتب سطرًا من سيرتك: «I can… I am good at…».',
    ],
    notice: [
      "I can type. She can drive. - بعد can يأتي الفعل بدون to، ولا نضيف s.",
      "I cannot drive. Can you drive? - النفي cannot والسؤال يبدأ بـ Can.",
    ],
    tf: [['Rania can use Excel.', true], ['Rania can drive a car.', false], ['Farid is the boss of the company.', false]],
    questions: [['What can Rania do?', 'She can type fast and use Excel.'], ['Why does Rania take an evening course?', 'To learn English.'], ['What does Farid say about Rania?', 'He says she learns very quickly.']],
  },
]
