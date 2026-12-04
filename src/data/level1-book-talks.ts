import type { Block, Lesson } from './level1-book.ts'

/**
 * «الإنجليزية من الصفر (الدارجة)» — Level 1, the speaking pages: three after
 * every five lessons (5, 10, 15, 20, 25), and nothing but conversation.
 *
 * Each set is cumulative: it reuses everything taught from the Starter up to
 * its lesson, and nothing taught later. Two long conversations to read and act,
 * then a page of role cards the pair speaks without a script (so there is no
 * answer to copy). The first set follows the rule of Lessons 1–6: questions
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
      { title: 'A new member at the club', steps: { 0: 'Hello', 4: 'Your name', 8: 'About you', 14: 'Goodbye' }, lines: `
        Meryem: Good evening! Welcome to the English club.
        Anas: Good evening! Thank you.
        Meryem: I'm Meryem. What's your name?
        Anas: My name is Anas. Nice to meet you.
        Meryem: Nice to meet you too. How do you spell your name?
        Anas: A-N-A-S.
        Meryem: And your family name?
        Anas: Idrissi. I-D-R-I-S-S-I.
        Meryem: Where are you from, Anas?
        Anas: I'm from Kenitra. I'm Moroccan. And you?
        Meryem: I'm from Safi. How old are you?
        Anas: I'm 22. I'm a student.
        Meryem: What's your phone number?
        Anas: It's 0661 27 05 94.
        Meryem: Thank you. The club is on Friday. See you!
        Anas: See you on Friday. Good night!` },
      { title: 'Talking about your family', steps: { 0: 'How are you?', 2: 'Your family', 9: 'Your parents', 13: 'And you?' }, lines: `
        Hajar: Hi Mehdi! How are you today?
        Mehdi: I'm great, thanks. And you?
        Hajar: I'm fine. Is this a photo of your family?
        Mehdi: Yes, it is. This is my father and this is my mother.
        Hajar: What do your parents do?
        Mehdi: My father is a farmer and my mother is a teacher.
        Hajar: Do you have brothers and sisters?
        Mehdi: Yes, I have one brother and two sisters.
        Hajar: Is this your brother? He is tall!
        Mehdi: Yes. He is tall and very funny.
        Hajar: And this is your sister?
        Mehdi: Yes. She is a nurse. She is friendly and calm.
        Hajar: Your family is lovely.
        Mehdi: Thank you! Are you married, Hajar?
        Hajar: No, I'm single. I live with my parents.
        Mehdi: Say hello to your family!` },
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
      { title: 'After class', steps: { 0: 'In class', 5: 'Where is it?', 9: 'Your home' }, lines: `
        Soufiane: Excuse me, is this your notebook?
        Lina: No, it isn't. My notebook is in my school bag.
        Soufiane: What's your name? You are new here.
        Lina: I'm Lina. I'm from Taza, but I live in Fez now.
        Soufiane: I'm Soufiane. Do you have a dictionary?
        Lina: Yes, I do. Wait… where is it?
        Soufiane: Look! It's under your chair.
        Lina: Thank you! And my pen?
        Soufiane: It's on the table, next to your book.
        Lina: Where do you live, Soufiane?
        Soufiane: I live near the school, with my parents.
        Lina: Is your house big?
        Soufiane: No, it isn't. It's small, but it has a nice balcony.
        Lina: What do you do in the evening?
        Soufiane: I do my homework and I help my mother.
        Lina: You are a good son! See you tomorrow.` },
      { title: 'A visit to the new flat', steps: { 0: 'Welcome', 3: 'The rooms', 11: 'Family and work' }, lines: `
        Zineb: Hello, Aunt Naima! Welcome to my new flat.
        Naima: Thank you, my dear. How are you?
        Zineb: I'm very happy. Come in, please.
        Naima: Oh, what a nice living room! Your sofa is beautiful.
        Zineb: Thank you. It's new. The TV is in front of the sofa.
        Naima: And where is the kitchen?
        Zineb: It's next to the living room. It's small.
        Naima: Do you have a washing machine?
        Zineb: Yes, I do. It's in the bathroom.
        Naima: Where is your bedroom?
        Zineb: Here. My bed is between the window and the wardrobe.
        Naima: Who do you live with?
        Zineb: With my sister. She studies at the university.
        Naima: And what do you do now?
        Zineb: I work in a school. I'm a teacher.
        Naima: Well done! Your mother is proud of you.` },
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
      { title: 'A busy week', steps: { 0: 'The morning', 6: 'Going to work', 10: 'The weekend' }, lines: `
        Reda: You look tired, Samira. What time do you get up?
        Samira: I usually get up at half past five.
        Reda: That's early! Do you have breakfast?
        Samira: Always. Bread, eggs and a glass of mint tea.
        Reda: I never have breakfast. I only drink coffee.
        Samira: With milk? And a lot of sugar?
        Reda: Yes! How do you go to work?
        Samira: I take the tram. And you?
        Reda: I go by motorbike. It's in front of the café. Look!
        Samira: Is that your motorbike? It's very nice.
        Reda: Thank you. What do you do on Saturday?
        Samira: I often visit my parents. They live in a small house near the sea.
        Reda: How often do you cook for them?
        Samira: Once a week. My father loves my fish and rice.
        Reda: I like fish too!
        Samira: Then come for lunch on Sunday at one o'clock.` },
      { title: 'Lunch together', steps: { 0: 'Ordering', 6: 'Drinks', 10: 'This and that', 13: 'Time to go' }, lines: `
        Waiter: Good afternoon. A table for two?
        Othmane: Yes, please. Next to the window.
        Waiter: Here you are. What would you like?
        Othmane: I'd like chicken and salad, please.
        Chaimae: For me, vegetable soup and some bread.
        Waiter: Do you like spicy food?
        Chaimae: No, I don't. Not spicy, please.
        Waiter: And to drink?
        Othmane: A bottle of water and two glasses.
        Chaimae: And an apple juice for me.
        Othmane: What are those on that table?
        Waiter: Those are our chocolate cakes. They are very good.
        Chaimae: We'd like two, please!
        Othmane: What time is it? I start work at two.
        Chaimae: It's quarter to two!
        Othmane: Oh! The bill, please. I take a taxi today.` },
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
      { title: 'New in town', steps: { 0: 'Asking the way', 7: 'The neighbourhood', 11: 'Free time' }, lines: `
        Ilyas: Excuse me, can you help me? Where is the pharmacy?
        Aya: Go straight on and turn left at the traffic lights.
        Ilyas: Is it far? I have a bad headache.
        Aya: No, it's five minutes on foot. I can go with you.
        Ilyas: Thank you very much. I'm new here.
        Aya: Welcome! Where are you from?
        Ilyas: From Ouarzazate. I start a new job on Monday.
        Aya: There is a lot to see in this neighbourhood.
        Ilyas: Is there a gym?
        Aya: No, there isn't. But there is a stadium and a big park.
        Ilyas: Great. I like running.
        Aya: Me too! I usually run on Sunday morning at eight.
        Ilyas: Can you swim? Is there a swimming pool?
        Aya: There is one next to the school. I can't swim, but I can ride a bike.
        Ilyas: Look, this is the pharmacy.
        Aya: Take your medicine and drink a lot of water. Get well soon!` },
      { title: 'Calling a sick friend', steps: { 0: 'What\'s the matter?', 6: 'Advice', 10: 'Next week' }, lines: `
        Basma: Hello Taha! Where are you? The class starts at six.
        Taha: Sorry, Basma. I can't come. I'm sick.
        Basma: Oh no. What's the matter?
        Taha: I have a fever and my throat hurts.
        Basma: Can you eat?
        Taha: I can drink tea, but I don't like soup.
        Basma: Drink hot tea and stay in bed. Is there a doctor near you?
        Taha: Yes, there is a clinic opposite the bakery.
        Basma: Don't go on your motorbike. Take a taxi.
        Taha: OK. Can you send me the homework?
        Basma: Of course. What do you like doing at home?
        Taha: I like reading and playing chess. But I'm too tired today.
        Basma: We have a picnic on Saturday. Can you come?
        Taha: I think so. Can my sister come too?
        Basma: Yes, she can. She makes very good cakes!
        Taha: Thank you, Basma. See you on Saturday.` },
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
      { title: 'A phone call before the wedding', steps: { 0: 'What are you doing?', 4: 'The weather', 8: 'What to wear', 13: 'The plan' }, lines: `
        Hamza: Hi Ikram! What are you doing?
        Ikram: I'm looking for a dress in a shop near the station.
        Hamza: For Salma's wedding on Saturday?
        Ikram: Yes. Are you going too?
        Hamza: Of course. But look at the weather. It's raining!
        Ikram: The forecast says it's sunny on Saturday, 25 degrees.
        Hamza: Good. What are you wearing?
        Ikram: I can't choose. This green kaftan is beautiful, but it's expensive.
        Hamza: How much is it?
        Ikram: It's 600 dirhams. Wait, I'm sending you a photo.
        Hamza: I like it! Can you try it on?
        Ikram: I'm in the fitting room now. It isn't too big. I'll take it.
        Hamza: Great. I have a white shirt, but I need new shoes.
        Ikram: How do we go to the hall?
        Hamza: I finish work at five. We can take my brother's car.
        Ikram: Perfect. Call me on Saturday at six!` },
      { title: 'A job interview on video', steps: { 0: 'Hello', 4: 'About you', 9: 'Skills and habits', 13: 'The job' }, lines: `
        Manager: Good morning. Can you hear me?
        Younes: Yes, I can. Good morning!
        Manager: Please tell me about yourself.
        Younes: My name is Younes. I'm 26 and I'm from Nador. I'm not married.
        Manager: Where do you work now?
        Younes: I work in a café. I want to work in a hotel.
        Manager: Why?
        Younes: I like meeting people and I like speaking English.
        Manager: What languages can you speak?
        Younes: Arabic, Spanish and some English.
        Manager: What time do you usually get up?
        Younes: At six. I'm punctual and I'm never late.
        Manager: Is there a bus near your house?
        Younes: Yes, there is. It takes twenty minutes to your hotel.
        Manager: Very good. Would you like to start next week?
        Younes: I'd love to! Thank you very much.` },
    ],
    roles: [
      { title: '1 · The interview - المقابلة', lines: ['A: you are the manager. Ask about name, city, family, work, skills and daily routine.', 'B: choose a job and convince the manager.'] },
      { title: '2 · A video call - مكالمة فيديو', lines: ['A: you are abroad. Ask what B is doing, about the family and the weather.', 'B: describe your day, your home and what everyone is doing now.'] },
      { title: '3 · Plan a party - خطّط لحفلة', lines: ['A and B: choose the day, time, place, food, drinks and clothes.', 'Then invite a third student, who asks how to get there.'] },
    ],
  }),
]
