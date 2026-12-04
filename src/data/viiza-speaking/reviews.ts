/**
 * The review that closes each part: one long conversation using the whole
 * part, then speaking work. Nothing is underlined in the conversation, because
 * finding the phrases is the task.
 */

export interface Review {
  part: number
  title: string
  titleAr: string
  setting: string
  lines: [who: string, text: string][]
  /** What the student looks for in the conversation. */
  find: string[]
  /** "What would you say?" */
  situations: string[]
  mission: { question: string; points: string[] }
}

interface Source {
  part: number
  head: string
  setting: string
  lines: string
  find: string
  situations: string
  mission: { question: string; points: string }
}

const rows = (block: string) => block.split('\n').map(l => l.trim()).filter(Boolean)

function review(s: Source): Review {
  const [title, titleAr] = s.head.split('|').map(x => x.trim())
  return {
    part: s.part, title, titleAr, setting: s.setting,
    lines: rows(s.lines).map(l => { const at = l.indexOf(': '); return [l.slice(0, at), l.slice(at + 2)] }),
    find: rows(s.find),
    situations: rows(s.situations),
    mission: { question: s.mission.question, points: rows(s.mission.points) },
  }
}

export const REVIEWS: Review[] = [
  review({
    part: 1,
    head: 'The reunion dinner | عشاء اللقاء',
    setting: 'عشاء يجمع زملاء دراسة بعد سنوات. هند تحضر معها زوجها الذي لا يعرف أحدا.',
    lines: `
      Hind: Samir! Is that you? I didn't recognise you without your hair.
      Samir: Hind! Long time no see. You haven't changed at all.
      Hind: I'd like you to meet my husband, Yassine.
      Samir: Nice to meet you. So you're the brave one.
      Yassine: Nice to meet you too. How do you two know each other?
      Samir: We shared a desk for three years. She copied everything.
      Hind: He's making it up. He was the one who copied.
      Yassine: What was she like at school?
      Samir: Very serious. The kind of person who coloured her timetable.
      Yassine: She still does. What about you? What do you do now?
      Samir: I teach sport. I used to hate running, believe it or not.
      Hind: You! You would hide in the library on race days.
      Samir: People change. I'm much more active than I was.
      Yassine: Do you still live in the old neighbourhood?
      Samir: No, it's not the same. There used to be a field. Now it's flats.
      Hind: Is Mrs Daoudi still alive? The history teacher?
      Samir: You won't believe what happened last month.
      Hind: Tell me.
      Samir: I was queuing at the post office when someone hit me with a bag.
      Yassine: You're joking!
      Samir: It was her. She said I was standing badly.
      Hind: That's exactly her. What did you do?
      Samir: I stood up straight and said, “Yes, Madam.”
      Yassine: After all these years?
      Samir: I'm still not used to being an adult near her.
      Hind: Anyway, we'd better say hello to the others.
      Samir: Of course. Let's catch up properly this week.
      Yassine: It was lovely talking to you.`,
    find: `
      Someone meets an old friend again
      Someone introduces another person
      Someone asks what a person was like
      Someone talks about a past habit
      Someone says a place has changed
      Someone starts a story
      Someone shows surprise
      Someone ends the conversation politely`,
    situations: `
      You meet your new neighbour on the stairs.
      You've forgotten a person's name.
      A friend asks what your boss is like.
      Someone says you are just like your father.
      Your child asks how you played without phones.
      A colleague says, “Guess what happened to me!”
      You didn't hear what someone said.
      You need to leave a long conversation.`,
    mission: { question: 'You are at the reunion. Talk about your life since school.', points: `
      greet two old classmates and introduce someone
      describe how one of you has changed
      share a memory that starts “Do you remember …?”
      tell one short story and end politely` },
  }),
  review({
    part: 2,
    head: 'The association meeting | اجتماع الجمعية',
    setting: 'أعضاء جمعية الحي يناقشون ماذا يفعلون بقاعة فارغة.',
    lines: `
      Chair: We have one empty room. What shall we do with it?
      Nadia: If you ask me, it should be a library.
      Omar: I'm afraid I see it differently. Nobody reads here.
      Nadia: What makes you say that?
      Omar: The young ones are on their phones all day.
      Salma: Sorry to interrupt, but my son reads every night.
      Omar: One boy.
      Nadia: Let me finish. A library is also a quiet place to study.
      Omar: Fair enough. But what about a sports room?
      Salma: I'm not very keen on that. It would be noisy.
      Chair: We haven't heard from you, Karim. Where do you stand?
      Karim: That's a good question. Let me think.
      Chair: Take your time.
      Karim: I'd rather have a room that can do both.
      Omar: Books and footballs? I can't see it.
      Karim: Not footballs. Chess, table tennis in the evenings, study by day.
      Nadia: I hadn't thought of it that way.
      Salma: Why don't we try it for three months?
      Omar: And who pays for the table?
      Salma: My brother has one. It's second-hand but sturdy.
      Omar: How much does he want for it?
      Salma: Nothing, if we give it a good home.
      Omar: Well, you've talked me into it. It's good value.
      Karim: What's more, parents could take turns to open the room.
      Nadia: I can highly recommend my aunt. She was a librarian.
      Chair: To sum up: study by day, games in the evening, a trial first.
      Omar: As long as nobody asks me to dust the books.
      Chair: Too late. You're first on the list.`,
    find: `
      Someone gives an opinion
      Someone disagrees politely
      Someone interrupts
      Someone keeps their turn
      Someone gains time to think
      Someone says what they prefer
      Someone suggests an idea
      Someone sums up the discussion`,
    situations: `
      A friend says phones are ruining children.
      Someone cuts in while you are speaking.
      You are asked a question you didn't expect.
      Your friends want a film you can't stand.
      A seller says it is the last one.
      You want to recommend your favourite café.
      One person has not spoken all evening.
      You agree with half of what you heard.`,
    mission: { question: 'Hold the meeting: your class has some money to improve one room.', points: `
      give your opinion with two reasons
      interrupt once, politely
      persuade someone who disagrees
      sum up and vote` },
  }),
  review({
    part: 3,
    head: 'Planning the trip | التخطيط للرحلة',
    setting: 'ثلاثة أصدقاء يخططون لعطلة قصيرة قبل أن يسافر أحدهم للعمل.',
    lines: `
      Anas: Are you two free the last weekend of May?
      Lina: Let me check. Saturday I am. Why?
      Anas: I'm going to start the new job in June. I'd like a trip first.
      Rim: Count me in. Where were you thinking?
      Anas: Have you ever been to Imilchil?
      Lina: No, never. Have you?
      Anas: Once, as a child. I've always wanted to go back.
      Rim: Isn't it freezing up there?
      Anas: In May it should be all right. It might be chilly at night.
      Lina: The forecast says there's a chance of showers.
      Anas: I doubt it'll rain all weekend.
      Lina: If it rains, the road could be closed.
      Anas: In that case, we'll stop in Midelt.
      Rim: What are you going to do about a car?
      Anas: I was hoping to borrow my uncle's. I'm seeing him tonight.
      Rim: And if he says no?
      Anas: Then we take the bus. Shall we say seven on Saturday?
      Lina: I'd love to, but I work until noon.
      Anas: Could we make it one o'clock instead?
      Lina: That suits me.
      Rim: So we'll probably arrive after dark.
      Anas: Chances are. I'll book the guesthouse today.
      Lina: What do you hope to do there?
      Anas: Walk by the lake and not think about my new boss.
      Rim: You'll do well. I have every confidence in you.
      Anas: Thanks. So that's Saturday, one o'clock, at the station.
      Lina: See you there. Don't be late.`,
    find: `
      Someone checks another person is free
      Someone accepts an invitation
      Someone asks about experience
      Someone says what is possible
      Someone talks about a firm plan
      Someone suggests another time
      Someone encourages a friend
      Someone confirms the arrangement`,
    situations: `
      You are invited on a day you are busy.
      A friend asks about your plans for next year.
      Someone is sure your team will lose.
      You are asked, “Have you ever flown?”
      You need to move a meeting to the evening.
      A friend is nervous about a new job.
      It may rain on the day of your picnic.
      You want to invite your teacher to a party.`,
    mission: { question: 'Plan a weekend for three people and sell it to the class.', points: `
      invite and agree a date
      say what you are going to do each day
      predict one problem and your answer to it
      mention a place one of you has visited` },
  }),
  review({
    part: 4,
    head: 'The first week at work | الأسبوع الأول',
    setting: 'موظف جديد في فندق صغير. زميلته تشرح له، والمديرة تطلب وتذكر.',
    lines: `
      Sofia: Welcome. Before we start, you have to wear this badge.
      Adam: All day?
      Sofia: All day. But you don't have to wear a tie.
      Adam: Do you mind if I leave my bag here?
      Sofia: Not at all. You're not allowed to keep it at the desk.
      Adam: Could you show me how the phone works?
      Sofia: Of course. First press this, then dial. Easy.
      Adam: And am I allowed to take calls from home?
      Sofia: Only if it's urgent.
      Manager: Sofia, could you give me a hand with these keys?
      Sofia: Leave it to me. Adam can take the desk.
      Adam: On my own? I'm not sure I can manage.
      Sofia: You'll get the hang of it. I'll be two minutes.
      Manager: Adam, a message. Mr Tazi said he would arrive late.
      Adam: Did he say what time?
      Manager: He told me to expect him after ten.
      Adam: Should I write it down?
      Manager: Please. And don't forget to tell the night porter.
      Adam: I won't. I promise.
      Manager: One more thing. He asked if we had a quiet room.
      Adam: Have we?
      Manager: Room six. Under no circumstances give him room two.
      Adam: Why not, if I may ask?
      Manager: It's above the kitchen. Remember to check the key.
      Adam: Would it be possible to leave at six on Friday?
      Manager: By all means, as long as someone covers for you.
      Sofia: I will. But you owe me a coffee.`,
    find: `
      Someone says what is compulsory
      Someone says what isn't necessary
      Someone asks permission
      Someone gives permission with a condition
      Someone asks for help
      Someone passes on a message
      Someone reports a question
      Someone makes a promise`,
    situations: `
      You want to borrow your friend's bike.
      A guest asks if smoking is allowed.
      Your neighbour's shopping looks heavy.
      You forgot to pay your friend back.
      You can't repair the thing you were asked to.
      Tell your brother what the doctor told you.
      You need Friday afternoon off.
      Remind a classmate about tomorrow's test.`,
    mission: { question: 'Train a new person at a place you know.', points: `
      give two rules and one thing that isn't necessary
      answer a request for permission
      show how to do one task, step by step
      leave a message and a reminder` },
  }),
  review({
    part: 5,
    head: 'A long evening | سهرة طويلة',
    setting: 'أختان على السطح: أخبار سارة، وقلق، ونصيحة، وتحذير.',
    lines: `
      Meryem: Guess what? I got the job at the clinic.
      Salma: Congratulations! You deserve it. I'm so proud of you.
      Meryem: Thank you. I had a lot of help.
      Salma: Don't be modest. When do you start?
      Meryem: Monday. But you don't seem very cheerful. What's up?
      Salma: Nothing. It's wonderful news.
      Meryem: Salma. You can tell me.
      Salma: I'm just overwhelmed. Exams, Mum's tests, no sleep.
      Meryem: Oh, you poor thing. That sounds really hard.
      Salma: I didn't want to spoil your evening.
      Meryem: You haven't. I'm here if you need me.
      Salma: What would you do?
      Meryem: Have you thought of talking to your tutor?
      Salma: She'll think I'm making excuses.
      Meryem: If I were you, I'd still ask. You've got nothing to lose.
      Salma: Maybe. I've also been offered some work online.
      Meryem: What kind of work?
      Salma: Liking videos. Very good money. I just pay to register.
      Meryem: Be careful. That doesn't sound right.
      Salma: They seem nice.
      Meryem: Whatever you do, don't send them money.
      Salma: You think it's a scam?
      Meryem: If you pay, you'll never see it again.
      Salma: All right. I'll delete the message.
      Meryem: Good. Now, you'd better eat something.
      Salma: You're going to be an excellent nurse.
      Meryem: That's very kind of you to say.`,
    find: `
      Someone congratulates
      Someone accepts praise modestly
      Someone notices something is wrong
      Someone shows sympathy
      Someone offers support
      Someone asks for advice
      Someone gives advice
      Someone warns about a risk`,
    situations: `
      Your cousin has just had twins.
      Someone praises a meal you cooked.
      A classmate is crying after an exam.
      A friend can't sleep before an interview.
      Your uncle wants to click a strange link.
      A friend wants to give up learning English.
      Your colleague's father has died.
      Someone is driving too fast.`,
    mission: { question: 'Visit a friend who has good news and a worry.', points: `
      congratulate and compliment
      notice the worry and ask about it
      sympathise, then advise
      warn about one possible mistake` },
  }),
  review({
    part: 6,
    head: 'The wedding that nearly failed | العرس الذي كاد يفشل',
    setting: 'يوم قبل العرس: خطأ في الطلبية، وخلاف، واعتذار.',
    lines: `
      Mother: I'm sorry to trouble you, but there's a problem with our order.
      Caterer: I'm sorry to hear that. What's wrong?
      Mother: I ordered food for eighty. Your paper says eighteen.
      Caterer: Let me look. Oh dear. The mistake is entirely ours.
      Mother: The wedding is tomorrow. This isn't good enough.
      Caterer: Please accept my apologies. Let me put it right.
      Bride: Mum, it's my fault. I sent the message with the number.
      Mother: You wrote eighteen?
      Bride: I didn't mean to. I should have checked it.
      Mother: If you'd read it once, we wouldn't be here.
      Bride: You said you would phone to confirm.
      Mother: I did say that.
      Caterer: Ladies, there's no point blaming each other.
      Bride: You're right. I'm sorry, Mum.
      Mother: I'm sorry too. I shouldn't have shouted.
      Caterer: So, if I understand correctly, you need sixty-two more.
      Mother: Can you do it?
      Caterer: Not the lamb for all. How about chicken for half?
      Mother: The family will talk.
      Bride: From their side, a full plate matters more.
      Mother: I could agree, provided that the older guests have lamb.
      Caterer: That's entirely acceptable. No extra charge for the trouble.
      Bride: Could you confirm that in writing?
      Caterer: Of course. This time, please read it.
      Mother: We'll both read it. Twice.
      Bride: Friends again?
      Mother: Come here. Of course.`,
    find: `
      Someone opens a complaint politely
      Someone apologises formally
      Someone takes the blame
      Someone regrets something
      Someone imagines a different past
      Someone checks they understood
      Someone offers a compromise
      Someone sets a condition`,
    situations: `
      You arrive an hour late for lunch.
      Your food order is wrong for the second time.
      You and a friend both want the same day off.
      You broke your host's glass.
      Someone apologises to you for a small thing.
      A shop refuses to give your money back.
      You wish you had studied something else.
      Two classmates are not speaking to each other.`,
    mission: { question: 'Something has gone wrong with an event. Sort it out together.', points: `
      complain clearly and calmly
      one person apologises and explains
      find a compromise and set a condition
      say what you should have done` },
  }),
]
