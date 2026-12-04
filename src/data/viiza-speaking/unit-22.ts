import { unit } from './build.ts'

export const UNIT_22 = unit({
  n: 22,
  head: "I'm not happy with this | لست راضيا",
  promise: 'أن تشتكي فتنال حقك، دون صراخ ولا استسلام.',
  outcomes: `
    State a problem clearly and calmly | أن تعرض المشكل بوضوح وهدوء
    Say what you expect to happen | أن تقول ما تنتظره
    Insist politely when you get nowhere | أن تلح بأدب إن لم تنل جوابا
    Deal with someone else's complaint | أن تتعامل مع شكوى غيرك`,
  stand: `
    The customer is always right.
    Complaining rarely changes anything.
    It's better to leave than to argue.
    Shouting gets faster results.
    We should complain more about public services.`,
  talkFirst: `
    When did you last complain? What happened?
    What annoys you most in a shop or office?
    Are you the one who speaks up, or who waits?`,
  voices: `
    Fatiha, 45 | trader · Derb Sultan | Smile first. Then say {“I'm afraid there's a problem”}. {Nobody can be angry with a smile}.
    Brahim, 31 | call centre agent · Rabat | The ones who shout get {the least}. The ones with dates and numbers get {everything I can give}.
    Ihssane, 26 | teacher · Taroudant | I {never complain}. I just {don't go back}. Then I complain to everyone else.
    Mr Fikri, 58 | restaurant owner · Safi | {Tell me at the table}, not online at midnight. {I can fix} a cold soup. I can't fix a review.`,
  voiceTasks: `
    Whose method is most effective? Why?
    Persuade Ihssane to speak up next time.
    As Mr Fikri, reply to a complaint about slow service.`,
  survey: `
    Do you send food back in restaurants?
    Have you ever asked for a refund?
    Do you write online reviews?
    Do your neighbours ever disturb you?`,
  words: [
    `Orders | الطلبيات
      order | طلبية | My order hasn't arrived.
      delivery | التوصيل | The delivery is two weeks late.
      faulty | به عيب | The kettle is faulty.
      missing | ناقص | One part is missing.
      damaged | متضرر | The box arrived damaged.
      receipt | وصل الشراء | Here is my receipt.
      exchange | استبدال | Can I have an exchange?`,
    `Services | الخدمات
      connection | الاتصال بالشبكة | The connection keeps dropping.
      bill | الفاتورة | I've been charged twice.
      appointment | موعد | Nobody came for the appointment.
      noise | ضجيج | The noise goes on all night.
      queue | طابور | We queued for an hour.
      staff | العاملون | The staff were unhelpful.
      service | الخدمة | The service was very slow.`,
    `Getting it solved | نيل الحل
      complain | يشتكي | I'd like to complain.
      complaint | شكوى | I've made a formal complaint.
      refund | رد المال | I want a full refund.
      compensation | تعويض | Is there any compensation?
      manager | المسؤول | May I speak to the manager?
      look into | يبحث في الأمر | We'll look into it today.
      unacceptable | غير مقبول | This is quite unacceptable.`,
  ],
  collocations: `
    make a complaint | يتقدم بشكوى
    ask for a refund | يطلب رد المال
    lose patience | ينفد صبره
    keep your temper | يضبط أعصابه
    take action | يتخذ إجراء
    reach a solution | يصل إلى حل
    out of order | معطل
    not good enough | لا يكفي
    for the third time | للمرة الثالثة`,
  functions: `
    Open politely | افتتاح مهذب | Got a minute? | Excuse me, there's a problem. | I'm sorry to trouble you, but …
    State the problem | عرض المشكل | This is broken. | I'm afraid this doesn't work. | I wish to draw your attention to a fault.
    Show annoyance | إظهار الانزعاج | I've had enough! | I'm not very happy about this. | I find this most unsatisfactory.
    Give history | سرد الوقائع | It's been ages! | I've called three times already. | This is the third time I have contacted you.
    Say what you want | تحديد المطلوب | Just fix it. | I'd like a refund, please. | I would be grateful for a full refund.
    Insist | الإلحاح | No, not good enough. | I'm afraid that isn't acceptable. | I must insist that this be resolved.
    Ask for the boss | طلب المسؤول | Who's in charge? | Can I speak to a manager? | I would like to speak to your superior.
    Receive it | استقبال الشكوى | Oh, what's wrong? | I'm sorry to hear that. | Thank you for bringing this to our notice.
    Promise action | الوعد بالحل | Leave it with me. | I'll look into it today. | We will investigate the matter at once.
    Close | الختم | Cheers for sorting it. | Thank you for your help. | I trust this will now be settled.`,
  linkers: `
    The problem is that … | المشكل أن | The problem is that it leaks.
    Not only … but … | ليس فقط بل | Not only late, but broken.
    Despite … | رغم | Despite two calls, nothing changed.
    So far, … | إلى الآن | So far, nobody has replied.
    Unless …, I'll … | إن لم فسأ | Unless it's fixed, I'll cancel.
    In that case, … | إذن | In that case, I'd like my money.`,
  mistakes: `
    I want to complain about of the noise. | I want to complain about the noise. | حرف جر واحد يكفي.
    My internet doesn't work since Monday. | My internet hasn't worked since Monday. | المستمر إلى الآن له صيغته.
    Can you refund to me? | Can you give me a refund? | هذا الفعل لا يأخذ حرف الجر هكذا.
    I am agree to wait. | I'm willing to wait. | الموافقة لا تقال بفعل الكون.`,
  talks: [
    {
      head: 'Where is my parcel? | أين طردي؟',
      setting: 'زبونة تتصل بشركة التوصيل للمرة الثالثة.',
      lines: `
        Agent: Good morning, delivery service. How can I help?
        Ghizlane: {I'm calling about} an order. Number 5528.
        Agent: Thank you. It says it was delivered on Monday.
        Ghizlane: {I'm afraid it wasn't.}
        @ I'm afraid it wasn't. | Disagree calmly.
        Agent: Did you check with your neighbours?
        Ghizlane: All of them. Twice.
        Agent: Then please wait two or three days.
        Ghizlane: {I've been waiting} for twelve.
        @ I've been waiting | Show how long it's been.
        Agent: I understand your frustration.
        Ghizlane: {This is the third time} I've called.
        Agent: I see the notes. I'm sorry.
        Ghizlane: What are you going to do about it?
        Agent: I can open an investigation.
        Ghizlane: {That isn't quite enough.} It's a gift for Friday.
        Agent: I could send a replacement by express.
        Ghizlane: By Thursday?
        Agent: By Thursday, free of charge.
        Ghizlane: {Could you confirm that by email?}
        @ confirm that by email | Keep a written proof.
        Agent: You'll have it within the hour.`,
      after: `
        Call about a late order. Give dates and ask for a clear action.
        The agent can't help at first. Insist without shouting.`,
      reply: `
        “Please wait three more days.” | I've been …
        “It says delivered.” | I'm afraid …
        “We'll open a file.” | That isn't …`,
    },
    {
      head: 'The noise upstairs | ضجيج الطابق العلوي',
      setting: 'جارة تطرق باب جارها بعد ليلة بلا نوم.',
      lines: `
        Neighbour: {Sorry to bother you.} Have you got a moment?
        Aymane: Sure. Is something wrong?
        Neighbour: It's about last night. The music.
        Aymane: Was it loud?
        Neighbour: {I'm afraid it was.} Until two.
        @ I'm afraid it was. | A soft but clear yes.
        Aymane: Really? I had friends over.
        Neighbour: I could tell. I know all their songs now.
        Aymane: It was only one night.
        Neighbour: {Actually, it's the third} this month.
        Aymane: I didn't realise the walls were so thin.
        Neighbour: My daughter has exams.
        Aymane: Oh. {I wish you'd told me.}
        @ I wish you'd told me | Mild regret, no blame.
        Neighbour: I'm telling you.
        Aymane: Fair point.
        Neighbour: {Would you mind} keeping it down after eleven?
        @ keeping it down | Making less noise.
        Aymane: Not at all. And if we have people?
        Neighbour: {Just let me know} the day before.
        Aymane: You could come.
        Neighbour: {As long as} I choose the music.`,
      after: `
        Complain to a neighbour about parking, rubbish or noise.
        Make Aymane defensive. Calm the conversation down.`,
      reply: `
        “It was only once.” | Actually, …
        “Was it really loud?” | I'm afraid …
        “What do you want me to do?” | Would you mind …`,
    },
    {
      head: 'The internet again | الإنترنت من جديد',
      setting: 'مشترك يزور وكالة الاتصالات بعد أسبوع دون إنترنت.',
      lines: `
        Clerk: Next, please.
        Hamza: Hello. {I've got a problem with} my connection.
        Clerk: Have you restarted the box?
        Hamza: About two hundred times.
        Clerk: When did it stop?
        Hamza: Last Monday. {And I work from home.}
        @ And I work from home. | Show why it matters.
        Clerk: A technician will call you.
        Hamza: That's what your colleague said on Wednesday.
        Clerk: There's a long list.
        Hamza: {I understand, but} I'm paying for nothing.
        @ I understand, but | Fair, then firm.
        Clerk: What would you like me to do?
        Hamza: A date for the visit, and the week taken off my bill.
        Clerk: I can't change bills.
        Hamza: {Who can?}
        Clerk: The manager.
        Hamza: {Then may I speak to the manager,} please?
        Clerk: She's at lunch.
        Hamza: {I'm happy to wait.}
        @ I'm happy to wait. | Insist without anger.
        Clerk: Let me just see if she's finished.`,
      after: `
        Complain at a desk about a bill. Ask for two things.
        List what makes Hamza effective without being rude.`,
      reply: `
        “Someone will call you.” | That's what …
        “I can't do that.” | Who …
        “The manager is busy.” | I'm happy …`,
    },
    {
      head: 'The formal complaint | الشكوى الرسمية',
      setting: 'مسافرة تشتكي في مكتب شركة النقل من إلغاء الرحلة. لغة رسمية.',
      lines: `
        Passenger: {I wish to make a formal complaint.}
        @ a formal complaint | An official one, on record.
        Officer: Certainly, madam. Please take a seat.
        Passenger: The 8.15 coach was cancelled without notice.
        Officer: I'm very sorry to hear that.
        Passenger: As a result, I missed a medical appointment.
        Officer: May I see your ticket?
        Passenger: Here. {Not only was there} no coach, but no staff.
        @ Not only was there … | Strong, formal order.
        Officer: Thank you for bringing this to our attention.
        Passenger: What do you propose to do?
        Officer: We can refund the fare.
        Passenger: {With respect,} the fare is the smallest part.
        @ With respect | Disagree politely and firmly.
        Officer: I understand. There is a compensation form.
        Passenger: How long does it take?
        Officer: Up to thirty days.
        Passenger: {I shall expect a reply} within that time.
        Officer: You will receive one in writing.
        Passenger: {May I have a copy} of what you have noted?`,
      after: `
        Make a formal complaint about a cancelled service.
        Tell the same story to a friend, as annoyed as you like.
        Write a three-sentence complaint email.`,
      reply: `
        “We can give your money back.” | With respect, …
        “Please fill in this form.” | How long …
        “We'll be in touch.” | I shall …`,
    },
  ],
  debate: {
    motion: 'Online reviews are the best way to complain. | التقييم على الإنترنت أفضل طريقة للشكوى',
    a: {
      role: 'A · Online', brief: 'You write long reviews.', points: `
        Companies answer in public.
        It warns other customers.
        You can think before writing.
        Find one more argument yourself.`, useful: `
        Not only does it …, but …
        Despite calling twice, …
        That's the only way to …`,
    },
    b: {
      role: 'B · Face to face', brief: 'You own a small shop.', points: `
        The problem can be solved now.
        One review can ruin a business.
        Writing sounds harsher.
        Find one more argument yourself.`, useful: `
        With respect, …
        Give them a chance to …
        Unless you tell me, …`,
    },
  },
  cards: `
    Describe bad service you have experienced.
    What public service would you improve first?
    How do you complain about food as a guest?
    Is it ever right to lose your temper?
    What would make you go back to a shop?
    Which job has to hear the most complaints?`,
  roleplay: {
    situation: 'You ordered a cake for a party and the name on it is wrong. | طلبت كعكة وكتب عليها اسم خاطئ',
    a: 'The party is in two hours. Explain calmly, show your proof and say what you need.',
    b: 'You are the baker. You are busy. Check the order, apologise if needed and offer what you can really do.',
    goal: 'Talk for four minutes. Reach a solution that works before the party.',
  },
  decide: { task: 'Your class will write one complaint to the town hall. Choose the subject. | اختاروا موضوع شكوى للبلدية', items: 'broken street lights | rubbish collection | late buses | no green spaces | dangerous crossings | water cuts' },
  react: `
    “Sorry, we've run out of your order.”
    “You'll have to come back tomorrow.”
    “Your soup is on the way. Again.”
    “That's the price. Take it or leave it.”`,
  mission: {
    question: 'Record a complaint about a service that let you down.', points: `
      what you bought or asked for
      what went wrong, with dates
      how it affected you
      exactly what you expect now`,
  },
  check: `
    I opened my complaint politely
    I gave clear facts and dates
    I said what I wanted
    I insisted without insulting
    I answered someone's complaint well`,
})
