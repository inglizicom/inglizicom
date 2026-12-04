import { unit } from './build.ts'

export const UNIT_19 = unit({
  n: 19,
  head: 'If I were you | لو كنت مكانك',
  promise: 'أن تنصح دون أن تتعالى، وتطلب النصيحة، وتشجع من يتردد.',
  outcomes: `
    Ask for advice clearly | أن تطلب النصيحة بوضوح
    Give advice from gentle to firm | أن تنصح من اللين إلى الحزم
    Accept or reject advice politely | أن تقبل النصيحة أو ترفضها بأدب
    Encourage someone who has lost heart | أن تشجع من فقد الحماس`,
  stand: `
    Most people ask for advice they won't follow.
    Parents always know best.
    You learn English best by speaking, not studying.
    Going to bed early solves half our problems.
    Never give advice unless asked.`,
  talkFirst: `
    Who do you ask when you have to decide?
    What is the best advice you ever got?
    Which habit would you like to change?`,
  voices: `
    Dr Amrani, 46 | family doctor · Settat | I could say {“You must stop”}. It never works. I ask, {“What could you change this week?”}
    Zakaria, 24 | graduate · Oujda | Everyone says {“If I were you…”}. {The problem is} they're not me, and they've never met my father.
    Khadija, 57 | cook · Marrakesh | {You'd better} taste it before you salt it. That's cooking, and it's also marriage.
    Youssra, 31 | English learner · Rabat | The best advice was {“Why don't you talk to yourself?”} I felt silly. {It works.}`,
  voiceTasks: `
    Which advice will you remember? Why?
    Give Zakaria advice without saying what he must do.
    Add your own tip to Youssra's for learning English.`,
  survey: `
    Do you sleep enough?
    Do you exercise every week?
    Do you ask others before deciding?
    Do you practise English outside class?`,
  words: [
    `Habits | العادات
      habit | عادة | It's a bad habit of mine.
      routine | الروتين اليومي | I need a better routine.
      stay up | يسهر | I stay up far too late.
      cut down on | يقلل من | I'm cutting down on sugar.
      quit | يقلع عن | He quit smoking in May.
      keep up | يستمر على | Keep up the good work.
      screen time | وقت الشاشة | My screen time is shocking.`,
    `Wellbeing | العافية
      healthy | صحي | I'm trying to eat healthy food.
      rest | راحة | You need some rest.
      energy | طاقة | I've got no energy lately.
      stretch | يتمدد | Stretch for five minutes.
      check-up | فحص طبي | Have you had a check-up?
      fit | لائق بدنيا | I want to get fit again.
      lack of sleep | قلة النوم | It's just lack of sleep.`,
    `Decisions | القرارات
      option | خيار | What are your options?
      weigh up | يوازن بين | Weigh up both sides.
      make up your mind | يحسم أمره | I can't make up my mind.
      turn down | يرفض عرضا | She turned down the offer.
      pros and cons | الإيجابيات والسلبيات | List the pros and cons.
      risk | مخاطرة | It's a risk worth taking.
      confidence | الثقة بالنفس | You need more confidence.`,
  ],
  collocations: `
    give advice | يقدم النصيحة
    take advice | يعمل بالنصيحة
    make progress | يتقدم
    get enough sleep | ينام كفايته
    take exercise | يمارس الرياضة
    a second opinion | رأي ثان
    sleep on it | يؤجل القرار للغد
    one step at a time | خطوة خطوة
    give up too soon | يستسلم باكرا`,
  functions: `
    Ask for advice | طلب النصيحة | What do I do? | What would you do? | I would value your advice on this.
    Suggest gently | اقتراح لين | Maybe try this? | Have you thought of …? | You might wish to consider …
    Advise | النصح | If I were you, I'd go. | I think you should go. | I would advise you to attend.
    Advise firmly | النصح الحازم | Just do it! | You really ought to see someone. | I strongly recommend that you do.
    Warn kindly | التنبيه اللطيف | You'll be sorry. | You'd better not wait. | It would be unwise to delay.
    Accept advice | قبول النصيحة | Good shout. | That's a good idea, thanks. | I shall certainly bear that in mind.
    Reject politely | رد النصيحة | Nah, tried it. | I'm not sure that would work. | I appreciate it, but that may not suit me.
    Encourage | التشجيع | You've got this! | Don't give up, you're close. | I have every faith in you.
    Reassure | الطمأنة | No big deal. | Everyone finds it hard. | It is perfectly normal to feel so.
    Check progress | متابعة التقدم | Any luck? | How are you getting on? | May I ask how things are progressing?`,
  linkers: `
    The thing to do is … | المطلوب هو | The thing to do is ask.
    For a start, … | بداية | For a start, drink less coffee.
    Whatever you do, … | مهما فعلت | Whatever you do, don't lie.
    Why not …? | لم لا | Why not try mornings?
    That way, … | وبذلك | That way, you won't forget.
    It's up to you. | القرار لك | I'd wait, but it's up to you.`,
  mistakes: `
    You should to rest. | You should rest. | بعد هذا الفعل المساعد لا أداة مصدر.
    If I was you, I go. | If I were you, I'd go. | هذه العبارة لها صيغة ثابتة.
    He gave me an advice. | He gave me some advice. | هذا الاسم لا يعد ولا ينكر.
    You'd better to leave. | You'd better leave. | بعد هذه العبارة يأتي الفعل مجردا.`,
  talks: [
    {
      head: 'I can’t sleep | لا أستطيع النوم',
      setting: 'أنس يشكو من الأرق، وزميلته تحاول مساعدته.',
      lines: `
        Anas: I was awake at three again.
        Lina: Again? {What do you do before bed?}
        @ What do you do …? | Ask before you advise.
        Anas: Nothing. A bit of phone.
        Lina: How big a bit?
        Anas: Two hours. Three on a good night.
        Lina: Well, {for a start,} leave it in the kitchen.
        Anas: It's my alarm.
        Lina: {Why not} buy an alarm clock?
        Anas: Do they still make them?
        Lina: And what about coffee?
        Anas: Only one after dinner.
        Lina: {I'd cut that out,} if I were you.
        @ if I were you | The classic soft advice.
        Anas: That's my favourite one.
        Lina: {Do you want to sleep or not?}
        Anas: All right. No coffee, no phone. And then?
        Lina: {Try it for a week} and see.
        @ and see | Judge after trying. | ثم احكم
        Anas: And if it doesn't work?
        Lina: Then {you'd better see} a doctor.
        Anas: Can I start on Monday?`,
      after: `
        Give advice for three problems: sleep, money and memory.
        Anas rejects each idea. Keep suggesting, kindly.`,
      reply: `
        “I'm always tired.” | Have you tried …?
        “I can't give up coffee.” | Why not …
        “What if that fails?” | Then you'd …`,
    },
    {
      head: 'Which job? | أي العملين؟',
      setting: 'شاب أمام عرضين يستشير خالته.',
      lines: `
        Zakaria: Auntie, {can I pick your brains?}
        @ pick your brains | Ask for your knowledge.
        Aunt: There isn't much left, but go on.
        Zakaria: Two offers. The bank here, or a firm in Tangier.
        Aunt: Which pays more?
        Zakaria: Tangier, a bit. But the rent is higher.
        Aunt: And which one will teach you more?
        Zakaria: {I'd say} the firm.
        Aunt: What does your father say?
        Zakaria: “Bank.” He's said it nine times.
        Aunt: {What do you want?}
        @ What do you want? | Return the choice to them.
        Zakaria: Tangier. But I'm afraid.
        Aunt: Of what exactly?
        Zakaria: Failing, and coming home.
        Aunt: {There's no shame in} coming home.
        @ There's no shame in … | Remove the fear.
        Zakaria: So you'd go?
        Aunt: At your age, I would. {But it's your life.}
        Zakaria: Will you talk to Dad?
        Aunt: {I'll try. No promises.}`,
      after: `
        Help your partner choose between two options. Ask five questions.
        Write the pros and cons, then give one sentence of advice.`,
      reply: `
        “What would you do?” | If I were …
        “I'm afraid of failing.” | There's no …
        “My father says no.” | Have you …?`,
    },
    {
      head: 'My English is stuck | إنجليزيتي لا تتقدم',
      setting: 'متعلمة محبطة تحدث أستاذها بعد الحصة.',
      lines: `
        Youssra: I want to stop the course.
        Teacher: {What makes you say that?}
        Youssra: I understand, but I can't speak.
        Teacher: You've just spoken two good sentences.
        Youssra: Short ones.
        Teacher: {It's completely normal} at your stage.
        @ It's completely normal | Reassure first.
        Youssra: Everyone else talks.
        Teacher: Everyone else is thinking the same about you.
        Youssra: So what should I do?
        Teacher: {Have you tried} recording yourself?
        Youssra: I hate my voice.
        Teacher: One minute a day. {You needn't} listen at first.
        @ You needn't | It isn't necessary.
        Youssra: What do I talk about?
        Teacher: Your breakfast. Your boss. Anything.
        Youssra: In English?
        Teacher: {That's the general idea.}
        Youssra: And if I make mistakes?
        Teacher: Then you're practising. {Don't give up now.}
        @ Don't give up | Encourage them to continue.
        Youssra: One month. Then I'll decide.`,
      after: `
        Encourage a classmate who wants to stop. Use a true example.
        Make a four-step study plan together.`,
      reply: `
        “I want to give up.” | What makes …
        “Everyone is better than me.” | It's completely …
        “What should I do?” | For a start, …`,
    },
    {
      head: 'The consultation | جلسة الاستشارة',
      setting: 'صاحب محل يستشير مستشارا ماليا. لغة رسمية.',
      lines: `
        Owner: {I would value your opinion} on our figures.
        @ I would value your opinion | Formal request.
        Adviser: Certainly. Sales are steady, but costs are rising.
        Owner: What do you recommend?
        Adviser: First, I would review your suppliers.
        Owner: We have used the same one for twelve years.
        Adviser: Loyalty is admirable. {You might, however,} compare prices.
        @ You might, however | Disagree gently.
        Owner: And the second branch we're planning?
        Adviser: {I would advise against it} this year.
        Owner: The location is excellent.
        Adviser: Be that as it may, your cash is limited.
        @ Be that as it may | Even if that is true.
        Owner: So you suggest waiting?
        Adviser: {It would be wise to} wait twelve months.
        Owner: And if someone else takes the shop?
        Adviser: That is a risk. The decision rests with you.
        Owner: I shall think it over.
        Adviser: {By all means.} Seek a second opinion too.
        Owner: You're not afraid I'll prefer theirs?
        Adviser: {Not if it's sound.}`,
      after: `
        Advise a small business with a problem you invent.
        Say each piece of formal advice as a friend would.
        Do you agree with the adviser about the second shop?`,
      reply: `
        “What do you recommend?” | First, I would …
        “We've always done it this way.” | You might …
        “I'll open it anyway.” | It would be wise …`,
    },
  ],
  debate: {
    motion: 'You should never advise someone unless they ask. | لا تنصح من لم يسألك',
    a: {
      role: 'A · Wait to be asked', brief: 'You are tired of advice.', points: `
        It can sound like criticism.
        Adults can decide for themselves.
        Nobody listens anyway.
        Find one more argument yourself.`, useful: `
        It's up to them.
        Who asked for your opinion?
        I'd rather just listen.`,
    },
    b: {
      role: 'B · Speak up', brief: 'You wish someone had warned you.', points: `
        Friends should warn each other.
        People are shy to ask.
        Silence can be costly.
        Find one more argument yourself.`, useful: `
        If I saw a friend in trouble, …
        You'd be sorry if …
        Surely it's better to …`,
    },
  },
  cards: `
    What advice would you give yourself at fifteen?
    Which piece of advice did you ignore and regret?
    How can people sleep better?
    What should a visitor never do in your town?
    How do you stay motivated when learning?
    Is advice from the internet useful?`,
  roleplay: {
    situation: 'Your friend wants to borrow money to buy a very expensive phone. | صديقك يريد الاقتراض لشراء هاتف باهظ',
    a: 'You really want it and you have your reasons. Ask for advice, but defend your choice.',
    b: 'You think it is a mistake. Ask questions first, advise gently, then more firmly, without insulting.',
    goal: 'Talk for four minutes. See whether either of you changes your mind.',
  },
  decide: { task: 'Agree on the best advice for a new English learner. | اتفقوا على أفضل نصيحة لمتعلم جديد', items: 'speak from day one | learn ten words daily | watch with subtitles | find a partner | read short stories | record yourself' },
  react: `
    “I've got a terrible toothache.”
    “I think I'll leave my course.”
    “I spend six hours a day on my phone.”
    “Should I tell my boss the truth?”`,
  mission: {
    question: 'Give advice to someone who has just moved to your town.', points: `
      two things they should do
      one thing they'd better avoid
      where to go if they need help
      a word of encouragement`,
  },
  check: `
    I asked for advice clearly
    I asked questions before advising
    I used “If I were you, I'd …”
    I turned advice down politely
    I encouraged someone`,
})
