import { unit } from './build.ts'

export const UNIT_01 = unit({
  n: 1,
  head: 'Nice to meet you, again | تشرفنا من جديد',
  promise: 'أن تبدأ حديثا مع أي شخص، وتبقيه حيا، وتنهيه بلطف.',
  outcomes: `
    Start a conversation with someone you don't know | أن تبدأ حديثا مع من لا تعرفه
    Introduce yourself and introduce other people | أن تعرف بنفسك وبغيرك
    Show real interest and keep the talk going | أن تظهر اهتمامك وتبقي الحديث حيا
    End a conversation without sounding rude | أن تنهي الحديث دون أن تبدو فظا`,
  stand: `
    I find it easy to talk to people I don't know.
    Small talk is a waste of time.
    The first five minutes decide what we think of someone.
    Old friends are better than new ones.
    It's fine to ask people what they do for a living.`,
  talkFirst: `
    Where did you last meet someone new? How did it start?
    What do you say when you have forgotten someone's name?
    Which questions do you hate being asked? Why?`,
  voices: `
    Hajar, 27 | pharmacist · Kenitra | {To tell you the truth}, I hate small talk. But {the funny thing is}, my best friend started as a chat about the weather in a queue.
    Rachid, 45 | taxi driver · Marrakesh | I meet forty people a day. {I usually start with} football. If they don't answer, {that's fine}, I turn the radio up.
    Sofia, 23 | intern · Casablanca | At work I never know what to say. {So I ask questions}. People love talking about themselves, and I just {keep nodding}.
    Mr Bennani, 61 | retired teacher · Fes | {In my day}, you greeted every neighbour. Now people live on the same floor and {don't even know each other's names}.`,
  voiceTasks: `
    Who is most like you? Explain in three sentences.
    Give Sofia two pieces of advice for her first week at work.
    Is Mr Bennani right? Answer with an example from your street.`,
  survey: `
    Do you know all your neighbours' names?
    Do you enjoy meeting new people?
    Have you kept a friend from primary school?
    Do you talk to strangers on journeys?`,
  words: [
    `People you know | من تعرفهم
      neighbour | جار | Our new neighbour is from Agadir.
      colleague | زميل في العمل | She's a colleague of mine.
      acquaintance | معرفة سطحية | He's just an acquaintance.
      classmate | زميل الدراسة | We were classmates for six years.
      in-laws | أهل الزوج أو الزوجة | My in-laws live next door.
      stranger | غريب | I never mind talking to strangers.
      flatmate | شريك السكن | My flatmate cooks very well.`,
    `About you | عنك
      background | الأصل والتكوين | Tell me about your background.
      grow up | ينشأ | I grew up in a small town.
      move to | ينتقل إلى | We moved to Rabat last year.
      work in | يشتغل في مجال | I work in marketing.
      be into | مولع بـ | I'm really into running.
      in my free time | في وقت فراغي | In my free time I bake.
      originally | في الأصل | I'm originally from Oujda.`,
    `Staying in touch | البقاء على تواصل
      bump into | يلتقي صدفة | I bumped into Ali yesterday.
      catch up | يتبادل الأخبار | Let's catch up over coffee.
      lose touch | ينقطع التواصل | We lost touch after school.
      recognise | يتعرف على | I didn't recognise you!
      ring a bell | يبدو مألوفا | That name rings a bell.
      get on well | ينسجم مع | We get on really well.
      look familiar | يبدو وجهه مألوفا | You look familiar.`,
  ],
  collocations: `
    make friends | يكون صداقات
    break the ice | يكسر الجمود
    make small talk | يدردش
    keep in touch | يبقى على تواصل
    exchange numbers | يتبادل الأرقام
    first impression | الانطباع الأول
    have in common | يشترك في
    pay a visit | يزور
    say hello to | يسلم على`,
  functions: `
    Start a chat | بدء الحديث | Busy today, huh? | Hi, I don't think we've met. | Excuse me, may I join you?
    Introduce yourself | التعريف بنفسك | I'm Sam, by the way. | My name's Sam. I live upstairs. | Allow me to introduce myself.
    Introduce someone | التعريف بغيرك | This is Lina. | Have you met my friend Lina? | I'd like you to meet my colleague.
    Reply to it | الرد على التعريف | Hiya! | Nice to meet you. | It's a pleasure to meet you.
    Meet again | لقاء من جديد | Long time no see! | It's great to see you again. | How nice to see you again.
    Show interest | إظهار الاهتمام | No way! | Really? How was that? | That sounds very interesting.
    Ask for more | طلب المزيد | And then? | What about you? | May I ask what brought you here?
    Ask to repeat | طلب الإعادة | Sorry, what? | Sorry, I didn't catch that. | Could you say that again, please?
    Close the talk | إنهاء الحديث | Gotta run! | Anyway, I'd better go. | It's been lovely talking to you.
    Keep contact | الإبقاء على الصلة | Text me! | Let's stay in touch. | I hope we'll meet again.`,
  linkers: `
    By the way, … | بالمناسبة | By the way, I'm Karim.
    Speaking of …, | على ذكر | Speaking of food, are you hungry?
    Actually, … | في الحقيقة | Actually, we've met before.
    As it happens, … | من باب الصدفة | As it happens, I know him.
    Anyway, … | على كل حال | Anyway, I must be going.
    That reminds me … | هذا يذكرني | That reminds me of my uncle.`,
  mistakes: `
    How do you call? | What's your name? | السؤال عن الاسم لا يكون بهذه الطريقة.
    I have 27 years. | I'm 27. | العمر يقال بفعل الكون.
    I live here since May. | I've lived here since May. | الفعل مستمر إلى الآن.
    Nice to know you. | Nice to meet you. | هذه هي العبارة عند أول لقاء.`,
  talks: [
    {
      head: 'The new neighbour | الجار الجديد',
      setting: 'سامي انتقل إلى العمارة هذا الأسبوع. يلتقي جارته أمينة عند الباب.',
      lines: `
        Amina: Hello! You must be our new neighbour.
        @ You must be … | A friendly guess, not an order. | لا بد أنك
        Sami: That's me. I'm Sami. We moved in on Sunday.
        Amina: I'm Amina, from the second floor. {Welcome to the building.}
        Sami: Thank you. {It's nice to meet you.}
        Amina: So, {where were you living before?}
        @ before | Ask about the past to open a story.
        Sami: In Tangier. I got a job at the port here.
        Amina: Oh, really? {What do you do there?}
        Sami: I'm an electrician. I look after the cranes.
        Amina: {That sounds interesting.} Is it dangerous?
        @ That sounds … | React before the next question.
        Sami: Only when my boss is in a bad mood.
        Amina: Well, if you need anything, {just knock.}
        Sami: Actually, is there a good bakery nearby?
        @ Actually, … | Change the subject politely.
        Amina: Round the corner. Go early, the bread disappears.
        Sami: Good to know. {I'd better get back to my boxes.}
        @ I'd better … | A soft way to leave. | من الأفضل أن
        Amina: Of course. {See you around!}`,
      after: `
        Act it out, then be the neighbour of a real person in your class.
        Add four lines: Amina invites Sami and his family for tea.`,
      reply: `
        “I've just moved here.” | Welcome! Where …
        “I'm a nurse at the hospital.” | That sounds …
        “Anyway, I must go.” | Of course, …`,
    },
    {
      head: 'At a wedding table | على مائدة العرس',
      setting: 'ضيفان لا يعرف أحدهما الآخر يجلسان إلى المائدة نفسها في عرس.',
      lines: `
        Omar: Excuse me, {is this seat free?}
        Salwa: Yes, please, sit down. I'm Salwa.
        Omar: Omar. So, {how do you know the bride?}
        @ How do you know …? | The classic question at any party.
        Salwa: We were at university together. And you?
        Omar: I'm the groom's cousin, from his mother's side.
        Salwa: {No way!} Then you must know Yasmine.
        Omar: Yasmine who teaches French? She's my sister!
        Salwa: {What a small world!} She helped me find my flat.
        @ What a small world! | You share an unexpected link. | الدنيا صغيرة
        Omar: That sounds like her. Do you live nearby, then?
        Salwa: Ten minutes away. {What about you?}
        @ What about you? | Return the question: never forget it.
        Omar: I'm only here for the weekend. I work in Dakhla.
        Salwa: Dakhla! {What's it like?}
        @ What's it like? | Ask for a description. | كيف هي؟
        Omar: Windy, quiet, and the fish is unbelievable.
        Salwa: {I've always wanted to go.}
        Omar: {Remind me later} and I'll send you some photos.
        Salwa: Deal. Now, shall we find out where the food is?`,
      after: `
        Change the link: they share a school, a gym or a hometown.
        In threes: a third guest arrives. Introduce them properly.`,
      reply: `
        “How do you know the family?” | Actually, …
        “I work in Dakhla.” | Dakhla! What's …
        “We went to the same school!” | What a …`,
    },
    {
      head: 'Is that really you? | أهذا أنت حقا؟',
      setting: 'هدى وكريم لم يلتقيا منذ الثانوية. صدفة في محطة القطار.',
      lines: `
        Karim: Excuse me… Houda? Houda Alaoui?
        Houda: Yes? Sorry, {have we met?}
        Karim: Karim! Moulay Idriss school. Back row, by the window.
        Houda: Karim! {I didn't recognise you} with the beard!
        @ I didn't recognise you | Honest, and a compliment on change.
        Karim: {Long time no see.} What is it, ten years?
        Houda: Twelve. {What have you been up to?}
        @ be up to | What you have been doing. | ماذا كنت تفعل؟
        Karim: Not much. Two children, one business, no sleep.
        Houda: {Congratulations!} What kind of business?
        Karim: A print shop. {And what about you?} Still painting?
        Houda: Only at weekends. I teach maths now.
        Karim: Maths? You used to copy my homework!
        Houda: {Don't tell my students.}
        Karim: Are you still in touch with Mehdi?
        Houda: No, {we lost touch} after school. Is he all right?
        @ we lost touch | We stopped contacting each other.
        Karim: He's a chef in Spain. I'll send you his number.
        Houda: Please do. Oh, that's my train.
        Karim: Quick, give me your number. {Let's catch up properly.}
        @ catch up | Share each other's news. | نتبادل الأخبار`,
      after: `
        Imagine you meet a classmate in ten years. Improvise two minutes.
        Retell the meeting: what has changed for Karim and for Houda?`,
      reply: `
        “Do you remember me?” | Sorry, you look …
        “What have you been up to?” | Not much, …
        “That's my bus!” | Quick, …`,
    },
    {
      head: 'The work dinner | عشاء العمل',
      setting: 'مديرة تعرف موظفا جديدا بضيف مهم. لغة أكثر رسمية.',
      lines: `
        Manager: Mr Idrissi, {I'd like you to meet} our new engineer.
        @ I'd like you to meet | The formal introduction. | أود أن أعرفكم بـ
        Nabil: Nabil Tazi. {It's a pleasure to meet you,} sir.
        Idrissi: {The pleasure is mine.} How long have you been with us?
        Nabil: Three weeks. I'm still learning everyone's names.
        Idrissi: It took me a year! Where were you before?
        Nabil: I did my training in Lyon, then came back.
        Idrissi: {May I ask} what brought you home?
        @ May I ask …? | Softens a personal question.
        Nabil: Family, mostly. And I wanted to build something here.
        Idrissi: {I'm glad to hear it.} We need that.
        Manager: Nabil is working on the solar project.
        Idrissi: Is he? Then {you must tell me more} over dinner.
        Nabil: With pleasure. {I'm afraid} my French notes are longer than my Arabic ones.
        @ I'm afraid … | A polite way to admit something.
        Idrissi: No problem. Just explain it as to your grandmother.
        Nabil: {Sorry, do you mean} without the technical words?
        @ do you mean …? | Check you have understood. | هل تقصد
        Idrissi: Exactly that.
        Nabil: In that case, she already understands it better than I do.`,
      after: `
        Introduce a classmate to “the director”. Give three facts.
        List the formal phrases. Say each one the way you would to a friend.
        Nabil explains his project in simple words. Try it with your job.`,
      reply: `
        “It's a pleasure to meet you.” | The pleasure …
        “What brought you home?” | Mostly …
        “Tell me about your work.” | With pleasure. …`,
    },
  ],
  debate: {
    motion: 'Small talk is a waste of time. | الدردشة العابرة مضيعة للوقت',
    a: {
      role: 'A · For', brief: 'You like deep talks or silence.', points: `
        People repeat the same empty questions.
        It tires shy people.
        You learn nothing about anyone.
        Find one more argument yourself.`, useful: `
        To tell you the truth, …
        What's the point of …?
        I see your point, but …`,
    },
    b: {
      role: 'B · Against', brief: 'You believe every friendship starts small.', points: `
        It breaks the ice.
        It shows politeness and respect.
        It opens doors at work.
        Find one more argument yourself.`, useful: `
        That's not how I see it.
        Think about the first time …
        You've got a point, but …`,
    },
  },
  cards: `
    Describe the person who made the best first impression on you.
    Is it harder to make friends after thirty? Why?
    Should neighbours visit each other without calling first?
    What do people from other towns notice about yours?
    Who would you like to find again? What would you say?
    Online friends: can they be real friends?`,
  roleplay: {
    situation: 'On a long train journey, a stranger starts talking to you. | غريب يبدأ الحديث معك في رحلة طويلة بالقطار',
    a: 'You are friendly and curious. Ask about the journey, work and family. Notice when your neighbour has had enough.',
    b: 'You are tired and you want to read, but you are polite. Answer, then find a kind way to end the talk.',
    goal: 'Talk for four minutes. Finish with a polite ending that leaves both of you happy.',
  },
  decide: { task: 'A new family has moved into your building. Agree on how to welcome them. | اتفقوا على طريقة للترحيب بعائلة جديدة', items: 'a plate of food | an invitation to tea | a list of useful shops | a quick hello at the door | help with the boxes | a place in the group chat' },
  react: `
    “I never talk to my neighbours.”
    “I've forgotten your name, I'm so sorry.”
    “You haven't changed at all!”
    “Come and sit with us.”`,
  mission: {
    question: 'Introduce yourself to someone you would like to work with.', points: `
      who you are and where you come from
      what you do and what you are into
      one question that shows interest in them
      a warm ending that keeps contact`,
  },
  check: `
    I started a conversation myself
    I introduced one person to another
    I asked three follow-up questions
    I asked someone to repeat or explain
    I ended the talk politely`,
})
