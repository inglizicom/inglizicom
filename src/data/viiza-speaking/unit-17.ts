import { unit } from './build.ts'

export const UNIT_17 = unit({
  n: 17,
  head: "I'm so happy for you | أنا سعيد من أجلك",
  promise: 'أن تهنئ وتجامل بصدق، وتتلقى المديح دون ارتباك.',
  outcomes: `
    Congratulate people on good news | أن تهنئ على الأخبار السارة
    Pay a compliment that sounds sincere | أن تجامل مجاملة صادقة
    Receive praise gracefully | أن تتلقى المديح بلباقة
    Share your own good news | أن تزف خبرا سارا عنك`,
  stand: `
    People pay too many empty compliments.
    Good news should be shared at once.
    It's hard to be happy for a rival.
    A small gift says more than words.
    Praise makes children work harder.`,
  talkFirst: `
    What was the last good news you received?
    Which compliment do you still remember?
    What do you say when someone praises you?`,
  voices: `
    Asmae, 30 | teacher · Safi | When someone says {“I love your scarf”}, I say it's old. {I can't help it.} My friend just says {“Thank you!”}
    Hicham, 41 | team manager · Casablanca | {Well done} costs nothing. I try to say it {at least once} a day, and {I mean it}.
    Mina, 63 | grandmother · Marrakesh | We say {tbarkallah} before any praise. In English I say {“God bless”}, and people understand.
    Soufiane, 25 | footballer · Kenitra | {What a goal!} they shout. The next week the same people shout other things.`,
  voiceTasks: `
    Teach Asmae three ways to accept a compliment.
    Praise something Hicham's team might have done.
    Which compliments in your culture are hard to translate?`,
  survey: `
    Do you find compliments embarrassing?
    Have you had good news this month?
    Do you send cards or messages?
    Do you praise people at work or school?`,
  words: [
    `Life events | مناسبات الحياة
      newborn | مولود جديد | How is the newborn?
      get engaged | يخطب | They got engaged in spring.
      get married | يتزوج | We got married in August.
      pass an exam | ينجح في امتحان | She passed the exam first time.
      move in | يسكن البيت | We moved in last week.
      retire | يتقاعد | My uncle retires in June.
      get a raise | ينال زيادة | He finally got a raise.`,
    `Praise | الثناء
      proud of | فخور بـ | I'm really proud of you.
      deserve | يستحق | You deserve every bit of it.
      talented | موهوب | She's a very talented cook.
      impressive | مثير للإعجاب | That's an impressive result.
      effort | مجهود | All that effort paid off.
      stunning | رائع جدا | You look stunning.
      thoughtful | لبق ومراع | What a thoughtful present.`,
    `Feeling glad | الفرح
      delighted | مسرور جدا | We're delighted for you.
      thrilled | في غاية السعادة | I was thrilled to hear it.
      over the moon | يكاد يطير فرحا | She's over the moon.
      grateful | ممتن | I'm so grateful to you all.
      flattered | يسره الإطراء | I'm flattered you asked.
      celebrate | يحتفل | This calls for a party.
      cheer | يهلل | Everyone cheered.`,
  ],
  collocations: `
    good news | خبر سار
    pay a compliment | يجامل
    take the credit | ينسب الفضل لنفسه
    reach a goal | يبلغ هدفا
    make someone's day | يسعد يومه
    all the best | أطيب المتمنيات
    pay off | يؤتي ثماره
    a dream come true | حلم تحقق
    from the heart | من القلب`,
  functions: `
    Announce good news | زف الخبر | Guess what? I got it! | I've got some good news. | I am pleased to announce that …
    Congratulate | التهنئة | Way to go! | Congratulations! | Please accept my warmest congratulations.
    Praise work | مدح العمل | Nice one! | Well done, you did really well. | You have done an excellent job.
    Compliment looks | مدح المظهر | Looking sharp! | That colour really suits you. | You look very elegant this evening.
    Compliment a thing | مدح الأشياء | Love the flat! | What a lovely home you have. | May I say how beautiful your home is?
    Accept praise | قبول المديح | Aw, thanks! | Thank you, that's kind. | That's very generous of you to say.
    Be modest | التواضع | Just luck. | I had a lot of help. | The credit belongs to the whole team.
    Return it | رد المجاملة | You too! | So do you. | May I say the same of you.
    Wish well | تمني الخير | Have fun! | I wish you all the best. | We wish you every happiness.
    React to news | التفاعل مع الخبر | Shut up! Really? | That's wonderful news! | I'm delighted to hear that.`,
  linkers: `
    After all, … | فأنت قد | After all, you worked for it.
    No wonder … | لا عجب أن | No wonder you're smiling.
    What a … ! | يا له من | What a day to remember!
    You must be … | لا شك أنك | You must be so relieved.
    At last, … | أخيرا | At last, it's done!
    On behalf of … | باسم | On behalf of us all, bravo.`,
  mistakes: `
    Congratulations for your success. | Congratulations on your success. | التهنئة تأخذ حرف جر آخر.
    I'm happy of you. | I'm happy for you. | السعادة من أجل الغير بحرف آخر.
    You have a beautiful hair. | You have beautiful hair. | هذا الاسم لا تسبقه أداة التنكير.
    It's suit you very much. | It really suits you. | لا نضيف فعل الكون قبل الفعل.`,
  talks: [
    {
      head: 'The new baby | المولود الجديد',
      setting: 'زميلة تزور صديقتها في بيتها بعد الولادة.',
      lines: `
        Najat: {Congratulations!} Oh, look at her!
        Widad: Come in. Quietly, she's just gone to sleep.
        Najat: {She's absolutely beautiful.}
        @ absolutely beautiful | Strong praise. | في غاية الجمال
        Widad: Thank you. We think so.
        Najat: What have you called her?
        Widad: Tasnim, after my husband's mother.
        Najat: {What a lovely name.}
        @ What a … name | A warm, easy compliment.
        Widad: She's very pleased. She tells everyone.
        Najat: And how are you? {You look well.}
        Widad: That's kind. I haven't slept since Tuesday.
        Najat: {Then you look amazing} for someone asleep.
        Widad: Sit down. Will you hold her?
        Najat: {I'd love to.} I've brought a little something.
        Widad: {You shouldn't have!}
        @ You shouldn't have! | Thanks for a gift. | لم يكن ضروريا
        Najat: It's nothing. Just socks.
        Widad: Tiny yellow socks. {How thoughtful.}
        Najat: {I wish you both every happiness.}
        Widad: Three of us. Her father also needs wishes.`,
      after: `
        Visit a friend with news. Compliment, ask and give a gift.
        What would people say in Arabic here? Find the English.`,
      reply: `
        “We've had a baby girl!” | Congratulations! …
        “I've brought you something.” | You shouldn't …
        “You look tired but happy.” | Thank you. …`,
    },
    {
      head: 'You passed! | لقد نجحت!',
      setting: 'نتيجة امتحان السياقة بعد المحاولة الرابعة.',
      lines: `
        Brahim: {Guess what.}
        Sister: Oh no. Not again?
        Brahim: I passed!
        Sister: {You're joking!} Really?
        Brahim: Fourth time. No mistakes.
        Sister: {Well done!} I'm so proud of you.
        @ I'm so proud of you. | Warm family praise.
        Brahim: The examiner shook my hand.
        Sister: {You deserve it.} You practised for months.
        Brahim: On your car, mostly.
        Sister: My car is proud of you too.
        Brahim: {I couldn't have done it without} your lessons.
        @ couldn't have done it without | Share credit.
        Sister: All I did was shout.
        Brahim: Very useful shouting.
        Sister: {You must be} over the moon.
        @ You must be … | Guess their feeling kindly.
        Brahim: I am. Can I drive us to celebrate?
        Sister: In my car?
        Brahim: I'm a qualified driver now.
        Sister: {Congratulations again.} We'll walk.`,
      after: `
        Announce a success. Your partner reacts, praises and asks.
        Make Brahim more modest and rewrite three of his lines.`,
      reply: `
        “I finally passed!” | At last! You …
        “It was just luck.” | Don't say that. …
        “You helped me so much.” | All I did …`,
    },
    {
      head: 'The new flat | الشقة الجديدة',
      setting: 'أصدقاء في زيارة تهنئة ببيت جديد.',
      lines: `
        Yassir: Welcome, welcome. Mind the boxes.
        Amal: {Oh, what a lovely home!}
        Yassir: It's small.
        Amal: It's {just the right size.} And that light!
        @ just the right size | Turn a worry into praise.
        Mehdi: {I love what you've done with} this wall.
        @ I love what you've done with … | Praise taste.
        Yassir: That's where the damp was.
        Mehdi: Well, you can't tell.
        Amal: Did you paint it yourselves?
        Yassir: Mostly my wife. I held things.
        Amal: {She's got a real eye} for colour.
        @ a real eye for | A natural talent.
        Yassir: I'll tell her. She'll be thrilled.
        Mehdi: How long did you save for this?
        Yassir: Nine years.
        Mehdi: {That's really impressive.}
        Yassir: You're being very nice.
        Amal: {We mean every word.} May God bless it.
        Yassir: Thank you. Tea, among the boxes?`,
      after: `
        Show a photo of a room. Your partner finds three things to praise.
        Say which compliment sounds most sincere and why.`,
      reply: `
        “Sorry, it's a bit small.” | Not at all. It's …
        “I painted it myself.” | You've got …
        “We saved for years.” | That's really …`,
    },
    {
      head: 'The farewell speech | كلمة التكريم',
      setting: 'حفل تكريم ممرضة متقاعدة. لغة رسمية.',
      lines: `
        Director: Dear colleagues, {we are gathered to honour} Mrs Radi.
        @ we are gathered to … | A formal opening.
        Mrs Radi: Please, don't make me cry.
        Director: For thirty-one years she has served this clinic.
        Mrs Radi: Thirty-two. You've missed the strike year.
        Director: Thirty-two. {I stand corrected.}
        @ I stand corrected. | You are right; I was wrong.
        Director: {On behalf of} all the staff, thank you.
        Director: Your patience has been an example to us.
        Mrs Radi: That's very generous of you to say.
        Director: Please accept this small token of our gratitude.
        @ a small token | A modest formal gift.
        Mrs Radi: A watch! Now that I don't need the time.
        Director: We hoped you'd count the hours until you visit.
        Mrs Radi: {I'm deeply touched.}
        Director: Would you say a few words?
        Mrs Radi: {The credit isn't mine alone.}
        Mrs Radi: I worked beside wonderful people.
        Director: We wish you a long and happy retirement.
        Mrs Radi: {From the heart, thank you.}`,
      after: `
        Give a one-minute speech honouring a teacher or a relative.
        Reply to the speech modestly in four sentences.
        Turn three formal sentences into friendly ones.`,
      reply: `
        “You've done an excellent job.” | That's very …
        “Please accept this gift.” | I'm deeply …
        “Would you say a few words?” | The credit …`,
    },
  ],
  debate: {
    motion: 'Too much praise is bad for people. | كثرة المديح تضر',
    a: {
      role: 'A · Yes, it harms', brief: 'You are a strict coach.', points: `
        Praise for everything means nothing.
        People stop trying harder.
        Honest comments teach more.
        Find one more argument yourself.`, useful: `
        If everything is wonderful, …
        No wonder they …
        I'd praise only when …`,
    },
    b: {
      role: 'B · No, it helps', brief: 'You are a primary teacher.', points: `
        It gives people courage.
        Most people hear only faults.
        It costs nothing.
        Find one more argument yourself.`, useful: `
        Think how you feel when …
        After all, effort counts.
        A kind word can …`,
    },
  },
  cards: `
    Describe an achievement you are proud of.
    How do people celebrate good news in your family?
    What is the best present you have ever received?
    Is it easier to praise a stranger or a relative?
    When did someone's words make your day?
    How do you feel when others succeed before you?`,
  roleplay: {
    situation: 'Your friend got the job that you both applied for. | صديقك نال الوظيفة التي ترشحتما لها',
    a: 'You got the job. Share the news carefully, receive the congratulations modestly and encourage your friend.',
    b: 'You are a little disappointed but truly fond of your friend. Congratulate sincerely and be honest about your own feelings.',
    goal: 'Talk for four minutes. End with a plan to celebrate together.',
  },
  decide: { task: 'A classmate has achieved something big. Choose how to celebrate it. | اختاروا طريقة للاحتفال بزميل', items: 'a card from everyone | a cake in class | a short speech | a useful present | a video message | dinner together' },
  react: `
    “We're getting married!”
    “I love your jacket.”
    “I've been promoted to manager.”
    “That meal you cooked was perfect.”`,
  mission: {
    question: 'Leave a congratulation message for someone you know.', points: `
      the news you heard and your reaction
      why they deserve it
      one memory or compliment
      a warm wish for the future`,
  },
  check: `
    I congratulated warmly
    I gave a specific compliment
    I accepted praise without refusing it
    I shared good news of my own
    I used a formal wish correctly`,
})
