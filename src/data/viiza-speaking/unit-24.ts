import { unit } from './build.ts'

export const UNIT_24 = unit({
  n: 24,
  head: 'I should have called | كان علي أن أتصل',
  promise: 'أن تتحدث عن أخطائك وندمك، وتتخيل ما كان سيحدث، ثم تمضي.',
  outcomes: `
    Say what you should have done | أن تقول ما كان عليك فعله
    Imagine a different past | أن تتخيل ماضيا مختلفا
    Express regret without drowning in it | أن تعبر عن الندم باعتدال
    Say what you have learnt | أن تقول ما تعلمته`,
  stand: `
    There's no point in regretting anything.
    People learn more from failure than success.
    I would change one decision in my past.
    It is never too late to start again.
    Everyone deserves a second chance.`,
  talkFirst: `
    What is something small you wish you had done?
    Which decision are you glad you made?
    What would you tell yourself five years ago?`,
  voices: `
    Mustapha, 52 | driver · Beni Mellal | {I should have finished} school. I tell my daughters every week. {They're tired of hearing it.}
    Hasnae, 28 | baker · Fes | {If I hadn't lost} that office job, {I'd never have opened} the bakery. I cried for a month.
    Reda, 34 | engineer · Casablanca | {I wish I'd learnt} English at twenty. {Mind you}, at twenty I wasn't listening to anyone.
    Lalla Zineb, 75 | grandmother · Meknes | {I regret} one thing only: {not asking} my mother more questions while she was here.`,
  voiceTasks: `
    Whose regret touches you most? Why?
    What would you say to Mustapha's daughters?
    Ask a relative the question Lalla Zineb didn't ask.`,
  survey: `
    Is there a course you wish you had taken?
    Have you ever missed a good chance?
    Do you think about past mistakes at night?
    Would you choose the same studies again?`,
  words: [
    `Regret | الندم
      regret | يندم على | I regret leaving so early.
      wish | يتمنى لو | I wish I had stayed.
      guilty | يشعر بالذنب | I still feel guilty.
      ashamed | خجلان من فعله | I'm ashamed of what I said.
      pity | خسارة | It's a pity you missed it.
      chance | فرصة | I had the chance and lost it.
      too late | فات الأوان | It's not too late to try.`,
    `Decisions | القرارات
      decision | قرار | It was the right decision.
      choose | يختار | I chose the safer road.
      hesitate | يتردد | I hesitated too long.
      rush into | يتسرع في | Don't rush into anything.
      ignore | يتجاهل | I ignored good advice.
      consequence | عاقبة | I accept the consequences.
      turn out | ينتهي إلى | It turned out well in the end.`,
    `Starting again | البدء من جديد
      learn from | يتعلم من | We learn from our mistakes.
      move on | يمضي قدما | It's time to move on.
      start over | يبدأ من جديد | She started over at forty.
      second chance | فرصة ثانية | He got a second chance.
      catch up on | يستدرك | I'm catching up on my studies.
      hindsight | الحكمة بعد الحدث | With hindsight, it was obvious.
      proud | فخور | I'm proud that I didn't give up.`,
  ],
  collocations: `
    make a mistake | يخطئ
    miss a chance | يضيع فرصة
    learn a lesson | يستخلص عبرة
    look back | ينظر إلى الوراء
    blame yourself | يلوم نفسه
    a turning point | نقطة تحول
    a blessing in disguise | رب ضارة نافعة
    cry over spilt milk | يبكي على ما فات
    turn over a new leaf | يفتح صفحة جديدة`,
  functions: `
    Say what was right | ما كان ينبغي | Should've gone! | I should have gone. | It would have been wiser to go.
    Say what was wrong | ما لم ينبغ | Shouldn't have said it. | I shouldn't have said that. | I ought not to have spoken so.
    Wish it different | التمني | If only! | I wish I had known. | How I wish I had been informed.
    Imagine the result | تخيل النتيجة | Could've been great. | If I'd gone, I'd have seen her. | Had I gone, I would have seen her.
    Regret | الندم | I'm kicking myself. | I really regret it. | It is a matter of great regret to me.
    Criticise gently | العتاب اللطيف | Told you so! | You could have asked me. | Perhaps you might have consulted us.
    Reassure | الطمأنة | Forget it. | You couldn't have known. | No one could have foreseen it.
    Find the good | إيجاد الخير | Silver lining! | At least you learnt something. | It may yet prove to be for the best.
    Say what you learnt | العبرة | Lesson learnt. | Next time, I'll ask first. | It has taught me to be more careful.
    Move on | المضي قدما | Onwards! | There's no point dwelling on it. | Let us look to the future.`,
  linkers: `
    If only … | ليت | If only I had listened.
    Had I known, … | لو علمت | Had I known, I'd have come.
    In hindsight, … | بعد فوات الأمر | In hindsight, it was silly.
    Otherwise, … | وإلا | I was warned; otherwise I'd have paid.
    Even so, … | ومع ذلك | Even so, I'm glad I tried.
    From then on, … | ومن يومها | From then on, I saved money.`,
  mistakes: `
    I should went. | I should have gone. | الندم على الماضي بصيغة مركبة.
    If I would know, I'd come. | If I'd known, I'd have come. | لا مستقبل في جملة الشرط الماضي.
    I wish I didn't say that. | I wish I hadn't said that. | ما وقع وانتهى بصيغة أسبق.
    I must have called her. | I should have called her. | الصيغة الأولى تعني الاستنتاج.`,
  talks: [
    {
      head: 'The chance I missed | الفرصة الضائعة',
      setting: 'صديقان يتحدثان بعد رؤية إعلان لمنحة دراسية.',
      lines: `
        Soufiane: Look. The Turkey scholarship is back.
        Anas: You had that form, didn't you?
        Soufiane: Three years ago. It stayed in my drawer.
        Anas: Why didn't you send it?
        Soufiane: I was scared. {I should have just done it.}
        @ should have just done it | Regret not acting.
        Anas: Would you have got it?
        Soufiane: My marks were good. {I might have.}
        @ I might have. | It was possible.
        Anas: And if you'd gone, you'd have missed my wedding.
        Soufiane: True. I'd have missed the food.
        Anas: {You'd never have met} Imane either.
        Soufiane: All right. It wasn't all bad.
        Anas: What's the age limit this year?
        Soufiane: Thirty.
        Anas: You're twenty-eight.
        Soufiane: {I hadn't thought of that.}
        Anas: Deadline's in ten days.
        Soufiane: {What if I'm not good enough?}
        Anas: Then you'll know. {Better than wondering.}
        @ Better than wondering. | Not knowing is worse.`,
      after: `
        Tell your partner about a chance you missed. Imagine the result.
        Is it too late? Help each other find a second chance.`,
      reply: `
        “I never applied.” | You should have …
        “I might have failed.” | You might have, but …
        “It's too late now.” | Is it? If you …`,
    },
    {
      head: 'The wrong decision | القرار الخاطئ',
      setting: 'امرأة باعت بقعتها الأرضية، وارتفع ثمنها بعد ذلك.',
      lines: `
        Latifa: Have you seen the price of land there now?
        Brother: Don't look at it.
        Latifa: {We should never have sold.}
        @ should never have | Strong regret.
        Brother: You needed the money.
        Latifa: I could have borrowed it.
        Brother: From whom? We were all broke.
        Latifa: {If we'd waited two years,} we'd be rich.
        Brother: And your shop wouldn't exist.
        Latifa: That's true.
        Brother: {You couldn't have known} about the new road.
        @ couldn't have known | Remove the guilt.
        Latifa: Uncle Ali told me not to sell.
        Brother: Uncle Ali tells everyone not to do everything.
        Latifa: Still, he was right.
        Brother: {Even a stopped clock} is right twice a day.
        Latifa: I'm kicking myself.
        Brother: Stop. How many people does your shop feed?
        Latifa: Six.
        Brother: {Then it wasn't} a bad swap.
        @ it wasn't a bad swap | Find the good side.`,
      after: `
        Comfort someone who regrets a choice. Find two good results.
        Make three sentences starting “If she had …, she would …”.`,
      reply: `
        “I should never have sold it.” | You couldn't …
        “He warned me.” | Even so, …
        “I'm so angry with myself.” | At least …`,
    },
    {
      head: 'Starting again | البدء من جديد',
      setting: 'أب وابنه بعد إغلاق مشروع الابن.',
      lines: `
        Son: It's over. I returned the keys today.
        Father: Sit down. Have you eaten?
        Son: Aren't you going to say you told me so?
        Father: Would it help?
        Son: No.
        Father: Then no.
        Son: {I shouldn't have taken} that second loan.
        @ I shouldn't have taken | Own the mistake.
        Father: Probably not.
        Son: I wish I'd listened to you.
        Father: I wish I'd said it better. {I shouted.}
        @ I wish I'd … | A regret from the other side.
        Son: You did shout.
        Father: What did you learn?
        Son: Keep accounts. Don't rent big. Ask earlier.
        Father: {Most people pay more} for less than that.
        Son: I owe twelve thousand.
        Father: We'll make a plan. Month by month.
        Son: {You'd help, after everything?}
        Father: {What did you think} fathers were for?
        @ What did you think …? | Of course I will.`,
      after: `
        Talk about a project that failed. End with three lessons.
        Add what the father might have said and why it matters.`,
      reply: `
        “Go on, say you told me so.” | Would it …?
        “I've lost everything.” | Not everything. …
        “I should have listened.” | And I should …`,
    },
    {
      head: 'The final interview | اللقاء الأخير',
      setting: 'صحفي يسأل معلمة متقاعدة عما كانت ستغيره. لغة رسمية.',
      lines: `
        Host: Looking back, {is there anything you would change?}
        @ Looking back | Thinking about the past now.
        Teacher: Naturally. I would have listened more.
        Host: To your pupils?
        Teacher: Especially the quiet ones.
        Host: Can you give an example?
        Teacher: A girl who never spoke. I took it for laziness.
        Host: And it wasn't?
        @ And it wasn't? | A question that invites the truth.
        Teacher: She could not see the board. {Had I asked,} I'd have known.
        @ Had I asked | If I had asked (formal).
        Host: Did you ever find out what became of her?
        Teacher: She is an eye doctor in Agadir.
        Host: {That is a remarkable ending.}
        Teacher: She might have been one sooner, with glasses.
        Host: Do you regret becoming a teacher?
        Teacher: {Not for a single day.}
        Host: What would you tell a young teacher?
        Teacher: Ask before you judge.
        Host: {And to our listeners?}
        Teacher: It is never too late to say {“I was wrong”}.`,
      after: `
        Interview an older person about what they would change.
        Report their answers using “If …, they would have …”.
        What have you learnt in this book? Say it to your partner.`,
      reply: `
        “Would you change anything?” | Looking back, …
        “Do you regret it?” | Not for …
        “What did it teach you?” | It has taught …`,
    },
  ],
  debate: {
    motion: 'There is no point in regretting the past. | لا فائدة من الندم على الماضي',
    a: {
      role: 'A · No point', brief: 'You only look forward.', points: `
        Nothing can be changed.
        It steals energy from today.
        Every road teaches something.
        Find one more argument yourself.`, useful: `
        What's done is done.
        There's no point in …
        Even if you had …`,
    },
    b: {
      role: 'B · There is', brief: 'Regret made you better.', points: `
        It stops us repeating mistakes.
        It leads us to apologise.
        Without it we learn nothing.
        Find one more argument yourself.`, useful: `
        Had I not regretted it, …
        In hindsight, …
        That's how we learn.`,
    },
  },
  cards: `
    Name one thing you are glad you did not do.
    What would you have studied in another life?
    Describe a mistake that taught you something.
    If you had been born elsewhere, what would differ?
    Is there someone you should call this week?
    How has your English changed during this book?`,
  roleplay: {
    situation: 'Two old friends meet after a quarrel that ended their friendship. | صديقان قديمان يلتقيان بعد قطيعة',
    a: 'You think you should have apologised years ago. Say what you regret and what you wish had happened.',
    b: 'You were hurt, and you also made mistakes. Listen, correct anything unfair and decide about a second chance.',
    goal: 'Talk for five minutes. Say honestly whether you start again.',
  },
  decide: { task: 'Choose the best advice for someone afraid of making a mistake. | اتفقوا على نصيحة لمن يخاف الخطأ', items: 'try small first | ask someone older | write the risks down | give it one month | have a second plan | just begin' },
  react: `
    “I didn't invite her, and now she knows.”
    “If only I'd saved some money.”
    “You should have told me!”
    “I've failed the same exam twice.”`,
  mission: {
    question: 'Tell the story of a decision you would change, or keep.', points: `
      what you decided and why
      what happened as a result
      what might have happened otherwise
      what you will do from now on`,
  },
  check: `
    I used “should have” correctly
    I imagined a different past
    I reassured someone with regrets
    I said what I had learnt
    I spoke for two minutes with ease`,
})
