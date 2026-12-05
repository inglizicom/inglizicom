/**
 * English Shortcut, the 30-day speaking challenge: the plan and what it adds to
 * LA KAART. Words, conversations and recorded audio come from the book; this
 * file holds only the titles, the listening questions, the speaking prompts and
 * the YouTube videos chosen for shadowing.
 *
 * Five blocks of six days: five lesson days (one LA KAART lesson each, in
 * order) and a speaking review. A review listens to a conversation of its block
 * that no lesson day used, so there is something new to understand. Day 30 is
 * the final recording.
 *
 * Adding a video: put its YouTube id under the day in VIDEOS. A day without one
 * of its own shows the academy's day 1 video (FIRST_VIDEO). Videos play in YouTube's own player (nothing is
 * downloaded or re-uploaded), so a video its owner removes stops playing: keep a
 * second one.
 */

export interface ListenQuestion { q: string; ar: string; choices: string[]; answer: number }
export interface SpeakPrompt { q: string; ar: string; model: string }
export interface ShadowVideo { id: string; title: string; by: string; minutes: number; hint?: string }

export interface DayPlan {
  day: number
  kind: 'lesson' | 'review'
  /** The LA KAART lessons the day draws on: one, or the five being reviewed. */
  lessons: number[]
  title: string
  /** What the student can do by the end of the day. */
  goal: string
  /** Which conversation is heard: [lesson, index among its conversations]. */
  talk: [number, number]
  questions: ListenQuestion[]
  prompts: SpeakPrompt[]
}

export const TOTAL_DAYS = 30

const FIRST_VIDEO: ShadowVideo = { id: 'al4lNlBor4E', title: 'Day 1 · four challenges', by: 'Inglizi.com', minutes: 4, hint: 'شغّل الفيديو وأجب بصوتك قبل أن ينتهي العدّ. احسب نجومك في الأخير.' }

export const VIDEOS: Record<number, ShadowVideo[]> = {
  1: [
    FIRST_VIDEO,
    { id: 'MR3WV6tedjo', title: 'Introduce yourself in English · A1', by: 'English Practice Lab', minutes: 4 },
    { id: 'saKkdTxiMCA', title: 'How to Introduce Yourself · slow shadowing', by: 'Speak English Podcast', minutes: 15 },
  ],
}

/** Shown instead of word cards on the two lessons that teach sentences, not words. */
export const PHRASES: Record<number, string[]> = {
  4: ['What’s your name?', 'How do you spell it?', 'Where are you from?', 'How old are you?', 'What do you do?', 'Are you married?', 'What’s your phone number?'],
  7: ['I get up.', 'He gets up.', 'I work.', 'She works.', 'I live in Kenitra.', 'He lives in Kenitra.', 'I have lunch.', 'He has lunch.', 'I go home.', 'She goes home.'],
}

const q = (q: string, ar: string, choices: string[], answer: number): ListenQuestion => ({ q, ar, choices, answer })
const s = (q: string, ar: string, model: string): SpeakPrompt => ({ q, ar, model })

const lesson = (day: number, n: number, title: string, goal: string, questions: ListenQuestion[], prompts: SpeakPrompt[]): DayPlan =>
  ({ day, kind: 'lesson', lessons: [n], title, goal, talk: [n, 0], questions, prompts })

const review = (day: number, talk: [number, number], title: string, goal: string, questions: ListenQuestion[], prompts: SpeakPrompt[]): DayPlan =>
  ({ day, kind: 'review', lessons: [4, 3, 2, 1, 0].map(k => (day / 6) * 5 - k), title, goal, talk, questions, prompts })

