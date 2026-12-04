import { unit } from './build.ts'

export const UNIT_06 = unit({
  n: 6,
  head: 'Hold on a second | لحظة من فضلك',
  promise: 'أن تدخل في أي نقاش بأدب، وتكسب وقتا لتفكر، ولا تترك أحدا يقطع فكرتك.',
  outcomes: `
    Interrupt politely at the right moment | أن تقاطع بأدب في الوقت المناسب
    Keep your turn when someone cuts in | أن تحتفظ بدورك حين يقاطعك غيرك
    Gain time to think without going silent | أن تكسب وقتا للتفكير دون صمت
    Bring quieter people into the talk | أن تشرك الصامتين في الحديث`,
  stand: `
    It is always rude to interrupt.
    The loudest person usually wins the argument.
    I need time to think before I speak.
    Meetings would be better with a speaking limit.
    In my family, everyone talks at once.`,
  talkFirst: `
    Who interrupts most in your family?
    What do you do when you can't find a word?
    Do you speak differently in a group? How?`,
  voices: `
    Samira, 36 | lawyer · Rabat | In my job, you {wait for} a breath. Then you say, {“May I come in here?”} Nobody can refuse that.
    Tarik, 25 | waiter · Essaouira | At home, if you don't jump in, you starve. {Sorry, but} that's how six brothers talk.
    Hanane, 42 | teacher · Khouribga | {Let me think…} I give my pupils five seconds of silence. {The thing is,} adults can't bear it.
    Reda, 30 | engineer · Kenitra | In English I need time. So I say {“That's a good question”} while my brain looks for the verb.`,
  voiceTasks: `
    Whose way of talking is nearest to yours?
    Advise Reda: give two more ways to gain time.
    Is Tarik's family rude, or just lively? Explain.`,
  survey: `
    Do you often interrupt people?
    Do you hate silence in a conversation?
    Do you speak up in meetings or classes?
    Do you think in Arabic before English?`,
  words: [
    `Taking turns | تبادل الأدوار
      interrupt | يقاطع | Sorry to interrupt you.
      cut in | يتدخل في الكلام | He cut in before I finished.
      go on | يتابع | Please, go on.
      let me finish | دعني أكمل | Let me finish, then you speak.
      speak up | يرفع صوته ويبدي رأيه | Speak up if you disagree.
      join in | يشارك | She never joins in.
      take turns | يتناوبون | Let's take turns.`,
    `In a discussion | في النقاش
      topic | موضوع | That's a different topic.
      point | نقطة | May I make a point?
      argument | حجة | I don't follow your argument.
      off the subject | خارج الموضوع | We're getting off the subject.
      mention | يذكر | You mentioned the price.
      get across | يوصل الفكرة | I can't get my idea across.
      miss the point | يفوته المقصود | You're missing the point.`,
    `How people talk | كيف يتحدث الناس
      loud | صاحب الصوت العالي | My uncle is very loud.
      heated | محتدم | It was a heated discussion.
      calm down | يهدأ | Calm down, both of you.
      raise your voice | يرفع صوته | There's no need to raise your voice.
      hesitate | يتردد | Don't hesitate to ask.
      mumble | يتمتم | Don't mumble, I can't hear.
      go quiet | يصمت فجأة | The room went quiet.`,
  ],
  collocations: `
    have your say | يقول كلمته
    change the subject | يغير الموضوع
    lose the thread | يفقد تسلسل الفكرة
    stick to the point | يلتزم بالموضوع
    take a breath | يلتقط أنفاسه
    hold the floor | يستأثر بالكلام
    a fair question | سؤال وجيه
    get a word in | يجد فرصة للكلام
    talk over others | يتكلم فوق كلام غيره`,
  functions: `
    Interrupt | المقاطعة | Hang on a sec! | Sorry to interrupt, but … | If I may interrupt for a moment, …
    Add a point | إضافة نقطة | And another thing! | Can I add something? | I would like to add a point.
    Keep your turn | الاحتفاظ بالدور | Wait, wait. | Just let me finish. | If you'll allow me to finish, …
    Give up your turn | إعطاء الدور | You go. | Sorry, go ahead. | Please, after you.
    Gain time | كسب الوقت | Erm, let's see … | That's a good question … | Let me consider that for a moment.
    Find a word | البحث عن كلمة | What's it called … | How can I put this? | I'm looking for the right expression.
    Go back | العودة للموضوع | Anyway, … | As I was saying, … | To return to my earlier point, …
    Change subject | تغيير الموضوع | Oh, by the way … | Can we move on? | Perhaps we should turn to another matter.
    Invite others | إشراك الغير | Come on, you! | What do you think, Ali? | We haven't heard your view yet.
    Check meaning | التأكد من المعنى | Meaning what? | Do you mean that …? | Could you clarify what you mean?`,
  linkers: `
    Well, … | حسنا | Well, it isn't that simple.
    You see, … | المسألة أن | You see, I was there.
    I mean, … | أقصد | I mean, who would pay that?
    Let's see … | لنر | Let's see… about fifty.
    Having said that, … | ومع ذلك | Having said that, he's right.
    Where was I? | أين وصلت؟ | Where was I? Oh yes, the rent.`,
  mistakes: `
    Let me to finish. | Let me finish. | بعد هذا الفعل لا نضيف أداة المصدر.
    Can I say you something? | Can I tell you something? | الفعل الأول لا يتعدى إلى الشخص.
    Explain me this word. | Explain this word to me. | الشخص يأتي بعد حرف الجر.
    What means “mumble”? | What does “mumble” mean? | السؤال يحتاج فعلا مساعدا.`,
  talks: [
    {
      head: 'Where shall we spend Eid? | أين نقضي العيد؟',
      setting: 'عائلة تتناقش حول مكان قضاء العيد، والكل يتكلم معا.',
      lines: `
        Mother: So, for Eid, we're going to your uncle's…
        Yasmine: Mum, {sorry to interrupt,} but we went last year.
        @ Sorry to interrupt, but | Warn them, then speak.
        Mother: {Let me finish.} We're going for one day only.
        Yasmine: Oh. One day is fine.
        Father: {And another thing.} The car needs new tyres.
        Mother: What have tyres got to do with it?
        Father: Everything. It's four hundred kilometres.
        Yasmine: {Can I just say something?}
        @ Can I just …? | “Just” makes it smaller and softer.
        Father: You've been saying things all evening.
        Yasmine: We could take the train.
        Mother: With the sheep?
        Father: {Hold on.} Who said we're taking a sheep?
        @ Hold on. | Stop: something surprised me.
        Mother: Your brother. {As I was saying,} he's expecting it.
        @ As I was saying | Return to your own point.
        Father: Nobody tells me anything.
        Mother: {I told you in May.} You said “mm”.
        Yasmine: Dad, {what do you think?}
        Father: Mm.`,
      after: `
        Act it out with real speed. Interrupt, but stay polite.
        Add a fourth person who keeps trying to join in.`,
      reply: `
        “We're going on Friday, and …” | Sorry to interrupt, but …
        “You never let me speak!” | Go ahead, …
        “We could walk there.” | Hang on …`,
    },
    {
      head: 'The Monday meeting | اجتماع الاثنين',
      setting: 'اجتماع فريق صغير. موظف يحتكر الكلام والمديرة تعيد التوازن.',
      lines: `
        Karim: …and that is why the website should be green.
        Manager: Thank you, Karim. {Could I come in here?}
        @ Could I come in here? | A professional way to cut in.
        Karim: Just one more thing about green…
        Manager: Briefly, then.
        Karim: Studies show people trust green.
        Nada: {If I may,} which studies?
        @ If I may | Very polite: with your permission.
        Karim: That's a good question. {Let me think.}
        Nada: Take your time.
        Karim: I read it… somewhere reliable.
        Manager: All right. {We haven't heard from} Anas.
        @ We haven't heard from | Invite a quiet person.
        Anas: Well, {how can I put this?} Our logo is red.
        Karim: We can change the logo.
        Anas: {Sorry, can I finish?} The logo is on two thousand boxes.
        Manager: Ah. {That changes things.}
        Karim: {Where was I?}
        @ Where was I? | I lost my place after the break.
        Nada: You were about to agree to red.
        Karim: Was I? {Let me sleep on it.}
        @ sleep on it | Decide tomorrow. | أفكر وأرد لاحقا`,
      after: `
        Hold a meeting about a new office rule. One person chairs it.
        Give Karim a polite way to defend his idea once more.`,
      reply: `
        “Everyone agrees with me.” | If I may, …
        “Which studies?” | That's a good question …
        “Anas, anything to add?” | Well, how can I put this …`,
    },
    {
      head: 'The football argument | جدال كرة القدم',
      setting: 'أصدقاء في المقهى يختلفون حول المدرب، والنبرة ترتفع.',
      lines: `
        Hicham: He should be sacked. Today. Before lunch.
        Driss: {Hang on.} He took us to the final.
        Hicham: And then he lost it, because…
        Driss: Because the referee was blind!
        Hicham: {Let me finish my sentence.}
        @ Let me finish | Firm, but not rude with friends.
        Driss: Fine. Finish your sentence.
        Hicham: Because he changed the goalkeeper.
        Driss: The goalkeeper was injured!
        Waiter: Gentlemen. {Not so loud, please.}
        Hicham: Sorry. {Where was I?}
        Driss: You were being wrong about the goalkeeper.
        Hicham: {The point is,} he never listens to anyone.
        @ The point is | This is what really matters.
        Driss: You never listen to anyone.
        Hicham: {That's beside the point.}
        @ beside the point | Not connected to our topic.
        Waiter: {If I can say something…} the coach drinks coffee here.
        Driss: He what?
        Waiter: Table four. Behind you.
        Hicham: {Let's change the subject.}`,
      after: `
        Argue about something harmless. A third person calms you down.
        Mark every way of keeping your turn. Use two of your own.`,
      reply: `
        “He's the worst coach ever.” | Hang on, …
        “Let me finish!” | Sorry, …
        “Anyway, you know nothing.” | That's beside …`,
    },
    {
      head: 'The panel question | سؤال في الندوة',
      setting: 'ندوة عامة حول النقل في المدينة. متدخلة من الجمهور تقاطع بأدب.',
      lines: `
        Chair: Mr Sefrioui has five minutes on public transport.
        Speaker: Thank you. Our buses are, on the whole, a success.
        Woman: {Forgive me for interrupting,} but may I ask something?
        @ Forgive me for … | Very formal apology first.
        Chair: Questions come at the end, madam.
        Woman: {I do apologise. It's just that} I have to leave early.
        @ It's just that | Introduce your reason softly.
        Chair: Very briefly, then.
        Woman: When you say “success”, what do you mean exactly?
        Speaker: {That's a very fair question.}
        Woman: I waited fifty minutes this morning.
        Speaker: {Let me put it this way.} We have more buses now.
        @ put it this way | Say it again differently.
        Woman: With respect, that isn't what I asked.
        Speaker: No. {Allow me a moment.}
        Chair: Take the time you need.
        Speaker: The new buses are good. The timetable is not.
        Woman: Thank you. {That's all I wanted to hear.}
        Speaker: {If I might return to} my five minutes…
        Chair: You have forty seconds.`,
      after: `
        Give a one-minute talk. The class interrupts once, politely.
        Compare these phrases with the ones in the café.
        You are the speaker. Gain ten seconds before a hard answer.`,
      reply: `
        “Questions at the end, please.” | I do apologise …
        “What do you mean by success?” | Let me put it …
        “That isn't what I asked.” | No, …`,
    },
  ],
  debate: {
    motion: 'Interrupting should never be allowed in class. | لا يجوز المقاطعة في القسم أبدا',
    a: {
      role: 'A · Never', brief: 'You are a teacher who values order.', points: `
        Shy students lose their courage.
        Ideas get lost half-way.
        Listening is a skill to learn.
        Find one more argument yourself.`, useful: `
        If you'll allow me to finish, …
        The point is that …
        That's beside the point.`,
    },
    b: {
      role: 'B · Sometimes', brief: 'You think real talk is lively.', points: `
        A quick question helps understanding.
        Long speeches bore everyone.
        Real conversations overlap.
        Find one more argument yourself.`, useful: `
        Sorry to interrupt, but …
        Can I just add something?
        Hang on, is that always true?`,
    },
  },
  cards: `
    Should phones be silent during family meals? Defend your answer.
    Who should choose what the family watches?
    Is it better to be a good speaker or a good listener?
    How do you stop a heated argument?
    What topic should never be discussed at a wedding?
    Do men and women interrupt differently?`,
  roleplay: {
    situation: 'Two neighbours disagree about parking in the street. | جاران يختلفان حول ركن السيارة',
    a: 'You have parked there for ten years. Keep your turn, explain your history and do not let your neighbour change the subject.',
    b: 'You moved in last month and have a baby. Interrupt politely, gain time when asked hard questions and suggest solutions.',
    goal: 'Talk for four minutes without shouting. End with a rule for the street.',
  },
  decide: { task: 'Agree on one rule for good discussions in your class. | اتفقوا على قاعدة للنقاش في القسم', items: 'raise your hand | one minute each | no phones | summarise before replying | a chairperson | silent thinking time' },
  react: `
    “You're always interrupting me.”
    “Nobody under thirty can concentrate.”
    “So what exactly is your point?”
    “Can we talk about something else?”`,
  mission: {
    question: 'Answer a hard question without stopping: what would you change in your town?', points: `
      buy time with a natural phrase
      give one change and one reason
      repair one sentence with “I mean …”
      return to your point and finish it`,
  },
  check: `
    I interrupted without being rude
    I kept my turn when someone cut in
    I gained time without silence
    I invited someone else to speak
    I asked what someone meant`,
})
