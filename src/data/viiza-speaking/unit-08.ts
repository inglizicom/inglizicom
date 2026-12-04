import { unit } from './build.ts'

export const UNIT_08 = unit({
  n: 8,
  head: "Trust me, you'll love it | ثق بي ستعجبك",
  promise: 'أن تنصح بما تعرف، وتقنع دون إلحاح، وترد على المترددين.',
  outcomes: `
    Recommend something and say why | أن تنصح بشيء وتذكر السبب
    Suggest ideas in several ways | أن تقترح بأكثر من طريقة
    Persuade someone who is not sure | أن تقنع المتردد
    Say no to a sales pitch politely | أن ترفض عرضا تجاريا بأدب`,
  stand: `
    I trust friends more than online reviews.
    Cheap things cost more in the end.
    A good seller can sell anything to anyone.
    Advertisements don't influence me at all.
    It's better to buy second-hand.`,
  talkFirst: `
    What did a friend recommend that you loved?
    When did someone persuade you to buy something?
    Are you good at bargaining? What is your secret?`,
  voices: `
    Latifa, 55 | shopkeeper · Sefrou | I never push. I say, {“Feel that. You won't find better.”} Then I keep quiet and let the cloth talk.
    Amine, 28 | phone repairer · Casablanca | {If I were you,} I'd never buy a phone without checking the battery. {Trust me,} I see them every day.
    Rania, 34 | travel agent · Marrakesh | {Have you thought about} going in spring? That question sells more than any discount.
    Jalal, 22 | student · Settat | My friends {talked me into} a gym card. {I should have said no.} I've been twice.`,
  voiceTasks: `
    Whose method would work on you? Why?
    Help Jalal practise saying no. Give him three lines.
    Sell something on your desk the way Latifa would.`,
  survey: `
    Do you read reviews before buying?
    Can you say no to a good seller?
    Have you ever sold something online?
    Do you often recommend places to others?`,
  words: [
    `Quality | الجودة
      sturdy | متين | This table is very sturdy.
      fragile | سريع الكسر | The screen is rather fragile.
      long-lasting | يدوم طويلا | It has a long-lasting battery.
      brand new | جديد تماما | It's brand new, still boxed.
      second-hand | مستعمل | I bought it second-hand.
      in good condition | في حالة جيدة | It's in very good condition.
      handmade | مصنوع باليد | All our bags are handmade.`,
    `Price and offers | الثمن والعروض
      bargain | صفقة رابحة | At that price it's a bargain.
      overpriced | ثمنه مبالغ فيه | The coffee there is overpriced.
      discount | تخفيض | Is there a student discount?
      guarantee | ضمان | It has a one-year guarantee.
      value for money | جودة تستحق الثمن | It's great value for money.
      pay in instalments | يؤدي بالتقسيط | You can pay in instalments.
      deposit | عربون | I paid a small deposit.`,
    `Convincing | الإقناع
      persuade | يقنع بفعل شيء | She persuaded me to go.
      convince | يقنع بصحة أمر | You haven't convinced me.
      recommend | ينصح بـ | I recommend the fish soup.
      hesitate | يتردد | Don't hesitate, book now.
      tempted | تغريه الفكرة | I'm tempted, I must say.
      miss out | يفوت الفرصة | Come, or you'll miss out.
      give it a go | يجربه | Why not give it a go?`,
  ],
  collocations: `
    good value | يستحق ثمنه
    a special offer | عرض خاص
    word of mouth | الكلام المتناقل
    make an offer | يقدم عرضا
    meet halfway | يلتقيان في الوسط
    think it over | يتأمل قبل القرار
    twist someone's arm | يلح عليه
    take my word for it | صدقني
    highly recommended | موصى به بشدة`,
  functions: `
    Ask for a tip | طلب النصيحة | Any ideas? | Can you recommend somewhere? | Could you possibly recommend something?
    Recommend | التوصية | You've got to try it! | I'd really recommend it. | I can highly recommend it.
    Suggest | الاقتراح | How about a taxi? | Why don't we take a taxi? | Might I suggest taking a taxi?
    Suggest with care | اقتراح لطيف | Maybe try this? | Have you thought about …? | You may wish to consider …
    Persuade | الإقناع | Go on, you'll love it! | I'm sure you'd enjoy it. | I believe you would find it worthwhile.
    Add a reason | تدعيم السبب | And it's cheap! | What's more, it's cheap. | A further advantage is the price.
    Warn off | التحذير منه | Don't bother. | I wouldn't, if I were you. | I would advise against it.
    Hesitate | التردد | Dunno … | I'm not sure about it. | I have some reservations.
    Give in | الاقتناع | Oh, go on then. | You've talked me into it. | You have persuaded me.
    Say no | الرفض | Nah, I'm good. | I think I'll leave it, thanks. | Thank you, but I'll have to decline.`,
  linkers: `
    What's more, … | وأكثر من ذلك | What's more, delivery is free.
    Not only that, … | ليس هذا فقط | Not only that, it's near.
    Admittedly, … | صحيح أن | Admittedly, it isn't cheap.
    Even so, … | ومع ذلك | Even so, it's worth it.
    That way, … | وبهذه الطريقة | That way, you save time.
    Besides, … | ثم إن | Besides, you deserve it.`,
  mistakes: `
    I recommend you to go. | I recommend going. | هذا الفعل يتبعه المصدر المنتهي باللاحقة.
    He suggested me a hotel. | He suggested a hotel to me. | الشخص لا يأتي مباشرة بعد الفعل.
    Why you don't try it? | Why don't you try it? | الفعل المساعد يسبق الفاعل في السؤال.
    How about to go by train? | How about going by train? | بعد حرف الجر يأتي الاسم أو المصدر.`,
  talks: [
    {
      head: 'You have to see this place | عليك أن تزور هذا المكان',
      setting: 'سلوى تنصح زميلها بمدينة صغيرة لقضاء ثلاثة أيام.',
      lines: `
        Hatim: I've got three days off. {Any ideas?}
        @ Any ideas? | The easy way to ask for suggestions.
        Salwa: {Have you been to} Chefchaouen?
        Hatim: The blue town? Isn't it full of tourists?
        Salwa: In August, yes. {Why not go} on a weekday?
        @ Why not …? | A light, friendly suggestion.
        Hatim: Is there anything to do apart from taking photos?
        Salwa: Loads. {You've got to} walk up to the old mosque.
        @ You've got to … | A very strong recommendation.
        Hatim: I'm not much of a walker.
        Salwa: It's twenty minutes. The view is worth every step.
        Hatim: And where would I stay?
        Salwa: {I can recommend} a family guesthouse. Dar Amal.
        Hatim: Expensive?
        Salwa: {Great value.} Breakfast included, and what a breakfast.
        Hatim: You're not on commission, are you?
        Salwa: I wish. {Just take my word for it.}
        @ take my word for it | Believe me.
        Hatim: All right, {you've talked me into it.}
        Salwa: Good. Bring me back some goat cheese.
        Hatim: Ah. {So that's what this is about.}`,
      after: `
        Recommend a place in your region. Give three reasons.
        Your partner hates every idea. Keep trying politely.`,
      reply: `
        “Where should I go this weekend?” | Have you thought …
        “Isn't it very touristy?” | Admittedly, …
        “I'm not much of a walker.” | Even so, …`,
    },
    {
      head: 'Selling the old phone | بيع الهاتف القديم',
      setting: 'مشتر يعاين هاتفا مستعملا ويفاوض صاحبته على الثمن.',
      lines: `
        Karim: So this is the phone. How old is it?
        Hind: Eighteen months. {As you can see,} not a scratch.
        @ As you can see | Make them check with their eyes.
        Karim: What about the battery?
        Hind: It lasts all day. I've never had a problem.
        Karim: Why are you selling it, then?
        Hind: My company gave me a new one.
        Karim: I see. {Would you take} a thousand?
        @ Would you take …? | A polite first offer.
        Hind: A thousand? It's worth far more than that.
        Karim: It hasn't got a box.
        Hind: It has a charger, a cover and a guarantee.
        Karim: Until when?
        Hind: June. {You won't find a better deal.}
        Karim: Twelve hundred. {That's my limit.}
        @ That's my limit. | I will not pay more.
        Hind: {Let's meet halfway.} Thirteen.
        @ meet halfway | Both give up a little.
        Karim: Twelve fifty, and you keep the cover.
        Hind: You don't like the cover?
        Karim: It has a pink rabbit on it.
        Hind: {Fair enough.} Twelve fifty. Deal.`,
      after: `
        Sell something you really own. Your partner finds two faults.
        Replace the offers with stronger and softer ones.`,
      reply: `
        “It's too expensive.” | Admittedly, but …
        “Would you take half?” | I'm afraid …
        “It hasn't got a box.” | Not only that …`,
    },
    {
      head: 'Changing her mind | إقناع المترددة',
      setting: 'ريم تحاول إقناع صديقتها بالتسجيل في دورة طبخ.',
      lines: `
        Reem: There's a cooking course on Mondays. {Come with me.}
        Nour: Me? I can't boil water.
        Reem: {That's exactly why you should.}
        Nour: I haven't got time.
        Reem: It's two hours. {You spend more} on your phone.
        Nour: That's unfair. And true.
        Reem: {Just think:} you could cook for your parents.
        @ Just think: | Help them picture the good side.
        Nour: They'd call a doctor.
        Reem: The first lesson is free. {What have you got to lose?}
        @ What have you got to lose? | There's no risk.
        Nour: My dignity.
        Reem: Nobody there can cook. That's the point of it.
        Nour: {I don't know…} What if I hate it?
        Reem: Then you stop, and {I'll never mention it again.}
        Nour: Never?
        Reem: Well, not often.
        Nour: And you're paying for the coffee afterwards.
        Reem: {If that's what it takes.}
        @ If that's what it takes | I accept your condition.
        Nour: All right. {One lesson.} Don't look so pleased.`,
      after: `
        Persuade your partner to join something. Answer three excuses.
        Say which of Reem's arguments is strongest, and why.`,
      reply: `
        “I haven't got time.” | It's only …
        “What if I hate it?” | Then …
        “I can't even boil water.” | That's exactly …`,
    },
    {
      head: 'The proposal | العرض أمام الإدارة',
      setting: 'موظفة تقترح على مديرها نظام الحجز عبر الإنترنت. لغة رسمية.',
      lines: `
        Salma: {May I suggest} a small change to our bookings?
        Director: I'm listening.
        Salma: At present, patients phone us. {Many give up.}
        Director: What do you propose?
        Salma: {We might consider} booking online.
        @ We might consider | A careful business suggestion.
        Director: Our older patients won't like that.
        Salma: {Admittedly,} some won't. The phone would remain.
        @ Admittedly | Accept a weak point first.
        Director: And the cost?
        Salma: Less than one salary a year.
        Director: {I have some reservations.} What if it fails?
        Salma: We could try it for three months.
        Director: In one department only?
        Salma: Exactly. {That way,} the risk is small.
        @ That way | By doing it like that.
        Director: What's in it for the patients?
        Salma: No waiting. {What's more,} they can book at night.
        Director: You make a good case. Send me the figures.
        Salma: {They're already in your inbox.}
        Director: In that case, I'd better read them.`,
      after: `
        Propose one change at your school or work. Answer two doubts.
        Turn three formal suggestions into friendly ones.
        Why does Salma admit a weak point? Give another example.`,
      reply: `
        “It will cost too much.” | Admittedly, …
        “What if it fails?” | We could try …
        “Why should we change?” | At present, …`,
    },
  ],
  debate: {
    motion: 'Advertising does more harm than good. | الإشهار ضرره أكثر من نفعه',
    a: {
      role: 'A · More harm', brief: 'You are tired of being sold to.', points: `
        It makes us want useless things.
        Children believe what they see.
        It adds to the price we pay.
        Find one more argument yourself.`, useful: `
        I'd argue that …
        Just think about …
        Take my word for it, …`,
    },
    b: {
      role: 'B · More good', brief: 'You run a small business.', points: `
        New shops need to be known.
        It informs people of offers.
        It pays for free programmes.
        Find one more argument yourself.`, useful: `
        Admittedly, but even so …
        What's more, …
        Have you thought about …?`,
    },
  },
  cards: `
    Recommend one dish from your region to a foreign guest.
    What would you never buy second-hand? Why?
    Sell your town to someone thinking of moving there.
    Which app would you recommend to your parents?
    Have you ever regretted following advice?
    What makes you trust a seller?`,
  roleplay: {
    situation: 'A salesperson offers you a yearly gym card. | بائع يعرض عليك اشتراكا سنويا في قاعة رياضة',
    a: 'You are the seller. Ask what the customer wants, recommend a card, give three advantages and handle every excuse politely.',
    b: 'You are interested but careful with money. Hesitate, ask about the price and the conditions, and say no if you are not sure.',
    goal: 'Talk for four minutes. B decides at the end and explains the choice.',
  },
  decide: { task: 'A visitor has one day in your town. Agree on one thing to recommend. | اتفقوا على توصية واحدة للزائر', items: 'the old market | the local bakery | the view at sunset | a craft workshop | the public garden | a family restaurant' },
  react: `
    “Don't bother with that film.”
    “Buy it now, it's the last one!”
    “I only trust expensive brands.”
    “Why don't you sell your car?”`,
  mission: {
    question: 'Persuade a friend to try something you love.', points: `
      what it is and why you love it
      two advantages for your friend
      one doubt they may have, and your answer
      a friendly final push`,
  },
  check: `
    I recommended with reasons
    I suggested in two different ways
    I answered a doubt before pushing
    I refused an offer politely
    I used friendly and formal language`,
})