export const DAYS: DayPlan[] = [
  /* ── Block 1 · me and you. Lessons 1–6 ask with I / you / your only. ── */
  lesson(1, 1, 'Hello! My name is …', 'في نهاية اليوم ستحيّي وتقدّم نفسك بصوتك.', [
    q('What is the woman’s name?', 'ما اسم المرأة؟', ['Salma', 'Hind', 'Sara'], 1),
    q('How is Samir?', 'كيف حال سمير؟', ['He is fine.', 'He is tired.', 'He is sad.'], 0),
    q('What does Samir say at the end?', 'ماذا يقول سمير في الأخير؟', ['Good night', 'Welcome', 'See you later'], 2),
  ], [
    s('Hi! How are you?', 'كيف حالك؟', 'I’m fine, thanks. And you?'),
    s('What’s your name?', 'ما اسمك؟', 'My name is …'),
    s('How do you spell your name?', 'كيف تتهجّى اسمك؟', 'For example: W-A-L-I-D'),
  ]),
  lesson(2, 2, 'My age and my number', 'ستقول عمرك ورقم هاتفك بالإنجليزية.', [
    q('How old is Imane?', 'كم عمر إيمان؟', ['18', '19', '29'], 1),
    q('Her phone number ends with …', 'بماذا ينتهي رقم هاتفها؟', ['40 73', '14 73', '40 37'], 0),
    q('When do classes start?', 'متى تبدأ الحصص؟', ['On Sunday', 'On Friday', 'On Monday'], 2),
  ], [
    s('How old are you?', 'كم عمرك؟', 'I’m … years old.'),
    s('What’s your phone number?', 'ما رقم هاتفك؟', 'It’s 06 …'),
    s('Are you 30?', 'هل عمرك 30 سنة؟', 'Yes, I am. / No, I’m not. I’m …'),
  ]),
  lesson(3, 3, 'Where I’m from and what I do', 'ستقول من أين أنت وما هي مهنتك.', [
    q('Where is Daniel from?', 'من أين دانيال؟', ['Spain', 'The UK', 'Morocco'], 1),
    q('What does Ali do?', 'ما مهنة علي؟', ['He is a mechanic.', 'He is a teacher.', 'He is a doctor.'], 0),
    q('Daniel’s fiancée is …', 'خطيبة دانيال …', ['British', 'Moroccan', 'Spanish'], 2),
  ], [
    s('Where are you from?', 'من أين أنت؟', 'I’m from … I’m Moroccan.'),
    s('What do you do?', 'ما هي مهنتك؟', 'I’m a student. / I’m a …'),
    s('Are you married?', 'هل أنت متزوج(ة)؟', 'Yes, I am. / No, I’m not. I’m single.'),
  ]),
  lesson(4, 4, 'My first day at the course', 'ستجري تعارفا كاملا دون توقف.', [
    q('Where does Bilal live?', 'أين يسكن بلال؟', ['In Meknes', 'In Oujda', 'In Rabat'], 2),
    q('How old is Karima?', 'كم عمر كريمة؟', ['23', '27', '33'], 0),
    q('What does Karima study?', 'ماذا تدرس كريمة؟', ['English only', 'Medicine', 'Law'], 1),
  ], [
    s('What’s your name? How do you spell it?', 'ما اسمك؟ وكيف تتهجّاه؟', 'My name is … It’s …'),
    s('Where are you from? Where do you live?', 'من أين أنت؟ وأين تسكن؟', 'I’m from … but I live in …'),
    s('How old are you, and what do you do?', 'كم عمرك وماذا تعمل؟', 'I’m … I’m a …'),
  ]),
  lesson(5, 5, 'A new classmate', 'ستستقبل شخصا جديدا وتسأله عن نفسه.', [
    q('Where is Anas from?', 'من أين أنس؟', ['Safi', 'Kenitra', 'Fez'], 1),
    q('What does Meryem do?', 'ما مهنة مريم؟', ['She is a teacher.', 'She is a student.', 'She is a nurse.'], 0),
    q('What does Anas do?', 'ماذا يعمل أنس؟', ['He is a farmer.', 'He is a teacher.', 'He is a student.'], 2),
  ], [
    s('Are you new here?', 'هل أنت جديد هنا؟', 'Yes, I am. It’s my first day.'),
    s('Do you have brothers and sisters?', 'هل لديك إخوة وأخوات؟', 'Yes, I do. I have … / No, I don’t.'),
    s('What do your parents do?', 'ماذا يعمل والداك؟', 'My father is … My mother is …'),
  ]),
  review(6, [1, 1], 'Review: this is me', 'ستقدّم نفسك في دقيقتين دون قراءة.', [
    q('What is the man’s first name?', 'ما الاسم الشخصي للرجل؟', ['Walid', 'Tazi', 'Samir'], 0),
    q('What is his family name?', 'ما اسمه العائلي؟', ['Alaoui', 'Tazi', 'Berrada'], 1),
    q('What time of day is it?', 'في أي وقت من اليوم يجري الحوار؟', ['Morning', 'Night', 'Afternoon'], 2),
  ], [
    s('What’s your name? How do you spell it?', 'ما اسمك؟ وكيف تتهجّاه؟', 'My name is …'),
    s('How old are you?', 'كم عمرك؟', 'I’m …'),
    s('Where are you from?', 'من أين أنت؟', 'I’m from …'),
    s('What do you do?', 'ما هي مهنتك؟', 'I’m a …'),
    s('Tell me about your family.', 'حدثني عن عائلتك.', 'I have … My father is …'),
    s('What’s your phone number?', 'ما رقم هاتفك؟', 'It’s …'),
  ]),

  /* ── Block 2 ── */
  lesson(7, 6, 'Questions that open a talk', 'ستسأل وتجيب بـ where, why, who, how.', [
    q('Where is Sofia from?', 'من أين صوفيا؟', ['Fez', 'Larache', 'Rabat'], 1),
    q('Who does she live with?', 'مع من تسكن؟', ['With her sister', 'With her parents', 'Alone'], 0),
    q('How does she go to the hospital?', 'كيف تذهب إلى المستشفى؟', ['By bus', 'On foot', 'By taxi'], 2),
  ], [
    s('Where do you live? Who do you live with?', 'أين تسكن؟ ومع من؟', 'I live in … with …'),
    s('How do you go to work or school?', 'كيف تذهب إلى العمل أو المدرسة؟', 'By bus. / On foot.'),
    s('What do you do on the weekend?', 'ماذا تفعل في نهاية الأسبوع؟', 'I read and I go to …'),
  ]),
  { ...lesson(8, 7, 'Talking about another person', 'ستحكي يوم شخص آخر: he / she + s.', [
    q('Where does Salma live?', 'أين تسكن سلمى؟', ['In Kenitra', 'In Rabat', 'In Agadir'], 2),
    q('What time does she get up?', 'متى تستيقظ؟', ['At 7:00', 'At 5:30', 'At 9:00'], 0),
    q('How does she go to work?', 'كيف تذهب إلى العمل؟', ['By bus', 'By tram', 'By car'], 1),
  ], [
    s('What time do you get up?', 'متى تستيقظ؟', 'I get up at …'),
    s('Tell me about a friend. Where does your friend live?', 'حدثني عن صديق: أين يسكن؟', 'He / She lives in …'),
    s('What does your friend do every day?', 'ماذا يفعل صديقك كل يوم؟', 'He / She works … goes …'),
  ]) },
  lesson(9, 8, 'In the classroom', 'ستطلب المساعدة والأشياء في القسم بأدب.', [
    q('What day is it?', 'ما اليوم؟', ['Monday', 'Tuesday', 'Thursday'], 1),
    q('Which object does Ziad not know?', 'أي أداة لم يعرفها زياد؟', ['The calculator', 'The ruler', 'The eraser'], 0),
    q('What does Nour borrow?', 'ماذا استعارت نور؟', ['A pen', 'A ruler', 'An eraser'], 2),
  ], [
    s('You don’t understand. What do you say?', 'لم تفهم. ماذا تقول؟', 'Can you repeat that, please?'),
    s('You need a pen. Ask your classmate.', 'تحتاج قلما. اطلبه من زميلك.', 'Can I borrow your pen?'),
    s('What’s in your school bag?', 'ماذا يوجد في محفظتك؟', 'There is a … and a …'),
  ]),
  lesson(10, 9, 'News from home', 'ستتحدث عن أصدقائك وعائلتك في مكالمة.', [
    q('Julie is …', 'جولي …', ['English', 'Spanish', 'French'], 2),
    q('What does Yasmine cook sometimes?', 'ماذا تطبخ ياسمين أحيانا؟', ['Tagine', 'Pizza', 'Fish'], 0),
    q('When does Adam play football?', 'متى يلعب آدم كرة القدم؟', ['In the morning', 'In the afternoon', 'At night'], 1),
  ], [
    s('Tell me about a new friend.', 'حدثني عن صديق جديد.', 'His / Her name is … He / She is from …'),
    s('Do you cook? What do you cook?', 'هل تطبخ؟ ماذا تطبخ؟', 'Yes, I do. I cook …'),
    s('What does your brother or sister do?', 'ماذا يفعل أخوك أو أختك؟', 'He / She goes to … and …'),
  ]),
  lesson(11, 10, 'Where is it?', 'ستحدد أماكن الأشياء وتصف بيتك.', [
    q('Where are the keys in the end?', 'أين كانت المفاتيح في الأخير؟', ['On the table', 'Next to the TV', 'Under the sofa'], 1),
    q('Where is the phone?', 'أين الهاتف؟', ['In the bag', 'On the bed', 'In the kitchen'], 0),
    q('Where does Mum say to look?', 'أين قالت الأم أن يبحث؟', ['Under the bed', 'Behind the door', 'Under the sofa'], 2),
  ], [
    s('Where is your phone now?', 'أين هاتفك الآن؟', 'It’s on / in / under …'),
    s('Describe your house.', 'صف بيتك.', 'There is a living room …'),
    s('What is your favourite room? Why?', 'ما غرفتك المفضلة؟ ولماذا؟', 'My favourite room is … because …'),
  ]),
  review(12, [10, 1], 'Review: my world', 'ستحكي عن بيتك وأصحابك دون قراءة.', [
    q('What colour is the pen?', 'ما لون القلم؟', ['Blue', 'Black', 'Red'], 0),
    q('Where is the pen?', 'أين القلم؟', ['In the school bag', 'Under the chair', 'In the pencil case'], 1),
    q('What is the girl’s name?', 'ما اسم الفتاة؟', ['Nour', 'Hind', 'Lina'], 2),
  ], [
    s('Where do you live, and who with?', 'أين تسكن ومع من؟', 'I live in … with …'),
    s('Describe your room.', 'صف غرفتك.', 'There is a … next to …'),
    s('Tell me about your best friend.', 'حدثني عن أعز أصدقائك.', 'His / Her name is …'),
    s('What does your friend do every day?', 'ماذا يفعل صديقك كل يوم؟', 'He / She gets up … works …'),
    s('You can’t find your keys. Ask for help.', 'أضعت مفاتيحك. اطلب المساعدة.', 'Where are my keys? Are they …?'),
    s('Ask me three questions.', 'اطرح ثلاثة أسئلة.', 'Where …? What …? How …?'),
  ]),

  /* ── Block 3 ── */
  lesson(13, 11, 'My day and the time', 'ستحكي يومك من الصباح إلى النوم مع الساعة.', [
    q('What time does Khadija get up?', 'متى تستيقظ خديجة؟', ['At 7:00', 'At 5:00', 'At 3:00'], 1),
    q('How does she go to the hospital?', 'كيف تذهب إلى المستشفى؟', ['By bus', 'By taxi', 'On foot'], 0),
    q('What time does she go to bed?', 'متى تنام؟', ['At half past nine', 'At twelve', 'At half past ten'], 2),
  ], [
    s('What time do you get up?', 'متى تستيقظ؟', 'I get up at …'),
    s('What do you do before work or school?', 'ماذا تفعل قبل العمل أو الدراسة؟', 'I take a shower, have breakfast …'),
    s('What do you do in the evening?', 'ماذا تفعل في المساء؟', 'I … and I go to bed at …'),
  ]),
  lesson(14, 12, 'Making plans', 'ستقترح موعدا وتقبل أو تعتذر.', [
    q('What does Asmae do on Friday afternoon?', 'ماذا تفعل أسماء مساء الجمعة؟', ['She goes to the cinema.', 'She works.', 'She goes to the hammam.'], 2),
    q('Who does she visit on Sunday?', 'من تزور يوم الأحد؟', ['Her grandmother', 'Her sister', 'Her friend'], 0),
    q('When will they meet?', 'متى سيلتقيان؟', ['Sunday at five', 'Thursday at seven', 'Friday at seven'], 1),
  ], [
    s('What do you do on Friday?', 'ماذا تفعل يوم الجمعة؟', 'I usually …'),
    s('How often do you study English?', 'كم مرة تدرس الإنجليزية؟', 'Every day. / Twice a week.'),
    s('Invite a friend for Saturday.', 'ادع صديقا يوم السبت.', 'What about Saturday? Do you want to come?'),
  ]),
  lesson(15, 13, 'What’s for dinner?', 'ستقول ما تحب وما لا تحب من الأكل.', [
    q('What does Sami want first?', 'ماذا يريد سامي في البداية؟', ['Pizza', 'Fish', 'Salad'], 0),
    q('What is Rim’s favourite?', 'ما أكلة ريم المفضلة؟', ['Fish and rice', 'Roast chicken', 'Pizza'], 1),
    q('What is in the fridge?', 'ماذا يوجد في الثلاجة؟', ['Ice cream', 'Fruit', 'Chocolate cake'], 2),
  ], [
    s('What food do you like?', 'ما الأكل الذي تحبه؟', 'I like … and …'),
    s('What food don’t you like?', 'ما الأكل الذي لا تحبه؟', 'I don’t like …'),
    s('What’s your favourite dinner?', 'ما عشاؤك المفضل؟', 'My favourite dinner is …'),
  ]),
  lesson(16, 14, 'At the juice bar', 'ستطلب مشروبا وتدفع.', [
    q('What does Lamia order first?', 'ماذا طلبت لمياء أولا؟', ['A milkshake', 'An avocado juice', 'An orange juice'], 2),
    q('What don’t they have today?', 'ما الذي لا يوجد اليوم؟', ['Avocados', 'Bananas', 'Water'], 0),
    q('How much do they pay?', 'كم دفعا؟', ['35 dirhams', '45 dirhams', '55 dirhams'], 1),
  ], [
    s('Hello! What would you like to drink?', 'ماذا تود أن تشرب؟', 'A … please.'),
    s('Large or small? With sugar?', 'كبير أم صغير؟ بالسكر؟', 'Small, please. No sugar, thank you.'),
    s('What’s your favourite drink?', 'ما مشروبك المفضل؟', 'My favourite drink is …'),
  ]),
  lesson(17, 15, 'Shopping in the old medina', 'ستسأل عن الأشياء وأثمنتها.', [
    q('How much is each plate?', 'كم ثمن الطبق الواحد؟', ['150 dirhams', '18 dirhams', '80 dirhams'], 2),
    q('What are the bags made of?', 'مم صنعت الحقائب؟', ['Leather', 'Wool', 'Plastic'], 0),
    q('How will Emily go back to the hotel?', 'كيف ستعود إيميلي إلى الفندق؟', ['By bus', 'By taxi', 'On foot'], 1),
  ], [
    s('Point at something. Ask what it is.', 'أشر إلى شيء واسأل عنه.', 'What’s this? What’s that?'),
    s('Ask the price of two things.', 'اسأل عن ثمن شيئين.', 'How much is this …? How much are these …?'),
    s('How do you go to the market?', 'كيف تذهب إلى السوق؟', 'I go by … / on foot.'),
  ]),
  review(18, [15, 2], 'Review: a day in town', 'ستطلب في المقهى والمطعم وتحكي يومك.', [
    q('What does Chaimae order to eat?', 'ماذا طلبت شيماء للأكل؟', ['Chicken and rice', 'Fish and chips', 'Pizza'], 0),
    q('Does she like spicy food?', 'هل تحب الأكل الحار؟', ['Yes, she does.', 'No, she doesn’t.', 'Only sometimes.'], 1),
    q('How much is the meal?', 'كم ثمن الوجبة؟', ['16 dirhams', '45 dirhams', '60 dirhams'], 2),
  ], [
    s('Tell me about your day.', 'احك لي يومك.', 'I get up at … Then I …'),
    s('What do you usually do on the weekend?', 'ماذا تفعل عادة في نهاية الأسبوع؟', 'I usually …'),
    s('Order a meal and a drink.', 'اطلب وجبة ومشروبا.', 'I’d like … please.'),
    s('What food do you like, and what don’t you like?', 'ماذا تحب من الأكل وماذا لا تحب؟', 'I like … but I don’t like …'),
    s('Ask the price and pay.', 'اسأل عن الثمن وادفع.', 'How much is it? Here you are.'),
    s('Invite a friend to lunch.', 'ادع صديقا للغداء.', 'What about … at …?'),
  ]),

  /* ── Block 4 ── */
  lesson(19, 16, 'Asking the way', 'ستسأل عن مكان وتفهم الطريق.', [
    q('What is Leila looking for?', 'عم تبحث ليلى؟', ['A bank only', 'A post office', 'A pharmacy'], 1),
    q('The post office is … the park.', 'مكتب البريد … الحديقة.', ['opposite', 'behind', 'inside'], 0),
    q('How far is it?', 'كم يبعد؟', ['Fifteen minutes by bus', 'One hour on foot', 'Five minutes on foot'], 2),
  ], [
    s('Ask for the nearest bank.', 'اسأل عن أقرب بنك.', 'Excuse me, is there a bank near here?'),
    s('Explain the way from your home to a shop.', 'اشرح الطريق من بيتك إلى دكان.', 'Go straight on. Take the first …'),
    s('What is next to your house?', 'ماذا يوجد بجانب بيتك؟', 'There is a … next to my house.'),
  ]),
  lesson(20, 17, 'My neighbourhood', 'ستصف حيّك: ما يوجد فيه وما لا يوجد.', [
    q('How many shops are there?', 'كم عدد الدكاكين؟', ['Two', 'Three', 'Four'], 1),
    q('What isn’t there?', 'ما الذي لا يوجد؟', ['A gym', 'A park', 'A swimming pool'], 0),
    q('Where is the bus stop?', 'أين موقف الحافلة؟', ['Behind the market', 'Next to the park', 'In front of the building'], 2),
  ], [
    s('Do you like your neighbourhood? Why?', 'هل تحب حيّك؟ لماذا؟', 'Yes, I love it because …'),
    s('What is there near your home?', 'ماذا يوجد قرب بيتك؟', 'There is a … There are …'),
    s('What isn’t there?', 'ما الذي ينقص حيّك؟', 'There isn’t a … There aren’t any …'),
  ]),
  lesson(21, 18, 'What I can do', 'ستقول ما تستطيع فعله وتسأل غيرك.', [
    q('What can Ines do?', 'ماذا تستطيع إيناس أن تفعل؟', ['Play the guitar', 'Sing', 'Drive'], 1),
    q('What can Rayan cook?', 'ماذا يستطيع ريان أن يطبخ؟', ['Pasta and omelettes', 'Tagine', 'Pizza'], 0),
    q('Where will they go on Sunday?', 'أين سيذهبان يوم الأحد؟', ['To the cinema', 'To the park', 'To the pool'], 2),
  ], [
    s('Name three things you can do.', 'اذكر ثلاثة أشياء تستطيع فعلها.', 'I can … and I can …'),
    s('What can’t you do?', 'ما الذي لا تستطيع فعله؟', 'I can’t …'),
    s('Ask a friend about two skills.', 'اسأل صديقا عن مهارتين.', 'Can you …?'),
  ]),
  lesson(22, 19, 'My free time', 'ستتحدث عن هواياتك وهوايات عائلتك.', [
    q('What does Ayman like?', 'ماذا يحب أيمن؟', ['Reading and drawing', 'Cycling and taking photos', 'Video games'], 1),
    q('What does Malak’s dad like?', 'ماذا يحب والد ملك؟', ['Fishing', 'Gardening', 'Cooking'], 0),
    q('Where does he go?', 'إلى أين يذهب؟', ['To the sea', 'To the mountains', 'To the river'], 2),
  ], [
    s('What do you like doing in your free time?', 'ماذا تحب أن تفعل في وقت فراغك؟', 'I like …ing and …ing.'),
    s('What don’t you like?', 'ما الذي لا تحبه؟', 'I don’t like …ing.'),
    s('What do your parents like?', 'ماذا يحب والداك؟', 'My dad likes … My mum likes …'),
  ]),
  lesson(23, 20, 'At the pharmacy', 'ستشرح ما يؤلمك وتفهم التعليمات.', [
    q('What’s the matter with Yassine?', 'مم يشكو ياسين؟', ['A toothache', 'A stomach ache', 'A headache and a sore throat'], 2),
    q('When does he take the tablets?', 'متى يتناول الأقراص؟', ['After meals', 'Before meals', 'Only at night'], 0),
    q('How much does he pay?', 'كم دفع؟', ['25 dirhams', '45 dirhams', '54 dirhams'], 1),
  ], [
    s('What’s the matter?', 'ما بك؟', 'I have a headache / a cold …'),
    s('Ask how to take the medicine.', 'اسأل عن طريقة تناول الدواء.', 'How often do I take it?'),
    s('Give a sick friend advice.', 'انصح صديقا مريضا.', 'Drink a lot of water. Go to …'),
  ]),
  review(24, [20, 2], 'Review: helping each other', 'ستشرح طريقا ومرضا وهواية دون قراءة.', [
    q('Why can’t Taha come to class?', 'لماذا لا يستطيع طه الحضور؟', ['He is working.', 'He is sick.', 'He is travelling.'], 1),
    q('What does Taha ask for?', 'ماذا طلب طه؟', ['The homework', 'A book', 'Medicine'], 0),
    q('Which day does Basma ask about?', 'عن أي يوم سألت بسمة؟', ['Sunday', 'Monday', 'Saturday'], 2),
  ], [
    s('Someone is lost. Explain the way.', 'شخص تائه. اشرح له الطريق.', 'Go straight on. Then turn …'),
    s('Describe your neighbourhood.', 'صف حيّك.', 'There is … There are …'),
    s('What can you do well?', 'ما الذي تتقنه؟', 'I can … very well.'),
    s('What do you like doing?', 'ماذا تحب أن تفعل؟', 'I like …ing.'),
    s('You are sick. Phone your teacher.', 'أنت مريض. اتصل بأستاذك.', 'I can’t come today. I have …'),
    s('Ask a friend for help.', 'اطلب المساعدة من صديق.', 'Can you … please?'),
  ]),

  /* ── Block 5 ── */
  lesson(25, 21, 'In a clothes shop', 'ستشتري لباسا: المقاس واللون والثمن.', [
    q('What is Karim looking for?', 'عم يبحث كريم؟', ['A jacket', 'Jeans', 'Trainers'], 1),
    q('Which size fits him?', 'ما المقاس الذي ناسبه؟', ['Small', 'Medium', 'Large'], 0),
    q('How much are they?', 'كم ثمنها؟', ['130 dirhams', '320 dirhams', '230 dirhams'], 2),
  ], [
    s('Can I help you?', 'هل أساعدك؟', 'Yes, I’m looking for …'),
    s('What size are you, and what colour do you like?', 'ما مقاسك وما اللون الذي تحبه؟', 'I’m … I like …'),
    s('Ask to try it on, then pay.', 'اطلب تجربته ثم ادفع.', 'Can I try it on? Can I pay by card?'),
  ]),
  lesson(26, 22, 'On a video call', 'ستقول ما تفعله الآن وما يفعله من حولك.', [
    q('What is Adam making?', 'ماذا يطبخ آدم؟', ['Pasta', 'A tagine', 'A cake'], 1),
    q('What is his sister doing?', 'ماذا تفعل أخته؟', ['Sleeping', 'Studying', 'Cooking'], 0),
    q('What is wrong with Mum’s phone?', 'ما مشكل هاتف الأم؟', ['It is broken.', 'There is no Wi-Fi.', 'The battery is low.'], 2),
  ], [
    s('What are you doing now?', 'ماذا تفعل الآن؟', 'I’m sitting … I’m speaking …'),
    s('What is your family doing?', 'ماذا تفعل عائلتك الآن؟', 'My mother is …ing.'),
    s('End a call politely.', 'أنه المكالمة بأدب.', 'My battery is low. Talk to you later!'),
  ]),
  lesson(27, 23, 'Weather and a weekend trip', 'ستصف الطقس وتخطط لرحلة.', [
    q('What is the weather like in Chefchaouen today?', 'كيف الطقس اليوم في شفشاون؟', ['Sunny', 'Raining', 'Snowing'], 1),
    q('How warm is Sunday?', 'كم درجة الحرارة يوم الأحد؟', ['22 degrees', '12 degrees', '32 degrees'], 0),
    q('When do they go?', 'متى سيسافران؟', ['Friday night', 'Sunday morning', 'Saturday morning'], 2),
  ], [
    s('What’s the weather like today?', 'كيف الطقس اليوم؟', 'It’s sunny / cloudy …'),
    s('What do you do on a rainy day?', 'ماذا تفعل في يوم ممطر؟', 'I stay at home and …'),
    s('Suggest a weekend trip.', 'اقترح رحلة في نهاية الأسبوع.', 'Let’s go to … Take a …'),
  ]),
  lesson(28, 24, 'A job interview', 'ستجيب عن أسئلة مقابلة عمل بسيطة.', [
    q('Where does Sara work now?', 'أين تعمل سارة الآن؟', ['In an office', 'In a hotel', 'In a school'], 1),
    q('How many languages can she speak?', 'كم لغة تتكلم؟', ['Three', 'Two', 'Four'], 0),
    q('When does she start?', 'متى تبدأ؟', ['Tomorrow', 'Next month', 'On Monday'], 2),
  ], [
    s('Where do you work or study now?', 'أين تعمل أو تدرس الآن؟', 'I work in … / I study at …'),
    s('What languages can you speak?', 'ما اللغات التي تتكلمها؟', 'I can speak Arabic, …'),
    s('Why do you want this job?', 'لماذا تريد هذا العمل؟', 'I want to … because …'),
  ]),
  lesson(29, 25, 'An invitation', 'ستدعو وتقبل الدعوة وتتفق على الموعد.', [
    q('Who is getting married?', 'من سيتزوج؟', ['Nora', 'Salma’s sister', 'Salma’s cousin'], 1),
    q('What time does the wedding start?', 'متى يبدأ العرس؟', ['At eight in the evening', 'At five in the evening', 'At eight in the morning'], 0),
    q('What will Nora wear?', 'ماذا سترتدي نورا؟', ['A white dress', 'A jacket', 'A green kaftan'], 2),
  ], [
    s('Invite a friend to a party.', 'ادع صديقا إلى حفلة.', 'Would you like to come to …?'),
    s('Say when and where it is.', 'قل متى وأين.', 'It’s on … at … in …'),
    s('Accept an invitation. What can you bring?', 'اقبل دعوة. ماذا ستحضر؟', 'I’d love to! I can bring …'),
  ]),
  review(30, [25, 2], 'Final recording: I speak English', 'سجّل ثلاث دقائق عن نفسك، ثم قارنها باليوم الأول.', [
    q('Where does Younes work now?', 'أين يعمل يونس الآن؟', ['In a café', 'In a hotel', 'In a shop'], 0),
    q('Why does he want the new job?', 'لماذا يريد العمل الجديد؟', ['It is near home.', 'He likes meeting people.', 'He likes cooking.'], 1),
    q('Can he start on Monday?', 'هل يستطيع البدء يوم الاثنين؟', ['No, he can’t.', 'He doesn’t know.', 'Yes, he can.'], 2),
  ], [
    s('Introduce yourself: name, age, city, job.', 'قدّم نفسك: الاسم والعمر والمدينة والعمل.', 'Hi! My name is …'),
    s('Talk about your family.', 'تحدث عن عائلتك.', 'I have … My …'),
    s('Describe your home and neighbourhood.', 'صف بيتك وحيّك.', 'I live in … There is …'),
    s('Tell me about your day.', 'احك لي يومك.', 'I get up at …'),
    s('What do you like, and what can you do?', 'ماذا تحب وماذا تتقن؟', 'I like … I can …'),
    s('What is your plan for next month?', 'ما خطتك للشهر القادم؟', 'I want to …'),
  ]),
]

