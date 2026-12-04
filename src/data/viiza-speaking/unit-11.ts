import { unit } from './build.ts'

export const UNIT_11 = unit({
  n: 11,
  head: 'It might rain | قد تمطر',
  promise: 'أن تتوقع، وتقول مدى تأكدك، دون أن تبدو واثقا حيث لا ينبغي.',
  outcomes: `
    Predict what will probably happen | أن تتوقع ما سيحدث غالبا
    Say how possible or likely something is | أن تبين درجة الاحتمال
    Show that you are sure, or not sure | أن تظهر تأكدك أو ترددك
    Talk about life in the future | أن تتحدث عن الحياة في المستقبل`,
  stand: `
    The weather is changing, and fast.
    Robots will do most jobs one day.
    People will live to a hundred and twenty.
    We will stop using cash very soon.
    The future will be better than today.`,
  talkFirst: `
    Do you check the weather before you go out?
    What did you predict that actually happened?
    What will your town be like in twenty years?`,
  voices: `
    Hamid, 59 | farmer · Doukkala | I don't need an app. If the ants are busy, {it's bound to} rain. My son {doubts it}.
    Nisrine, 27 | weather researcher · Rabat | We never say “it will”. We say {there's a seventy per cent chance}. People still blame us.
    Walid, 21 | student · Tangier | {I reckon} phones will disappear. {We'll probably} wear something, like glasses.
    Fouzia, 46 | nurse · Errachidia | {I can't imagine} summers getting hotter, but {they may well}. We already sleep outside.`,
  voiceTasks: `
    Whose way of predicting do you trust most? Why?
    Disagree with Walid and give your own prediction.
    Ask Fouzia how life might change in twenty years.`,
  survey: `
    Do you think it will rain this week?
    Will your team win the next match?
    Will you live in the same town in 2040?
    Do you believe weather apps?`,
  words: [
    `Weather | الطقس
      forecast | نشرة الأحوال | The forecast says showers.
      shower | زخة مطر | There may be a shower later.
      heatwave | موجة حر | A heatwave is on the way.
      drought | جفاف | The drought hit the farms.
      flood | فيضان | Heavy rain caused floods.
      chilly | بارد قليلا | It gets chilly at night.
      clear up | يصفو الجو | It should clear up by noon.`,
    `The planet | البيئة
      climate | المناخ | The climate is changing.
      pollution | التلوث | Pollution is worse in winter.
      waste | النفايات | We produce too much waste.
      recycle | يعيد التدوير | Do you recycle plastic?
      solar power | الطاقة الشمسية | Solar power is growing fast.
      save water | يقتصد في الماء | We all need to save water.
      run out | ينفد | The wells may run out.`,
    `The future | المستقبل
      prediction | توقع | That's a bold prediction.
      likely | محتمل | Prices are likely to rise.
      unlikely | غير محتمل | Snow here is unlikely.
      chance | احتمال | There's a good chance we'll win.
      in decades | خلال عقود | It may happen in a few decades.
      replace | يعوض | Machines may replace drivers.
      invention | اختراع | It's a useful invention.`,
  ],
  collocations: `
    heavy rain | مطر غزير
    strong wind | ريح قوية
    global warming | الاحتباس الحراري
    stand a chance | له فرصة
    odds are | الغالب أن
    look promising | يبشر بخير
    take precautions | يتخذ الاحتياط
    in the near future | في المستقبل القريب
    against all odds | رغم كل التوقعات`,
  functions: `
    Ask what's coming | السؤال عن المتوقع | Reckon it'll rain? | Do you think it will rain? | What is your view of what might happen?
    Certain | اليقين | No doubt about it. | I'm sure it will. | It is bound to happen.
    Probable | الأمر الغالب | Probably, yeah. | It's likely to happen. | In all likelihood, it will occur.
    Possible | الأمر الممكن | Could be. | It might happen. | It is quite possible that it will.
    Doubtful | الأمر المستبعد | I doubt it. | I don't think it will. | It seems rather unlikely.
    Impossible | الأمر المستحيل | No way! | That won't happen. | I can see no possibility of that.
    Not know | عدم المعرفة | Who knows? | It's hard to say. | It is too early to tell.
    Hope | الأمل | Let's hope so! | I hope it won't. | One can only hope that is the case.
    Hedge | التحفظ | Maybe-ish. | As far as I know, … | To the best of my knowledge, …
    Warn of a result | التنبيه إلى النتيجة | You'll regret it! | If we do that, we may lose. | This could have serious consequences.`,
  linkers: `
    If … , … will … | إذا ... فسوف | If it rains, we'll stay in.
    In case … | خشية أن | Take a coat in case it rains.
    As a result, … | ونتيجة لذلك | As a result, prices will rise.
    By 2040, … | بحلول 2040 | By 2040, cars will be quieter.
    Chances are … | الأرجح أن | Chances are he'll be late.
    Then again, … | ومن جهة أخرى | Then again, I could be wrong.`,
  mistakes: `
    If it will rain, we'll stay. | If it rains, we'll stay. | فعل الشرط يأتي بالمضارع.
    It can rain tomorrow. | It might rain tomorrow. | للاحتمال في المستقبل فعل مساعد آخر.
    I think it won't happen. | I don't think it will happen. | النفي يقع على فعل التفكير.
    He is likely will come. | He is likely to come. | بعد هذه الصفة يأتي المصدر.`,
  talks: [
    {
      head: 'The trip to the mountain | رحلة الجبل',
      setting: 'أصدقاء يقررون هل يخرجون إلى الجبل غدا.',
      lines: `
        Amine: So, tomorrow. Seven o'clock. {All set?}
        @ All set? | Is everybody ready?
        Lina: Have you seen the sky?
        Amine: It's just a few clouds.
        Yahya: My app says sixty per cent rain.
        Amine: Your app said snow in July.
        Yahya: That was once.
        Lina: {Do you think it'll clear up?}
        Amine: {It's bound to.} It always does by ten.
        @ It's bound to. | It is certain to.
        Yahya: And if it doesn't?
        Amine: Then we'll get a bit wet.
        Lina: The path {could be} slippery.
        @ could be | It is possible. | قد يكون
        Amine: We'll take it slowly.
        Yahya: What about the river crossing?
        Amine: Ah. {That might be} a problem.
        Lina: {I doubt we'll} get across after heavy rain.
        @ I doubt … | I think probably not.
        Yahya: How about the cedar forest instead?
        Amine: {Chances are} it'll be sunny there and you'll blame me.`,
      after: `
        Plan an outing with a doubtful sky. Decide with reasons.
        Give three predictions: certain, possible and unlikely.`,
      reply: `
        “It's definitely going to rain.” | I'm not so sure. It might …
        “What if the bus is full?” | Then we …
        “We'll be home by six.” | I doubt …`,
    },
    {
      head: 'The final | المباراة النهائية',
      setting: 'أب وابنه يتوقعان نتيجة المباراة قبل ساعة من بدايتها.',
      lines: `
        Son: We're going to win. Three nil.
        Father: {I wouldn't be so sure.}
        @ I wouldn't be so sure. | A mild disagreement.
        Son: Their goalkeeper's injured.
        Father: Their second one is better.
        Son: Dad, {there's no way} we lose tonight.
        Father: You said that last year.
        Son: Last year was different.
        Father: {In what way?}
        Son: We had no defence.
        Father: And now?
        Son: Now we have half a defence.
        Father: {So it'll probably be} a draw.
        Son: If it's a draw, {it'll go to} penalties.
        Father: {In that case,} I'm leaving the room.
        @ In that case | If that happens.
        Son: You always leave. Then we score.
        Father: Then I'd better leave now.
        Son: {There's a good chance} that'll work.
        @ There's a good chance | It is quite likely.
        Father: Call me if it does. {I can't bear it.}
        @ I can't bear it. | The tension is too much.`,
      after: `
        Predict a real match or a competition. Defend your score.
        List every way of showing doubt in this conversation.`,
      reply: `
        “We're sure to win.” | I wouldn't …
        “It'll be penalties.” | In that case …
        “Their keeper is injured.” | Then again, …`,
    },
    {
      head: 'Life in twenty years | الحياة بعد عشرين سنة',
      setting: 'نقاش في استراحة العمل حول المستقبل.',
      lines: `
        Sara: My daughter asked if she'll need to drive.
        Karim: {Probably not.} Cars will drive themselves.
        Nabil: In Casablanca? At six o'clock? Never.
        Karim: It may take longer here.
        Sara: {What worries me} is the water.
        @ What worries me is … | Bring in your concern.
        Nabil: They're building plants to treat seawater.
        Sara: Will that be enough?
        Nabil: {As far as I know,} for the cities.
        @ As far as I know | I may not know everything.
        Karim: And the farms?
        Nabil: Farms will have to grow different things.
        Sara: {I can't imagine} life without oranges.
        Karim: You may pay for them like jewellery.
        Nabil: {Then again,} someone could invent something.
        @ Then again | But there is another possibility.
        Sara: You're very hopeful.
        Nabil: Someone has to be.
        Karim: By 2045, we'll {all be eating} insects.
        Sara: {Speak for yourself.}
        @ Speak for yourself. | That's your view, not mine.`,
      after: `
        Make five predictions about 2045. Your group votes on each.
        Find one worry and one hope. Explain both.`,
      reply: `
        “Nobody will drive in future.” | Maybe, but …
        “The water will run out.” | Not necessarily. …
        “We'll eat insects.” | Speak for …`,
    },
    {
      head: 'The evening forecast | نشرة المساء',
      setting: 'مذيع يستجوب خبيرة الأرصاد عن عطلة نهاية الأسبوع. لغة رسمية.',
      lines: `
        Presenter: What can we expect this weekend?
        Expert: Saturday is likely to be dry across the north.
        Presenter: And the south?
        Expert: {There is a strong possibility of} dust storms.
        @ a strong possibility of | It may well happen.
        Presenter: Should people cancel their journeys?
        Expert: Not necessarily. {It is too early to tell.}
        Presenter: When will we know more?
        Expert: By tomorrow noon we should have a clear picture.
        @ should have | We expect to have.
        Presenter: And Sunday?
        Expert: Heavy rain is expected in the Rif.
        Presenter: How heavy?
        Expert: {It could exceed} fifty millimetres.
        Presenter: Is there a risk of flooding?
        Expert: {In low areas, that cannot be ruled out.}
        @ cannot be ruled out | It is still possible.
        Presenter: What would you advise?
        Expert: Avoid river beds {in case} the water rises quickly.
        Presenter: So we can't plan the picnic?
        Expert: {To the best of my knowledge,} Saturday morning is safe.`,
      after: `
        Give a one-minute forecast for your region.
        Turn five formal predictions into everyday English.
        Interview the expert about next summer.`,
      reply: `
        “Will it rain on Sunday?” | It is likely …
        “Should we cancel?” | Not necessarily. …
        “Are you certain?” | It is too early …`,
    },
  ],
  debate: {
    motion: 'Technology will solve our climate problems. | ستحل التكنولوجيا مشاكل المناخ',
    a: {
      role: 'A · It will', brief: 'You are an engineer and an optimist.', points: `
        Solar power is getting cheaper.
        Seawater can be treated.
        We have solved hard problems before.
        Find one more argument yourself.`, useful: `
        There's every chance that …
        By 2040, we'll …
        I'm convinced it will.`,
    },
    b: {
      role: 'B · It won’t alone', brief: 'You are a farmer who has seen change.', points: `
        Habits must change too.
        New machines cost too much.
        We may be too late.
        Find one more argument yourself.`, useful: `
        I wouldn't be so sure.
        Even if it does, …
        It's unlikely unless …`,
    },
  },
  cards: `
    What job will not exist when your children grow up?
    What should we do now to save water at home?
    Describe a perfect day in the year 2050.
    Will people still learn languages in the future?
    What invention would make your life easier?
    Is it useful to worry about the future?`,
  roleplay: {
    situation: 'You are organising an outdoor wedding and the forecast is bad. | عرس في الهواء الطلق ونشرة سيئة',
    a: 'You want the garden. Say why you are sure it will be fine and what you will do if it isn’t.',
    b: 'You are the caterer. Explain what might happen, how likely it is and what precautions you advise.',
    goal: 'Talk for four minutes. Decide: garden, tent or hall.',
  },
  decide: { task: 'Which change will affect your town most by 2040? | ما التغير الأكثر تأثيرا في مدينتكم؟', items: 'less water | hotter summers | more cars | online work | more tourists | an older population' },
  react: `
    “Take an umbrella. It's going to pour.”
    “Money will disappear in five years.”
    “I'm sure I'll fail the test.”
    “Do you think they'll agree?”`,
  mission: {
    question: 'How will daily life change in your region by 2040?', points: `
      one thing that is bound to change
      one thing that might change
      one thing that probably won't
      your hope and your worry`,
  },
  check: `
    I made a clear prediction
    I used certain and possible forms
    I disagreed with a forecast politely
    I said “if …, … will …” correctly
    I admitted when I didn't know`,
})
