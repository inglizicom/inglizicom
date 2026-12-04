import { unit } from './build.ts'

export const UNIT_07 = unit({
  n: 7,
  head: "I'd rather stay in | أفضل البقاء في البيت",
  promise: 'أن تقول ما تحب وما لا تحب بدقة، وتختار مع غيرك دون خصام.',
  outcomes: `
    Say how much you like or dislike something | أن تعبر عن درجة إعجابك أو نفورك
    Say what you prefer and why | أن تقول ما تفضله ولماذا
    Turn down an idea without upsetting anyone | أن ترفض فكرة دون إزعاج
    Describe a film, a series or a song | أن تصف فيلما أو مسلسلا أو أغنية`,
  stand: `
    A film at home is better than at the cinema.
    I would rather read the book than watch the film.
    Everyone should do some sport.
    You can judge people by their music.
    The best weekend is a weekend with no plans.`,
  talkFirst: `
    What did you watch last? Was it worth it?
    What food can't you stand? Since when?
    What would you do with a completely free Sunday?`,
  voices: `
    Malak, 24 | nurse · Fes | After a night shift {I'd much rather} sleep than go out. {I'm not a big fan of} noise anyway.
    Othmane, 33 | chef · Agadir | I cook all week, so {what I really love} is someone else's food. Even bad food. {Especially} fried.
    Siham, 47 | librarian · Rabat | {I can't stand} films with explosions. {Give me} a slow story and a pot of tea.
    Zakaria, 20 | student · Oujda | I'm {mad about} basketball. My friends {aren't keen on} it, so I play with strangers.`,
  voiceTasks: `
    Plan a Saturday that Malak and Zakaria would both enjoy.
    Which of the four would you spend a weekend with?
    Ask Siham three questions about her favourite story.`,
  survey: `
    Do you prefer mornings or evenings?
    Would you rather cook or order food?
    Are you keen on football?
    Do you like films with subtitles?`,
  words: [
    `Films and series | الأفلام والمسلسلات
      plot | الحبكة | The plot is easy to follow.
      character | شخصية | I love the main character.
      episode | حلقة | Just one more episode!
      ending | النهاية | The ending was disappointing.
      thriller | فيلم تشويق | It's a clever thriller.
      subtitles | الترجمة المكتوبة | I watch with English subtitles.
      moving | مؤثر | It was a very moving story.`,
    `Judging it | الحكم عليه
      gripping | يشد الأنفاس | The first part is gripping.
      dull | ممل | The middle is rather dull.
      predictable | متوقع | The ending is so predictable.
      overrated | مبالغ في تقديره | I think it's overrated.
      worth it | يستحق | It's long, but worth it.
      hilarious | مضحك جدا | The uncle is hilarious.
      far-fetched | بعيد عن الواقع | The story is a bit far-fetched.`,
    `Free time | وقت الفراغ
      stay in | يبقى في البيت | Let's stay in tonight.
      eat out | يأكل خارج البيت | We rarely eat out.
      take up | يبدأ هواية | I've taken up swimming.
      give up | يتخلى عن | He gave up the guitar.
      relax | يسترخي | I relax by gardening.
      work out | يتمرن | I work out twice a week.
      look forward to | ينتظر بشوق | I look forward to Fridays.`,
  ],
  collocations: `
    be keen on | مولع بـ
    have a taste for | يميل ذوقه إلى
    be in the mood for | له رغبة في
    a night in | سهرة في البيت
    a night out | سهرة في الخارج
    live music | موسيقى حية
    take it or leave it | لا يحبه ولا يكرهه
    grow on you | تحبه مع الوقت
    my cup of tea | على ذوقي`,
  functions: `
    Ask about taste | السؤال عن الذوق | Into jazz, then? | Do you like this kind of thing? | May I ask what sort of music you enjoy?
    Love it | الإعجاب الشديد | I'm mad about it! | I really love it. | I'm particularly fond of it.
    Like it a bit | الإعجاب المتوسط | It's not bad. | I quite like it. | I find it rather enjoyable.
    Not care | عدم الاكتراث | Whatever. | I don't mind either way. | I have no strong preference.
    Dislike | عدم الإعجاب | Not my thing. | I'm not very keen on it. | I'm afraid it doesn't appeal to me.
    Hate | النفور | I can't stand it! | I really don't like it. | I strongly dislike it.
    Ask a preference | السؤال عن التفضيل | Tea or coffee? | Which would you rather have? | Which would you prefer?
    State a preference | ذكر التفضيل | I'm up for pizza. | I'd rather walk than drive. | I would prefer to remain here.
    Turn it down | رفض الاقتراح | Nah, let's not. | I'd rather not, if that's OK. | I'd prefer not to, if you don't mind.
    Be flexible | ترك الخيار | You choose. | I'm easy. Up to you. | I'm happy with whatever suits you.`,
  linkers: `
    To be honest, … | بصراحة | To be honest, I fell asleep.
    Mainly because … | أساسا لأن | Mainly because it's too long.
    Not so much …, but … | ليس كذا بل | Not so much sad, but slow.
    As for … | أما بالنسبة لـ | As for sport, I just watch.
    Rather than … | بدلا من | Rather than drive, let's walk.
    All the same, … | ومع ذلك | All the same, I'd see it again.`,
  mistakes: `
    I'd rather to stay. | I'd rather stay. | بعد هذه العبارة يأتي الفعل مجردا.
    I prefer tea than coffee. | I prefer tea to coffee. | التفضيل هنا بحرف جر آخر.
    I like very much this film. | I like this film very much. | لا نفصل بين الفعل ومفعوله.
    I am boring at home. | I am bored at home. | الصيغة الأولى تعني أنك ممل.`,
  talks: [
    {
      head: 'What shall we watch? | ماذا نشاهد؟',
      setting: 'زوجان على الأريكة، ونصف ساعة مرت دون أن يختارا شيئا.',
      lines: `
        Nabil: Right. {What do you fancy?}
        @ What do you fancy? | What would you like? (friendly)
        Sanae: {I don't mind.} You choose.
        Nabil: A war film?
        Sanae: {Anything but that.}
        @ Anything but that. | All choices except that one.
        Nabil: You said you didn't mind.
        Sanae: I don't mind. I just don't want war.
        Nabil: A comedy, then. This one with the two chefs?
        Sanae: {I've heard it's overrated.}
        Nabil: The thriller about the bank?
        Sanae: {I'm not really in the mood for} anything tense.
        @ not in the mood for | Not now, though maybe later.
        Nabil: So what are you in the mood for?
        Sanae: {Something light.} Something I can sleep through.
        Nabil: The documentary about penguins.
        Sanae: Perfect. {I'm very keen on} penguins.
        Nabil: Since when?
        Sanae: Since about ten seconds ago.
        Nabil: {You'd rather sleep than choose,} wouldn't you?
        Sanae: Shh. It's starting.`,
      after: `
        Choose a film in pairs. Each says no to two ideas, kindly.
        Describe a film you love without saying its name.`,
      reply: `
        “What do you fancy tonight?” | I'm in the mood for …
        “How about a horror film?” | I'm not really …
        “It's the best series ever.” | To be honest, …`,
    },
    {
      head: 'Eating out or in? | نأكل هنا أم في الخارج؟',
      setting: 'شقيقتان تقرران أين تتغديان مع أمهما في عطلة نهاية الأسبوع.',
      lines: `
        Wiam: {Shall we take} Mum out for lunch on Sunday?
        Doha: {I'd rather} cook for her at home.
        @ I'd rather … | I would prefer to.
        Wiam: You? Cook?
        Doha: I've taken up cooking. Didn't I say?
        Wiam: You mentioned an egg.
        Doha: A very good egg.
        Wiam: {Wouldn't she prefer} to be somewhere nice?
        @ Wouldn't she …? | Suggest she would, gently.
        Doha: Home is nice. And restaurants are noisy.
        Wiam: The fish place by the harbour isn't.
        Doha: {I'm not a big fan of} fish.
        @ not a big fan of | A mild way to say no.
        Wiam: It isn't your birthday.
        Doha: {Good point.} She loves fish.
        Wiam: {So which is it to be?}
        Doha: How about this: lunch out, dessert at home.
        Wiam: Who makes the dessert?
        Doha: I do.
        Wiam: {In that case, I'd rather} buy it.
        @ In that case | Because of what you just said.`,
      after: `
        Plan a family lunch. Compare two places before deciding.
        Say three things you'd rather do than cook.`,
      reply: `
        “Let's eat out.” | I'd rather …
        “Don't you like fish?” | I'm not a big …
        “I'll make the dessert.” | In that case …`,
    },
    {
      head: 'A free weekend | عطلة بلا التزامات',
      setting: 'ثلاثة أصدقاء يحاولون الاتفاق على برنامج السبت.',
      lines: `
        Ayoub: Saturday. I vote for the waterfalls.
        Kenza: Three hours in a bus? {Not my idea of} fun.
        @ Not my idea of fun | I would not enjoy it at all.
        Mourad: {I'm easy.} I'll do whatever.
        Ayoub: What do you suggest, Kenza?
        Kenza: The new exhibition, then lunch.
        Ayoub: Looking at paintings? {I'd sooner} wash the car.
        @ I'd sooner … | Another way to say “I'd rather”.
        Kenza: You've never tried. {It might grow on you.}
        Mourad: I don't mind paintings.
        Ayoub: You don't mind anything.
        Mourad: {That's not true.} I mind getting up early.
        Kenza: {So} no bus at seven.
        Ayoub: What about the beach? Nobody hates the beach.
        Kenza: In January?
        Ayoub: We could walk. {Rather than} swim.
        Kenza: Walk, then fried fish, then the exhibition.
        Ayoub: You've hidden the paintings at the end.
        Mourad: {Sounds good to me.}
        @ Sounds good to me. | I agree with the plan.`,
      after: `
        Plan a Saturday in threes with one early bird and one sleeper.
        List the five ways of saying “I don't like that”.`,
      reply: `
        “Let's go to the waterfalls.” | Not my idea …
        “What would you like to do?” | I'm easy, but …
        “Paintings are boring.” | They might …`,
    },
    {
      head: 'The customer survey | استطلاع رأي الزبائن',
      setting: 'موظف قاعة رياضية يجري استطلاعا هاتفيا مع مشتركة. لغة رسمية.',
      lines: `
        Agent: May I ask you a few questions about our centre?
        Client: Certainly, if it's quick.
        Agent: Which activities {do you particularly enjoy?}
        @ particularly | More than the others. | بالخصوص
        Client: {I'm very fond of} the swimming pool.
        Agent: And the evening classes?
        Client: {They don't really appeal to me.}
        @ appeal to | Attract or interest someone.
        Agent: Could you say why?
        Client: Mainly because of the music. It's extremely loud.
        Agent: {Would you prefer} classes without music?
        Client: I'd prefer music I can talk over.
        Agent: Morning or evening sessions?
        Client: {I have no strong preference,} as long as there's parking.
        Agent: Would you rather pay monthly or yearly?
        Client: Monthly. {I'd rather not} commit for a year.
        @ I'd rather not | A polite, clear no.
        Agent: Is there anything you dislike about the pool?
        Client: {Not so much dislike, but} the water is cold.
        Agent: I'll make a note of that.
        Client: {I'd appreciate it.}`,
      after: `
        Make a five-question survey about a café and ask two people.
        Change the client's answers to the way you'd tell a friend.
        Report one person's likes and dislikes to the class.`,
      reply: `
        “Do you enjoy our classes?” | I'm very fond of …
        “Would you like to pay yearly?” | I'd rather not …
        “Morning or evening?” | I have no …`,
    },
  ],
  debate: {
    motion: 'Cinemas will disappear, and that is fine. | ستختفي قاعات السينما ولا بأس',
    a: {
      role: 'A · Fine by me', brief: 'You love your sofa.', points: `
        Home is cheaper and comfortable.
        You can pause when you like.
        Small towns have no cinema anyway.
        Find one more argument yourself.`, useful: `
        I'd much rather …
        Why go out when …?
        I'm not keen on crowds.`,
    },
    b: {
      role: 'B · A real loss', brief: 'You love the big screen.', points: `
        It is an event, not just a film.
        You concentrate better.
        Towns need places to meet.
        Find one more argument yourself.`, useful: `
        There's nothing like …
        What I love is …
        Rather than stay in, …`,
    },
  },
  cards: `
    Which film or series would you recommend to your parents?
    Would you rather live by the sea or in the mountains?
    What hobby have you given up? Would you take it up again?
    Is it a waste of time to watch a whole series in a night?
    What song takes you back to a particular year?
    Describe your perfect evening at home.`,
  roleplay: {
    situation: 'You have one week of holiday together and very different tastes. | أسبوع عطلة وذوقان مختلفان',
    a: 'You love mountains, walking and early starts. Say what you prefer, why, and what you really can’t stand.',
    b: 'You love the city, museums and slow mornings. Turn ideas down kindly and offer something in between.',
    goal: 'Talk for four minutes. Agree on three days that you both look forward to.',
  },
  decide: { task: 'Your class has one free afternoon. Choose together. | اختاروا نشاطا لأمسية القسم', items: 'a film in English | a football match | a visit to the old town | a cooking session | a games afternoon | a walk by the sea' },
  react: `
    “Let's watch the whole season tonight.”
    “I can't stand couscous.”
    “Sport is only for young people.”
    “You choose. I really don't mind.”`,
  mission: {
    question: 'Review a film, series or programme you know well.', points: `
      what kind it is and what it's about
      what you loved and what you didn't
      who would enjoy it and who wouldn't
      whether it is worth watching`,
  },
  check: `
    I said how much I liked something
    I gave a preference with a reason
    I said no to an idea politely
    I asked about someone else's taste
    I described a film or series`,
})
