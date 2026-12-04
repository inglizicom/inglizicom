import { unit } from './build.ts'

export const UNIT_14 = unit({
  n: 14,
  head: "You don't have to | لست مضطرا",
  promise: 'أن تفرق بين الواجب والممنوع وغير الضروري، وتشرح القواعد بوضوح.',
  outcomes: `
    Say what you must and have to do | أن تقول ما يجب عليك
    Say what isn't necessary | أن تقول ما ليس ضروريا
    Explain rules and what is forbidden | أن تشرح القواعد والممنوعات
    Question a rule politely | أن تناقش قاعدة بأدب`,
  stand: `
    Rules at home make children feel safe.
    School uniform should be compulsory.
    Everyone should have to do voluntary work.
    Some rules are made to be broken.
    Men and women should share all housework.`,
  talkFirst: `
    Which rule at home did you dislike most?
    What do you have to do every single day?
    What don't you have to do that you used to?`,
  voices: `
    Hiba, 28 | cabin crew · Casablanca | {I have to} look fresh at five in the morning. {I'm not allowed to} sit down until you do.
    Redouane, 43 | site manager · Kenitra | {You must} wear a helmet. Not “you should”. {There's no discussion}.
    Salima, 35 | freelance translator · Rabat | The best part is {I don't have to} ask anyone. The worst part is {I've got to} make myself start.
    Omar, 19 | army trainee · Meknes | {We're supposed to} sleep at ten. {We're meant to} be silent. Mostly we are.`,
  voiceTasks: `
    Whose rules would be hardest for you? Why?
    Compare Salima's day with Redouane's workers' day.
    Ask Omar four questions about what is allowed.`,
  survey: `
    Do you have to cook at home?
    Do you have to get up before seven?
    Are you allowed to use your phone at work?
    Is there a rule you would change?`,
  words: [
    `Duties | الواجبات
      duty | واجب | It's my duty to help them.
      chore | شغل البيت | Washing up is my least liked chore.
      responsible for | مسؤول عن | I'm responsible for the keys.
      take turns | يتناوبون | We take turns to cook.
      shift | نوبة العمل | My shift starts at six.
      requirement | شرط مطلوب | A B1 level is a requirement.
      skip | يتخطى | Don't skip the safety talk.`,
    `Rules | القواعد
      compulsory | إجباري | Attendance is compulsory.
      optional | اختياري | The evening class is optional.
      forbidden | محرم وممنوع | Photos are forbidden here.
      break a rule | يخرق قاعدة | He never breaks a rule.
      obey | يطيع | Drivers must obey the signs.
      fine | غرامة | There's a fine for parking here.
      strict | صارم | The rules are very strict.`,
    `Safety and signs | السلامة والإشارات
      helmet | خوذة | Helmets must be worn.
      emergency exit | مخرج الطوارئ | Keep the emergency exit clear.
      hazard | خطر | Wet floors are a hazard.
      protective | واق | Wear protective gloves.
      no entry | ممنوع الدخول | The sign says no entry.
      staff only | للعاملين فقط | That door is for staff only.
      switch off | يطفئ | Switch off all machines.`,
  ],
  collocations: `
    follow the rules | يتبع القواعد
    break the law | يخالف القانون
    pay a fine | يؤدي غرامة
    wear a uniform | يلبس الزي
    keep quiet | يلتزم الصمت
    do the shopping | يتسوق للبيت
    take responsibility | يتحمل المسؤولية
    make an effort | يبذل جهدا
    get away with | يفلت من العقاب`,
  functions: `
    Strong obligation | الواجب المؤكد | You've gotta come! | You have to come. | You are required to attend.
    Personal duty | الواجب الذاتي | I really gotta call. | I must call my mother. | I am obliged to inform you.
    Not necessary | عدم الضرورة | No need! | You don't have to come. | There is no obligation to attend.
    Forbidden | المنع | No way, not here. | You mustn't park here. | Parking is strictly prohibited.
    Allowed | الإباحة | That's fine. | You're allowed to stay. | Guests are permitted to remain.
    Expected | المنتظر منك | You're meant to knock. | You're supposed to knock. | Visitors are expected to knock.
    Advise a duty | النصح بالواجب | Better ask. | You ought to ask first. | It would be advisable to ask first.
    Ask about rules | السؤال عن القواعد | Do I have to? | Do we need to book? | Is it necessary to book in advance?
    Question a rule | مناقشة القاعدة | Says who? | Why do we have to do that? | Might I ask the reason for this rule?
    Explain a reason | تعليل القاعدة | Cos it's dangerous. | It's for your own safety. | This is in the interests of safety.`,
  linkers: `
    That's why … | ولهذا | That's why we wear boots.
    Except … | باستثناء | Every day except Friday.
    Unless … | إلا إذا | Don't enter unless you're staff.
    As a rule, … | في الغالب | As a rule, we finish at five.
    Under no circumstances … | بأي حال لا | Under no circumstances run here.
    Having said that, … | ومع ذلك | Having said that, ask me first.`,
  mistakes: `
    You don't must smoke. | You mustn't smoke. | هذا الفعل المساعد ينفى بنفسه.
    I must to leave. | I must leave. | بعد هذا الفعل يأتي المصدر مجردا.
    She have to work. | She has to work. | مع المفرد الغائب تتغير الصيغة.
    Yesterday I must go. | Yesterday I had to go. | الواجب في الماضي له صيغة واحدة.`,
  talks: [
    {
      head: 'House rules | قواعد البيت',
      setting: 'طالبة جديدة تسكن عند عائلة، وصاحبة البيت تشرح النظام.',
      lines: `
        Host: Here's your room. A few things before you unpack.
        Clara: Of course. {What do I need to know?}
        Host: We take off our shoes at the door.
        Clara: Fine. {Do I have to} be home at a certain time?
        @ Do I have to …? | Ask whether it is necessary.
        Host: No. {You don't have to,} but tell me if you're late.
        @ You don't have to | It's your choice.
        Clara: So you don't worry.
        Host: Exactly. Lunch is at one on Fridays.
        Clara: Is that compulsory?
        Host: It's couscous. {You'd be mad to} miss it.
        Clara: Am I allowed to use the kitchen?
        Host: Any time. {Just} wash what you use.
        Clara: And friends?
        Host: Friends are welcome. {They mustn't} stay overnight.
        @ They mustn't | It is not allowed.
        Clara: That's clear. Should I pay on the first?
        Host: By the fifth is fine.
        Clara: Anything else?
        Host: One thing. {You're not supposed to} feed the cat.
        @ You're not supposed to | It's against the rule.
        Clara: She's looking at me.
        Host: She does that. {Be strong.}`,
      after: `
        Explain five rules of your home to a foreign guest.
        Decide which rule is strict and which is flexible.`,
      reply: `
        “Do I have to be home by ten?” | No, you …
        “Can my friend sleep here?” | I'm afraid …
        “Do I need to cook?” | You don't …`,
    },
    {
      head: 'First day at the factory | اليوم الأول في المعمل',
      setting: 'مشرف السلامة يستقبل عاملا جديدا.',
      lines: `
        Foreman: Before you go in: boots, helmet, glasses.
        Worker: {All three, all the time?}
        Foreman: All the time. {No exceptions.}
        @ No exceptions. | The rule is for everyone.
        Worker: Even in the office?
        Foreman: In the office you don't need them.
        Worker: And my phone?
        Foreman: {You mustn't} use it on the floor.
        Worker: What if my wife calls? She's expecting.
        Foreman: Then give her this number. We'll come and get you.
        Worker: {That's a relief.}
        Foreman: Never touch a machine unless it's switched off.
        @ unless | Except when. | إلا إذا
        Worker: Who switches it off?
        Foreman: {You're supposed to} call the technician.
        Worker: Even for a small problem?
        Foreman: Especially. Small problems take fingers.
        Worker: Understood. {Do I have to} sign something?
        Foreman: Here and here. Read it first.
        Worker: All twelve pages?
        Foreman: {You've got to.} I'll make the tea.
        @ You've got to. | There's no choice.`,
      after: `
        Give safety rules for a kitchen, a laboratory or a car.
        Draw two signs and explain them to your partner.`,
      reply: `
        “Do I really need the helmet?” | Yes, you …
        “Can I use my phone?” | You mustn't …
        “What if there's a problem?” | You're supposed …`,
    },
    {
      head: 'At the gym | في قاعة الرياضة',
      setting: 'مشتركة جديدة تسأل المدرب وتناقش إحدى القواعد.',
      lines: `
        Rim: Is there anything I should know?
        Coach: Bring a towel. It's compulsory.
        Rim: Do I need to book the machines?
        Coach: Only after six. {Mornings, there's no need.}
        @ there's no need | It isn't necessary.
        Rim: And can I train in these shoes?
        Coach: I'm afraid not. Indoor shoes only.
        Rim: They're clean. {Why is that, exactly?}
        @ Why is that, exactly? | Question a rule politely.
        Coach: Street shoes damage the floor.
        Rim: Fair enough. Do I have to take the induction?
        Coach: {You must,} once. Twenty minutes.
        Rim: I've been training for ten years.
        Coach: {I'm sure you have.} It's still the rule.
        @ I'm sure you have. | Polite, but not moved.
        Rim: Couldn't you just tick the box?
        Coach: {I'd lose my job.}
        Rim: All right, all right. When's the next one?
        Coach: In five minutes.
        Rim: {I suppose I'd better} stay, then.
        @ I'd better | It is wise to do it. | من الأفضل أن`,
      after: `
        Argue with one rule in a library or a pool. Stay polite.
        Say which rules in your class are necessary and which aren't.`,
      reply: `
        “You can't wear those shoes.” | Why is …
        “Everyone must take the course.” | Even if …?
        “There's no need to book.” | So I don't …`,
    },
    {
      head: 'The exam instructions | تعليمات الامتحان',
      setting: 'مراقب الامتحان يقرأ التعليمات ومترشح يستفسر. لغة رسمية.',
      lines: `
        Examiner: Please listen carefully. Phones must be switched off.
        Candidate: Excuse me. Should they be on the desk?
        Examiner: No. {They are to be} placed in your bag.
        @ are to be | A formal instruction.
        Examiner: You are not permitted to speak during the paper.
        Candidate: May we ask for more paper?
        Examiner: Certainly. Raise your hand.
        Candidate: Is it necessary to write in ink?
        Examiner: {It is required.} Pencil will not be marked.
        @ It is required. | This is the official rule.
        Candidate: I only have a pencil.
        Examiner: {Under the regulations,} I cannot accept it.
        Candidate: Would it be permitted to borrow a pen?
        Examiner: {Not from another candidate.}
        Candidate: From you, perhaps?
        Examiner: There is no rule against that.
        Candidate: {I'm very much obliged.}
        @ I'm much obliged. | A formal thank you.
        Examiner: Candidates may leave after one hour.
        Candidate: Do we have to stay until the end?
        Examiner: {You are under no obligation to.}`,
      after: `
        Read out rules for an exam, a museum or a flight.
        Rewrite them as you would explain them to a friend.
        Which words make the examiner sound formal?`,
      reply: `
        “Phones off, please.” | Should I …?
        “Pencil is not accepted.” | Would it be …
        “Must we stay to the end?” | You are under …`,
    },
  ],
  debate: {
    motion: 'School uniform should be compulsory. | الزي المدرسي يجب أن يكون إجباريا',
    a: {
      role: 'A · Compulsory', brief: 'You are a headteacher.', points: `
        Nobody feels poorer than others.
        Mornings are simpler.
        It builds a sense of belonging.
        Find one more argument yourself.`, useful: `
        Pupils shouldn't have to …
        As a rule, …
        That's why it matters.`,
    },
    b: {
      role: 'B · Optional', brief: 'You are a student representative.', points: `
        Clothes express who you are.
        Uniforms are expensive too.
        We learn by choosing.
        Find one more argument yourself.`, useful: `
        Why should we have to …?
        You don't need a uniform to …
        Having said that, …`,
    },
  },
  cards: `
    Which rule would you add to your street?
    What do children today not have to do that you did?
    Describe the strictest person you have known.
    Should people have to vote?
    What are you not allowed to do at your work or school?
    Is it ever right to break a rule?`,
  roleplay: {
    situation: 'A new flatmate is not following the house rules. | شريك جديد لا يحترم قواعد السكن',
    a: 'Explain what everyone has to do, what is not allowed and why. Be firm but friendly.',
    b: 'You find some rules strange. Question them politely, ask what is really compulsory and suggest changes.',
    goal: 'Talk for four minutes. Write three rules you both agree on.',
  },
  decide: { task: 'Write the most important rule for your class. | اتفقوا على أهم قاعدة للقسم', items: 'arrive on time | speak English only | no phones | do the homework | respect every opinion | switch groups weekly' },
  react: `
    “You have to wear a tie tomorrow.”
    “Photos are not allowed in here.”
    “Do we really have to do this?”
    “I never follow instructions.”`,
  mission: {
    question: 'Explain the rules of a place you know to a newcomer.', points: `
      two things they have to do
      one thing they mustn't do
      one thing that isn't necessary
      the reason behind one rule`,
  },
  check: `
    I used “have to” and “must” correctly
    I said what wasn't necessary
    I explained what was forbidden
    I questioned a rule politely
    I talked about a duty in the past`,
})
