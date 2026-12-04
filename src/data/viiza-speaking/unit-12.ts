import { unit } from './build.ts'

export const UNIT_12 = unit({
  n: 12,
  head: 'Have you ever been there? | هل سبق أن زرته؟',
  promise: 'أن تتحدث عن تجاربك، وتسأل غيرك عنها، وتنتقل من العام إلى التفاصيل.',
  outcomes: `
    Ask about experiences in someone's life | أن تسأل عن تجارب الآخرين
    Say what you have done and never done | أن تقول ما فعلته وما لم تفعله
    Move to the details: when, where, how | أن تنتقل إلى التفاصيل
    Describe a place so others want to go | أن تصف مكانا يشوق إليه`,
  stand: `
    Travel is the best education.
    You should see your own country first.
    I'd try any food once.
    Photos spoil the moment.
    Camping is better than any hotel.`,
  talkFirst: `
    What is the most beautiful place you have seen?
    What have you done only once in your life?
    Where have you always wanted to go?`,
  voices: `
    Ayman, 26 | guide · Merzouga | {I've slept} under the stars hundreds of times. {I've never got} used to it.
    Samia, 39 | accountant · Casablanca | {I've never been} on a plane. {I've been meaning to}, but there's always something.
    Idriss, 51 | fisherman · Dakhla | {Have I ever been} in a storm? Twice. {The second time} I promised my wife I'd sell the boat.
    Najat, 33 | photographer · Chaouen | {So far} I've visited forty towns. The best one {had no} hotel and no signal.`,
  voiceTasks: `
    Ask Idriss four questions about the second storm.
    Persuade Samia to take her first flight.
    Which of them would you travel with? Why?`,
  survey: `
    Have you ever slept in the desert?
    Have you ever travelled alone?
    Have you ever tried camel meat?
    Have you ever got completely lost?`,
  words: [
    `Travel | السفر
      journey | رحلة طريق | It was a long journey.
      sightseeing | زيارة المعالم | We spent the day sightseeing.
      backpack | حقيبة الظهر | I only took a backpack.
      local people | أهل المنطقة | The local people were kind.
      set off | ينطلق | We set off before sunrise.
      stay overnight | يبيت | We stayed overnight there.
      off the beaten track | بعيد عن المألوف | It's off the beaten track.`,
    `Nature | الطبيعة
      waterfall | شلال | The waterfall was freezing.
      valley | واد | The valley is full of almonds.
      dune | كثيب رملي | We climbed a huge dune.
      coastline | الساحل | The coastline is wild.
      peak | قمة | We reached the peak at noon.
      breathtaking | يحبس الأنفاس | The view was breathtaking.
      unspoilt | لم تمسه يد | It's an unspoilt beach.`,
    `Adventure | المغامرة
      hike | يمشي في الطبيعة | We hiked for six hours.
      climb | يتسلق | Have you ever climbed Toubkal?
      get lost | يضيع | We got lost twice.
      brave | شجاع | That was very brave of you.
      once in a lifetime | مرة في العمر | It's a once in a lifetime trip.
      worth seeing | يستحق الرؤية | The old port is worth seeing.
      regret | يندم | I don't regret going.`,
  ],
  collocations: `
    take a trip | يقوم برحلة
    see the sights | يزور المعالم
    catch a flight | يلحق بالطائرة
    pitch a tent | ينصب خيمة
    watch the sunrise | يشاهد الشروق
    try local food | يتذوق أكل المنطقة
    first-hand | بالتجربة المباشرة
    bucket list | قائمة الأماني
    an eye-opener | تجربة تفتح العين`,
  functions: `
    Ask about experience | السؤال عن تجربة | Ever been camping? | Have you ever been camping? | Have you had any experience of camping?
    Yes, I have | الإيجاب | Loads of times! | Yes, a few times. | I have, on several occasions.
    Never | النفي | Nope, never. | No, I've never done that. | I have not had the opportunity.
    Not yet | لم يحدث بعد | Not yet! | I haven't done it yet. | I have yet to do so.
    Ask for details | طلب التفاصيل | Go on, tell me! | When did you go? | Could you tell me more about it?
    Say how it was | وصف التجربة | It was unreal! | It was amazing. | It was a remarkable experience.
    Compare with all | أفضل ما مر | Best thing ever! | It's the best I've seen. | I have rarely seen anything finer.
    Say it's new | أول مرة | That's a first! | It's the first time I've tried it. | This is entirely new to me.
    Recommend it | النصح بها | Don't miss it! | You should really go. | I would urge you to visit.
    Wish to do it | التمني | I'm dying to go! | I've always wanted to go. | I have long wished to visit.`,
  linkers: `
    So far, … | إلى حد الآن | So far, I've seen two.
    Since then, … | منذ ذلك الحين | Since then, I've been back.
    The first time … | أول مرة | The first time I went, it snowed.
    Not only once … | ليس مرة فقط | I've been not once but twice.
    What struck me … | ما لفت انتباهي | What struck me was the silence.
    If you ever … | إن حدث يوما | If you ever go, take a coat.`,
  mistakes: `
    I have been there last year. | I went there last year. | مع الوقت المحدد نستعمل الماضي البسيط.
    Did you ever see snow? | Have you ever seen snow? | السؤال عن العمر كله بصيغة أخرى.
    He has gone to Fes twice. | He has been to Fes twice. | الصيغة الأولى تعني أنه لم يعد.
    I never have tried it. | I have never tried it. | الظرف يأتي بعد الفعل المساعد.`,
  talks: [
    {
      head: 'The desert night | ليلة في الصحراء',
      setting: 'زميلان، أحدهما رجع للتو من مرزوكة.',
      lines: `
        Anas: {Have you ever} slept in the desert?
        @ Have you ever …? | At any time in your life?
        Lamia: No, never. Have you?
        Anas: Last weekend. In Merzouga.
        Lamia: {What was it like?}
        Anas: Quiet. {So quiet you can} hear your own heart.
        Lamia: Weren't you cold?
        Anas: Freezing. I wore every sock I had.
        Lamia: Did you ride a camel?
        Anas: For one hour. {I'm still feeling it.}
        Lamia: {I've always wanted to} see the dunes.
        @ I've always wanted to | A long wish.
        Anas: Go in November. Summer is impossible.
        Lamia: How did you get there?
        Anas: Night bus to Errachidia, then a shared taxi.
        Lamia: {That's a long way} for two nights.
        Anas: {It was worth every hour.}
        @ worth every hour | The effort was rewarded.
        Lamia: {What was the best moment?}
        Anas: Sunrise. I forgot to take a photo, for once.
        @ for once | This one time. | ولو مرة`,
      after: `
        Ask your partner about a trip. Move from “ever” to details.
        Describe a night you will never forget.`,
      reply: `
        “Have you ever ridden a camel?” | Yes, I have. …
        “I've never seen the sea.” | Really? You should …
        “What was it like?” | It was …`,
    },
    {
      head: 'First times | المرة الأولى',
      setting: 'ثلاثة أصدقاء يلعبون لعبة: من لم يفعل هذا من قبل؟',
      lines: `
        Nora: My turn. I've never eaten sushi.
        Fouad: Never? I have. Loads of times.
        Hiba: Once. {I didn't know} you could dip it.
        Fouad: Your turn.
        Hiba: I've never driven a car.
        Nora: {Haven't you?} You've got a licence!
        @ Haven't you? | Surprise: I thought you had.
        Hiba: I've had it for five years. It's very clean.
        Fouad: I've never spoken English on the phone.
        Nora: {Not even once?}
        Fouad: I hang up and send a message.
        Hiba: {We can fix that tonight.}
        Fouad: I'd rather eat the car.
        Nora: Right. {Has anyone here ever} sung in public?
        Hiba: At my sister's wedding.
        Fouad: {How did it go?}
        @ How did it go? | Was it a success?
        Hiba: People still mention it.
        Nora: In a good way?
        Hiba: {Let's just say} I haven't been asked again.
        @ Let's just say | A gentle way to avoid details.`,
      after: `
        Play the game in threes. Every “I have” needs a follow-up story.
        Make a list of three things you haven't done yet.`,
      reply: `
        “I've never flown.” | Haven't you? …
        “How did it go?” | Let's just …
        “Have you ever sung in public?” | Only once, …`,
    },
    {
      head: 'You must see it | لا بد أن تراه',
      setting: 'سائحة أجنبية تسأل شابا من تطوان عن مكان يستحق الزيارة.',
      lines: `
        Emma: I've got one more day. {What haven't I seen?}
        Rachid: Have you been to Akchour?
        @ Have you been to …? | Suggests a place by asking.
        Emma: I don't think so. What's there?
        Rachid: Waterfalls and a natural stone bridge.
        Emma: Is it a difficult walk?
        Rachid: {Have you done much} hiking?
        @ Have you done much …? | Check experience first.
        Emma: A bit, in Scotland.
        Rachid: Then you'll manage. Two hours to the bridge.
        Emma: {Have you walked it yourself?}
        Rachid: Dozens of times. The first time I went in sandals.
        Emma: {Not a good idea?}
        Rachid: I came back with one.
        Emma: What's the best time to set off?
        Rachid: Early. {By eleven} it's crowded.
        Emma: Is there anywhere to eat?
        Rachid: There's a man who makes tagine by the river.
        Emma: {You're making that up.}
        Rachid: {I've never been more serious.}
        @ never been more serious | I really mean it.`,
      after: `
        Recommend a place near you to a foreign visitor.
        Tell them what to wear, when to go and what to eat.`,
      reply: `
        “What haven't I seen?” | Have you been …
        “Is the walk difficult?” | It depends. Have you …
        “Have you done it yourself?” | Many times. …`,
    },
    {
      head: 'The club membership | عضوية نادي الرحلات',
      setting: 'مسؤول نادي المغامرة يستقبل عضوة جديدة. لغة رسمية.',
      lines: `
        Leader: {Have you had any experience of} mountain walking?
        @ Have you had any …? | A formal question.
        Salma: A little. I have climbed Jbel Tidiquin.
        Leader: When was that?
        Salma: Two summers ago, with a local guide.
        Leader: Have you ever camped above two thousand metres?
        Salma: {I have yet to do so.}
        @ I have yet to | I haven't done it so far.
        Leader: Any health problems we should know about?
        Salma: Nothing serious. I've had a knee injury.
        Leader: {Has it troubled you} since then?
        Salma: Only on very steep paths going down.
        Leader: Thank you for being honest.
        Salma: {Is there anything I should} buy before we go?
        Leader: Good boots. Have you worn them in?
        Salma: I haven't bought them yet.
        Leader: Then buy them this week and walk daily.
        Salma: {I shall.} And the next trip?
        Leader: Toubkal, in June.
        Salma: {I have long wished to} see it.
        @ I have long wished to | I've wanted to for years.`,
      after: `
        Interview a new member of a club you invent.
        Which questions need “have you ever” and which “when did you”?
        Make the conversation friendly instead of formal.`,
      reply: `
        “Have you camped before?” | I have yet …
        “When was your last climb?” | It was …
        “Do you have good boots?” | I haven't …`,
    },
  ],
  debate: {
    motion: 'You should know your country before going abroad. | زر بلدك قبل السفر إلى الخارج',
    a: {
      role: 'A · Home first', brief: 'You have crossed the country twice.', points: `
        It is cheaper and easier.
        Local people earn from it.
        It is odd not to know your own land.
        Find one more argument yourself.`, useful: `
        Have you ever been to …?
        What struck me was …
        You haven't seen anything until …`,
    },
    b: {
      role: 'B · Go anywhere', brief: 'You want to see the world while young.', points: `
        Other cultures open your mind.
        Languages are learnt abroad.
        Your country will still be there.
        Find one more argument yourself.`, useful: `
        I've learnt more from …
        Since then, I've …
        It depends what you're after.`,
    },
  },
  cards: `
    Describe a journey that changed you a little.
    What is the strangest food you have ever eaten?
    Have you ever done something you were afraid of?
    Which place at home would you show a foreigner?
    What's on your bucket list, and why?
    Is it better to travel alone or with others?`,
  roleplay: {
    situation: 'You are planning a trip and your friend has been there before. | صديقك سبق أن زار المكان الذي تقصده',
    a: 'You have never been. Ask about their experience, then about details: cost, transport, food and dangers.',
    b: 'You went last year. Share what you saw, what you didn’t manage to see and what you would do differently.',
    goal: 'Talk for four minutes. A repeats the three most useful pieces of advice.',
  },
  decide: { task: 'Choose one place for a two-day class trip. | اختاروا وجهة لرحلة القسم', items: 'the desert | a mountain village | the Atlantic coast | an old imperial city | a cedar forest | a waterfall valley' },
  react: `
    “I've never been outside my city.”
    “Have you ever seen snow?”
    “I've just come back from Japan!”
    “Camping? I'd never do that.”`,
  mission: {
    question: 'Talk about an experience you are glad you had.', points: `
      what you have done and how often
      when and where it happened
      the best or hardest moment
      why others should try it`,
  },
  check: `
    I asked “Have you ever …?”
    I followed with detail questions
    I used the right past form
    I described a place vividly
    I said what I haven't done yet`,
})
