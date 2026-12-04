import { unit } from './build.ts'

export const UNIT_18 = unit({
  n: 18,
  head: "What's wrong? | ما بك؟",
  promise: 'أن تعبر عن مشاعرك بدقة، وتواسي غيرك دون كلام فارغ.',
  outcomes: `
    Say how you feel, and how strongly | أن تعبر عن شعورك ودرجته
    Notice and ask when something is wrong | أن تلاحظ وتسأل حين يكون خطب ما
    Show real sympathy | أن تظهر تعاطفا صادقا
    Listen, and offer support | أن تصغي وتعرض المساندة`,
  stand: `
    Men and women feel stress differently.
    Talking about a problem always helps.
    It's better to hide sadness at work.
    Homesickness never really goes away.
    A good listener doesn't give advice.`,
  talkFirst: `
    How can people tell when you are upset?
    What do you do when you've had a bad day?
    Who do you talk to, and who don't you?`,
  voices: `
    Rania, 27 | nurse · Fes | {I'm shattered}, but if you ask, I'll say {I'm fine}. Ask me twice. The second time I'll tell you.
    Mounir, 35 | migrant worker · Almería | The evenings are worst. {I feel a bit low}, especially at Eid. A phone call {isn't the same}.
    Hanae, 22 | student · Agadir | Before exams {I get so anxious} that I can't eat. {What helps} is walking with someone who talks about nonsense.
    Mr Slimani, 54 | headteacher · Meknes | People want to solve it. Often you only need to say {“That sounds really hard”}, and wait.`,
  voiceTasks: `
    What would you say to Mounir at Eid?
    Do you agree with Mr Slimani? Give an example.
    Tell Hanae what helps you when you are anxious.`,
  survey: `
    Do you sleep badly when you are worried?
    Have you ever felt homesick?
    Do you cry at films?
    Do you notice when friends are upset?`,
  words: [
    `Feelings | المشاعر
      upset | منزعج وحزين | She was upset all morning.
      anxious | قلق | I'm anxious about the results.
      lonely | يشعر بالوحدة | He was lonely at first.
      disappointed | خائب الأمل | We were disappointed.
      fed up | ضاق ذرعا | I'm fed up with the noise.
      homesick | يحن إلى بلده | I felt homesick for months.
      grateful | ممتن | I'm grateful you listened.`,
    `Stress | الضغط
      under pressure | تحت الضغط | I'm under a lot of pressure.
      exhausted | منهك | You look exhausted.
      overwhelmed | غمره الأمر | I feel completely overwhelmed.
      cope | يتدبر الأمر | I don't know how she copes.
      burnt out | احترق نفسيا | He was burnt out.
      take a break | يستريح قليلا | You need to take a break.
      unwind | يرتاح من التوتر | I unwind by walking.`,
    `Support | المساندة
      cheer up | يرفع المعنويات | I tried to cheer him up.
      comfort | يواسي | She comforted her sister.
      open up | يبوح | He doesn't open up easily.
      bottle up | يكتم | Don't bottle it up.
      be there for | يقف بجانب | I'm here for you.
      get over | يتجاوز | It takes time to get over it.
      loss | فقدان | I'm sorry for your loss.`,
  ],
  collocations: `
    feel down | يشعر بالإحباط
    lose sleep | يأرق
    break the news | يزف خبرا صعبا
    burst into tears | ينفجر باكيا
    peace of mind | راحة البال
    a shoulder to cry on | من تبث له همك
    get it off your chest | يفرغ ما بصدره
    take it easy | يهون على نفسه
    look on the bright side | يرى الجانب المشرق`,
  functions: `
    Notice something | ملاحظة التغير | You all right? | You seem a bit upset. | Forgive me, you don't seem yourself.
    Ask what's wrong | السؤال عن السبب | What's up? | Is something wrong? | Would you like to talk about it?
    Say how you feel | التعبير عن الشعور | I'm gutted. | I'm feeling really low. | I must admit I have been struggling.
    Show sympathy | التعاطف | Oh no, poor you. | I'm so sorry to hear that. | Please accept my sincere sympathy.
    Show understanding | إظهار التفهم | Been there. | That must be really hard. | I can well imagine how difficult it is.
    Comfort | المواساة | It'll be OK. | Don't blame yourself. | You did all that could be done.
    Offer support | عرض المساندة | Call me, any time. | I'm here if you need me. | Do let me know if I can help.
    Give space | ترك المجال | No pressure. | We don't have to talk. | Please take all the time you need.
    Say you're better | الإخبار بالتحسن | Feel loads better. | I feel much better now. | I am considerably better, thank you.
    Condole | التعزية | So sorry, mate. | I'm so sorry for your loss. | Please accept our deepest condolences.`,
  linkers: `
    To be honest, … | بصراحة | To be honest, I'm not coping.
    It's just that … | المسألة فقط أن | It's just that I miss them.
    What with … and … | بسبب هذا وذاك | What with work and the baby, …
    No matter what, … | مهما يكن | No matter what, call me.
    At least … | على الأقل | At least you tried.
    In time, … | مع الوقت | In time, it gets easier.`,
  mistakes: `
    I'm very boring today. | I'm very bored today. | صيغة تصف الشعور وأخرى تصف السبب.
    I feel myself tired. | I feel tired. | لا حاجة إلى الضمير المنعكس.
    I'm sorry for hear that. | I'm sorry to hear that. | بعد هذه العبارة يأتي المصدر.
    Don't worry about, it's fine. | Don't worry about it, it's fine. | حرف الجر يحتاج إلى ضمير بعده.`,
  talks: [
    {
      head: 'You don’t seem yourself | لست على طبيعتك',
      setting: 'زميلان في استراحة الغداء. أحدهما صامت منذ أيام.',
      lines: `
        Nabil: You've hardly touched your food.
        Siham: I'm not hungry.
        Nabil: {You don't seem yourself} this week.
        @ You don't seem yourself | A gentle opening.
        Siham: I'm fine.
        Nabil: Are you? {You can tell me, or not.}
        Siham: It's work. And home. Everything.
        Nabil: {That sounds like a lot.}
        @ That sounds like a lot. | Show you heard.
        Siham: My mother's in hospital, and the report's due.
        Nabil: Oh, Siham. {I'm so sorry.}
        Siham: I sleep three hours and then I make mistakes.
        Nabil: {No wonder.} Does the boss know?
        Siham: I didn't want to look weak.
        Nabil: {Asking isn't weak.} Shall I take the figures?
        @ Asking isn't weak. | Remove the shame.
        Siham: You've got your own.
        Nabil: Mine can wait two days.
        Siham: {I don't know what to say.}
        Nabil: Say yes. Then eat something.
        Siham: Yes. {Thank you for noticing.}`,
      after: `
        Notice that your partner is upset. Listen more than you speak.
        List three things Nabil does well as a listener.`,
      reply: `
        “I'm fine. Really.” | Are you? You …
        “Everything's too much.” | That sounds …
        “I didn't want to bother you.” | It's no bother. …`,
    },
    {
      head: 'Missing home | الحنين إلى البلد',
      setting: 'مكالمة مساء العيد بين أخ في الغربة وأخته.',
      lines: `
        Sister: Eid mubarak! Can you see us?
        Mounir: I can see Mum's elbow.
        Sister: How are you spending the day?
        Mounir: Work this morning. Then a sandwich.
        Sister: {Are you feeling all right?}
        Mounir: {To be honest,} I'm a bit low.
        @ To be honest | Opens the real answer.
        Sister: Oh, Mounir.
        Mounir: It's the smell I miss. Mum's bread.
        Sister: {It must be so hard} today of all days.
        @ today of all days | Especially today.
        Mounir: I nearly didn't call.
        Sister: {I'm glad you did.}
        Mounir: Don't tell Mum I'm sad.
        Sister: She's your mother. {She can hear it.}
        Mounir: Then tell her I'm eating well.
        Sister: Are you?
        Mounir: There was lettuce in the sandwich.
        Sister: {Is there anyone there} you could visit?
        @ Is there anyone …? | Help them find support.
        Mounir: A family from Taza invited me. I said no.
        Sister: {Ring them back.} Tonight.`,
      after: `
        Call a friend far from home. Share news, comfort and suggest.
        What else could the sister do? Add six lines.`,
      reply: `
        “I'm feeling a bit low.” | Oh, I'm …
        “I miss everyone.” | It must …
        “I might stay in alone.” | Is there anyone …?`,
    },
    {
      head: 'Bad news | خبر محزن',
      setting: 'صديقة تخبر صديقتها بأنها لم تقبل في المباراة.',
      lines: `
        Imane: The list is out.
        Doha: And?
        Imane: I'm not on it.
        Doha: {Oh, Imane. I'm so sorry.}
        Imane: Two years of preparing.
        Doha: {You must be gutted.}
        @ gutted | Very disappointed (informal).
        Imane: I don't even want to cry. I'm just empty.
        Doha: {You don't have to say anything.}
        @ You don't have to … | Give them space.
        Imane: How do I tell my father?
        Doha: Do you want me to be there?
        Imane: Would you?
        Doha: {Of course I would.}
        Imane: Maybe I'm just not clever enough.
        Doha: {Don't say that.} Forty places, four thousand people.
        @ Don't say that. | Stop them blaming themselves.
        Imane: Somebody got them.
        Doha: And somebody will next year too.
        Imane: Not today. Don't talk about next year.
        Doha: {You're right. Sorry.} Shall we just walk?`,
      after: `
        Break disappointing news gently. Practise silence and support.
        Which sentence did not help Imane? What would you say instead?`,
      reply: `
        “I didn't get it.” | Oh, …
        “I'm not clever enough.” | Don't say …
        “I don't want to talk.” | That's fine. …`,
    },
    {
      head: 'A message of condolence | مكالمة تعزية',
      setting: 'موظف يتصل بزميل أكبر سنا توفي والده. لغة رسمية ومهذبة.',
      lines: `
        Karim: Mr Lahlou? It's Karim, from the office.
        Mr Lahlou: Karim. Thank you for calling.
        Karim: {We were very sorry to hear about} your father.
        @ We were very sorry to hear | Formal sympathy.
        Mr Lahlou: That's kind. It was sudden.
        Karim: {Please accept our deepest condolences.}
        Mr Lahlou: He taught for forty years.
        Karim: {He must have been much loved.}
        @ must have been | I'm sure he was.
        Mr Lahlou: He was. The house is still full.
        Karim: And how are you bearing up?
        @ bearing up | Managing in a hard time.
        Mr Lahlou: One day at a time.
        Karim: {Please don't worry about} anything at work.
        Karim: {Work has all been taken care of.}
        Mr Lahlou: I'm very grateful.
        Karim: {Do let us know} if there is anything we can do.
        Mr Lahlou: Remember him in your prayers.`,
      after: `
        Write a short message of condolence to a colleague.
        Say the same things to a close friend. What changes?
        Why does Karim ask about the father's life?`,
      reply: `
        “My grandmother passed away.” | I'm so …
        “It was very sudden.” | That must …
        “I have work to finish.” | Please don't …`,
    },
  ],
  debate: {
    motion: 'Social media makes people feel lonelier. | وسائل التواصل تزيد الوحدة',
    a: {
      role: 'A · Lonelier', brief: 'You deleted your apps last year.', points: `
        We compare our lives with others'.
        Likes are not company.
        We visit each other less.
        Find one more argument yourself.`, useful: `
        To be honest, I felt …
        No wonder people are anxious.
        It's just that …`,
    },
    b: {
      role: 'B · Less lonely', brief: 'Your family lives abroad.', points: `
        You see faces far away.
        Shy people find friends.
        Help is a message away.
        Find one more argument yourself.`, useful: `
        I understand, but at least …
        For some people, it's …
        What with distance and work, …`,
    },
  },
  cards: `
    What helps you most when you are stressed?
    Describe a time someone was there for you.
    Is it easier to open up to a friend or a stranger?
    How do you cheer someone up without words?
    What makes you feel at home?
    Should schools teach children to talk about feelings?`,
  roleplay: {
    situation: 'Your friend has not answered messages for a week. | صديقك لا يرد على الرسائل منذ أسبوع',
    a: 'You are worried. Visit, ask gently, listen and don’t rush to give solutions. Offer practical help.',
    b: 'You have been overwhelmed and a little ashamed. Say you are fine at first, then slowly open up.',
    goal: 'Talk for five minutes. End with one small plan for tomorrow.',
  },
  decide: { task: 'A new student seems very lonely. Agree on what to do first. | اتفقوا على ما تفعلونه لزميل يشعر بالوحدة', items: 'sit with them | invite them for tea | add them to the group | tell the teacher | ask about their town | study together' },
  react: `
    “I failed my driving test again.”
    “My cat died last night.”
    “I can't cope with all this work.”
    “I've been feeling much better.”`,
  mission: {
    question: 'Describe a difficult time and what helped you through it.', points: `
      what happened, only as much as you wish
      how you felt then
      who or what helped
      what you would tell someone in the same place`,
  },
  check: `
    I described a feeling precisely
    I noticed and asked gently
    I showed sympathy without clichés
    I offered concrete support
    I gave the other person time`,
})
