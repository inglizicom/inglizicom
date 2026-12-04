import type { Block, Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, the speaking pages: three after
 * every five lessons (5, 10, 15, 20, 25), and nothing but conversation.
 *
 * Each set is cumulative: it reuses everything taught from the Starter up to
 * its lesson, and nothing taught later. Two long conversations to read and act,
 * then a page of role cards the pair speaks without a script (so there is no
 * answer to copy).
 *
 * Writing a conversation: one situation, a beginning, a middle and an end;
 * short lines of everyday English; each line answers or follows the one before. The first set follows the rule of Lessons 1–6: questions
 * are about "I / you / your" only.
 *
 * The book page numbers them on their own (C1, C2…), so the lessons keep the
 * page numbers they were recorded with.
 */

interface Talk { title: string; steps: Record<number, string>; lines: string }
interface Role { title: string; lines: string[] }
interface Set5 { talks: [Talk, Talk]; roles: Role[] }

const lines = (s: string) => s.trim().split('\n').map(l => l.trim()).filter(Boolean)

function speaking(k: number, after: number, s: Set5): { after: number; lesson: Lesson } {
  const range = `${after - 4}–${after}`
  const talkPage = (t: Talk): Block[] => [
    { t: 'bar', title: t.title, icon: '💬' },
    { t: 'script', badges: true, size: 15, lines: lines(t.lines), labels: t.steps },
    { t: 'callout', text: 'اقرأ مع زميلك، ثم تبادلا الأدوار، ثم مثّلا المحادثة بدون كتاب بمعلوماتكما أنتما.' },
  ]
  return { after, lesson: {
    n: 400 + k, tag: `Speaking ${k}`, titleAr: `محادثات شاملة حتى الدرس ${after}`, titleEn: `Speaking: lessons ${range}`,
    blocks: [
      { t: 'banner', title: `Speaking ${k} - محادثات حتى الدرس ${after}`, icons: ['🗣️', '💬'] },
      ...talkPage(s.talks[0]),
      { t: 'pageBreak' },
      ...talkPage(s.talks[1]),
      { t: 'pageBreak' },
      { t: 'banner', title: 'Your conversation - محادثتك أنت', icons: ['🎭', '🎤'] },
      { t: 'callout', text: 'بدون قراءة: كل طالب يأخذ دورًا ويتكلم 3 دقائق على الأقل. بعد ذلك تبادلا الأدوار.' },
      { t: 'boxes', cols: 1, items: s.roles },
      { t: 'bar', title: 'Check yourself - قيّم نفسك', icon: '✅' },
      { t: 'bullets', box: true, cols: 2, size: 13.5, items: [
        'I spoke without reading. - تكلمت بدون قراءة.', 'I asked questions. - طرحت أسئلة.',
        'I answered in full sentences. - أجبت بجمل كاملة.', 'I used old lessons. - استعملت دروسًا سابقة.',
      ] },
    ],
  } }
}

export const LEVEL1_TALKS: { after: number; lesson: Lesson }[] = [
  /* ── 1 · greetings, spelling, numbers, countries, jobs, family ──── */
  speaking(1, 5, {
    talks: [
      { title: 'A new student', steps: { 0: 'Hello', 4: 'Where are you from?', 8: 'Your job', 12: 'Goodbye' }, lines: `
        Meryem: Hi! Are you new here?
        Anas: Yes, I am. It's my first day.
        Meryem: Welcome! I'm Meryem. What's your name?
        Anas: My name is Anas. Nice to meet you.
        Meryem: Nice to meet you too. Where are you from?
        Anas: I'm from Kenitra. And you?
        Meryem: I'm from Safi.
        Anas: Oh, Safi is nice!
        Meryem: Thank you. What do you do, Anas?
        Anas: I'm a student. And you?
        Meryem: I'm a teacher.
        Anas: Really? That's great!
        Meryem: Well, the class starts now.
        Anas: OK. See you later!
        Meryem: See you, Anas.` },
      { title: 'A family photo', steps: { 0: 'The photo', 4: 'Parents', 8: 'Brothers and sisters', 12: 'And you?' }, lines: `
        Hajar: What a nice photo! Is this your family?
        Mehdi: Yes, it is.
        Hajar: Is this your father?
        Mehdi: Yes. And this is my mother.
        Hajar: What do your parents do?
        Mehdi: My father is a farmer. My mother is a teacher.
        Hajar: That's nice.
        Mehdi: Do you have brothers and sisters?
        Hajar: Yes, I do. I have one brother.
        Mehdi: Is your brother tall, like you?
        Hajar: Yes, he is. He's very tall and very funny.
        Mehdi: I have two sisters.
        Hajar: Are you married, Mehdi?
        Mehdi: No, I'm not. I'm single.
        Hajar: Well, you have a lovely family.
        Mehdi: Thank you!` },
    ],
    roles: [
      { title: '1 · At the reception - في الاستقبال', lines: ['A: ask for the name, spelling, age and phone number.', 'B: answer, then ask "And what\'s your name?".'] },
      { title: '2 · Two new friends - صديقان جديدان', lines: ['A: you are from another country. Choose it, and a job.', 'B: greet, ask where A is from and what A does.'] },
      { title: '3 · A family photo - صورة العائلة', lines: ['A: show a photo (or draw one) and present your family.', 'B: ask at least five questions about the family.'] },
    ],
  }),

  /* ── 2 · wh-questions, classroom, verbs, house, prepositions ────── */
  speaking(2, 10, {
    talks: [
      { title: 'Where is my pen?', steps: { 0: 'The problem', 4: 'Looking for it', 9: 'Thank you' }, lines: `
        Lina: Oh no! Where is my pen?
        Soufiane: Is it in your school bag?
        Lina: No, it isn't.
        Soufiane: Is it in your pencil case?
        Lina: Let me see… No, it's not there.
        Soufiane: What colour is it?
        Lina: It's blue.
        Soufiane: Look! There it is. It's under your chair.
        Lina: Oh, yes! Thank you so much.
        Soufiane: You're welcome.
        Lina: By the way, what's your name?
        Soufiane: I'm Soufiane.
        Lina: I'm Lina. Nice to meet you.
        Soufiane: Nice to meet you too, Lina.` },
      { title: 'My new flat', steps: { 0: 'Welcome', 4: 'The living room', 8: 'The other rooms', 12: 'Who lives here?' }, lines: `
        Zineb: Hi, Naima! Come in, please.
        Naima: Thank you. Is this your new flat?
        Zineb: Yes, it is. Do you like it?
        Naima: Yes, I do. It's very nice.
        Zineb: This is the living room.
        Naima: I love your sofa. Is it new?
        Zineb: Yes, it is. Please sit down.
        Naima: Thanks. Where is the kitchen?
        Zineb: It's next to the living room.
        Naima: And your bedroom?
        Zineb: It's here. It's small, but I like it.
        Naima: Do you live alone?
        Zineb: No, I don't. I live with my sister.
        Naima: What does your sister do?
        Zineb: She studies at the university.
        Naima: Good for her!` },
    ],
    roles: [
      { title: '1 · Lost things - أشياء ضائعة', lines: ['A: you can\'t find your keys, phone and book. Ask where they are.', 'B: look around your real room and answer with on, under, next to.'] },
      { title: '2 · Show me your home - أرني بيتك', lines: ['A: describe your home, room by room.', 'B: ask about colours, size and furniture.'] },
      { title: '3 · A new classmate - زميل جديد', lines: ['A: use What, Where, Who, Why, How old.', 'B: invent a new person: name, city, job and daily actions.'] },
    ],
  }),

  /* ── 3 · time, days, frequency, food, drinks, transport, this ───── */
  speaking(3, 15, {
    talks: [
      { title: 'You look tired', steps: { 0: 'The problem', 4: 'The morning', 8: 'Going to work', 12: 'Advice' }, lines: `
        Reda: You look tired, Samira.
        Samira: Yes, I am. I get up very early.
        Reda: What time do you get up?
        Samira: At half past five.
        Reda: Wow, that's early! Do you have breakfast?
        Samira: Yes, always. Bread, eggs and mint tea.
        Reda: And what time do you start work?
        Samira: At seven o'clock.
        Reda: How do you go to work?
        Samira: I go by bus. It takes a long time.
        Reda: What time do you go to bed?
        Samira: At twelve o'clock.
        Reda: That's very late!
        Samira: Yes, you're right.
        Reda: Go to bed at ten tonight.
        Samira: Good idea. Thank you!` },
      { title: 'Ordering lunch', steps: { 0: 'The food', 6: 'The drink', 10: 'The bill' }, lines: `
        Waiter: Good afternoon. What would you like?
        Chaimae: Chicken and rice, please.
        Waiter: Would you like some salad too?
        Chaimae: Yes, please.
        Waiter: Do you like spicy food?
        Chaimae: No, I don't. Not spicy, please.
        Waiter: And to drink?
        Chaimae: An orange juice, please.
        Waiter: With sugar?
        Chaimae: No sugar, thank you.
        Waiter: Here you are. Enjoy your meal!
        Chaimae: Thank you. It's very good.
        Chaimae: Excuse me, how much is it?
        Waiter: It's sixty dirhams.
        Chaimae: Here you are. Goodbye!
        Waiter: Goodbye. Have a nice day!` },
    ],
    roles: [
      { title: '1 · Your day - يومك', lines: ['A: interview B about a normal day, with times.', 'B: use always, usually, sometimes, never.'] },
      { title: '2 · At the café - في المقهى', lines: ['A: you are the waiter. Offer food and drinks and give the price.', 'B: order a meal and a drink, and ask one question about "this" or "those".'] },
      { title: '3 · Meet on the weekend - موعد', lines: ['A: invite B on a day and at a time.', 'B: say you are busy, explain why, and choose another time.'] },
    ],
  }),

  /* ── 4 · town, directions, there is, can, hobbies, health ───────── */
  speaking(4, 20, {
    talks: [
      { title: 'Asking the way', steps: { 0: 'The question', 4: 'The directions', 10: 'Thank you' }, lines: `
        Ilyas: Excuse me, can you help me?
        Aya: Yes, of course.
        Ilyas: Is there a pharmacy near here?
        Aya: Yes, there is. It's next to the school.
        Ilyas: How can I get there?
        Aya: Go straight on. Then turn left.
        Ilyas: Straight on, then left?
        Aya: Yes. The pharmacy is opposite the park.
        Ilyas: Is it far?
        Aya: No, it isn't. It's five minutes on foot.
        Ilyas: Thank you very much.
        Aya: You're welcome. Are you OK?
        Ilyas: I have a headache.
        Aya: Oh, I'm sorry. Get well soon!` },
      { title: 'A sick friend', steps: { 0: 'On the phone', 3: 'What\'s the matter?', 8: 'Advice', 12: 'Saturday' }, lines: `
        Basma: Hi, Taha. Where are you?
        Taha: I'm at home. I can't come to class.
        Basma: Why? What's the matter?
        Taha: I'm sick. I have a fever.
        Basma: Oh no! Do you have a headache too?
        Taha: Yes, I do. And my throat hurts.
        Basma: Is there a doctor near your house?
        Taha: Yes, there is.
        Basma: Go to the doctor and drink a lot of water.
        Taha: OK. Can you send me the homework?
        Basma: Yes, I can. No problem.
        Taha: Thank you, Basma.
        Basma: Can you come on Saturday?
        Taha: I think so. I like Saturdays!
        Basma: Great. Get well soon!` },
    ],
    roles: [
      { title: '1 · The way to… - الطريق', lines: ['A: you are a visitor. Ask for three places in your own town.', 'B: give directions and say what there is near each place.'] },
      { title: '2 · At the doctor - عند الطبيب', lines: ['A: you are the doctor. Ask about the problem and daily habits, then give advice.', 'B: you are sick. Explain what hurts and what you can and can\'t do.'] },
      { title: '3 · Join the club - انضم للنادي', lines: ['A: ask what B likes doing, can do and when B is free.', 'B: answer, then ask about the club: place, days, time and price.'] },
    ],
  }),

  /* ── 5 · clothes, phones, weather, work, invitations ────────────── */
  speaking(5, 25, {
    talks: [
      { title: 'Buying a dress', steps: { 0: 'On the phone', 4: 'The dress', 8: 'The price', 12: 'The wedding' }, lines: `
        Hamza: Hi, Ikram. What are you doing?
        Ikram: I'm shopping. I'm looking for a dress.
        Hamza: Is it for the wedding?
        Ikram: Yes, it is. It's on Saturday.
        Hamza: Do you see a nice one?
        Ikram: Yes. I'm trying on a green dress now.
        Hamza: Is it your size?
        Ikram: Yes, it is. It's perfect!
        Hamza: How much is it?
        Ikram: It's three hundred dirhams.
        Hamza: That's a good price.
        Ikram: You're right. I'll take it.
        Hamza: What time is the wedding?
        Ikram: At eight o'clock. Can you drive me?
        Hamza: Sure. See you on Saturday!
        Ikram: Thank you. Bye!` },
      { title: 'A job interview', steps: { 0: 'Hello', 4: 'Your job', 8: 'English', 12: 'The answer' }, lines: `
        Manager: Good morning. Please sit down.
        Younes: Good morning. Thank you.
        Manager: What's your name?
        Younes: My name is Younes Alami.
        Manager: What do you do now, Younes?
        Younes: I work in a café.
        Manager: Why do you want to work in our hotel?
        Younes: I like meeting people.
        Manager: Can you speak English?
        Younes: Yes, I can. I'm learning every day.
        Manager: Very good. Can you start on Monday?
        Younes: Yes, I can.
        Manager: Great. You have the job!
        Younes: Really? Thank you very much!
        Manager: See you on Monday.` },
    ],
    roles: [
      { title: '1 · The interview - المقابلة', lines: ['A: you are the manager. Ask about name, city, family, work, skills and daily routine.', 'B: choose a job and convince the manager.'] },
      { title: '2 · A video call - مكالمة فيديو', lines: ['A: you are abroad. Ask what B is doing, about the family and the weather.', 'B: describe your day, your home and what everyone is doing now.'] },
      { title: '3 · Plan a party - خطّط لحفلة', lines: ['A and B: choose the day, time, place, food, drinks and clothes.', 'Then invite a third student, who asks how to get there.'] },
    ],
  }),
]
