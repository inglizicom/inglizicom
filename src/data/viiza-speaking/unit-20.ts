import { unit } from './build.ts'

export const UNIT_20 = unit({
  n: 20,
  head: 'Be careful! | انتبه',
  promise: 'أن تحذر غيرك في الوقت المناسب، وتشرح الخطر دون تهويل.',
  outcomes: `
    Warn someone quickly and clearly | أن تحذر بسرعة ووضوح
    Explain what could happen | أن تشرح ما قد يحدث
    Take a warning seriously, or question it | أن تأخذ التحذير بجد أو تناقشه
    Spot and describe a scam | أن تكتشف الاحتيال وتصفه`,
  stand: `
    Most online offers are traps.
    Young people take too many risks.
    Parents worry more than they need to.
    Driving at night should be avoided.
    Careful people miss good chances.`,
  talkFirst: `
    Have you ever received a suspicious message?
    What did your mother always warn you about?
    Are you a careful person or a risk-taker?`,
  voices: `
    Samira, 48 | bank clerk · Kenitra | {Never give} your code to anyone. Not to us, not to your cousin. We {will never ask} for it.
    Aziz, 36 | lorry driver · Ouarzazate | On mountain roads, {watch out for} the first rain. The road looks fine. {It isn't.}
    Hajar, 21 | student · Fes | I {nearly fell for} a fake job. They wanted money first. {That's the giveaway.}
    Ba Lahcen, 66 | fisherman · Essaouira | My father said {“Mind the sea when it's quiet”}. Young men think quiet means safe.`,
  voiceTasks: `
    Which warning is most useful for you? Why?
    Explain to a relative what a scam looks like.
    What does Ba Lahcen mean? Give an example from life.`,
  survey: `
    Do you check who sent a message?
    Do you wear a seat belt in the back?
    Have you ever lost money in a trick?
    Would you swim where there's a warning sign?`,
  words: [
    `Scams | الاحتيال
      scam | عملية احتيال | It looks like a scam to me.
      suspicious | مشبوه | I got a suspicious message.
      password | كلمة السر | Never share your password.
      link | رابط | Don't click that link.
      fake | مزيف | The website was fake.
      fall for | ينخدع بـ | My uncle fell for it.
      report | يبلغ عن | Report it to your bank.`,
    `Danger | الخطر
      risk | خطر محتمل | There's a risk of fire.
      slippery | زلق | The steps are slippery.
      steep | شديد الانحدار | It's a very steep road.
      current | تيار | The current is strong here.
      tyre | إطار العجلة | Check your tyres first.
      overtake | يتجاوز بالسيارة | Don't overtake on bends.
      doze off | يغفو | He nearly dozed off.`,
    `Staying safe | السلامة
      beware of | يحذر من | Beware of pickpockets.
      avoid | يتجنب | Avoid the old bridge.
      double-check | يتأكد مرتين | Double-check the address.
      lock | يقفل | Did you lock the door?
      keep an eye out | يبقى متيقظا | Keep an eye out for animals.
      precaution | احتياط | Take a few precautions.
      too good to be true | أجمل من أن يصدق | It sounds too good to be true.`,
  ],
  collocations: `
    take a risk | يغامر
    run a risk | يعرض نفسه للخطر
    keep safe | يبقى سالما
    pay attention | ينتبه
    lose control | يفقد السيطرة
    hand over money | يسلم المال
    personal details | المعلومات الشخصية
    a red flag | علامة خطر
    better safe than sorry | الاحتياط واجب`,
  functions: `
    Urgent warning | تحذير عاجل | Watch it! | Look out! Mind the step. | Please take care on the stairs.
    Warn about a risk | التنبيه إلى خطر | Dodgy, that. | Be careful with that offer. | I would urge you to be cautious.
    Say don't | النهي | Don't you dare! | Whatever you do, don't click it. | You are strongly advised not to proceed.
    Explain the result | بيان العاقبة | You'll get burnt. | If you do, you might lose it all. | Failure to do so may result in loss.
    Threaten or insist | الإلحاح بشرط | Sit, or else! | Wear it, or we don't leave. | Unless you do so, we cannot continue.
    Remind of care | التذكير بالحذر | Easy does it. | Remember to check the mirrors. | Kindly ensure that it is locked.
    Show doubt | الشك | Smells fishy. | That doesn't sound right. | I have serious doubts about this.
    Take it seriously | الأخذ بالتحذير | Got it. | Thanks for warning me. | I am grateful for the warning.
    Brush it off | التهوين | Chill, it's fine. | I think you're worrying too much. | I believe the risk is rather small.
    Give an example | ضرب مثال | Same with my cousin! | That happened to a friend of mine. | There have been several such cases.`,
  linkers: `
    Or else … | وإلا | Slow down, or else we'll skid.
    Otherwise, … | وإن لم تفعل | Check it, otherwise you'll pay.
    Even if … | حتى لو | Even if they insist, say no.
    In case … | خشية | Take a torch in case it's dark.
    No matter how … | مهما بدا | No matter how nice they sound.
    The moment … | بمجرد أن | The moment they ask for money, stop.`,
  mistakes: `
    Don't to touch it. | Don't touch it. | النهي بالفعل مجردا.
    Be careful from the dog. | Watch out for the dog. | حرف الجر هنا مختلف.
    You will can fall. | You might fall. | للاحتمال فعل مساعد واحد.
    I was nearly falling for it. | I nearly fell for it. | ما كاد يقع يقال بالماضي البسيط.`,
  talks: [
    {
      head: 'The prize message | رسالة الجائزة',
      setting: 'أم سعيدة برسالة تقول إنها ربحت، وابنها يشك.',
      lines: `
        Mum: I've won! Fifty thousand dirhams!
        Son: Won what? Did you enter anything?
        Mum: No. That's the lovely part.
        Son: Mum, {that doesn't sound right.}
        @ that doesn't sound right | First doubt.
        Mum: It has the phone company's name.
        Son: Let me see. {Don't touch that link.}
        Mum: I only need to send a small fee.
        Son: {That's the oldest trick there is.}
        Mum: You think everything is a trick.
        Son: Look at the spelling. “Congratulatoins.”
        Mum: Anyone can make a mistake.
        Son: {Would a real company} ask winners to pay?
        @ Would a real company …? | Make them think.
        Mum: Well… no.
        Son: And {if you give them} your code, they'll empty the account.
        @ if you …, they'll … | Show the result.
        Mum: I've already sent my name.
        Son: Only your name?
        Mum: And my town.
        Son: All right. {Block the number} and don't answer again.
        Mum: Fifty thousand. I'd chosen the curtains.`,
      after: `
        Convince a relative that a message is a scam. Give three signs.
        Write a safe reply, or explain why not to reply at all.`,
      reply: `
        “I've won a car!” | That sounds …
        “It's only a small fee.” | Whatever you do, …
        “You worry too much.” | Better safe …`,
    },
    {
      head: 'Driving at night | السفر ليلا',
      setting: 'أب يوصي ابنته قبل رحلة طويلة بالسيارة.',
      lines: `
        Father: You're leaving now? It'll be dark in an hour.
        Daughter: I'll be fine. I know the road.
        Father: {Have you checked} the tyres?
        Daughter: Last week.
        Father: And the spare one?
        Daughter: …I know where it is.
        Father: {Watch out for} animals after Khenifra.
        @ Watch out for … | Warn about a danger ahead.
        Daughter: Yes, Dad.
        Father: Lorries without lights. Bends. Fog.
        Daughter: Anything else? Dragons?
        @ Dragons? | A joke about too many warnings.
        Father: {Don't laugh.} Your uncle dozed off on that road.
        Daughter: Was he all right?
        Father: He woke up in a field of onions.
        Daughter: I'll stop for coffee in Azrou.
        Father: {If you feel sleepy,} stop at once.
        @ at once | Immediately. | فورا
        Daughter: I promise.
        Father: And no phone, {no matter who calls.}
        Daughter: What if it's you?
        Father: {Especially if it's me.}
        Daughter: I'll message when I arrive.`,
      after: `
        Warn a traveller about a journey you know.
        Make the daughter question two warnings. The father explains.`,
      reply: `
        “I'll be fine.” | Even if …
        “I didn't check the tyres.” | You'd better …
        “I might answer one call.” | Whatever you …`,
    },
    {
      head: 'A risky offer | عرض محفوف بالمخاطر',
      setting: 'صديق متحمس لاستثمار يعد بأرباح سريعة.',
      lines: `
        Reda: Double your money in a month. Guaranteed.
        Amine: {Guaranteed by whom?}
        @ Guaranteed by whom? | Question the claim.
        Reda: By the man. He drives a very nice car.
        Amine: What does the money actually do?
        Reda: It grows. Something digital.
        Amine: {Be very careful,} Reda.
        Reda: My neighbour put in five thousand.
        Amine: Has he got it back?
        Reda: Not yet. But he's seen it on the screen.
        Amine: {Anyone can put numbers on a screen.}
        Reda: You'd say that about anything.
        Amine: I'd say it about this. {It's too good to be true.}
        Reda: Offers close tonight.
        Amine: {That's another red flag.}
        @ a red flag | A sign of danger. | علامة خطر
        Reda: So I just miss my chance?
        Amine: {If it's real, it'll wait} a week.
        @ If it's real | Test it with time.
        Reda: And if it's not?
        Amine: Then you've just saved five thousand.`,
      after: `
        One sells a “great opportunity”, one warns. Then swap.
        List every sign that this offer is dangerous.`,
      reply: `
        “It's guaranteed.” | Guaranteed by …?
        “It closes tonight.” | That's exactly …
        “Everyone is joining.” | Even if …`,
    },
    {
      head: 'The safety briefing | تعليمات قبل الرحلة',
      setting: 'مرشد جبلي يقدم تعليمات السلامة لمجموعة. لغة رسمية.',
      lines: `
        Guide: Before we set off, may I have your attention?
        Walker: Is the route dangerous?
        Guide: Not if you follow a few precautions.
        Walker: Such as?
        Guide: {Under no circumstances} leave the group.
        @ Under no circumstances | Never, whatever happens.
        Walker: Not even for a photo?
        Guide: Especially not for a photo.
        Guide: {Please be aware that} the rocks are loose.
        Walker: How loose?
        Guide: Test each one {before putting your weight on it.}
        Walker: And the weather?
        Guide: {Should the clouds gather,} we turn back.
        @ Should … gather | If they gather (formal).
        Walker: Even near the summit?
        Guide: Even ten metres from it.
        Walker: That seems rather strict.
        Guide: {It is for your own safety.}
        @ for your own safety | To protect you.
        Walker: Of course. Is there anything else?
        Guide: {Kindly check} your water. Two litres each.
        Walker: I've brought one litre and a camera.`,
      after: `
        Give a safety briefing for a boat, a factory or a school trip.
        Turn the formal warnings into what you'd shout to a friend.
        What should the walker do now? Advise and warn.`,
      reply: `
        “Can I walk ahead?” | Under no …
        “It's only a small cloud.” | Should it …
        “I only have one litre.” | In that case, …`,
    },
  ],
  debate: {
    motion: 'Parents should check their teenagers’ phones. | على الآباء مراقبة هواتف أبنائهم',
    a: {
      role: 'A · They should', brief: 'You are a worried parent.', points: `
        Strangers contact children.
        Teenagers don't see the risks.
        Parents are responsible.
        Find one more argument yourself.`, useful: `
        What if something happened?
        Better safe than sorry.
        Unless we look, …`,
    },
    b: {
      role: 'B · They shouldn’t', brief: 'You are a youth worker.', points: `
        It destroys trust.
        They will hide things better.
        Teaching works better than spying.
        Find one more argument yourself.`, useful: `
        I think you're worrying too much.
        Even if you check, …
        Talk to them, otherwise …`,
    },
  },
  cards: `
    What is the biggest risk you have ever taken?
    How can older people avoid online tricks?
    What warning do you wish you had listened to?
    Which road or place near you is dangerous?
    Is fear sometimes useful?
    What should every child know about safety?`,
  roleplay: {
    situation: 'A friend is about to send money for a flat seen only in photos. | صديق سيرسل مالا لشقة لم يرها',
    a: 'You love the flat and the price. The owner is abroad and in a hurry. Defend your choice.',
    b: 'You think it is a trap. Warn, explain what could happen, give an example and suggest safe steps.',
    goal: 'Talk for four minutes. Agree on what to do before paying anything.',
  },
  decide: { task: 'Agree on the most urgent safety message for your town. | اتفقوا على أهم رسالة توعوية لمدينتكم', items: 'online scams | speeding near schools | swimming in dams | gas heaters in winter | motorbikes without helmets | stray dogs' },
  react: `
    “I'm going to swim across the dam.”
    “They've asked for my bank code.”
    “I never wear a seat belt in town.”
    “Look, free phones! Click here.”`,
  mission: {
    question: 'Record a short warning for your community.', points: `
      the danger, in one clear sentence
      who is most at risk
      what could happen
      what to do and what never to do`,
  },
  check: `
    I warned quickly and clearly
    I explained a possible result
    I used “otherwise” or “or else”
    I questioned a suspicious claim
    I chose formal or friendly warnings`,
})