/** Each day ends with this, on video (face or faceless): the proof of the day. [seconds, task, Arabic] */
const CHALLENGES: [number, string, string][] = [
  [30, 'Say hello, say your name, spell it, and say “Nice to meet you”.', 'سلّم، قل اسمك، تهجَّه، وقل تشرفت بلقائك.'],
  [30, 'Say your age, then count from 1 to 20 without stopping.', 'قل عمرك ثم عدّ من 1 إلى 20 دون توقف.'],
  [45, 'Say where you are from, where you live and what you do.', 'قل من أين أنت، أين تسكن، وماذا تعمل.'],
  [45, 'Introduce yourself to a new classmate: name, city, age and job.', 'قدّم نفسك لزميل جديد: الاسم، المدينة، العمر والعمل.'],
  [45, 'Talk about your family: brothers, sisters and your parents’ jobs.', 'تحدث عن عائلتك: الإخوة وعمل الوالدين.'],
  [90, 'Week 1: introduce yourself completely, without reading.', 'تحدي الأسبوع: قدّم نفسك كاملا دون قراءة.'],
  [45, 'Ask five questions with where, who, why and how, then answer them.', 'اطرح خمسة أسئلة ثم أجب عنها.'],
  [60, 'Describe a friend’s day: he or she gets up, works, goes home.', 'احك يوم صديق لك.'],
  [45, 'Show five things from your bag or desk and name each one.', 'أرنا خمسة أشياء من محفظتك أو مكتبك وسمّها.'],
  [60, 'Leave a video message to a friend abroad with your family’s news.', 'أرسل رسالة فيديو لصديق في الخارج بأخبار عائلتك.'],
  [60, 'Give a tour of a room: say where five things are.', 'قم بجولة في غرفة وحدد أماكن خمسة أشياء.'],
  [90, 'Week 2: show your home and talk about the people in your life.', 'تحدي الأسبوع: أرنا بيتك وتحدث عن أهلك وأصدقائك.'],
  [60, 'Tell your day from morning to night, with the times.', 'احك يومك من الصباح إلى الليل مع الأوقات.'],
  [45, 'Invite a friend: say the day, the time and the place.', 'ادع صديقا: اليوم والساعة والمكان.'],
  [60, 'Open your kitchen: say what you like and don’t like to eat.', 'من مطبخك: ماذا تحب أن تأكل وماذا لا تحب.'],
  [45, 'Order a drink and a snack, ask the price and say thank you.', 'اطلب مشروبا وأكلة خفيفة واسأل عن الثمن.'],
  [60, 'Sell us three things: show each one and say its price.', 'بِع لنا ثلاثة أشياء: أرنا كل واحد وقل ثمنه.'],
  [90, 'Week 3: a day in town — your morning, a meal and some shopping.', 'تحدي الأسبوع: يوم في المدينة من الصباح إلى التسوق.'],
  [60, 'Explain the way from your door to a shop or a café.', 'اشرح الطريق من باب بيتك إلى دكان أو مقهى.'],
  [60, 'Show your neighbourhood from a window or the street and describe it.', 'أرنا حيّك من النافذة أو الشارع وصفه.'],
  [60, 'Say three things you can do and show one of them.', 'قل ثلاثة أشياء تستطيع فعلها وأرنا واحدا منها.'],
  [60, 'Present your hobby: what you like doing and when.', 'قدّم هوايتك: ماذا تحب ومتى تمارسها.'],
  [60, 'At the pharmacy: say what hurts and ask how to take the medicine.', 'في الصيدلية: قل ما يؤلمك واسأل عن الدواء.'],
  [90, 'Week 4: help a visitor — give directions, advice and an invitation.', 'تحدي الأسبوع: ساعد زائرا بالطريق والنصيحة والدعوة.'],
  [60, 'Show an item of clothing: colour, size, price and why you like it.', 'أرنا قطعة لباس: اللون والمقاس والثمن.'],
  [60, 'Film what is happening now and say what everyone is doing.', 'صوّر ما يحدث الآن وقل ماذا يفعل كل واحد.'],
  [60, 'Give a weather report and plan a weekend trip.', 'قدّم نشرة الطقس وخطط لرحلة.'],
  [90, 'Answer an interview: your job or studies, languages and why you.', 'أجب في مقابلة عمل: عملك، لغاتك، ولماذا أنت.'],
  [60, 'Invite us to a celebration: when, where, what to wear and bring.', 'ادعنا إلى حفل: متى وأين وماذا نلبس ونحضر.'],
  [180, 'Final video: three minutes about you and your life, without reading.', 'الفيديو الأخير: ثلاث دقائق عن نفسك وحياتك دون قراءة.'],
]

