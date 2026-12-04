import { unit } from './build.ts'

export const UNIT_23 = unit({
  n: 23,
  head: "Let's sort it out | لنجد حلا",
  promise: 'أن تحل الخلاف بالكلام: تسمع، وتوضح، وتتنازل، وتتفق.',
  outcomes: `
    Say what bothers you without attacking | أن تقول ما يزعجك دون هجوم
    Check what the other person really means | أن تتأكد من مقصود الآخر
    Offer a compromise | أن تعرض حلا وسطا
    Agree on a solution and confirm it | أن تتفق على حل وتؤكده`,
  stand: `
    Every disagreement can be solved by talking.
    Compromise means that nobody is happy.
    Housework should be divided equally.
    Money causes more quarrels than anything.
    It's best to wait until everyone is calm.`,
  talkFirst: `
    What do people in your home argue about most?
    Who usually makes peace?
    Do you go silent or speak up when annoyed?`,
  voices: `
    Karima, 40 | family mediator · Rabat | I forbid {“you always”}. People must say {“I feel”}. Half the quarrel disappears.
    Adil, 27 | flatmate · Casablanca | We {split everything} three ways. Except the electricity. {We still don't agree} about the electricity.
    Samira, 33 | shop partner · Marrakesh | My sister and I {never agree}. We {take turns} deciding. This month is mine.
    Ba Omar, 72 | village elder · Tafraout | Let them talk. {When they are tired}, I ask what they both want. {Usually it is the same thing.}`,
  voiceTasks: `
    Which method would work in your family? Why?
    Solve Adil's electricity problem. Give two ideas.
    Would Samira's system work for you? Explain.`,
  survey: `
    Do you share the housework at home?
    Do you split the bill with friends?
    Have you solved a quarrel between friends?
    Do you find it easy to give way?`,
  words: [
    `Disagreement | الخلاف
      argument | جدال | We had a silly argument.
      quarrel | خصومة | The quarrel lasted a week.
      misunderstanding | سوء تفاهم | It was a misunderstanding.
      unfair | غير منصف | That's a bit unfair.
      annoy | يزعج | It annoys me when you shout.
      fed up with | سئم من | I'm fed up with the dishes.
      blame each other | يتبادلون اللوم | Let's not blame each other.`,
    `Compromise | الحل الوسط
      compromise | تنازل متبادل | We need to compromise.
      give way | يتنازل | Someone has to give way.
      share | يتقاسم | Let's share the cost.
      split | يقسم | We split the bill in four.
      fair | عادل | That sounds fair to me.
      agree on | يتفق على | We can't agree on a date.
      settle | يسوي | Let's settle it today.`,
    `Relationships | العلاقات
      respect | يحترم | I respect your choice.
      trust | الثقة | It takes time to build trust.
      support | يساند | My family supports me.
      take for granted | لا يقدر قيمته | You take me for granted.
      point of view | وجهة نظر | I see your point of view.
      apologise | يعتذر | He apologised first.
      move on | يطوي الصفحة | Let's forget it and move on.`,
  ],
  collocations: `
    have an argument | يتجادلان
    clear the air | يصفي الأجواء
    meet in the middle | يلتقيان في الوسط
    find common ground | يجد أرضية مشتركة
    do your share | يؤدي حصته
    come to terms | يتوصل إلى اتفاق
    see eye to eye | يتفقان في الرأي
    make peace | يصلح بين الناس
    let bygones be bygones | عفا الله عما سلف`,
  functions: `
    Raise the issue | طرح المشكل | We need to talk. | Can we talk about something? | I would like to raise a concern.
    Say how you feel | التعبير عن الأثر | It bugs me when … | I feel upset when … | I am somewhat troubled by …
    Ask their view | طلب وجهة النظر | What's your side? | How do you see it? | I would like to hear your position.
    Check meaning | التأكد من المقصود | So you're saying …? | Do you mean that you …? | Am I right in thinking that …?
    Clear up | رفع الالتباس | No, no, not that! | That's not what I meant. | I believe there is a misunderstanding.
    Admit a point | الإقرار | Yeah, fair. | I can see why you'd feel that. | I accept that you have a point.
    Offer a compromise | عرض حل وسط | Halfway? | How about if we take turns? | Might I propose an alternative?
    Set a condition | وضع شرط | Only if you cook. | I will, if you help me. | I would agree, provided that …
    Agree | الاتفاق | Done! | OK, that works for me. | I find that entirely acceptable.
    Close the matter | إغلاق الموضوع | Friends again? | Let's put it behind us. | I consider the matter settled.`,
  linkers: `
    On the one hand, … | من جهة | On the one hand, you're busy.
    From your side, … | من ناحيتك | From your side, it looks unfair.
    The way I see it, … | حسب ما أرى | The way I see it, we both lost.
    In that case, why not …? | إذن لم لا | In that case, why not alternate?
    As far as … goes, … | أما بخصوص | As far as money goes, I agree.
    So to sum up, … | الخلاصة | So to sum up, you cook, I wash.`,
  mistakes: `
    We discussed about it. | We discussed it. | هذا الفعل لا يحتاج حرف جر.
    I'm not agree with you. | I don't agree with you. | النفي بالفعل المساعد.
    Let's to find a solution. | Let's find a solution. | بعد هذه العبارة الفعل مجرد.
    Both of us we want peace. | We both want peace. | لا نكرر الفاعل.`,
  talks: [
    {
      head: 'Splitting the bill | اقتسام الفاتورة',
      setting: 'أربعة أصدقاء في المطعم، وهناك من أكل أكثر بكثير.',
      lines: `
        Yahya: Right. Four hundred. A hundred each.
        Siham: {Hang on.} I had soup and water.
        Yahya: We always split it.
        Siham: I know. {It's just that} I'm short this month.
        @ It's just that | Give your reason softly.
        Omar: To be fair, I had the lamb.
        Yahya: And the second lamb.
        Omar: {It was a small lamb.}
        Yahya: So what do you suggest?
        Siham: Each pays for what they ate?
        Yahya: Then we'll be here with a calculator all night.
        Omar: {How about} I pay the main dishes?
        Yahya: All of them?
        Omar: Mine and the second one. You three share the rest.
        Siham: {That works for me.}
        @ That works for me. | I accept.
        Yahya: And the dessert?
        Siham: There wasn't any.
        Omar: {There's about to be.}
        Yahya: {In that case,} it's on your bill.
        @ In that case | Following from that.`,
      after: `
        Split a bill when one person invited and one forgot money.
        Find two other fair ways. Vote on the best.`,
      reply: `
        “Let's just split it equally.” | Hang on, …
        “We always do it this way.” | I know. It's just …
        “So what do you suggest?” | How about …`,
    },
    {
      head: 'Who does the housework? | من يقوم بأشغال البيت؟',
      setting: 'زوجان يعملان معا، والنقاش حول من يفعل ماذا.',
      lines: `
        Wife: {Can we talk about} the housework?
        @ Can we talk about …? | Raise it calmly.
        Husband: I took the rubbish out.
        Wife: On Tuesday. It's Sunday.
        Husband: I've had a heavy week.
        Wife: So have I. {I feel as though} I have two jobs.
        @ I feel as though | Speak about yourself.
        Husband: You never ask me.
        Wife: I don't want to have to ask.
        Husband: {Ah. I didn't see it like that.}
        Wife: You see a clean shirt, not who washed it.
        Husband: All right. {What would help most?}
        Wife: Cooking. Three nights.
        Husband: You've tasted my cooking.
        Wife: Two nights, and you learn a new dish.
        Husband: {Can I swap} cooking for shopping and floors?
        @ Can I swap …? | Offer an exchange.
        Wife: Shopping, floors and one dinner.
        Husband: {Deal.} Shall we write it down?
        Wife: On the fridge. With your signature.`,
      after: `
        Divide the jobs in a shared home. Use “I feel”, not “you never”.
        Write the final agreement in four lines and read it out.`,
      reply: `
        “I did the dishes last week!” | I know, but …
        “You never tell me.” | I'd like you to …
        “I can't cook.” | In that case, why not …?`,
    },
    {
      head: 'I thought you meant… | ظننتك تقصد',
      setting: 'صديقتان لم تتكلما منذ أسبوع بسبب رسالة.',
      lines: `
        Nora: You've been quiet with me.
        Hajar: {Well, after your message…}
        Nora: What message?
        Hajar: “Some people are always late.”
        Nora: In the group? On Friday?
        @ In the group? | Check which one they mean.
        Hajar: I was late on Friday.
        Nora: {Oh, Hajar. That wasn't about you!}
        @ That wasn't about you! | Clear it up at once.
        Hajar: Then who was it about?
        Nora: The plumber. I'd waited all morning.
        Hajar: You didn't say “the plumber”.
        Nora: {I can see why} you thought that.
        @ I can see why | Accept their reading.
        Hajar: I felt really small.
        Nora: {I'm sorry it came across that way.}
        Hajar: I should have asked you.
        Nora: And I should write whole sentences.
        Hajar: {So we're all right?}
        Nora: Of course. {Let's forget it.}
        Hajar: The plumber doesn't have to know.
        Nora: {He still hasn't come.}`,
      after: `
        Act out a misunderstanding about a message. Clear it up.
        Which questions would have saved a week of silence?`,
      reply: `
        “You've been avoiding me.” | Well, after …
        “That wasn't about you!” | Then who …?
        “I felt hurt.” | I'm sorry it …`,
    },
    {
      head: 'The mediation | جلسة الصلح',
      setting: 'وسيطة بين شريكين في محل. لغة رسمية وهادئة.',
      lines: `
        Mediator: {Let us hear each side} without interruption.
        @ Let us hear each side | Set the rule first.
        Rachid: I open the shop every day. He arrives at noon.
        Hamid: I close it at midnight.
        Mediator: {So, if I understand correctly,} hours are the issue.
        @ if I understand correctly | Summarise.
        Rachid: Hours, and the profit is shared equally.
        Mediator: Hamid, how do you see it?
        Hamid: Evenings bring most of the sales.
        Rachid: That may be so, but mornings bring the deliveries.
        Mediator: {Is it fair to say} both are necessary?
        Hamid: I would accept that.
        Mediator: What would each of you change?
        Rachid: I would like two free mornings.
        Hamid: {I could agree, provided that} I get two free evenings.
        @ provided that | Only on this condition.
        Mediator: Would that be acceptable?
        Rachid: For a trial period, yes.
        Mediator: {Shall we review it} after two months?
        Hamid: Agreed.
        Mediator: Then I will put it in writing.`,
      after: `
        Mediate between two classmates with an invented problem.
        Summarise each side fairly before offering anything.
        Retell the result as one partner would to a friend.`,
      reply: `
        “He never arrives on time.” | So, if I understand …
        “I could agree to that.” | Provided …
        “Is that acceptable?” | For a trial …`,
    },
  ],
  debate: {
    motion: 'Compromise means nobody gets what they want. | الحل الوسط لا يرضي أحدا',
    a: {
      role: 'A · True', brief: 'You prefer to take turns winning.', points: `
        Both give up something.
        Half a solution solves nothing.
        The problem returns later.
        Find one more argument yourself.`, useful: `
        The way I see it, …
        On the one hand, …
        In the end, both lose.`,
    },
    b: {
      role: 'B · Not true', brief: 'You are a mediator.', points: `
        Both keep what matters most.
        The relationship survives.
        New ideas appear when we talk.
        Find one more argument yourself.`, useful: `
        I see why you'd think that.
        Not necessarily, if …
        What both want is …`,
    },
  },
  cards: `
    Describe a disagreement you are glad you solved.
    Should children have a say in family decisions?
    How should friends handle money between them?
    What do you do when two friends of yours fall out?
    Is silence ever a good answer to anger?
    Who should give way: the older or the younger?`,
  roleplay: {
    situation: 'Two siblings both need the family car on Saturday. | أخوان يحتاجان سيارة العائلة يوم السبت',
    a: 'You promised to take a friend to hospital for a visit. Explain, listen and offer something.',
    b: 'You have a job interview in another town. Explain, check what your sibling means and propose a plan.',
    goal: 'Talk for five minutes. Agree on a plan and repeat it back.',
  },
  decide: { task: 'Your class disagrees about lesson time. Agree on a compromise. | اتفقوا على حل وسط لوقت الدرس', items: 'mornings | evenings | weekends only | two short sessions | one long session | alternate weekly' },
  react: `
    “You always take my side of the table.”
    “I paid last time, so it's your turn.”
    “That's not what I said!”
    “Fine. Do whatever you want.”`,
  mission: {
    question: 'Describe a disagreement and propose how to solve it.', points: `
      what each side wants
      why each side feels that way
      a compromise that is fair
      what happens if it doesn't work`,
  },
  check: `
    I said what bothered me calmly
    I checked what the other meant
    I admitted a fair point
    I offered a compromise
    I confirmed the agreement`,
})
