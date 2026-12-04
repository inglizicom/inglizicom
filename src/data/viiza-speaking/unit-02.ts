import { unit } from './build.ts'

export const UNIT_02 = unit({
  n: 2,
  head: 'What is she like? | كيف هي شخصيته؟',
  promise: 'أن تصف شخصية الناس بدقة، وتقارن بينهم دون أن تجرح أحدا.',
  outcomes: `
    Ask and say what someone is like | أن تسأل عن طباع شخص وتجيب
    Describe good and difficult qualities fairly | أن تصف المزايا والعيوب بإنصاف
    Compare two people in several ways | أن تقارن بين شخصين من عدة جهات
    Soften a negative opinion | أن تخفف رأيك السلبي`,
  stand: `
    You can't really know someone until you live with them.
    Quiet people are better friends.
    Children are born with their personality.
    It's better to be honest than to be nice.
    Opposites make the best couples.`,
  talkFirst: `
    Which three words would your best friend use for you?
    Who in your family are you most like?
    What quality do you notice first in a new person?`,
  voices: `
    Imane, 31 | accountant · Rabat | My boss is {a bit} strict, but she's fair. She's {the kind of person who} remembers your mother's name.
    Adil, 26 | baker · Safi | My brother and I are {nothing alike}. He plans everything. I'm {much more} relaxed, maybe too relaxed.
    Nawal, 40 | headteacher · Tetouan | {What I look for} is patience. A clever teacher who {gets annoyed easily} is no use to a child of six.
    Yahya, 19 | student · Beni Mellal | My flatmate is lovely, {but} he's {not exactly} tidy. His socks have their own room.`,
  voiceTasks: `
    Who would you most like to work with? Say why.
    Help Yahya say the problem to his flatmate kindly.
    Compare yourself with one of the four people.`,
  survey: `
    Are you more like your mother or your father?
    Are you a tidy person?
    Do you make decisions quickly?
    Would you share a flat with a stranger?`,
  words: [
    `Easy to like | صفات محببة
      reliable | يعتمد عليه | He's reliable: he never forgets.
      generous | كريم | She's generous with her time.
      easy-going | سهل المعاشرة | My dad is very easy-going.
      sensible | رزين وعاقل | Take her advice, she's sensible.
      cheerful | بشوش | He's cheerful even at seven.
      thoughtful | يراعي غيره | It was thoughtful of you to call.
      hard-working | مجتهد | They're a hard-working family.`,
    `Harder to live with | صفات متعبة
      stubborn | عنيد | He's too stubborn to apologise.
      moody | متقلب المزاج | I get moody when I'm hungry.
      bossy | يحب إعطاء الأوامر | My big sister is a bit bossy.
      selfish | أناني | Don't be so selfish.
      careless | مهمل | He's careless with money.
      sensitive | شديد الحساسية | She's sensitive about her age.
      shy | خجول | I was shy as a child.`,
    `Relationships | العلاقات
      take after | يشبه أحد أهله | I take after my grandfather.
      look up to | يعتبره قدوة | I look up to my aunt.
      put up with | يتحمل | I can't put up with the noise.
      get on your nerves | يزعج | He gets on my nerves.
      fall out | يتخاصم | They fell out over money.
      make up | يتصالح | We made up the next day.
      rely on | يعتمد على | You can rely on me.`,
  ],
  collocations: `
    a sense of humour | روح الدعابة
    a quick temper | سرعة الغضب
    good company | رفقة طيبة
    keep your word | يفي بوعده
    lose your temper | يفقد أعصابه
    keep a secret | يكتم السر
    tell the truth | يقول الحقيقة
    set an example | يعطي القدوة
    big-hearted | واسع القلب`,
  functions: `
    Ask about character | السؤال عن الطباع | What's he like, then? | What's your new boss like? | How would you describe him?
    Describe | الوصف | She's dead funny. | She's really easy to talk to. | She strikes me as very capable.
    Soften a fault | تلطيف العيب | He's a bit much. | He can be rather moody. | He isn't always easy to work with.
    Say what's typical | ذكر العادة | He's always late! | He tends to arrive late. | He has a tendency to be late.
    Compare | المقارنة | He's way calmer. | He's much calmer than me. | He is considerably calmer.
    Say they're similar | ذكر التشابه | Same as me! | We're quite alike. | We have a great deal in common.
    Say they're different | ذكر الاختلاف | We're chalk and cheese. | We're not at all alike. | Our characters differ greatly.
    Ask about looks | السؤال عن المظهر | What does she look like? | Can you describe her? | Could you tell me what she looks like?
    Check you understood | التأكد من الفهم | You mean he's shy? | So you mean he's quiet? | If I understand you correctly, …
    Give a balanced view | رأي متوازن | Nice, but messy. | He's kind, although he's messy. | While he is kind, he is disorganised.`,
  linkers: `
    On the whole, … | في المجمل | On the whole, she's fair.
    Apart from that, … | غير ذلك | Apart from that, he's great.
    Whereas … | في حين أن | I'm calm, whereas he shouts.
    Even though … | رغم أن | Even though she's shy, she leads.
    If anything, … | بل على العكس | If anything, he's too kind.
    Deep down, … | في أعماقه | Deep down, he's very soft.`,
  mistakes: `
    How is your boss like? | What is your boss like? | السؤال عن الطباع يبدأ بغير أداة الكيفية.
    He is very sensible to noise. | He is very sensitive to noise. | الكلمة الأولى معناها رزين لا حساس.
    She is more taller than me. | She is taller than me. | لا نجمع بين علامتي المقارنة.
    He looks like very kind. | He seems very kind. | العبارة الأولى للشبه في المظهر.`,
  talks: [
    {
      head: 'The new colleague | الزميل الجديد',
      setting: 'مريم كانت في إجازة وتسأل صديقها عن المدير الجديد.',
      lines: `
        Meriem: So, you've met him. {What's he like?}
        @ What's he like? | Asks about character, not looks.
        Hamza: The new manager? {He seems all right.}
        Meriem: Only all right? Come on.
        Hamza: Well, he's very organised. {Maybe too organised.}
        Meriem: {What do you mean?}
        @ What do you mean? | Ask for the real story.
        Hamza: He has a list of his lists.
        Meriem: Oh no. Is he strict about time?
        Hamza: A bit. But {to be fair}, he's always early himself.
        @ to be fair | Add a point in their favour. | للإنصاف
        Meriem: And {compared with} Mrs Fassi?
        Hamza: {She was much more} relaxed. He's more serious.
        Meriem: Does he have a sense of humour at all?
        Hamza: He laughed once. On Tuesday.
        Meriem: {So what you're saying is,} I should be on time.
        @ So what you're saying is | Check the main message.
        Hamza: And tidy your desk. {Trust me.}
        Meriem: He can't be worse than my mother.
        Hamza: Nobody's worse than your mother. {I've met her.}`,
      after: `
        Act it out about a teacher or a boss. Stay kind.
        Add four lines: Meriem meets him and has a different opinion.`,
      reply: `
        “What's your neighbour like?” | On the whole, …
        “Is your teacher strict?” | A bit, but to be fair …
        “He has a list of his lists.” | So you mean …`,
    },
    {
      head: 'Choosing a flatmate | اختيار شريك السكن',
      setting: 'طالبتان تقارنان بين مرشحتين للغرفة الثالثة في الشقة.',
      lines: `
        Rim: Right. Nora or Fadwa. Who do you prefer?
        Salma: {I'm leaning towards} Nora. She's cheerful.
        @ I'm leaning towards | Not fully decided yet. | أميل إلى
        Rim: She is. But she talked for forty minutes.
        Salma: She was nervous! {Fadwa hardly said a word.}
        Rim: {That's what I liked about her.}
        Salma: You'd rent the room to a plant.
        Rim: A plant pays no rent. Fadwa has a job.
        @ has a job | Rim's point: she is dependable.
        Salma: Fair. {She came across as} very reliable.
        @ came across as | The impression she gave. | بدت
        Rim: And tidy. Did you see her shoes?
        Salma: Nora's {more fun, though.}
        @ , though | Adds a contrast at the end.
        Rim: Fun until the exams. Then you'll want silence.
        Salma: {Maybe you've got a point.} But Fadwa seemed shy.
        Rim: Shy isn't unfriendly. Give her a month.
        Salma: And if it's {like living with} a ghost?
        Rim: Then it's a very tidy ghost who pays on time.`,
      after: `
        Compare Nora and Fadwa in five sentences of your own.
        Interview a “third candidate” and decide in threes.`,
      reply: `
        “Nora is more fun.” | That's true, but …
        “Fadwa hardly spoke.” | She came across as …
        “What are you like to live with?” | I tend to …`,
    },
    {
      head: 'Just like your father | مثل أبيك تماما',
      setting: 'أم وابنتها تتصفحان صور العائلة القديمة.',
      lines: `
        Mum: Look at this one. Your father at your age.
        Aya: He looks so serious!
        Mum: He wasn't. He was {the joker of the family.}
        Aya: Dad? {The man who} reads the electricity bill twice?
        @ The man who … | Identify someone by a habit.
        Mum: People change. Responsibility does that.
        Aya: {Do you think I take after him?}
        @ take after | Be like a parent. | يشبه أباه أو أمه
        Mum: In some ways. You're both stubborn.
        Aya: I'm not stubborn!
        Mum: {You see? That's exactly him.}
        Aya: All right. What else?
        Mum: You're generous, {like he is.} You give things away.
        @ like he is | Compare with a person.
        Aya: And what do I get from you?
        Mum: Your good looks, obviously.
        Aya: Anything else?
        Mum: My patience, I hope. {It hasn't arrived yet.}
        Aya: {Maybe it skips a generation.}
        @ it skips a generation | It misses one, appears in the next.
        Mum: Then my grandchildren will be very calm.`,
      after: `
        Describe a family photo. Who takes after whom?
        Say one good and one difficult quality you share with a relative.`,
      reply: `
        “You're just like your mother.” | Do you think so? …
        “You're so stubborn!” | I'm not! I'm just …
        “Who do you take after?” | In some ways …`,
    },
    {
      head: 'A reference call | مكالمة للاستفسار',
      setting: 'صاحبة مطعم تتصل بمدير سابق لتسأل عن شاب تقدم للعمل. لغة رسمية.',
      lines: `
        Owner: Good morning. I'm calling about Younes Berrada.
        Manager: Yes, he worked with us for two years.
        Owner: {How would you describe him?}
        @ How would you describe …? | The formal way to ask.
        Manager: {He strikes me as} honest and hard-working.
        @ strikes me as | My impression is that he is
        Owner: And with customers?
        Manager: Very good. {He tends to} stay calm when others don't.
        @ tends to | It is usually true of him. | يميل عادة إلى
        Owner: Is there anything he finds difficult?
        Manager: {Well, he isn't always} confident about speaking up.
        Owner: Do you mean he's shy?
        Manager: {Reserved, rather than shy.} He listens first.
        @ rather than | Correct a word gently.
        Owner: How does he compare with other young staff?
        Manager: {Considerably more} reliable than most.
        Owner: Would you employ him again?
        Manager: Without hesitation. We were sorry to lose him.
        Owner: That's very helpful. {Thank you for your time.}`,
      after: `
        Give a “reference” for your partner. Be honest and kind.
        Find two soft ways of saying something negative.
        Change one answer so that the owner starts to worry.`,
      reply: `
        “Is he often late?” | He isn't always …
        “How would you describe her?” | She strikes me as …
        “Would you work with him again?” | Without …`,
    },
  ],
  debate: {
    motion: 'It is better to be honest than to be kind. | الصراحة أفضل من اللطف',
    a: {
      role: 'A · Honesty first', brief: 'You say what you think.', points: `
        People can only improve if they know.
        Kind lies are still lies.
        Honest friends can be trusted.
        Find one more argument yourself.`, useful: `
        To be perfectly honest, …
        At least you know where you are.
        I see it differently.`,
    },
    b: {
      role: 'B · Kindness first', brief: 'You think of feelings first.', points: `
        Words can hurt for years.
        Timing matters as much as truth.
        Not every opinion is needed.
        Find one more argument yourself.`, useful: `
        It depends on how you say it.
        Would you like to hear that?
        That may be true, but …`,
    },
  },
  cards: `
    Describe the most generous person you know. What did they do?
    What can't you put up with in other people?
    Has your personality changed since you were fifteen?
    What makes a good friend different from a good colleague?
    Who do you look up to, and why?
    Is a quiet leader as good as a loud one?`,
  roleplay: {
    situation: 'Your friend wants you to meet someone for a business partnership. | صديقك يقترح عليك شريكا في مشروع',
    a: 'You know the person well and like them. Describe their qualities. If you are asked about faults, answer honestly but gently.',
    b: 'You are careful with money and people. Ask what the person is like, compare them with yourself and ask for examples.',
    goal: 'Talk for four minutes, then decide: meet them or not, and why.',
  },
  decide: { task: 'Agree on the most important quality in a flatmate. | اتفقوا على أهم صفة في شريك السكن', items: 'tidy | honest | quiet | generous | funny | pays on time' },
  react: `
    “You're a bit bossy, you know.”
    “My new boss never smiles.”
    “All only children are selfish.”
    “You haven't got a sense of humour.”`,
  mission: {
    question: 'Describe someone who has had a strong influence on you.', points: `
      who they are and what they are like
      two qualities, each with an example
      one way you are alike or different
      what you have learnt from them`,
  },
  check: `
    I asked what someone was like
    I described a person with examples
    I softened a negative point
    I compared two people
    I checked I had understood`,
})
