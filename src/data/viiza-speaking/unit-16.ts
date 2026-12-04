import { unit } from './build.ts'

export const UNIT_16 = unit({
  n: 16,
  head: "Don't forget! | لا تنس",
  promise: 'أن تعد وتفي، وتذكر غيرك بلطف، وتنقل ما قيل لك بدقة.',
  outcomes: `
    Make promises people believe | أن تعد وعودا يصدقها الناس
    Remind someone without nagging | أن تذكر دون إلحاح
    Pass on a message accurately | أن تنقل رسالة بدقة
    Report what someone asked you | أن تنقل ما سئلت عنه`,
  stand: `
    A promise should never be broken.
    I never forget birthdays.
    Reminders on the phone make us lazy.
    It's all right to share what someone told you.
    A written note is better than a spoken one.`,
  talkFirst: `
    What do you always forget?
    Who reminds you of things at home?
    Did you ever break an important promise?`,
  voices: `
    Sanae, 33 | secretary · Rabat | My whole job is {“He asked me to tell you”} and {“She said she'd call”}. If I change one word, there's trouble.
    Bouchaib, 55 | foreman · El Jadida | {Don't forget}, I tell them. {Remember to} lock up. Then I check the lock myself.
    Nada, 29 | mother of two · Tetouan | {I promised} them the sea. In October. {They haven't forgotten}.
    Ismael, 24 | courier · Agadir | The customer {told me to} leave it with the neighbour. The neighbour {said she'd never heard of him}.`,
  voiceTasks: `
    Report what two of these people said, in your words.
    What should Nada do now? Give her advice.
    Has Ismael's problem happened to you? Tell it.`,
  survey: `
    Do you write shopping lists?
    Do you keep your promises?
    Do you set more than one alarm?
    Have you forgotten a birthday this year?`,
  words: [
    `Messages | الرسائل
      pass on | يبلغ | Could you pass on a message?
      take a message | يسجل رسالة | Shall I take a message?
      get back to | يعاود الاتصال | I'll get back to you today.
      mention | يذكر | She didn't mention the time.
      rumour | إشاعة | It's only a rumour.
      voicemail | البريد الصوتي | I left a voicemail.
      urgent | مستعجل | She said it was urgent.`,
    `Appointments | المواعيد
      appointment | موعد | I've got an appointment at three.
      deadline | آخر أجل | The deadline is Friday.
      renew | يجدد | Remember to renew your card.
      prescription | وصفة طبية | Take this prescription with you.
      due | يحين أجله | The rent is due tomorrow.
      overdue | تأخر عن أجله | The bill is overdue.
      slip your mind | يغيب عن بالك | It completely slipped my mind.`,
    `Promises | الوعود
      promise | يعد | I promise I'll be there.
      swear | يقسم | I swear I didn't tell anyone.
      guarantee | يضمن | I can't guarantee anything.
      let down | يخذل | Please don't let me down.
      keep to | يلتزم بـ | We kept to the plan.
      warn | يحذر | He warned me about the traffic.
      deny | ينكر | He denied saying it.`,
  ],
  collocations: `
    keep a promise | يفي بالوعد
    break your word | يخلف وعده
    set a reminder | يضبط تذكيرا
    miss a deadline | يفوت الأجل
    book an appointment | يحجز موعدا
    jot it down | يدونه سريعا
    bear in mind | يضع في الحسبان
    on second thoughts | بعد إعادة النظر
    word for word | حرفيا`,
  functions: `
    Promise | الوعد | I will, honest! | I promise I'll do it. | You have my word.
    Offer assurance | الطمأنة | Don't sweat it. | Don't worry, I won't forget. | Rest assured, it will be done.
    Remind | التذكير | Milk! Don't forget. | Remember to buy milk. | May I remind you about the payment?
    Remind gently | تذكير لطيف | By the way, the bins … | You haven't forgotten, have you? | I just wanted to follow up on my email.
    Admit forgetting | الإقرار بالنسيان | Oops, totally forgot. | Sorry, it slipped my mind. | I'm afraid I overlooked it.
    Report a statement | نقل الخبر | He says he's late. | He said he would be late. | He informed me that he would be delayed.
    Report a request | نقل الطلب | Mum wants you. | She asked me to call you. | She requested that you telephone her.
    Report a question | نقل السؤال | He wants to know why. | He asked if you were free. | He enquired whether you were available.
    Report an order | نقل الأمر | Boss says move it. | She told us to start now. | We were instructed to begin at once.
    Pass on greetings | إبلاغ السلام | Ali says hi. | Ali sends his regards. | Mr Ali asked to be remembered to you.`,
  linkers: `
    Before I forget, … | قبل أن أنسى | Before I forget, call your aunt.
    While I remember, … | ما دمت متذكرا | While I remember, here's your key.
    Apparently, … | يبدو حسب ما قيل | Apparently, the office is closed.
    According to … | حسب | According to Sara, it's on Monday.
    He did say … | لقد قال فعلا | He did say he might be late.
    And another thing … | وأمر آخر | And another thing, bring cash.`,
  mistakes: `
    He said me he was ill. | He told me he was ill. | الفعل الأول لا يأخذ الشخص مباشرة.
    Remind me calling her. | Remind me to call her. | بعد التذكير يأتي المصدر بأداته.
    She asked where was I. | She asked where I was. | في السؤال المنقول يتقدم الفاعل.
    Remember me to pay. | Remind me to pay. | أحدهما أن تتذكر والآخر أن تذكر غيرك.`,
  talks: [
    {
      head: 'Before you go | قبل أن تخرج',
      setting: 'صباح مزدحم في البيت، وأم توزع التذكيرات.',
      lines: `
        Mum: Before you go: your lunch.
        Adam: Got it.
        Mum: {Don't forget} your grandmother's medicine.
        @ Don't forget … | The direct reminder.
        Adam: After school. I promise.
        Mum: You promised on Monday.
        Adam: Monday was different.
        Mum: {Remember to} ask for the receipt.
        Adam: Yes, yes.
        Mum: And {you haven't forgotten} tonight, have you?
        @ …, have you? | Check, expecting “no”.
        Adam: Tonight?
        Mum: Your aunt. Eight o'clock.
        Adam: Ah. {It slipped my mind.}
        @ It slipped my mind. | I simply forgot.
        Mum: I told you on Sunday.
        Adam: I've got football until eight.
        Mum: Then you'll leave football at half past seven.
        Adam: {I'll be there. You have my word.}
        Mum: {I'll text you} at seven, just in case.
        @ just in case | To be safe. | احتياطا
        Adam: I never doubted it.`,
      after: `
        Remind your partner of three things. They promise or admit.
        Report the conversation to Adam's father.`,
      reply: `
        “Did you pay the bill?” | Sorry, it …
        “You promised!” | I know. I …
        “Don't forget tonight.” | Don't worry, …`,
    },
    {
      head: 'A message from the boss | رسالة من المدير',
      setting: 'موظفة ترجع من الغداء وزميلها ينقل إليها ما قاله المدير.',
      lines: `
        Salma: Did anyone call?
        Hamza: The boss. {He asked me to} tell you something.
        @ He asked me to … | Report a request.
        Salma: Good something or bad something?
        Hamza: {He said} the client was coming early.
        @ He said … was … | The tense moves back.
        Salma: How early?
        Hamza: Three, not five.
        Salma: It's half past two!
        Hamza: {He also told us to} tidy the meeting room.
        Salma: Anything else?
        Hamza: He asked if you'd printed the contract.
        Salma: {What did you tell him?}
        Hamza: I said I thought you had.
        Salma: I haven't.
        Hamza: {Then I suggest you run.}
        Salma: Did he say where he was?
        Hamza: {He mentioned} traffic.
        @ He mentioned … | He said it briefly.
        Salma: So there's hope.
        Hamza: Not much. {He said to say} he was parking.`,
      after: `
        Leave a message for a classmate. A third student passes it on.
        Check: what changed on the way? Why?`,
      reply: `
        “Did anyone call?” | Yes, …
        “What did he want?” | He asked me to …
        “Did you tell him I was here?” | I said …`,
    },
    {
      head: 'What did the doctor say? | ماذا قال الطبيب؟',
      setting: 'ابنة تتصل بأبيها بعد زيارته للطبيب.',
      lines: `
        Daughter: Dad, how did it go? {What did the doctor say?}
        Father: Nothing important.
        Daughter: {Tell me exactly.}
        @ Tell me exactly. | Ask for the real words.
        Father: She said I was in good shape.
        Daughter: And?
        Father: For a man of ninety.
        Daughter: You're sixty-two. What else?
        Father: {She told me to} walk half an hour a day.
        Daughter: Did she say anything about sugar?
        Father: She may have mentioned it.
        Daughter: Dad.
        Father: {She advised me not to} take any in my tea.
        @ not to | The order of “not” in reports.
        Daughter: At all?
        Father: She said “at all” twice.
        Daughter: {Did she ask} you to come back?
        Father: In three months.
        Daughter: {I'll remind you.}
        Father: I'm sure you will.
        Daughter: And I'll be asking about the tea.
        Father: {Apparently} this phone is breaking up…
        @ Apparently | So it seems (said with a smile).`,
      after: `
        Report a doctor's, a teacher's or a mechanic's advice.
        Remind your partner kindly, then more firmly.`,
      reply: `
        “What did the doctor say?” | She said …
        “Did she mention sugar?” | She told me …
        “I'll go next year.” | You haven't forgotten …?`,
    },
    {
      head: 'Following up | متابعة الطلب',
      setting: 'زبون يتصل بمكتب خدمة العملاء لأن وعدا لم ينفذ. لغة رسمية.',
      lines: `
        Client: Good morning. {I am calling to follow up} on my request.
        @ to follow up | Ask about something promised.
        Officer: May I have your reference number?
        Client: Four two seven. I was told it would take a week.
        Officer: Let me check. When did you submit it?
        Client: On the third. {Your colleague assured me} it was complete.
        @ assured me | Told me firmly.
        Officer: I see a note here.
        Client: What does it say?
        Officer: It says a copy of your identity card was missing.
        Client: Nobody informed me.
        Officer: {I do apologise.} We should have contacted you.
        Client: {May I remind you} that the deadline is Friday?
        Officer: Rest assured, it will be dealt with.
        Client: Could you give me your word on that?
        Officer: If you send the copy today, yes.
        Client: I shall send it within the hour.
        Officer: Then {I will get back to you} by noon tomorrow.
        @ get back to you | Contact you again.
        Client: Might I have your name, please?`,
      after: `
        Follow up on a late parcel or a late certificate.
        Report the call to a family member in everyday English.
        Underline every promise. Which one is the strongest?`,
      reply: `
        “Your file is incomplete.” | Nobody …
        “We'll deal with it.” | Could you give me …
        “Send us a copy today.” | I shall …`,
    },
  ],
  debate: {
    motion: 'A secret should always be kept. | السر يجب أن يكتم دائما',
    a: {
      role: 'A · Always', brief: 'You are a loyal friend.', points: `
        Trust is hard to repair.
        You gave your word.
        It is not your story to tell.
        Find one more argument yourself.`, useful: `
        A promise is a promise.
        They asked you not to …
        How would you feel?`,
    },
    b: {
      role: 'B · Not always', brief: 'You think safety comes first.', points: `
        Some secrets are dangerous.
        A person may need help.
        Silence can do harm.
        Find one more argument yourself.`, useful: `
        Unless someone is in danger, …
        On second thoughts, …
        You can't guarantee that.`,
    },
  },
  cards: `
    What promise have you made to yourself?
    Describe a message that arrived completely changed.
    What is the best advice someone gave you? Report it.
    How do you remind someone who owes you money?
    Would you rather forget names or faces?
    What did your parents always tell you not to do?`,
  roleplay: {
    situation: 'A friend promised to return your money last month. | صديق وعد برد مالك الشهر الماضي',
    a: 'Remind your friend gently. Report what they said when they borrowed it and ask for a clear date.',
    b: 'It slipped your mind and you are short of money. Apologise, explain and make a promise you can keep.',
    goal: 'Talk for four minutes. End with a date, an amount and a friendly word.',
  },
  decide: { task: 'Choose the best way not to forget important things. | اختاروا أفضل طريقة لعدم النسيان', items: 'phone alarms | a paper diary | a note on the door | asking someone | a family calendar | doing it at once' },
  react: `
    “Did you remember my book?”
    “Your boss called. Twice.”
    “Promise you won't tell anyone.”
    “I thought you were bringing the bread.”`,
  mission: {
    question: 'Pass on the news from your day to someone who wasn’t there.', points: `
      what one person said
      what someone asked you
      what you were told to do
      one reminder and one promise`,
  },
  check: `
    I made a clear promise
    I reminded someone kindly
    I used “said” and “told” correctly
    I reported a question in order
    I took and passed on a message`,
})
