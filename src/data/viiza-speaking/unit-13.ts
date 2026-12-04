import { unit } from './build.ts'

export const UNIT_13 = unit({
  n: 13,
  head: 'Do you mind if I…? | هل تمانع لو…؟',
  promise: 'أن تستأذن وتطلب بالأدب المناسب، وتأذن أو ترفض دون إحراج.',
  outcomes: `
    Ask permission at the right level of politeness | أن تستأذن بالأدب المناسب
    Give permission, with or without conditions | أن تأذن بشرط أو بغير شرط
    Refuse permission and keep the peace | أن ترفض دون خصام
    Make polite requests and answer them | أن تطلب بلطف وتجيب الطلب`,
  stand: `
    You should never lend money to friends.
    It's rude to refuse a small favour.
    Children should ask before using a phone.
    A good neighbour asks for nothing.
    I find it hard to say no.`,
  talkFirst: `
    What do people most often borrow from you?
    What did you have to ask permission for as a child?
    Have you lent something and never seen it again?`,
  voices: `
    Mounir, 34 | accountant · Fes | My cousin says {“Can I borrow it?”} when the car is already gone. {I wouldn't mind} if he asked first.
    Zahra, 52 | head nurse · Rabat | {Would it be possible to} leave early? Ask like that and I usually say yes. {Shout it} from the door and I don't.
    Ilham, 23 | student · Oujda | {I hate saying no}. So I say {“Let me see”}, and then I hide.
    Mr Naciri, 67 | grocer · Kenitra | {By all means}, take it and pay Friday. {As long as} Friday means this Friday.`,
  voiceTasks: `
    Help Ilham say no kindly. Write her two sentences.
    How should Mounir's cousin ask? Act it out.
    Would you run a shop like Mr Naciri? Why?`,
  survey: `
    Do you mind lending your phone?
    Would you lend a friend your car?
    Do you ask before opening a window?
    Is it hard for you to refuse?`,
  words: [
    `Borrowing and lending | الإعارة والاستعارة
      borrow | يستعير | Can I borrow your charger?
      lend | يعير | Could you lend me a pen?
      return | يرجع الشيء | I'll return it tonight.
      owe | مدين لـ | I owe you fifty dirhams.
      pay back | يرد المال | He paid me back at once.
      spare | فائض عن الحاجة | Have you got a spare key?
      look after | يعتني بـ | Could you look after my cat?`,
    `Favours | المعروف والخدمات
      favour | معروف | Could you do me a favour?
      trouble | إزعاج | Sorry to trouble you.
      inconvenient | غير مناسب | Is this an inconvenient time?
      hand over | يسلم | Please hand over your keys.
      pop out | يخرج لحظة | May I pop out for a minute?
      swap | يبادل | Can we swap shifts?
      cover for | ينوب عن | I'll cover for you.`,
    `Allowing | الإذن
      allow | يسمح | They don't allow dogs.
      permit | يأذن | Smoking is not permitted.
      permission | إذن | I need my manager's permission.
      object to | يعترض على | Nobody objected to the plan.
      go ahead | تفضل | Go ahead, help yourself.
      be careful with | يحرص على | Be careful with the mirror.
      on condition that | بشرط أن | Yes, on condition that you wash it.`,
  ],
  collocations: `
    do a favour | يسدي معروفا
    ask a favour | يطلب خدمة
    take liberties | يتجاوز حدوده
    help yourself | تفضل خذ
    feel free | لا تتردد
    leave early | يغادر مبكرا
    take a day off | يأخذ يوم عطلة
    keep an eye on | يراقب
    make an exception | يستثني`,
  functions: `
    Ask permission | الاستئذان | Can I sit here? | Is it OK if I sit here? | Would you mind if I sat here?
    Give permission | منح الإذن | Sure, go for it. | Yes, of course you can. | By all means, please do.
    Give with a condition | إذن بشرط | If you fill it up. | Yes, as long as you're careful. | Certainly, provided that you return it.
    Refuse | الرفض | No chance! | Sorry, I'd rather you didn't. | I'm afraid that won't be possible.
    Request | الطلب | Pass the salt? | Could you pass the salt? | I wonder if you could pass the salt?
    Ask a big favour | طلب معروف كبير | Do us a favour? | Could you do me a big favour? | Might I ask you a considerable favour?
    Agree to help | قبول الطلب | No worries. | Of course, no problem. | I'd be glad to.
    Turn it down | رد الطلب | Can't, sorry. | I wish I could, but I can't. | I regret that I'm unable to.
    Check it's allowed | التأكد من الجواز | OK to park here? | Are we allowed to park here? | Is parking permitted here?
    Thank | الشكر | Cheers! | Thanks, I really appreciate it. | I'm most grateful to you.`,
  linkers: `
    Only if … | فقط إذا | Only if you drive slowly.
    Provided that … | على أن | Provided that you tell me first.
    The only thing is … | المشكل الوحيد | The only thing is, I need it at six.
    Just this once, … | هذه المرة فقط | Just this once, take it.
    Otherwise … | وإلا | Ask him, otherwise he'll be hurt.
    I was wondering … | كنت أتساءل | I was wondering if you were free.`,
  mistakes: `
    Do you mind if I would go? | Do you mind if I go? | بعد أداة الشرط هنا لا نضيف فعلا مساعدا.
    Can you borrow me a pen? | Can you lend me a pen? | المعير يعطي والمستعير يأخذ.
    I allowed him go. | I allowed him to go. | هذا الفعل يحتاج المصدر بأداته.
    Would you mind to wait? | Would you mind waiting? | بعد هذا الفعل يأتي المصدر باللاحقة.`,
  talks: [
    {
      head: 'Can I borrow the car? | هل أستعير السيارة؟',
      setting: 'أمين يريد سيارة أخته ليوم واحد، وهي تعرفه جيدا.',
      lines: `
        Amine: You look lovely today.
        Samia: What do you want?
        Amine: {I was wondering if} I could borrow the car.
        @ I was wondering if … | A soft, careful request.
        Samia: When?
        Amine: Saturday. {Just for the day.}
        Samia: The last time, you brought it back empty.
        Amine: It wasn't empty. It had a smell of petrol.
        Samia: And a sandwich under the seat.
        Amine: {I'll fill it up} and clean it.
        @ I'll … | A promise made on the spot.
        Samia: Where are you going?
        Amine: Ifrane. Three friends.
        Samia: {I'd rather you didn't} take it on mountain roads.
        @ I'd rather you didn't | A polite refusal.
        Amine: El Hajeb, then. Flat all the way. Almost.
        Samia: {You can, as long as} you drive.
        @ as long as | Only with this condition.
        Amine: Of course I'll drive.
        Samia: I mean only you. Not your friend Hamid.
        Amine: {Deal.} You're the best.
        Samia: Keys on Saturday. {And I'll check under the seat.}`,
      after: `
        Ask to borrow something valuable. Your partner sets conditions.
        Act it again with a flat refusal that stays friendly.`,
      reply: `
        “What do you want?” | I was wondering …
        “Can I use your laptop?” | Yes, as long as …
        “Can my friend drive it?” | I'd rather …`,
    },
    {
      head: 'Leaving early | الخروج قبل الوقت',
      setting: 'موظف يطلب من مديرته المغادرة قبل نهاية الدوام.',
      lines: `
        Youssef: Mrs Alaoui, {have you got a minute?}
        @ have you got a minute? | Open the request gently.
        Manager: Just about. What is it?
        Youssef: {Would it be possible for me to} leave at three?
        @ Would it be possible …? | Very polite permission.
        Manager: Today? We've got the report to send.
        Youssef: My part is finished. It's in your folder.
        Manager: Is it something urgent?
        Youssef: My father has a hospital appointment.
        Manager: {In that case,} of course you must go.
        Youssef: Thank you. {I'll make up the time} tomorrow.
        @ make up the time | Work the lost hours later.
        Manager: Who's covering the phone?
        Youssef: Salma's agreed to cover for me.
        Manager: Good. {Could you just} brief her on the Atlas order?
        Youssef: Already done.
        Manager: {You've thought of everything.}
        Youssef: I also wanted to ask about Friday…
        Manager: {Don't push your luck.}
        @ Don't push your luck. | Don't ask for too much.
        Youssef: It can wait.
        Manager: It certainly can. Give my regards to your father.`,
      after: `
        Ask your manager for a day off. Prepare answers to two problems.
        Why does the manager say yes? List the reasons.`,
      reply: `
        “Have you finished your work?” | Yes, …
        “Who will answer the phone?” | … has agreed …
        “And what about Friday?” | Would it be …`,
    },
    {
      head: 'The window on the train | نافذة القطار',
      setting: 'مسافران غريبان في مقصورة القطار، واحد يشعر بالحر.',
      lines: `
        Man: Excuse me. {Do you mind if I} open the window?
        @ Do you mind if I …? | “No” means you may.
        Woman: {Actually, I'd prefer} you didn't. I've got a cold.
        Man: Of course. Sorry to hear that.
        Woman: You could open the door into the corridor.
        Man: Good idea. {Would that bother you?}
        Woman: Not at all.
        Man: And is this seat taken?
        Woman: Only by my bag. {Let me move it.}
        @ Let me … | Offer to do it yourself.
        Man: Thank you. Could I put my case above you?
        Woman: Go ahead. Mind the box, it's got pastries in it.
        Man: {I'll be careful.} They smell wonderful.
        Woman: {Please, help yourself.}
        @ help yourself | Take some freely. | تفضل
        Man: Oh, I couldn't.
        Woman: You've been looking at the box since Meknes.
        Man: Well, {if you insist.}
        @ if you insist | I accept, after refusing once.
        Woman: I do.
        Man: In that case, {may I} offer you a tissue?`,
      after: `
        On a bus: ask for three things, from small to big.
        Which answer to “Do you mind…?” means yes? Show both.`,
      reply: `
        “Do you mind if I sit here?” | Not at all, …
        “Is it OK if I open this?” | I'd rather …
        “Please, take one.” | Well, if you …`,
    },
    {
      head: 'The office of the headteacher | في مكتب المدير',
      setting: 'أم تطلب إذنا لابنها بالتغيب أسبوعا. لغة رسمية.',
      lines: `
        Mother: Thank you for seeing me. {I have a request to make.}
        @ I have a request to make. | Formal opening.
        Head: Please sit down. How can I help?
        Mother: {Would you allow} my son to miss a week in March?
        Head: A whole week, during term?
        Mother: His grandfather is going on pilgrimage with us.
        Head: I understand. We don't normally permit it.
        Mother: {I appreciate that.} He is doing well in class.
        @ I appreciate that. | I understand your position.
        Head: He has tests on the twentieth.
        Mother: {Might he take them} before we leave?
        Head: That would mean extra work for his teachers.
        Mother: We would be very grateful.
        Head: {I could make an exception,} on one condition.
        @ make an exception | Break the usual rule once.
        Mother: Of course.
        Head: He catches up on all lessons within a fortnight.
        Mother: {You have my word.}
        Head: Please put the request in writing.
        Mother: {Would Monday be soon enough?}
        Head: Monday will be fine.`,
      after: `
        Ask a director for something unusual. Offer two solutions.
        Say each formal request the way you would ask a friend.
        Write the short letter the head asked for.`,
      reply: `
        “We don't normally allow it.” | I appreciate …
        “What about the tests?” | Might he …
        “On one condition.” | Of course. …`,
    },
  ],
  debate: {
    motion: 'Friends should never borrow money from each other. | لا ينبغي للأصدقاء الاقتراض من بعضهم',
    a: {
      role: 'A · Never', brief: 'You once lost a friend over money.', points: `
        It changes the friendship.
        Asking for it back is painful.
        Banks exist for loans.
        Find one more argument yourself.`, useful: `
        I'd rather not, because …
        The only thing is …
        Once you lend it, …`,
    },
    b: {
      role: 'B · Of course', brief: 'You think friends help each other.', points: `
        Friends help in hard times.
        It builds trust.
        Clear conditions avoid problems.
        Find one more argument yourself.`, useful: `
        Provided that you agree a date, …
        Wouldn't you help if …?
        I see your point, but …`,
    },
  },
  cards: `
    What would you never lend to anyone?
    How do you ask a neighbour to be quieter?
    Which rules about permission did your parents have?
    Is it ever right to take something without asking?
    Describe the biggest favour someone did for you.
    How do you refuse a relative without causing trouble?`,
  roleplay: {
    situation: 'Your flatmate wants relatives to stay for two weeks. | شريكك في السكن يريد استضافة أقاربه أسبوعين',
    a: 'Ask permission carefully. Explain why, accept conditions and offer something in return.',
    b: 'You have exams. Refuse parts of the request, give conditions and stay friendly.',
    goal: 'Talk for four minutes. Finish with clear rules you both accept.',
  },
  decide: { task: 'Your class may ask the centre for one new permission. Choose it. | اختاروا إذنا واحدا تطلبونه من المركز', items: 'to drink tea in class | to use phones for words | to start later | to bring a guest | to study on the roof | to record the lesson' },
  react: `
    “Can I have your last biscuit?”
    “Could you look after my children for the day?”
    “Mind if I smoke?”
    “Lend me five hundred till Friday?”`,
  mission: {
    question: 'Ask someone for an important permission.', points: `
      a polite way to begin
      the request, said clearly
      your reason and a solution to one problem
      thanks, whatever the answer`,
  },
  check: `
    I chose the right level of politeness
    I answered “Do you mind…?” correctly
    I gave permission with a condition
    I refused without upsetting anyone
    I used borrow and lend correctly`,
})