export interface Challenge { seconds: number; en: string; ar: string }
export const challengeOf = (day: number): Challenge => {
  const [seconds, en, ar] = CHALLENGES[day - 1]
  return { seconds, en, ar }
}

export const dayPlan = (day: number): DayPlan | undefined => DAYS.find(d => d.day === day)

export interface StepInfo { key: 'words' | 'listen' | 'shadow' | 'video' | 'challenge'; en: string; ar: string; min: number }

export const videosOf = (day: number): ShadowVideo[] => VIDEOS[day] ?? [FIRST_VIDEO]

/** The day's steps, in their fixed order. */
export function stepsOf(plan: DayPlan): StepInfo[] {
  const review = plan.kind === 'review'
  const phrases = !review && !!PHRASES[plan.lessons[0]]
  const steps: StepInfo[] = [
    { key: 'words', en: review ? 'Recall' : phrases ? 'Sentences' : 'Words', ar: review ? 'تذكّر الكلمات' : phrases ? 'الجمل' : 'الكلمات', min: review ? 5 : 4 },
    { key: 'listen', en: 'Listen', ar: 'استمع دون قراءة', min: 5 },
    { key: 'shadow', en: 'Shadow', ar: 'ردّد المحادثة', min: 6 },
  ]
  steps.push({ key: 'video', en: 'Video', ar: 'ردّد مع الفيديو', min: 6 })
  steps.push({ key: 'challenge', en: 'Video challenge', ar: 'تحدي اليوم بالفيديو', min: review ? 10 : 6 })
  return steps
}
