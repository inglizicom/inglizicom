import { unit } from './build.ts'

export const UNIT_04 = unit({
  n: 4,
  head: "You won't believe what happened | لن تصدق ما حدث",
  promise: 'أن تحكي قصة تشد السامع، وتتفاعل مع قصص غيرك.',
  outcomes: `
    Start a story so people want to hear it | أن تبدأ القصة بما يشد السامع
    Tell events in order and set the scene | أن ترتب الأحداث وترسم المشهد
    React like a good listener | أن تتفاعل كمستمع جيد
    Finish with the point of the story | أن تختم بمغزى القصة`,
  stand: `
    I am good at telling stories.
    A little exaggeration makes a story better.
    Everything happens for a reason.
    I remember bad days more than good ones.
    I believe in luck.`,
  talkFirst: `
    When did something surprising last happen to you?
    Who is the best storyteller you know? Why?
    Do you tell the same story again and again? Which?`,
  voices: `
    Zineb, 24 | student · Meknes | {So there I was}, in my exam, and my phone started singing. {It turned out} my little brother had changed the alarm.
    Hassan, 49 | bus driver · Nador | {The strangest thing happened} last week. A man left a bag on my bus. {Inside there was} a wedding dress.
    Ghita, 33 | architect · Casablanca | {At first} I thought I'd lost my job. {Then} my manager smiled. It was a promotion!
    Anouar, 21 | delivery rider · Tangier | {You'll never guess} who I delivered a pizza to. {Honestly}, I nearly dropped it.`,
  voiceTasks: `
    Guess who Anouar delivered to. Finish the story.
    Ask Hassan three questions about the dress.
    Which story would you most like to hear? Why?`,
  survey: `
    Have you ever missed an important appointment?
    Have you ever found something valuable?
    Have you ever called the wrong person?
    Has a bad day ever ended well?`,
  words: [
    `What happened | ماذا حدث
      oversleep | يتأخر في النوم | I overslept by an hour.
      spill | يسكب | I spilt coffee on my shirt.
      slip | يتزحلق | He slipped on the wet floor.
      lock out | يغلق عليه الباب | I locked myself out.
      run out of | ينفد منه | We ran out of petrol.
      miss | يفوته | I missed the last tram.
      break down | يتعطل | The car broke down.`,
    `How you felt | ما شعرت به
      embarrassed | محرج | I was so embarrassed.
      relieved | مرتاح بعد قلق | We were relieved to see him.
      shocked | مصدوم | She looked really shocked.
      furious | غاضب جدا | My dad was furious.
      amazed | مندهش | I was amazed they came.
      panicked | أصيب بالهلع | I panicked and shouted.
      lucky | محظوظ | We were incredibly lucky.`,
    `Time in a story | الزمن في القصة
      suddenly | فجأة | Suddenly the lights went out.
      meanwhile | في تلك الأثناء | Meanwhile, she was waiting.
      at that moment | في تلك اللحظة | At that moment, he walked in.
      eventually | في آخر المطاف | Eventually we found it.
      just then | حينها بالضبط | Just then, the phone rang.
      in the end | في النهاية | In the end, nobody minded.
      the next thing | وبعدها مباشرة | The next thing, I was on the floor.`,
  ],
  collocations: `
    catch a bus | يلحق بالحافلة
    make a mistake | يرتكب خطأ
    have an accident | يتعرض لحادث
    lose your way | يضل الطريق
    have a lucky escape | ينجو بأعجوبة
    make a long story short | باختصار
    burst out laughing | ينفجر ضاحكا
    come to the rescue | يهب للنجدة
    go wrong | يسوء الأمر`,
  functions: `
    Announce a story | التمهيد للقصة | Guess what! | You won't believe this. | Something extraordinary happened.
    Set the scene | رسم المشهد | So I'm at the bank, right … | I was waiting at the bank when … | It all began one Monday morning.
    Move it on | الانتقال بالأحداث | And then … | After that, … | Shortly afterwards, …
    Add surprise | إضافة المفاجأة | Boom! | All of a sudden, … | To my great surprise, …
    React with surprise | التعجب | Shut up! | You're joking! | How extraordinary.
    React with sympathy | التعاطف | Ouch! | Oh no, that's awful. | How very unfortunate for you.
    Ask what next | السؤال عما بعد | And? | So what happened next? | And how did it end?
    Check a detail | التأكد من تفصيل | Wait, who? | Hang on, who was that? | Sorry, could you clarify who?
    Finish | الإنهاء | So that was that. | In the end, it was fine. | Fortunately, all ended well.
    Give the point | ذكر المغزى | Never again! | I learnt my lesson. | The experience taught me a lot.`,
  linkers: `
    While … | بينما | While I was cooking, it rang.
    By the time … | بحلول وقت | By the time I arrived, he'd left.
    As soon as … | بمجرد أن | As soon as I saw it, I knew.
    So … that … | لدرجة أن | I was so tired that I slept.
    Luckily, … | لحسن الحظ | Luckily, I had a spare key.
    It turned out … | تبين أن | It turned out he was right.`,
  mistakes: `
    When we came, it started already. | When we came, it had already started. | الحدث الأسبق له صيغة خاصة.
    I was walking when I was seeing him. | I was walking when I saw him. | الحدث المفاجئ بالماضي البسيط.
    I lost the bus. | I missed the bus. | هذا الفعل لضياع الأشياء لا لفوات المواعيد.
    He told that he was tired. | He said that he was tired. | الفعل الأول يحتاج إلى من يخاطب.`,
  talks: [
    {
      head: 'The worst morning | أسوأ صباح',
      setting: 'نادية تصل إلى العمل متأخرة وشعرها مبلل. زميلها يسألها.',
      lines: `
        Yassir: You look as if you've swum here.
        Nadia: {You won't believe the morning I've had.}
        @ You won't believe … | Makes the listener want more.
        Yassir: Try me. Sit down first.
        Nadia: First of all, my alarm didn't go off.
        Yassir: {Oh no.} What time did you wake up?
        Nadia: Eight! {So I jumped} into the shower.
        Yassir: And?
        @ And? | One word that says “go on”.
        Nadia: And the water stopped while my hair was full of soap.
        Yassir: {You're joking!}
        Nadia: I rinsed it with the water from the kettle.
        @ rinsed | Washed the soap away. | شطفت
        Yassir: {Please tell me it was cold.}
        Nadia: Lukewarm. Then I ran for the tram…
        Yassir: Let me guess. It had just left.
        @ had just left | Gone moments before you arrived.
        Nadia: Worse. I got on the wrong one.
        Yassir: Well, {look on the bright side.} Today's a holiday for the manager.
        @ look on the bright side | Find something good. | انظر إلى الجانب المشرق
        Nadia: Now you tell me!`,
      after: `
        Retell Nadia's morning from memory, using five time words.
        Tell your partner about your own worst morning.`,
      reply: `
        “I overslept this morning.” | Oh no! What …
        “The water stopped!” | You're …
        “I got on the wrong tram.” | So what …`,
    },
    {
      head: 'The wallet | المحفظة',
      setting: 'سعيد يحكي لأخته عن يوم بدأ سيئا وانتهى جيدا.',
      lines: `
        Said: Something strange happened on Friday.
        Houria: Good strange or bad strange?
        Said: {Both.} I was coming out of the mosque…
        @ I was coming … | Sets the background of the story.
        Houria: Yes?
        Said: …and I realised my wallet had gone.
        Houria: {Oh, how awful!} With your salary in it?
        Said: All of it. I looked everywhere. I nearly cried.
        Houria: {What did you do?}
        Said: Went home to tell Mum. {And guess what.}
        @ And guess what. | Warns that a twist is coming.
        Houria: She was angry?
        Said: There was an old man drinking tea with her.
        Houria: Don't tell me. {He had it?}
        @ Don't tell me … | I think I can guess. | لا تقل لي إن
        Said: He had it. He'd found my address on a bill.
        Houria: {What a lovely man!} Did you give him something?
        Said: He wouldn't take a dirham. Just a second glass of tea.
        Houria: {There are still good people.}
        Said: There are. I've stopped carrying bills, though. Now I carry two.`,
      after: `
        Tell the story as the old man. Start: “I was walking home when…”
        Have you ever found or lost something? Tell it in a minute.`,
      reply: `
        “I've lost my phone.” | Oh no! Where did you …
        “A stranger brought it back.” | What a …
        “Guess what happened next.” | Don't tell me …`,
    },
    {
      head: 'Send to all | أرسلت للجميع',
      setting: 'ليلى أرسلت رسالة صوتية إلى المجموعة الخطأ وتتصل بصديقتها.',
      lines: `
        Leila: I want to disappear. {Please talk to me.}
        Amal: What have you done?
        Leila: You know the family group? Seventy people?
        Amal: {Go on.}
        Leila: I sent a voice message meant for you.
        Amal: {Not the one about Aunt Zahra's cake?}
        Leila: The very one.
        @ The very one. | Exactly that one. | هي نفسها
        Amal: Leila! You said it could break a window.
        Leila: I know what I said! I was only joking.
        Amal: Had she heard it before you deleted it?
        @ Had she heard …? | Asks about the earlier moment.
        Leila: Two blue ticks.
        Amal: {Oh dear.} What happened next?
        Leila: She sent one message: “Thursday. Come and learn.”
        Amal: {That's actually rather sweet.}
        @ actually rather sweet | A surprising good side.
        Leila: She wants me to bake in front of everyone.
        Amal: {Serves you right.} I'm coming to watch.
        @ Serves you right. | You earned that. | تستحقين ذلك`,
      after: `
        Imagine Thursday. Tell the next part of the story.
        Share a mistake with a phone. Your partner reacts at each step.`,
      reply: `
        “I sent it to the wrong group.” | Not the one …
        “I want to disappear.” | What …
        “She wants me to cook.” | Serves …`,
    },
    {
      head: 'On the radio | على أمواج الراديو',
      setting: 'برنامج إذاعي يستضيف سائق شاحنة ليحكي ليلة لا تنسى.',
      lines: `
        Host: Our next guest has a story from a winter night. Welcome.
        Driver: Thank you. {It all began} near the Tizi n'Tichka pass.
        @ It all began … | A formal opening for a story.
        Host: Set the scene for us.
        Driver: It was snowing hard and I could hardly see the road.
        Host: Were you alone?
        Driver: Completely. {Suddenly} I saw a small light moving.
        Host: A car?
        Driver: A boy with a torch. His mother was about to have a baby.
        Host: {How extraordinary.} What did you do?
        Driver: I did the only thing possible. I turned the lorry round.
        Host: {So, to clarify,} you drove her down the mountain?
        @ to clarify | Check the key fact for listeners.
        Driver: For two hours. {By the time} we arrived, I was shaking.
        @ By the time | When we arrived, already
        Host: And the baby?
        Driver: A girl. {To my great surprise,} they gave her my mother's name.
        @ To my great surprise | I did not expect it at all.
        Host: Had you told them the name?
        Driver: On the way. I couldn't think of anything else to talk about.`,
      after: `
        Report the story as a short news item: five sentences.
        Interview your partner about a journey that went wrong.
        Find where the story changes from background to action.`,
      reply: `
        “It was snowing and I was alone.” | Were you …
        “I turned the lorry round.” | How …
        “They gave her my mother's name.” | What a …`,
    },
  ],
  debate: {
    motion: 'A good story does not need to be true. | القصة الجيدة لا تحتاج أن تكون حقيقية',
    a: {
      role: 'A · Agree', brief: 'You love to add a little colour.', points: `
        The aim is to enjoy the moment.
        Everyone knows people exaggerate.
        Films and tales are invented.
        Find one more argument yourself.`, useful: `
        As long as nobody is hurt, …
        Where's the harm in …?
        Come on, it's only a story.`,
    },
    b: {
      role: 'B · Disagree', brief: 'You want to know what really happened.', points: `
        Trust is lost easily.
        Real life is surprising enough.
        Rumours start this way.
        Find one more argument yourself.`, useful: `
        That's exactly how rumours start.
        I'd rather know the truth.
        Hang on, that's not the same.`,
    },
  },
  cards: `
    Tell us about a time you were really embarrassed.
    Describe the luckiest day of your life.
    A journey that did not go as planned.
    The first time you did something alone.
    A time a stranger helped you.
    A story your family tells again and again.`,
  roleplay: {
    situation: 'Your friend arrives two hours late with a very strange excuse. | صديقك يتأخر ساعتين ويحكي عذرا غريبا',
    a: 'You are the late one. Tell the whole story: where you were, what happened, in what order. Make it believable.',
    b: 'You have been waiting and you are not sure you believe it. Ask for details, react, and check anything that does not fit.',
    goal: 'Talk for four minutes. At the end, B says if the story is true or not, and why.',
  },
  decide: { task: 'Choose the story your group would most like to hear in full. | اختاروا القصة التي تودون سماعها', items: 'the wedding dress | the singing phone | the snow at night | the lost wallet | the wrong group | the famous customer' },
  react: `
    “I locked myself out in my pyjamas.”
    “I won a car!”
    “My laptop died the night before the deadline.”
    “I met my wife because of a wrong number.”`,
  mission: {
    question: 'Tell a true story that you still remember well.', points: `
      an opening that makes people listen
      the scene: when, where, who
      events in order, with one surprise
      how it ended and what you learnt`,
  },
  check: `
    I opened my story with interest
    I set the scene before the action
    I used time words to order events
    I reacted while others spoke
    I gave my story a clear ending`,
})
