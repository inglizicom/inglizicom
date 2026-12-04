import { unit } from './build.ts'

export const UNIT_21 = unit({
  n: 21,
  head: 'Sorry, my fault | عفوا، الخطأ مني',
  promise: 'أن تعتذر بقدر الخطأ، وتشرح دون تهرب، وتقبل اعتذار غيرك.',
  outcomes: `
    Apologise for small and serious things | أن تعتذر عن الصغير والكبير
    Explain what happened without excuses | أن تشرح ما حدث دون تهرب
    Offer to put things right | أن تعرض إصلاح الخطأ
    Accept, or not quite accept, an apology | أن تقبل الاعتذار أو تتحفظ`,
  stand: `
    Saying sorry is a sign of strength.
    Some people apologise too much.
    A good excuse is better than the truth.
    You should always forgive.
    Actions matter more than the word “sorry”.`,
  talkFirst: `
    When did you last say sorry? For what?
    Is there an apology you are still waiting for?
    What is the strangest excuse you have heard?`,
  voices: `
    Nabila, 29 | receptionist · Tangier | I say {sorry} fifty times a day, mostly for things {that aren't my fault}. By evening it means nothing.
    Khalid, 50 | builder · Azrou | I {find it hard} to say it. So I {make tea} for people. My wife knows what the tea means.
    Yousra, 24 | student · Rabat | Don't say {“sorry if you were upset”}. Say {“sorry I upset you”}. The little word “if” ruins it.
    Mr Tahiri, 61 | judge, retired · Fes | {First} admit it. {Then} explain, briefly. {Then} ask how to repair it. In that order.`,
  voiceTasks: `
    Do you agree with Yousra? Give your own example.
    Which of Mr Tahiri's three steps is hardest? Why?
    Help Khalid find words to go with his tea.`,
  survey: `
    Do you apologise even if you're right?
    Are you usually on time?
    Have you ever forgotten a birthday?
    Is it easy for you to forgive?`,
  words: [
    `Accidents | الحوادث الصغيرة
      damage | يتلف | I've damaged your book.
      drop | يسقط من يده | I dropped the tray.
      scratch | يخدش | Someone scratched the car.
      knock over | يوقع بالاصطدام | I knocked over the vase.
      tear | يمزق | The bag tore on the stairs.
      stain | بقعة | There's a stain on the carpet.
      by accident | دون قصد | I deleted it by accident.`,
    `Delays and excuses | التأخر والأعذار
      delay | تأخير | Sorry for the delay.
      held up | تعطل في الطريق | I got held up at work.
      traffic jam | ازدحام السير | There was a huge traffic jam.
      excuse | عذر | That's a poor excuse.
      on purpose | عن قصد | I didn't do it on purpose.
      mix-up | التباس | There was a mix-up with the date.
      overlook | يسهو عن | I overlooked your message.`,
    `Putting it right | إصلاح الخطأ
      blame | يلوم | Don't blame the child.
      fault | الخطأ والمسؤولية | It was entirely my fault.
      forgive | يسامح | Please forgive me.
      make up for | يعوض عن | Let me make up for it.
      replace | يأتي ببديل | I'll replace the glass.
      pay for | يدفع ثمن | I'll pay for the repair.
      hold a grudge | يحمل ضغينة | She never holds a grudge.`,
  ],
  collocations: `
    make an apology | يقدم اعتذارا
    owe an apology | عليه اعتذار
    take the blame | يتحمل اللوم
    make amends | يصلح ما أفسد
    lose track of time | ينسى الوقت
    mean no harm | لا يقصد سوءا
    let it go | يتجاوز عن الأمر
    no hard feelings | لا ضغينة
    put things right | يصلح الأمور`,
  functions: `
    Apologise lightly | اعتذار خفيف | Oops, sorry! | I'm sorry about that. | I do beg your pardon.
    Apologise seriously | اعتذار جاد | I'm so, so sorry. | I'm really sorry. I was wrong. | Please accept my sincere apologies.
    Take the blame | تحمل المسؤولية | My bad. | It's entirely my fault. | I take full responsibility.
    Explain | الشرح | Thing is, I forgot. | The reason is that I was ill. | May I explain what happened?
    Say it wasn't meant | نفي القصد | Didn't mean it! | I didn't mean to upset you. | It was certainly not my intention.
    Offer to repair | عرض الإصلاح | I'll sort it. | Let me make it up to you. | How might I put this right?
    Promise | الوعد | Won't happen again. | I'll be more careful. | You have my assurance it will not recur.
    Accept | قبول العذر | No worries! | It's all right, really. | Please think nothing of it.
    Accept with reserve | قبول بتحفظ | Hmm, OK. | All right, but call next time. | I accept, though I was disappointed.
    Complain mildly | العتاب | Seriously? | I wish you had told me. | I had expected to be informed.`,
  linkers: `
    The reason is … | السبب أن | The reason is, my bus broke down.
    I didn't realise … | لم أنتبه إلى أن | I didn't realise it was today.
    Because of … | بسبب | Because of the rain, we stopped.
    Not that … | لا يعني هذا أن | Not that it's an excuse.
    All the same, … | ومع ذلك | All the same, I should have called.
    From now on, … | من الآن فصاعدا | From now on, I'll set an alarm.`,
  mistakes: `
    Sorry for be late. | Sorry for being late. | بعد حرف الجر يأتي المصدر باللاحقة.
    It's my wrong. | It's my fault. | الكلمة الأولى صفة لا اسم.
    I didn't mean upset you. | I didn't mean to upset you. | بعد هذا الفعل أداة المصدر.
    Excuse me for yesterday. | I'm sorry about yesterday. | العبارة الأولى للاستئذان لا للاعتذار.`,
  talks: [
    {
      head: 'Forty minutes late | تأخر أربعين دقيقة',
      setting: 'هند تنتظر صديقها أمام السينما والفيلم قد بدأ.',
      lines: `
        Mehdi: {I'm so sorry!} Have you been waiting long?
        Hind: Since seven. It's twenty to eight.
        Mehdi: {I know, I know.} It's my fault.
        Hind: The film started ten minutes ago.
        Mehdi: There was a queue at the bank machine, and then…
        Hind: You could have sent a message.
        Mehdi: My battery died.
        Hind: {Again?}
        Mehdi: {Not that it's an excuse.}
        @ Not that it's an excuse | Admit it isn't enough.
        Hind: No, it isn't.
        Mehdi: {Let me make it up to you.}
        @ make it up to you | Repair the harm.
        Hind: How?
        Mehdi: Next show, my treat, and dinner while we wait.
        Hind: With dessert?
        Mehdi: With two.
        Hind: {All right. But next time, ring me.}
        @ But next time | Accept, with a condition.
        Mehdi: I'll charge my phone every night.
        Hind: You said that in March.
        Mehdi: {From now on, I mean it.}`,
      after: `
        Arrive late. Apologise, explain and offer something real.
        The other accepts only with a condition. Swap roles.`,
      reply: `
        “I've been waiting for an hour.” | I'm so …
        “You could have called.” | I know. The …
        “Make sure it's the last time.” | From now …`,
    },
    {
      head: 'The forgotten birthday | عيد ميلاد منسي',
      setting: 'سلمى اكتشفت متأخرة أنها نسيت عيد ميلاد صديقتها.',
      lines: `
        Salma: Rim, {I owe you an apology.}
        @ I owe you an apology. | A serious opening.
        Rim: Do you?
        Salma: Yesterday. Your birthday. I've only just realised.
        Rim: Ah. That.
        Salma: {I feel terrible.}
        Rim: I did wait for your message.
        Salma: {I've no excuse.} I lost track of the date.
        @ I've no excuse. | Honesty works better than stories.
        Rim: You never used to.
        Salma: I haven't been myself with this job.
        Rim: {I was a bit hurt,} to be honest.
        @ I was a bit hurt | Say the feeling calmly.
        Salma: Of course you were. I'm really sorry.
        Rim: It's not the cake. It's the thinking of me.
        Salma: I do think of you. Badly organised thinking.
        Rim: That's a new one.
        Salma: {Can I take you out} on Saturday?
        Rim: Will you remember Saturday?
        Salma: {I'm writing it on my hand.}
        Rim: All right. {No hard feelings.}`,
      after: `
        Apologise for forgetting something important. No excuses.
        The friend explains how they felt. Listen without arguing.`,
      reply: `
        “You forgot, didn't you?” | I'm afraid …
        “I was really hurt.” | Of course …
        “It doesn't matter.” | It does. Let me …`,
    },
    {
      head: 'The broken teapot | الإبريق المكسور',
      setting: 'ضيف يكسر إبريقا قديما في بيت مضيفته.',
      lines: `
        Guest: Oh no. {Oh, I'm so sorry.}
        Host: What happened?
        Guest: I knocked it with my elbow.
        Host: The silver teapot.
        Guest: {How clumsy of me.}
        @ How clumsy of me. | Blame yourself lightly.
        Host: It was my grandmother's.
        Guest: {I don't know what to say.}
        Host: Don't move, there's tea everywhere.
        Guest: {Let me clean it up.}
        Host: The cloth is behind you.
        Guest: I'll pay for the repair.
        Host: It's only the handle. Perhaps.
        Guest: {I know a man} in the old town who mends silver.
        Host: Is he good?
        Guest: He mended my mother's tray.
        Host: Then take it to him.
        Guest: Tomorrow morning. {I insist on paying.}
        @ I insist | Refuse to accept a “no”.
        Host: {Please don't upset yourself.} These things happen.
        @ These things happen. | Comfort the guilty one.`,
      after: `
        Damage something borrowed. Apologise and offer two repairs.
        Act the host who is calm, then the host who is not.`,
      reply: `
        “That was my favourite cup.” | Oh, I'm …
        “Don't worry about it.” | No, I insist …
        “How did it happen?” | I didn't see …`,
    },
    {
      head: 'The company apologises | اعتذار الشركة',
      setting: 'مسؤولة في فندق تعتذر لنزيل عن خطأ في الحجز. لغة رسمية.',
      lines: `
        Manager: Mr Berrada? I understand there has been a problem.
        Guest: I booked a double room. I was given a store cupboard.
        Manager: {Please accept our sincere apologies.}
        @ Please accept … | The formal apology.
        Guest: I'd rather accept a bed.
        Manager: Of course. {May I explain} what happened?
        Guest: Please do.
        Manager: There was an error in our system last night.
        Guest: I have my confirmation here.
        Manager: Indeed. {The mistake is entirely ours.}
        @ entirely ours | No blame on the guest.
        Guest: What can you offer?
        Manager: A larger room, at the same price.
        Guest: And the two hours I've lost?
        Manager: {We should like to offer you} dinner this evening.
        Guest: That is reasonable.
        Manager: {It will not happen again.}
        Guest: I accept, though I was not impressed.
        Manager: {Quite understandably.}
        @ Quite understandably. | You have every reason.
        Guest: Is the room ready now?
        Manager: It will be in ten minutes. May I take your bag?`,
      after: `
        Apologise as a company for a lost order. Offer compensation.
        Rewrite the apology for a friend. Which words go?
        What makes the manager's apology convincing?`,
      reply: `
        “This is not what I booked.” | Please accept …
        “How did this happen?” | May I …
        “I am not impressed.” | Quite …`,
    },
  ],
  debate: {
    motion: 'People should apologise even when they are right. | اعتذر ولو كنت على حق',
    a: {
      role: 'A · Yes', brief: 'You keep the peace at home.', points: `
        Peace matters more than winning.
        Feelings were still hurt.
        It opens the way to talk.
        Find one more argument yourself.`, useful: `
        All the same, …
        You can be sorry that …
        What do you lose by …?`,
    },
    b: {
      role: 'B · No', brief: 'You value honesty.', points: `
        A false apology is a lie.
        The other learns nothing.
        You will resent it later.
        Find one more argument yourself.`, useful: `
        I didn't do anything wrong.
        That's not the same as …
        I'd rather explain than …`,
    },
  },
  cards: `
    What is hard to forgive, in your opinion?
    Tell about a mistake that turned out well.
    Should public figures apologise on television?
    How did your family teach you to say sorry?
    Is lateness a serious fault?
    Which is better: a message or a visit?`,
  roleplay: {
    situation: 'You scratched your neighbour’s new car with your bike. | خدشت سيارة جارك الجديدة بدراجتك',
    a: 'It happened by accident. Apologise, explain honestly and offer a solution you can afford.',
    b: 'The car is three days old. Show you are upset, ask what happened and decide what would be fair.',
    goal: 'Talk for four minutes. End with an agreement and no hard feelings.',
  },
  decide: { task: 'Agree on the best way to say sorry to a friend you hurt. | اتفقوا على أفضل طريقة للاعتذار لصديق', items: 'visit in person | send a message | write a letter | give a small gift | cook for them | wait a few days' },
  react: `
    “You've eaten my lunch!”
    “Sorry, I've lost your charger.”
    “You didn't even call me.”
    “I'm really sorry I shouted.”`,
  mission: {
    question: 'Leave a voice message apologising for missing something.', points: `
      a clear apology and what it is for
      a short, honest reason
      how the other person may feel
      what you will do to make up for it`,
  },
  check: `
    I matched the apology to the fault
    I explained without blaming others
    I offered to put things right
    I accepted an apology kindly
    I used a formal apology correctly`,
})
