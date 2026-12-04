import { unit } from './build.ts'

export const UNIT_15 = unit({
  n: 15,
  head: 'Can you give me a hand? | هل تساعدني؟',
  promise: 'أن تطلب المساعدة وتعرضها، وتقول بصدق ما تقدر عليه وما لا تقدر.',
  outcomes: `
    Ask for help without feeling awkward | أن تطلب المساعدة دون حرج
    Offer help in different ways | أن تعرض المساعدة بطرق مختلفة
    Accept or refuse an offer politely | أن تقبل العرض أو ترده بأدب
    Say what you can, could and can't do | أن تقول ما تقدر عليه`,
  stand: `
    I would rather struggle than ask for help.
    Everyone should know how to repair things.
    Offering help can sometimes offend.
    Video tutorials can teach you anything.
    Neighbours helped each other more in the past.`,
  talkFirst: `
    When did you last ask someone for help?
    What can you do that most people can't?
    What would you love to be able to do?`,
  voices: `
    Driss, 38 | plumber · Salé | People say {“I can fix it myself”}. Then they call me at midnight, standing in water.
    Kawtar, 26 | developer · Casablanca | {Happy to help} with your laptop. {I just can't} do it while you tell me what's wrong with it.
    Hajja Rahma, 70 | grandmother · Fes | I {can't manage} the stairs any more, but I {can still} feed twenty people. {Who will carry the pots?}
    Anass, 32 | office worker · Tangier | {I'm useless at} cooking. {I'm good at} washing up, so I get invited.`,
  voiceTasks: `
    Offer Hajja Rahma help in three different ways.
    Which of the four would you call first? Why?
    Say two things you're good at and one you're useless at.`,
  survey: `
    Can you change a car tyre?
    Can you cook for more than five people?
    Could you swim when you were six?
    Are you good with computers?`,
  words: [
    `Repairs | الإصلاحات
      repair | يصلح | Can you repair this chair?
      leak | تسرب | There's a leak under the sink.
      crack | شق | There's a crack in the screen.
      stuck | عالق | The drawer is stuck.
      plug in | يوصل بالكهرباء | Did you plug it in?
      restart | يعيد التشغيل | Try restarting it.
      spare part | قطعة غيار | We're waiting for a spare part.`,
    `Tools and tasks | الأدوات والأشغال
      screwdriver | مفك البراغي | Pass me the screwdriver.
      ladder | سلم | Hold the ladder, please.
      lift | يرفع | Help me lift the sofa.
      carry | يحمل | I'll carry the heavy ones.
      wrap up | يلف | Wrap up the glasses carefully.
      peel | يقشر | Could you peel the potatoes?
      set the table | يهيئ المائدة | I'll set the table.`,
    `Ability | القدرة
      skill | مهارة | Cooking is a useful skill.
      manage to | يتمكن من | I managed to open it.
      be able to | يقدر على | I won't be able to come early.
      handy | ماهر بيديه | My uncle is very handy.
      clumsy | أخرق | I'm too clumsy for that.
      hopeless at | ضعيف جدا في | I'm hopeless at drawing.
      get the hang of | يتعود على طريقته | You'll soon get the hang of it.`,
  ],
  collocations: `
    give a hand | يمد يد العون
    do it yourself | تصنعه بنفسك
    ask for help | يطلب المساعدة
    run an errand | يقضي حاجة
    break down | يتعطل
    sort it out | يحل المشكل
    make a mess | يحدث فوضى
    have a go | يحاول
    lend an ear | يصغي باهتمام`,
  functions: `
    Ask for help | طلب المساعدة | Give us a hand? | Could you help me with this? | I wonder if you could assist me.
    Offer help | عرض المساعدة | Need a hand? | Shall I help you? | May I be of any assistance?
    Offer to do it | عرض القيام به | I'll get it! | I can carry that for you. | Allow me to take that for you.
    Accept | قبول العرض | Yes, please! | That would be great, thanks. | That's very kind of you.
    Refuse an offer | رد العرض | I'm good, ta. | No thanks, I can manage. | It's kind of you, but I can manage.
    Say you can | إثبات القدرة | Easy! | Yes, I can do that. | I am perfectly able to do that.
    Say you can't | نفي القدرة | Not a clue. | I'm afraid I can't. | I'm afraid that is beyond me.
    Past ability | القدرة في الماضي | I used to manage. | I could swim at five. | I was able to do so at the time.
    Ask someone's skill | السؤال عن المهارة | Any good at this? | Do you know how to fix it? | Are you familiar with this kind of thing?
    Give instructions | إعطاء التعليمات | Hold that. Now pull. | First, hold it, then pull. | If you would hold it while I pull.`,
  linkers: `
    First, … then … | أولا ثم | First unplug it, then wait.
    Once … | وبمجرد أن | Once it's off, open the back.
    While you're at it, … | وأنت بصدد ذلك | While you're at it, check the tap.
    Either … or … | إما أو | Either I cook or I clean.
    In the meantime, … | في هذه الأثناء | In the meantime, I'll make tea.
    That should do it. | هذا يكفي | Tighten it. That should do it.`,
  mistakes: `
    I can to help you. | I can help you. | بعد هذا الفعل المساعد لا أداة مصدر.
    I will can do it tomorrow. | I'll be able to do it tomorrow. | القدرة في المستقبل بعبارة أخرى.
    Can you help me for carry it? | Can you help me carry it? | بعد المساعدة يأتي الفعل مباشرة.
    I need an advice. | I need some advice. | هذا الاسم لا يعد.`,
  talks: [
    {
      head: 'Moving house | الانتقال إلى بيت جديد',
      setting: 'يوم الرحيل. صديقان يساعدان ليلى في حمل الأثاث.',
      lines: `
        Leila: Thank you both for coming. I couldn't do this alone.
        Karim: {Where do you want us to start?}
        Leila: Could you take the books down?
        Karim: {Leave it to me.}
        @ Leave it to me. | I'll take care of it.
        Hind: And I'll wrap up the glasses, {shall I?}
        @ …, shall I? | Offer and check at once.
        Leila: Yes, please. There's newspaper by the door.
        Karim: Leila, what have you got in this box? Stones?
        Leila: Some of them are stones. From holidays.
        Karim: {I can't manage it} on my own.
        Hind: Here, {let me take} one end.
        @ let me take | A direct, kind offer.
        Karim: Careful on the stairs.
        Leila: {Do you want me to} call my cousin?
        Hind: Is your cousin strong?
        Leila: No, but he's got a van.
        Karim: {Now you tell us.}
        Leila: He wasn't able to come until noon.
        Hind: It's ten to twelve. {Let's have tea.}
        Karim: {Best offer I've heard all day.}`,
      after: `
        Organise a move: give each person a job by offering and asking.
        Add a breakage. Who apologises and who offers to repair it?`,
      reply: `
        “This box is too heavy.” | Here, let me …
        “Shall I call someone?” | That would be …
        “Can you do the kitchen?” | Leave it …`,
    },
    {
      head: 'The broken laptop | الحاسوب المعطل',
      setting: 'طالب يطلب من جارته المهندسة إنقاذ بحثه.',
      lines: `
        Student: {Sorry to bother you.} Are you any good with laptops?
        @ Are you any good with …? | Ask about skill.
        Engineer: Depends. What's it doing?
        Student: Nothing. That's the problem.
        Engineer: Did you plug it in?
        Student: I'm not that hopeless.
        Engineer: {Let me have a look.} Any water near it?
        @ have a look | Examine it. | ألقي نظرة
        Student: There may have been some tea.
        Engineer: How much tea?
        Student: A glass. A large one.
        Engineer: Right. {Don't switch it on} again.
        Student: My whole report is in there.
        Engineer: {I might be able to} get the files out.
        @ might be able to | Possible, not promised.
        Student: Could you? I'd be so grateful.
        Engineer: I can't promise. Leave it with me tonight.
        Student: {Is there anything I can do?}
        Engineer: Yes. Save your work somewhere else next time.
        Student: And in the meantime?
        Engineer: {Make me a coffee.} And keep it over there.`,
      after: `
        Ask for help with a broken object. Explain what happened.
        Give your partner three instructions to try before calling you.`,
      reply: `
        “Can you fix it?” | I might …
        “Did you drop it?” | Well, there may …
        “Is there anything I can do?” | Yes. First …`,
    },
    {
      head: 'Cooking for guests | الطبخ للضيوف',
      setting: 'ضيوف بعد ساعة، ورشيد يحاول مساعدة زوجته في المطبخ.',
      lines: `
        Rachid: Right. {What can I do?}
        @ What can I do? | A good way to offer help.
        Imane: You can stay out of the way.
        Rachid: Come on. Eight people, one hour.
        Imane: {Can you peel} potatoes?
        Rachid: In theory.
        Imane: Then peel. Thin, please.
        Rachid: {Is this thin enough?}
        Imane: That's half the potato gone.
        Rachid: I'll {get the hang of it.}
        Imane: Try the salad instead.
        Rachid: Salad I can do. Where's the knife?
        Imane: In your hand.
        Rachid: So it is. {Shall I} set the table afterwards?
        Imane: That would be wonderful.
        Rachid: Which plates?
        Imane: The ones your mother gave us. {Can you reach them?}
        Rachid: {Not without} the ladder.
        @ Not without | Only if I have it.
        Imane: Do you know where the ladder is?
        Rachid: {I was hoping you did.}
        @ I was hoping you did. | He has no idea.`,
      after: `
        Cook an imaginary meal in pairs. Offer, ask, instruct.
        What can Rachid do well? What should he leave alone?`,
      reply: `
        “Can you make a salad?” | That I …
        “You're making a mess.” | Sorry, shall I …
        “Where's the ladder?” | I was …`,
    },
    {
      head: 'The help desk | مكتب المساعدة',
      setting: 'سائحة مسنة تطلب المساعدة في مكتب الاستقبال بالمطار. لغة رسمية.',
      lines: `
        Agent: Good afternoon. {How may I be of assistance?}
        @ be of assistance | Help you (formal).
        Visitor: I'm unable to find my connecting flight.
        Agent: May I see your ticket, please?
        Visitor: Here. I cannot read these small letters.
        Agent: Your flight leaves from gate twelve.
        Visitor: Is it far? I can't walk very quickly.
        Agent: {We can arrange} a wheelchair, if you wish.
        @ We can arrange … | Offer a service.
        Visitor: I don't think I need one. I can manage.
        Agent: It is almost a kilometre, madam.
        Visitor: In that case, {perhaps I will accept.}
        Agent: And your luggage?
        Visitor: I was able to send it through to Dubai.
        Agent: Excellent. {Is there anything else I can do?}
        Visitor: Would it be possible to telephone my daughter?
        Agent: {Allow me to} lend you the desk phone.
        @ Allow me to | A very polite offer.
        Visitor: How very kind of you.
        Agent: Not at all. Your driver will be here shortly.
        Visitor: {You've been most helpful.}`,
      after: `
        Work at a help desk: your partner arrives with three problems.
        Offer help formally, then as you would to your grandmother.
        Why does the visitor change her mind about the wheelchair?`,
      reply: `
        “I can't find my gate.” | May I …
        “Shall I call a wheelchair?” | It's kind of you, …
        “Could I use your phone?” | Allow …`,
    },
  ],
  debate: {
    motion: 'Schools should teach practical skills, not only subjects. | على المدرسة تعليم المهارات العملية',
    a: {
      role: 'A · Yes', brief: 'You are a craftsman.', points: `
        Many can't cook or repair.
        It builds confidence.
        Not everyone loves books.
        Find one more argument yourself.`, useful: `
        How many of us can …?
        If they could …, they would …
        First learn to do, then …`,
    },
    b: {
      role: 'B · No', brief: 'You are a maths teacher.', points: `
        Families can teach these.
        School time is short.
        Exams still matter most.
        Find one more argument yourself.`, useful: `
        Anyone can learn that at home.
        We won't be able to …
        While that's useful, …`,
    },
  },
  cards: `
    What could you do at ten that you can't now?
    Which skill would you teach for free?
    Describe a time a stranger helped you.
    What do you always need help with?
    Is it better to repair or to replace?
    How do you offer help to someone who is proud?`,
  roleplay: {
    situation: 'Your car has broken down far from town. | سيارتك تعطلت بعيدا عن المدينة',
    a: 'You stopped on the road. Explain the problem, say what you can and can’t do and ask for specific help.',
    b: 'You stop to help. Offer ideas, give instructions, and admit what you don’t know.',
    goal: 'Talk for four minutes. Agree on the next step and who does it.',
  },
  decide: { task: 'Your class will offer one free service to the neighbourhood. Choose it. | اختاروا خدمة تقدمونها للحي', items: 'phone lessons for the old | small repairs | help with forms | homework club | carrying shopping | cleaning the garden' },
  react: `
    “That looks heavy.”
    “I'm hopeless with technology.”
    “Shall I do your shopping today?”
    “Could you move your car? I'm stuck.”`,
  mission: {
    question: 'Explain how to do something you are good at.', points: `
      what it is and when you learnt it
      three steps in order
      one common difficulty
      an offer to help a beginner`,
  },
  check: `
    I asked for help clearly
    I offered help in two ways
    I refused an offer kindly
    I said what I couldn't do
    I gave instructions in order`,
})
