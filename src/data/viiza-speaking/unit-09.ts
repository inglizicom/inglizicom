import { unit } from './build.ts'

export const UNIT_09 = unit({
  n: 9,
  head: 'Are you free on Saturday? | هل أنت متفرغ يوم السبت؟',
  promise: 'أن تدعو، وتقبل بحرارة، وتعتذر دون أن تجرح، وترتب موعدا واضحا.',
  outcomes: `
    Invite someone, casually and formally | أن تدعو غيرك بلطف أو برسمية
    Accept with real pleasure | أن تقبل الدعوة بسرور
    Decline kindly and suggest another time | أن تعتذر بلطف وتقترح وقتا آخر
    Fix, change and confirm arrangements | أن ترتب الموعد وتغيره وتؤكده`,
  stand: `
    You should never refuse a family invitation.
    It's fine to cancel by message.
    Weddings have become too expensive.
    Arriving late is part of our culture.
    A small party is better than a big one.`,
  talkFirst: `
    What was the last invitation you accepted?
    Which excuse do people use most to say no?
    How early do you arrive when someone invites you?`,
  voices: `
    Naima, 44 | midwife · Taza | In my family {you don't say no}. You say {“I'll try”}, and everyone understands you're coming at ten.
    Yassine, 29 | consultant · Casablanca | I live by my calendar. {Are you free} on the third? {Let me check.} My friends laugh at me.
    Houda, 37 | designer · Rabat | I've learnt to say, {“I'd love to, but I can't.”} No long story. A long story sounds false.
    Mr Ouazzani, 63 | retired · Chaouen | An invitation by phone is not an invitation. {You knock}, you sit, you {drink a glass}, then you invite.`,
  voiceTasks: `
    Are you more like Naima or like Yassine? Why?
    Invite Mr Ouazzani to something, the way he likes it.
    Do you agree with Houda? Give an example.`,
  survey: `
    Are you free this Saturday?
    Do you often cancel plans?
    Do you like surprise parties?
    Do you write appointments down?`,
  words: [
    `Occasions | المناسبات
      engagement | الخطوبة | It's my cousin's engagement.
      reception | حفل الاستقبال | The reception is at eight.
      gathering | تجمع | It's a small family gathering.
      housewarming | حفل البيت الجديد | Come to our housewarming.
      anniversary | الذكرى السنوية | It's their tenth anniversary.
      graduation | حفل التخرج | I missed my own graduation.
      guest | ضيف | We're expecting fifty guests.`,
    `Arranging | الترتيب
      book | يحجز | I've booked a table for six.
      postpone | يؤجل | Can we postpone it a week?
      call off | يلغي | They called off the party.
      put off | يرجئ | Don't put it off again.
      confirm | يؤكد | Please confirm by Friday.
      turn up | يحضر ويصل | He turned up an hour late.
      pick up | يقل شخصا | I'll pick you up at seven.`,
    `Time and place | الزمان والمكان
      fortnight | أسبوعان | Let's meet in a fortnight.
      available | متاح | Are you available on Monday?
      busy | مشغول | I'm busy all morning.
      suit | يناسب | Does Thursday suit you?
      venue | مكان الحفل | The venue is near the station.
      on the dot | في الوقت بالضبط | Be there at six on the dot.
      running late | سيتأخر | Sorry, I'm running late.`,
  ],
  collocations: `
    send an invitation | يرسل دعوة
    throw a party | يقيم حفلة
    make it | يتمكن من الحضور
    save the date | يحجز التاريخ
    a prior engagement | ارتباط سابق
    take a rain check | يؤجلها لمرة أخرى
    drop by | يمر للزيارة
    bring a gift | يحضر هدية
    fix a time | يحدد موعدا`,
  functions: `
    Check they're free | السؤال عن التفرغ | You around Friday? | Are you free on Friday? | Would you happen to be available on Friday?
    Invite | الدعوة | Fancy coming? | Would you like to come? | We would be delighted if you could join us.
    Accept | القبول | Count me in! | I'd love to, thanks. | I'd be very happy to accept.
    Decline | الاعتذار | Can't, sorry! | I'd love to, but I can't. | I'm afraid I have a prior engagement.
    Give a maybe | الجواب المعلق | Might do. | Can I let you know? | May I confirm with you tomorrow?
    Suggest another time | اقتراح وقت آخر | Next week? | How about Sunday instead? | Would another day be convenient?
    Fix the details | تحديد التفاصيل | Six-ish, my place. | Shall we say six at mine? | Shall we arrange to meet at six?
    Change a plan | تغيير الموعد | Can we do seven? | Could we make it a bit later? | Would it be possible to reschedule?
    Confirm | التأكيد | See you then! | So that's Friday at six. | I look forward to seeing you on Friday.
    Cancel | الإلغاء | Gotta cancel, sorry. | I'm sorry, I can't make it. | I regret that I must cancel.`,
  linkers: `
    Otherwise, … | وإلا | Come early, otherwise we'll start.
    In that case, … | في هذه الحالة | In that case, come on Sunday.
    As long as … | شريطة أن | I'll come as long as I finish.
    Unless … | إلا إذا | I'll be there unless it rains.
    Just in case … | تحسبا | Take my number, just in case.
    Either way, … | في الحالتين | Either way, I'll call you.`,
  mistakes: `
    I will can come. | I'll be able to come. | لا يجتمع فعلان مساعدان من هذا النوع.
    Are you free in Saturday? | Are you free on Saturday? | أيام الأسبوع لها حرف جر خاص.
    I'm agree to come. | I'd be happy to come. | قبول الدعوة لا يقال بفعل الموافقة هكذا.
    We'll see us tomorrow. | We'll see each other tomorrow. | التبادل بين الطرفين له عبارة خاصة.`,
  talks: [
    {
      head: 'The birthday | عيد الميلاد',
      setting: 'مهدي يدعو زميلته إلى حفل مفاجئ لصديق مشترك.',
      lines: `
        Mehdi: {Are you doing anything} on Friday evening?
        @ Are you doing anything? | Check before you invite.
        Rim: Not that I know of. Why?
        Mehdi: It's Salim's thirtieth. We're planning a surprise.
        Rim: {How exciting!} Where?
        Mehdi: At his sister's. {Would you like to come?}
        Rim: {I'd love to.} What time?
        Mehdi: Seven on the dot. He arrives at half past.
        Rim: {Shall I bring} anything?
        @ Shall I …? | Offer to do something.
        Mehdi: Could you pick up the cake?
        Rim: Me, with a cake, on the tram?
        Mehdi: {If it's no trouble.}
        @ If it's no trouble | Soften a request.
        Rim: It is trouble, but I'll do it.
        Mehdi: {You're a star.} And not a word to Salim.
        Rim: My lips are sealed.
        @ My lips are sealed. | I will keep the secret. | سرك في بئر
        Mehdi: He thinks everyone has forgotten.
        Rim: Poor man. {Count me in.}`,
      after: `
        Invite your partner to a surprise. Give time, place and job.
        Add a problem: Salim asks Rim what she's doing on Friday.`,
      reply: `
        “Are you busy on Friday?” | Not that …
        “Would you like to come?” | I'd love …
        “Could you bring the drinks?” | Of course. Shall I …`,
    },
    {
      head: 'Saying no kindly | الاعتذار بلطف',
      setting: 'جارة تدعو نادية إلى العقيقة في يوم امتحانها.',
      lines: `
        Neighbour: Nadia, my dear. Sunday. The baby's naming day.
        Nadia: {Oh, how lovely!} Congratulations again.
        Neighbour: You'll come, of course. Lunch at one.
        Nadia: {I'd love to, but} I've got an exam on Monday.
        @ I'd love to, but … | Warmth first, then the no.
        Neighbour: Exams! You can read after lunch.
        Nadia: {I'm really sorry.} I need the whole day.
        Neighbour: Just half an hour. One plate.
        Nadia: With you it's never one plate.
        Neighbour: {That's true.} I'll be offended.
        Nadia: Please don't be. {May I come} on Saturday instead?
        @ instead | In place of that. | عوض ذلك
        Neighbour: Saturday is chaos. Everyone's cooking.
        Nadia: {Then I'll come and help} for an hour.
        Neighbour: Help? Can you make the pastries?
        Nadia: I can fold them. Badly.
        Neighbour: Five o'clock. {Don't be late.}
        Nadia: And you'll forgive me for Sunday?
        Neighbour: {Only because} you're folding.
        @ Only because | I agree, with one condition.`,
      after: `
        Refuse an invitation. The other insists three times. Stay warm.
        List what makes Nadia's “no” easy to accept.`,
      reply: `
        “Lunch is at one. You'll come?” | I'd love to, but …
        “I'll be offended.” | Please don't …
        “Can you come on Saturday?” | Yes, and shall I …`,
    },
    {
      head: 'Can we change the time? | هل نغير الموعد؟',
      setting: 'مكالمة بين صديقين لترتيب موعد يتغير أكثر من مرة.',
      lines: `
        Omar: Hi, it's me. {About tomorrow…}
        @ About tomorrow … | Warns that a change is coming.
        Ilyas: Don't tell me you're cancelling.
        Omar: No, no. {Could we make it} later?
        Ilyas: How much later?
        Omar: Seven rather than five. I've got a delivery.
        Ilyas: {Seven's no good for me.} I'm at the clinic.
        @ no good for me | That time is impossible.
        Omar: What about Thursday, then?
        Ilyas: Thursday I'm free after six.
        Omar: {Does half past six suit you?}
        Ilyas: Perfectly. Same café?
        Omar: It's closed for repairs.
        Ilyas: The one by the bank, then.
        Omar: {Shall we say} half six at the bank café?
        @ Shall we say …? | Propose the final arrangement.
        Ilyas: Done. {I'll put it in my phone.}
        Omar: And if one of us is running late?
        Ilyas: We send a message {before} the time, not after.
        Omar: You're looking at me.
        Ilyas: {I'm on the phone.} But yes.`,
      after: `
        Arrange a study session. Change the day once and the place once.
        Write the message that confirms the new plan.`,
      reply: `
        “Can we make it later?” | How much …
        “Seven is no good.” | What about …
        “Same place?” | Shall we say …`,
    },
    {
      head: 'The formal invitation | الدعوة الرسمية',
      setting: 'مساعدة تتصل بمحاضرة لدعوتها إلى ندوة. لغة رسمية.',
      lines: `
        Assistant: Good morning, Dr Benali. Do you have a moment?
        Doctor: Yes, of course. How can I help?
        Assistant: {We would be delighted if you could} speak at our forum.
        @ We would be delighted if … | Formal invitation.
        Doctor: How kind of you. When is it?
        Assistant: The twelfth of May, in Ifrane.
        Doctor: Let me check my diary. The twelfth…
        Assistant: It's a Friday. {Your session would be} at ten.
        Doctor: I'm afraid I teach on Friday mornings.
        Assistant: {Would the afternoon be more convenient?}
        @ more convenient | Better for your timetable.
        Doctor: The journey is three hours. I couldn't arrive before two.
        Assistant: We could offer you the closing talk at four.
        Doctor: {In that case, I'd be happy to accept.}
        Assistant: Wonderful. We'll cover travel and one night.
        Doctor: That's generous. {Could you confirm that in writing?}
        @ in writing | In an email or a letter. | كتابيا
        Assistant: You'll have it by this afternoon.
        Doctor: And the length of the talk?
        Assistant: Thirty minutes, followed by questions.
        Doctor: Very well. {I look forward to it.}`,
      after: `
        Invite a guest speaker to your class. Agree date, time, length.
        Turn this call into the way two friends would say it.
        Write the confirmation email in four sentences.`,
      reply: `
        “Could you speak at our event?” | I'd be …
        “The morning is the only time.” | I'm afraid …
        “We'll send the details.” | I look …`,
    },
  ],
  debate: {
    motion: 'It is fine to cancel plans by message. | لا بأس بإلغاء المواعيد برسالة',
    a: {
      role: 'A · Fine', brief: 'You are busy and practical.', points: `
        A message is quick and clear.
        A call can be awkward.
        The other person reads when free.
        Find one more argument yourself.`, useful: `
        As long as it's early, …
        What's wrong with that?
        Either way, they know.`,
    },
    b: {
      role: 'B · Not fine', brief: 'You think a voice shows respect.', points: `
        It is cold and too easy.
        Messages are missed.
        The other may have prepared.
        Find one more argument yourself.`, useful: `
        Unless it's an emergency, …
        How would you feel if …?
        I'd rather you called.`,
    },
  },
  cards: `
    Describe the best celebration you have been to.
    Who would you invite to your dream dinner? Why?
    Should guests bring a gift or just come?
    What do you do when two invitations fall on one day?
    Are big weddings worth the money?
    How do you end a visit that has gone on too long?`,
  roleplay: {
    situation: 'Your boss invites you to dinner on the day of your sister’s party. | مديرك يدعوك للعشاء يوم حفل أختك',
    a: 'You are the boss. The guests are important for the company. Invite warmly, explain why it matters and suggest solutions.',
    b: 'You cannot miss the party. Decline politely, give a short reason and offer something else without sounding uninterested.',
    goal: 'Talk for four minutes. End with a clear arrangement and confirm it.',
  },
  decide: { task: 'Plan an end-of-course celebration. Agree on the most important thing. | اتفقوا على أهم ما في حفل نهاية الدورة', items: 'the day | the place | the food | the cost per person | who to invite | the music' },
  react: `
    “You're coming on Sunday, aren't you?”
    “I'm so sorry, we have to cancel.”
    “We're getting married in June!”
    “Can you make it half an hour earlier?”`,
  mission: {
    question: 'Leave a voice message inviting a friend to something.', points: `
      what the occasion is and why they should come
      day, time and place, said clearly
      what to bring or wear
      how and when to answer you`,
  },
  check: `
    I invited someone clearly
    I accepted with enthusiasm
    I declined and offered another time
    I changed an arrangement politely
    I confirmed day, time and place`,
})
