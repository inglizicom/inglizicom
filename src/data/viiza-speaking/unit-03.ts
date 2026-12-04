import { unit } from './build.ts'

export const UNIT_03 = unit({
  n: 3,
  head: 'When I was little | عندما كنت صغيرا',
  promise: 'أن تتحدث عن عاداتك القديمة، وتقارن بين الأمس واليوم.',
  outcomes: `
    Talk about habits you had in the past | أن تتحدث عن عاداتك في الماضي
    Say what has changed and what hasn't | أن تقول ما تغير وما بقي
    Share memories and ask about other people's | أن تحكي ذكرياتك وتسأل عن ذكرياتهم
    Say what you are used to now | أن تقول ما اعتدت عليه اليوم`,
  stand: `
    Childhood was happier twenty years ago.
    School taught me the most useful things I know.
    My town is better now than when I was a child.
    Children today are too protected.
    I would like to be ten again.`,
  talkFirst: `
    What is your earliest memory?
    What smell takes you back to your childhood?
    Which game did you play most? Who with?`,
  voices: `
    Khadija, 52 | seamstress · Salé | We {used to} sleep on the roof in August. My mother {would} tell stories until the youngest fell asleep.
    Ismail, 29 | developer · Agadir | I {used to} hate fish. {Now} I can't live without it. I {no longer} understand that child.
    Lamia, 38 | doctor · Oujda | I {would} walk to school with six cousins. {Nowadays} my son goes by car, and he's alone with a screen.
    Brahim, 67 | farmer · Azilal | We had no electricity until I was twenty. {I'm still not used to} people phoning me in the field.`,
  voiceTasks: `
    Which memory is closest to yours? Tell it.
    Ask Brahim three questions about life without electricity.
    Do you agree with Lamia? Compare two childhoods.`,
  survey: `
    Did you use to walk to school?
    Did you use to be afraid of the dark?
    Do you still see your childhood friends?
    Has your neighbourhood changed a lot?`,
  words: [
    `Childhood | الطفولة
      childhood | الطفولة | I had a noisy childhood.
      grow up | يكبر وينشأ | I grew up with five cousins.
      bring up | يربي | My grandmother brought me up.
      naughty | مشاغب | I was a naughty little boy.
      be allowed to | يسمح له | I was allowed to play late.
      get told off | يوبخ | I got told off every day.
      pocket money | مصروف الجيب | My pocket money was one dirham.`,
    `Memories | الذكريات
      remind me of | يذكرني بـ | Mint reminds me of summer.
      remember doing | يتذكر أنه فعل | I remember hiding there.
      vividly | بوضوح | I remember that day vividly.
      look back on | يستعيد ذكرى | I look back on it fondly.
      miss | يشتاق إلى | I miss my grandfather's shop.
      old-fashioned | قديم الطراز | We had an old-fashioned oven.
      back then | آنذاك | Back then, bread was cheap.`,
    `A changing place | مكان يتغير
      neighbourhood | الحي | It was a quiet neighbourhood.
      knock down | يهدم | They knocked down the cinema.
      build up | يمتلئ بالبناء | The area has really built up.
      field | حقل | There used to be fields here.
      crowded | مزدحم | The market is crowded now.
      modern | عصري | The new station is very modern.
      disappear | يختفي | The old shops have disappeared.`,
  ],
  collocations: `
    happy memories | ذكريات سعيدة
    take someone back | يعيده بالذاكرة
    play outside | يلعب في الخارج
    do your homework | ينجز واجباته
    tell stories | يحكي القصص
    have a nap | يأخذ قيلولة
    get used to | يتعود على
    over the years | مع مرور السنين
    in those days | في تلك الأيام`,
  functions: `
    Ask about the past | السؤال عن الماضي | Were you a naughty kid? | What were you like as a child? | What was your childhood like?
    Past habits | عادات الماضي | I used to hide a lot. | We would play until dark. | It was our custom to visit.
    Say it stopped | انقطاع العادة | Not any more. | I don't do that any more. | I no longer have that habit.
    Say it continues | استمرار العادة | Still do! | I still do it sometimes. | The habit has stayed with me.
    Say what's usual now | المعتاد اليوم | I'm used to it. | I've got used to waking early. | I have become accustomed to it.
    Share a memory | مشاركة ذكرى | Oh, I remember! | I'll never forget the day … | One memory stands out for me.
    Ask for a memory | طلب ذكرى | Remember when …? | Do you remember your first …? | What do you recall about it?
    Not remember | عدم التذكر | No idea. | I can't really remember. | I'm afraid I don't recall.
    Compare times | مقارنة الزمنين | It's not the same now. | It's much busier than before. | Things have changed considerably.
    Feel nostalgic | الحنين | Those were the days! | I really miss that time. | I look back on it with affection.`,
  linkers: `
    Back then, … | آنذاك | Back then, we had one phone.
    These days, … | في أيامنا | These days, everyone has two.
    Whenever … | كلما | Whenever it rained, we stayed in.
    By the time … | بحلول الوقت | By the time I was ten, I could cook.
    Ever since … | ومنذ ذلك | Ever since then, I've hated eggs.
    Mind you, … | ومع ذلك | Mind you, it wasn't all fun.`,
  mistakes: `
    I use to play outside. | I used to play outside. | العادة المنقطعة تأتي بصيغة الماضي.
    I didn't used to like it. | I didn't use to like it. | بعد أداة النفي يعود الفعل إلى أصله.
    I'm used to wake up early. | I'm used to waking up early. | بعد هذه العبارة نضيف للفعل لاحقته.
    It reminds me my school. | It reminds me of my school. | لا بد من حرف الجر.`,
  talks: [
    {
      head: 'The photo in the drawer | الصورة في الدرج',
      setting: 'حفيدة تجد صورة قديمة وتسأل جدها عن طفولته.',
      lines: `
        Lina: Grandad, is this you? With the goat?
        Grandad: That's me. {And that was no ordinary goat.}
        Lina: {What do you mean?}
        Grandad: She {used to} follow me to school.
        @ used to | A past habit that has stopped. | كان من عادته
        Lina: Did the teacher let her in?
        Grandad: Once. She ate the register.
        Lina: You're making that up!
        Grandad: {I promise you.} We got told off for a week.
        @ got told off | Were scolded. | وبخنا
        Lina: How far was the school?
        Grandad: Five kilometres. We {would} walk there twice a day.
        @ would walk | Repeated actions in the past.
        Lina: Twice! {Weren't you exhausted?}
        Grandad: We didn't know we were. It was normal.
        Lina: I get tired walking to the car.
        Grandad: {So I've noticed.}
        Lina: Do you miss it?
        Grandad: {Not the walking.} I miss my mother's bread when we got home.
        @ Not the walking. | Correct what someone assumes.`,
      after: `
        Interview your partner about their childhood. Use “used to”.
        Retell the goat story in your own words, adding one detail.`,
      reply: `
        “I used to walk five kilometres.” | Weren't you …
        “Children today are lazy.” | Mind you, …
        “Do you miss school?” | Not the …`,
    },
    {
      head: 'School days | أيام المدرسة',
      setting: 'صديقان قديمان يتذكران أستاذا لا ينسى.',
      lines: `
        Mehdi: {Do you remember} Mr Chraibi?
        @ Do you remember …? | The key that opens old stories.
        Soufiane: Chemistry. {How could I forget?}
        Mehdi: He used to throw chalk.
        Soufiane: He never missed. He should have played football.
        Mehdi: I was terrified of him.
        Soufiane: Really? {I used to quite like him.}
        Mehdi: You liked everyone who gave you good marks.
        Soufiane: {That's not true.} Well, it's a bit true.
        Mehdi: What was it he always said?
        Soufiane: “Think before you breathe.”
        Mehdi: {That's it!} I still hear it.
        Soufiane: {I'll never forget} the day he laughed.
        @ I'll never forget | Introduces a strong memory.
        Mehdi: The day the experiment turned his beard green?
        Soufiane: {That's the one.}
        @ That's the one. | Yes, you've found it. | هي بعينها
        Mehdi: I wonder what he's doing now.
        Soufiane: My cousin says he {keeps bees.}
        Mehdi: Poor bees. They'd better think before they breathe.`,
      after: `
        Describe a teacher you will never forget.
        In pairs, remember the same event differently. Disagree politely.`,
      reply: `
        “Do you remember our first teacher?” | How could I …
        “I hated school.” | Really? I used to …
        “What did she always say?” | I can't quite …`,
    },
    {
      head: 'This used to be a field | كان هنا حقل',
      setting: 'أب يرجع مع ابنته إلى الحي الذي نشأ فيه.',
      lines: `
        Dad: Stop here. This is it. {This used to be} a field.
        @ This used to be … | A past state, now changed.
        Sara: It's a car park, Dad.
        Dad: {I can see that.} We played football right here.
        Sara: What was over there?
        Dad: A cinema. One film a week, the same one for a month.
        Sara: And you {didn't get bored?}
        Dad: We knew every word. We'd shout them at the screen.
        Sara: {Is anything still the same?}
        Dad: That fig tree. And the barber, look!
        Sara: He must be ninety.
        Dad: {He looked ninety} when I was six.
        Sara: Do you prefer it now or then?
        Dad: {It's hard to say.} We have running water now.
        @ It's hard to say. | Buy time before a mixed answer.
        Sara: But?
        Dad: But I knew {every single} family. Now I know a barber.
        @ every single | Stronger than “every”. | كل واحدة دون استثناء
        Sara: Then go and get a haircut. {Ask him for the news.}`,
      after: `
        Draw your street as it was and as it is. Explain the changes.
        Add six lines: the barber remembers the father as a child.`,
      reply: `
        “Nothing has changed here.” | Are you sure? There used to …
        “Life was better then.” | It's hard to say. …
        “Where did you use to play?” | We would …`,
    },
    {
      head: 'Getting used to it | التعود على الجديد',
      setting: 'صحفية تسأل امرأة انتقلت من القرية إلى المدينة منذ سنة.',
      lines: `
        Reporter: How did your life use to be, before the move?
        Fatima: Quiet. I {used to} get up with the animals.
        Reporter: And now?
        Fatima: Now I get up with the rubbish lorry.
        Reporter: Was it difficult at first?
        Fatima: Very. I {wasn't used to} the noise.
        @ wasn't used to | It was strange and new to me.
        Reporter: Have you got used to it?
        Fatima: {More or less.} I still can't sleep with the lights.
        @ More or less. | Partly yes. | إلى حد ما
        Reporter: What do you miss most?
        Fatima: {Without a doubt,} my neighbours. We shared everything.
        @ Without a doubt | A very sure answer.
        Reporter: Is there anything you don't miss?
        Fatima: Carrying water. {I certainly don't miss that.}
        Reporter: Would you go back?
        Fatima: {Ask me in a year.} My daughter is happy at school.
        @ Ask me in a year. | I haven't decided yet.
        Reporter: So that's what matters most?
        Fatima: At the moment, yes. Her future isn't in the village.`,
      after: `
        What would be hardest for you in a village or a big city?
        Report Fatima's story in five sentences.
        Interview someone who has moved, moved school or changed job.`,
      reply: `
        “Are you used to getting up early?” | More or less. …
        “What do you miss most?” | Without a doubt, …
        “Would you go back?” | Ask me …`,
    },
  ],
  debate: {
    motion: 'Children were happier before screens. | كان الأطفال أسعد قبل الشاشات',
    a: {
      role: 'A · Yes, they were', brief: 'You remember playing in the street.', points: `
        They used to move all day.
        Friends were real and nearby.
        Boredom made them creative.
        Find one more argument yourself.`, useful: `
        Back then, we would …
        You can't deny that …
        Nowadays, on the other hand, …`,
    },
    b: {
      role: 'B · No, they weren’t', brief: 'You think we forget the bad parts.', points: `
        Many children had no books.
        Illness was harder to treat.
        Screens can teach and connect.
        Find one more argument yourself.`, useful: `
        We only remember the good bits.
        Mind you, …
        I'm not so sure about that.`,
    },
  },
  cards: `
    What did you use to be afraid of? Are you still?
    Describe a house or room you remember vividly.
    What food takes you straight back to childhood?
    Which habit from the past would you like to have again?
    How were your parents' school days different from yours?
    What is something young children will never know?`,
  roleplay: {
    situation: 'The council wants to knock down an old market to build a mall. | البلدية تريد هدم سوق قديم لبناء مركز تجاري',
    a: 'You grew up near the market. Share your memories, say what people used to do there and why it still matters.',
    b: 'You are a young trader. You are used to modern shops. Explain what has changed and what the town needs today.',
    goal: 'Talk for four minutes. Find one idea that saves something and changes something.',
  },
  decide: { task: 'Choose one thing from the past to bring back to your town. | اختاروا شيئا من الماضي لإعادته', items: 'a public cinema | the weekly storyteller | streets without cars | a shared oven | children playing out | letters by post' },
  react: `
    “We never used to lock our doors.”
    “I can't remember anything before I was six.”
    “Your generation has it easy.”
    “They've knocked down your old school.”`,
  mission: {
    question: 'Tell the story of a place you knew as a child.', points: `
      what it used to look like
      what you would do there
      one memory you will never forget
      what it is like today and how you feel`,
  },
  check: `
    I talked about a past habit
    I said what has changed
    I told one memory clearly
    I asked about someone's childhood
    I said what I am used to now`,
})
