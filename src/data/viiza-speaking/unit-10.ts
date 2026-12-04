import { unit } from './build.ts'

export const UNIT_10 = unit({
  n: 10,
  head: 'Where do you see yourself? | أين ترى نفسك؟',
  promise: 'أن تتحدث عن خططك وأحلامك بثقة، وتفرق بين العزم والأمنية.',
  outcomes: `
    Say what you are going to do and when | أن تقول ما تنوي فعله ومتى
    Talk about hopes, dreams and ambitions | أن تتحدث عن آمالك وطموحاتك
    Say how sure you are about a plan | أن تبين مدى تأكدك من الخطة
    Ask about plans and encourage people | أن تسأل عن خطط غيرك وتشجعه`,
  stand: `
    Everyone needs a five-year plan.
    A safe job is better than a dream job.
    You are never too old to study.
    Money is the main reason people work.
    It's better to fail than never to try.`,
  talkFirst: `
    What did you want to be at ten? What happened?
    What is one thing you will definitely do this year?
    Who do you tell your plans to first?`,
  voices: `
    Chaimae, 23 | graduate · Meknes | {I'm going to} do a master's, {if} I get the grant. {If not}, I'll work for a year and try again.
    Abdellah, 40 | mechanic · Khemisset | {My dream is to} have my own garage. {I've been saving} for six years. Two more and I'm there.
    Soukaina, 31 | pharmacist · Rabat | {I haven't got a clue} where I'll be in five years, and {for once} I quite like that.
    Mrs Amrani, 58 | cook · Fes | The children have left. {I'm thinking of} giving classes. {Why not?} Fifty-eight is not a hundred.`,
  voiceTasks: `
    Encourage Mrs Amrani. Give her two good reasons.
    What advice would you give Chaimae about a plan B?
    Is Soukaina wise or careless? Explain.`,
  survey: `
    Have you got plans for next summer?
    Would you like to work for yourself?
    Are you saving for something?
    Would you move abroad for a job?`,
  words: [
    `Goals | الأهداف
      ambition | طموح | Her ambition is to be a judge.
      goal | هدف | My goal is to speak fluently.
      achieve | يحقق | You can achieve a lot in a year.
      succeed in | ينجح في | He succeeded in finding work.
      aim to | يهدف إلى | We aim to open in spring.
      set your heart on | يتعلق قلبه بـ | She's set her heart on medicine.
      give it a try | يجرب | I'll give it a try.`,
    `Study and work | الدراسة والعمل
      apply for | يقدم طلبا لـ | I'm applying for a grant.
      graduate | يتخرج | I graduate in July.
      training | تدريب | The training lasts six months.
      promotion | ترقية | He's hoping for a promotion.
      career | المسار المهني | It's a career with a future.
      self-employed | يعمل لحسابه | My father is self-employed.
      take a year off | يأخذ سنة راحة | She wants to take a year off.`,
    `Money and risk | المال والمخاطرة
      save up | يدخر | I'm saving up for a laptop.
      invest | يستثمر | He invested in new tools.
      loan | قرض | They took out a small loan.
      profit | ربح | There was no profit at first.
      income | دخل | I need a steady income.
      afford to | يقدر على | I can't afford to fail.
      set up | يؤسس | She set up her own business.`,
  ],
  collocations: `
    make plans | يضع خططا
    chase a dream | يطارد حلما
    take a risk | يخاطر
    earn a living | يكسب رزقه
    gain experience | يكتسب خبرة
    meet a deadline | يلتزم بالأجل
    change direction | يغير الاتجاه
    start from scratch | يبدأ من الصفر
    in the long run | على المدى البعيد`,
  functions: `
    Ask about plans | السؤال عن الخطط | What's the plan, then? | What are you going to do? | May I ask what your plans are?
    Firm intention | العزم الأكيد | I'm so doing it. | I'm going to apply. | I fully intend to apply.
    Fixed arrangement | موعد مرتب | I start Monday! | I'm starting on Monday. | I am due to start on Monday.
    Vague plan | خطة غير محددة | Might travel, dunno. | I'm thinking of travelling. | I am considering travelling.
    Hope | الأمل | Fingers crossed! | I hope to get in. | It is my hope to be accepted.
    Dream | الحلم | I'd kill for that! | I'd love to open a café. | It has long been my ambition.
    Say it depends | التعليق على شرط | We'll see. | It depends on the money. | That will depend on circumstances.
    Rule out | الاستبعاد | No chance. | I'm not going to do that. | I have no intention of doing so.
    Encourage | التشجيع | Go for it! | I'm sure you can do it. | I have every confidence in you.
    Wish luck | تمني التوفيق | Good luck! | I hope it goes well. | I wish you every success.`,
  linkers: `
    First of all, … | قبل كل شيء | First of all, I'll finish school.
    After that, … | بعد ذلك | After that, I'll look for work.
    So that … | لكي | I'm saving so that I can study.
    In order to … | من أجل أن | In order to apply, I need a B1.
    Sooner or later, … | عاجلا أو آجلا | Sooner or later, I'll do it.
    If all goes well, … | إن سارت الأمور بخير | If all goes well, I'll open in May.`,
  mistakes: `
    I will to study abroad. | I'm going to study abroad. | الفعل المساعد لا يليه حرف المصدر.
    I'm thinking to leave. | I'm thinking of leaving. | التفكير في الفعل يأتي بحرف جر.
    I hope you will can come. | I hope you can come. | لا نجمع بين فعلين مساعدين.
    When I will finish, … | When I finish, … | بعد ظرف الزمن نستعمل المضارع.`,
  talks: [
    {
      head: 'After the diploma | بعد الشهادة',
      setting: 'أب وابنته يتحدثان عن المستقبل بعد ظهور النتائج.',
      lines: `
        Father: Well, you've passed. {What now?}
        @ What now? | What is the next step?
        Meryem: I'm going to sleep for a week.
        Father: And after that?
        Meryem: {I'm thinking of} taking a year off.
        @ I'm thinking of … | Not decided yet.
        Father: A year? Doing what exactly?
        Meryem: Working at the radio station. They've offered me a place.
        Father: Paid?
        Meryem: A little. {The idea is to} get experience first.
        Father: And university?
        Meryem: {I'm definitely going to} apply next spring.
        @ definitely | There is no doubt. | بكل تأكيد
        Father: People who stop often don't go back.
        Meryem: I will. {I've set my heart on} journalism.
        Father: What if the radio keeps you?
        Meryem: {That would be a nice problem to have.}
        Father: I'd feel better with something in writing.
        Meryem: I'll show you the letter. {Does that help?}
        Father: It helps. {Have you told your mother?}
        Meryem: {I was hoping} you'd do that.
        @ I was hoping … | A soft way to ask a favour.`,
      after: `
        Defend a year off to a worried parent. Give a clear timetable.
        Say one firm plan, one vague plan and one dream.`,
      reply: `
        “What are you going to do now?” | First of all …
        “You'll never go back to study.” | I fully …
        “Have you decided?” | I'm thinking …`,
    },
    {
      head: 'The little business | المشروع الصغير',
      setting: 'عبد الله يشرح لأخيه المحاسب خطته لفتح ورشة.',
      lines: `
        Abdellah: I've found a place. I'm going to open in June.
        Brother: June this year? {Have you thought it through?}
        @ thought it through | Considered every detail.
        Abdellah: For six years.
        Brother: Rent?
        Abdellah: Three thousand a month, near the bus station.
        Brother: And how will you pay it before customers come?
        Abdellah: I've saved enough for eight months.
        Brother: {What if} it takes a year?
        @ What if …? | Test the plan with a problem.
        Abdellah: Then I'll fix taxis at night.
        Brother: You've got an answer for everything.
        Abdellah: {Not everything.} I need someone to do the accounts.
        Brother: Ah. So that's why there's tea.
        Abdellah: {I was going to ask} after the second glass.
        @ I was going to … | A plan before something happened.
        Brother: I'll do the first year for nothing.
        Abdellah: Really?
        Brother: {On one condition.} No loans without telling me.
        Abdellah: You have my word.
        Brother: Then {I wish you every success.} Pour the tea.`,
      after: `
        Present a small business in one minute. Answer three “What if?”s.
        Decide together: is Abdellah ready? Give reasons.`,
      reply: `
        “Have you thought about the rent?” | Yes. In order to …
        “What if nobody comes?” | If that happens, …
        “Good luck with it.” | Thank you. If all goes …`,
    },
    {
      head: 'The job abroad | عرض عمل بالخارج',
      setting: 'صديقتان، إحداهما تلقت عرض عمل خارج البلد.',
      lines: `
        Salma: They've offered me the job in Doha.
        Ghita: {That's amazing!} When do you start?
        Salma: September, if I say yes.
        Ghita: {If?} You've wanted this for years.
        Salma: I know. But Mum isn't well.
        Ghita: {What does she say?}
        Salma: Go. She says it in a very small voice.
        Ghita: {What are you leaning towards?}
        @ leaning towards | Which way are you going?
        Salma: Today I'm going. Yesterday I was staying.
        Ghita: What about a one-year contract?
        Salma: {I hadn't thought of asking.}
        Ghita: Ask. They can only say no.
        Salma: And my sister could move in with Mum.
        Ghita: {Would she?}
        Salma: She might, if I help with the rent.
        Ghita: {Then it isn't} all or nothing.
        @ all or nothing | Only two extreme choices.
        Salma: No. I'll talk to her tonight.
        Ghita: Whatever you decide, {I'm behind you.}
        @ I'm behind you. | You have my support. | أنا في صفك`,
      after: `
        Help a friend with a big decision. Ask, don't order.
        What would you do in Salma's place? Say how sure you are.`,
      reply: `
        “I've got a job offer abroad.” | That's … When …?
        “I can't decide.” | What are you …
        “Maybe I'll refuse.” | Before you do, …`,
    },
    {
      head: 'The interview question | سؤال المقابلة',
      setting: 'مقابلة عمل، والسؤال الشهير عن خمس سنوات. لغة رسمية.',
      lines: `
        Manager: {Where do you see yourself} in five years?
        @ Where do you see yourself …? | A common question.
        Yassine: {I hope to be} leading a small team.
        Manager: That's ambitious. How will you get there?
        Yassine: First of all, by learning this job properly.
        Manager: And after that?
        Yassine: {I intend to} take the project management course.
        @ I intend to … | A formal, firm plan.
        Manager: In your own time?
        Yassine: In the evenings. It starts in January.
        Manager: Do you plan to stay in this city?
        Yassine: {I have no intention of} leaving. My family is here.
        Manager: What if we asked you to travel?
        Yassine: {It would depend on} how often.
        Manager: Two weeks a year.
        Yassine: Then I'd be glad to.
        Manager: Any question for us?
        Yassine: {Might I ask} what training you offer?
        @ Might I ask …? | Very polite question.
        Manager: We'll cover that if you join us.
        Yassine: {I very much hope to.}`,
      after: `
        Answer the five-year question honestly in forty seconds.
        Which answers sound firm? Which sound careful? Why?
        Change roles and ask two harder questions.`,
      reply: `
        “Where will you be in five years?” | I hope …
        “How will you get there?” | First of all, …
        “Would you move for us?” | It would …`,
    },
  ],
  debate: {
    motion: 'Young people should work before university. | على الشباب أن يشتغلوا قبل الجامعة',
    a: {
      role: 'A · Work first', brief: 'You started work at eighteen.', points: `
        They learn the value of money.
        They choose studies more wisely.
        Employers like experience.
        Find one more argument yourself.`, useful: `
        In the long run, …
        That way, they know …
        I fully believe that …`,
    },
    b: {
      role: 'B · Study first', brief: 'You are a university lecturer.', points: `
        Study habits are easily lost.
        A degree opens better jobs.
        Many never go back.
        Find one more argument yourself.`, useful: `
        Sooner or later, they …
        It depends on the person, but …
        What if they never return?`,
    },
  },
  cards: `
    What will you be doing this time next year?
    Describe a dream you gave up. Would you try again?
    Is it risky or brave to leave a good job?
    What skill are you going to learn next?
    If money were no problem, what would you study?
    Should parents choose their children's studies?`,
  roleplay: {
    situation: 'You want to leave your studies to become a content creator. | تريد ترك الدراسة لصناعة المحتوى',
    a: 'You have followers and a plan. Explain what you are going to do, what you hope for and what you will do if it fails.',
    b: 'You are the older brother or sister. Ask careful questions, say how sure you are and suggest a safer way.',
    goal: 'Talk for four minutes. Agree on a plan with a date to check it.',
  },
  decide: { task: 'A fund will pay for one young person’s project. Choose it. | اختاروا مشروعا يستحق التمويل', items: 'a mobile bakery | a repair workshop | an online shop | a language club | an organic farm | a delivery service' },
  react: `
    “I'm going to give up my job tomorrow.”
    “I've no idea what to do with my life.”
    “I got into medical school!”
    “At my age it's too late.”`,
  mission: {
    question: 'Describe your life five years from now.', points: `
      one thing you are sure you will do
      one thing you hope for
      the steps you are going to take
      what could change your plan`,
  },
  check: `
    I gave a firm plan with a date
    I talked about a hope or dream
    I showed how sure I was
    I asked about someone's plans
    I encouraged another person`,
})
