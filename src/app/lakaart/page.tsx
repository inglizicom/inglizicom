import React from 'react'
import Image from 'next/image'
import { Check, Eye, Headphones, Mic, X } from 'lucide-react'
import { BOOK_LEVELS, insidePages } from '@/data/books'
import { BUCKET, bookSections, clipPath, type Clip } from '@/data/level1-audio'
import { COURSE_ALONE_MAD, LAKAART_BUNDLE, LAKAART_PRICE_MAD, OFFER_ENDS_AR, lakaartOrderLink } from '@/data/lakaart-offer'
import { TalkDemo, WordDemo, StickyBuy, type DemoCard, type DemoLine } from './_Demo'
import { FaqList } from '@/components/site/kit'
import { Alive, CountUp, Drift, Equalizer, Float, Lift, LoopVideo, Marquee, ProgressBar, Reveal, ShineButton, Strike, Words } from './_Motion'

/**
 * /lakaart: the sales funnel of LA KAART ENGLISH, read top to bottom:
 *  1. hook and pain (what the visitor lives)  2. what they need to know (why school failed them: read, hear and say
 *  must happen together)  3. the demo, doing it for real (cards and a conversation with the book's own recordings, and
 *  a microphone)  4. the solution, the bundle with pictures of each part  5. who made it  6. the offer and price
 *  7. questions  8. the order.
 * Every action is one of two: hear it now (scroll to the demo) or order on WhatsApp. The price and the list live in
 * data/lakaart-offer.ts. The audio is the book's real lesson 1 recordings (data/level1-audio).
 */

const SUPA = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const url = (c: Clip, s: 'slow' | 'normal') => `${SUPA}/storage/v1/object/public/${BUCKET}/${clipPath(c, s)}`
const slug = (en: string) => en.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-')

const CARD_WORDS = ['Good morning', 'Good afternoon', 'Good evening', 'How are you?', 'Nice to meet you.', 'Goodbye / Bye', 'See you tomorrow.', 'Good night.']

function demoData() {
  const sections = bookSections(1)
  const words = sections.find(s => s.kind === 'words')!.clips
  const cards: DemoCard[] = CARD_WORDS.map(w => {
    const c = words.find(x => x.en === w)!
    return { en: c.en.replace(/\.$/, ''), ar: (c.ar ?? '').replace(/\s*\(.*\)/, ''), pic: `/books/lakaart/pictures/${slug(c.en)}.webp`, slow: url(c, 'slow'), normal: url(c, 'normal') }
  })
  const talk = sections.find(s => s.kind === 'talk')!.clips.slice(0, 6)
  const first = talk[0].speaker
  const lines: DemoLine[] = talk.map(c => ({ who: c.speaker ?? '', en: c.en, slow: url(c, 'slow'), normal: url(c, 'normal'), right: c.speaker !== first }))
  return { cards, lines }
}

const PAIN = [
  'درست الإنجليزية سنوات في المدرسة، وعند أول سؤال بسيط يتوقف لسانك.',
  'تقرأ الكلمة وتفهمها، لكنك لا تعرف كيف تُنطق، فتسكت خوفًا من الخطأ.',
  'حفظت قوائم من الكلمات ونسيتها بعد أسبوع.',
  'فتحت تطبيقات وفيديوهات كثيرة، وكلها تبدأ من حيث لا تعرف.',
  'تفهم عندما يتكلّم غيرك، لكنك لا تجد ما تقوله أنت.',
]

const KNOW = [
  { icon: Eye, t: 'العين وحدها لا تُعلّمك الكلام', d: 'أكثر ما درسته كان قراءة وكتابة. لذلك تعرف الكلمة على الورق ولا تخرج من فمك.' },
  { icon: Headphones, t: 'الأذن تسبق اللسان', d: 'لا تنطق ما لم تسمعه كما يُقال حقًّا. تحتاج صوتًا واضحًا تسمعه بطيئًا ثم عاديًّا.' },
  { icon: Mic, t: 'والنطق لا يأتي إلا بالنطق', d: 'لن تتكلّم حتى تتكلّم. تحتاج أن تكرّر بصوتك، في الدقيقة نفسها التي قرأت وسمعت فيها.' },
]

const FAQ = [
  { q: 'أنا لا أعرف شيئًا إطلاقًا. هل يناسبني؟', a: 'نعم، هذا المستوى مصمّم لك. يبدأ بالحروف والأصوات ثم الكلمات القصيرة، ولا يفترض أنك تعرف أي شيء.' },
  { q: 'هل الشرح بالعربية؟', a: 'نعم. الشرح والتعليمات والترجمة بالعربية، والإنجليزية للكلمات والجمل والمحادثات.' },
  { q: 'ماذا أستلم بالضبط؟', a: 'الدورة (دروس فيديو A0 → A1)، وثلاثة كتب مطبوعة (كتاب الطالب، التمارين، المفردات)، والكتاب التفاعلي، وصفحة التدريب بالصوت والتمارين والألعاب.' },
  { q: 'هل أتعلّم وحدي؟', a: 'تتعلّم بالدروس والكتب بالوتيرة التي تناسبك، وتجد متابعة في مجموعة الطلاب ومجموعة واتساب للممارسة. وإن أردت من يصحّح لك شخصيًّا، تجد حصصنا الخاصة.' },
  { q: 'كيف أطلب وأدفع؟', a: 'تضغط «اطلب الآن» فتفتح محادثة واتساب جاهزة. نؤكّد معك الطلب وطريقة الدفع والتوصيل، ثم يصلك الكتاب ويُفتح حسابك.' },
  { q: 'وبعد هذا المستوى؟', a: 'تنتقل إلى PIIRMI ENGLISH (A1 → A2)، ثم VIIZA ENGLISH (A2 → B1) للسفر والعمل.' },
]

export default function LaKaartFunnel() {
  const level = BOOK_LEVELS.find(l => l.id === 'lakaart')!
  const { cards, lines } = demoData()
  const order = lakaartOrderLink()
  const pages = insidePages('lakaart')
  const H2 = 'text-[27px] sm:text-[40px] font-extrabold leading-[1.45] text-[#0E1240]'
  const KICK = 'inline-flex items-center gap-2 text-[13px] font-extrabold text-[#A3262A]'
  const BUY = 'inline-flex items-center justify-center gap-2 rounded-sm bg-[#F2B300] hover:bg-[#FFC21A] text-[#0E1240] font-extrabold no-underline shadow-[0_4px_0_0_#8A6400] transition'

  return (
    <div className="bg-[#FBF6EC] text-slate-900 pb-20">
      <ProgressBar />
      {/* 1 · hook */}
      <header className="relative overflow-hidden bg-[#0E1240] border-b-[6px] border-[#A3262A] text-white">
        <Drift from={0} to={-160} className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#2B3FB5]/50 blur-3xl" />
        <Drift from={0} to={140} className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#A3262A]/45 blur-3xl" />
        <div className="relative max-w-[1100px] mx-auto px-5 pt-5 flex items-center justify-between">
          <span className="font-extrabold text-[17px]">إنجليزي<span className="text-[#F2B300]">.كوم</span></span>
          <a href={order} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold text-white/80 underline underline-offset-4">اطلب الباقة</a>
        </div>
        <div className="relative max-w-[1100px] mx-auto px-5 pt-10 pb-16 sm:pt-16 sm:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div className="text-center lg:text-right">
            <Reveal y={14}><p className="text-[13.5px] font-extrabold text-[#F2B300]">LA KAART ENGLISH · من الصفر</p></Reveal>
            <h1 className="mt-4 text-[31px] sm:text-[48px] font-extrabold leading-[1.5]">
              <Words text="سنوات من الإنجليزية في المدرسة…" delay={0.15} />
              <span className="block text-[#F2B300]">
                <Words text="وما زلت لا تقدر أن تقول" delay={0.7} />{' '}
                <bdi dir="ltr" className="inline-block whitespace-nowrap">Good morning</bdi>{' '}
                <Words text="بثقة؟" delay={1.5} />
              </span>
            </h1>
            <Reveal delay={1.4}>
              <p className="mt-5 text-[17px] sm:text-[20px] leading-relaxed text-white/85 max-w-[34rem] mx-auto lg:mx-0">
                المشكلة ليست فيك. درسوك بالعين فقط. هنا تقرأ وتسمع وتنطق <b className="text-white">في الوقت نفسه</b>، من أول صفحة.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <ShineButton href="#demo" className="text-[17px] px-9 py-4">اسمع وجرّب الآن، مجانًا ↓</ShineButton>
                <a href="#offer" className="text-[15px] font-bold text-white/85 underline underline-offset-4">أو شاهد ما في الباقة</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.5} x={-30} className="relative mx-auto w-full max-w-[470px]">
            <div className="relative border-4 border-white shadow-[12px_12px_0_0_#F2B300] bg-[#0E1240]">
              <video src="/lakaart/method.mp4" poster="/lakaart/method.jpg" autoPlay muted loop playsInline preload="auto" className="block w-full aspect-square object-cover" />
            </div>
            <Float amp={9} period={4.2} className="absolute -right-3 -top-5 sm:-right-8">
              <span className="block bg-[#F2B300] px-4 py-2 text-[15px] font-extrabold text-[#0E1240] shadow-[4px_4px_0_0_#0E1240]">👁 اقرأ</span>
            </Float>
            <Float amp={12} period={5.4} className="absolute -left-3 top-1/3 sm:-left-9">
              <span className="block bg-[#6FC3FF] px-4 py-2 text-[15px] font-extrabold text-[#0E1240] shadow-[4px_4px_0_0_#0E1240]">👂 اسمع</span>
            </Float>
            <Float amp={8} period={3.8} className="absolute -bottom-4 right-6 sm:right-2">
              <span className="block bg-[#FF7A7A] px-4 py-2 text-[15px] font-extrabold text-[#0E1240] shadow-[4px_4px_0_0_#0E1240]">🎤 تكلّم</span>
            </Float>
          </Reveal>
        </div>
        <Equalizer className="relative h-16 pb-1 opacity-80" />
      </header>

      <Marquee items={['Good morning', 'Hello', 'Nice to meet you', 'How are you?', 'See you tomorrow', 'Good night', 'My name is…', 'Thank you']} />

      <section className="bg-white border-b border-[#D9D2C3] px-5 py-9">
        <div className="max-w-[900px] mx-auto grid grid-cols-3 gap-4 text-center">
          {[[3000, '+', 'طالب تعلّم معنا'], [760, '+', 'كلمة بصورتها'], [5, '', 'أدوات في باقة واحدة']].map(([n, suf, t]) => (
            <Reveal key={String(t)}>
              <p className="text-[34px] sm:text-[52px] font-extrabold leading-none text-[#0E1240]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}><CountUp to={n as number} suffix={suf as string} /></p>
              <p className="mt-2 text-[13px] sm:text-[15px] font-bold text-[#A3262A]">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2 · pain */}
      <section className="relative overflow-hidden px-5 py-14 sm:py-24">
        <Drift from={40} to={-80} className="pointer-events-none absolute -left-24 top-20 h-[300px] w-[300px] rounded-full bg-[#A3262A]/10 blur-3xl" />
        <div className="relative max-w-[1000px] mx-auto">
          <Reveal><p className={KICK}>هل هذا أنت؟</p></Reveal>
          <h2 className={`${H2} mt-2`}><Words text="تعرف هذا الإحساس جيدًا" /></h2>
          <Reveal delay={0.1} className="mt-8">
            <div className="relative border-4 border-[#0E1240] bg-[#0B0F33] shadow-[14px_14px_0_0_#A3262A]">
              <LoopVideo src="/lakaart/pain.mp4" poster="/lakaart/pain.jpg" className="block w-full aspect-video object-cover" />
            </div>
          </Reveal>
          <ul className="mt-12 grid sm:grid-cols-2 gap-4">
            {PAIN.map((p, i) => (
              <Reveal key={p} x={i % 2 ? -50 : 50} y={0} delay={0.04}>
                <Lift>
                  <li className="relative h-full overflow-hidden bg-white border border-[#D9D2C3] border-r-4 border-r-[#A3262A] p-5 pr-5 text-[16.5px] font-bold leading-relaxed">
                    <span aria-hidden className="absolute -left-3 -top-5 text-[84px] font-extrabold leading-none text-[#A3262A]/10" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{i + 1}</span>
                    <span className="relative flex items-start gap-3">
                      <Alive delay={i * 0.3} className="mt-0.5 h-8 w-8 shrink-0 items-center justify-center bg-[#A3262A] text-white"><X size={20} strokeWidth={3.5} /></Alive>
                      {p}
                    </span>
                  </li>
                </Lift>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12">
            <p className="text-center text-[20px] sm:text-[28px] font-extrabold leading-relaxed text-[#0E1240]">
              وكل مرة تقول لنفسك: «<Strike>أنا لا أصلح للغات</Strike>».
            </p>
            <p className="mt-2 text-center text-[22px] sm:text-[32px] font-extrabold text-[#A3262A]">
              <Words text="وهذا غير صحيح." delay={0.2} />
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3 · what you need to know */}
      <section className="relative overflow-hidden bg-[#0E1240] border-y-[6px] border-[#A3262A] px-5 py-14 sm:py-24 text-white">
        <Drift from={60} to={-100} className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-[#6FC3FF]/15 blur-3xl" />
        <div className="relative max-w-[1000px] mx-auto">
          <Reveal><p className="inline-flex items-center gap-2 text-[13px] font-extrabold text-[#F2B300]">ما يجب أن تعرفه</p></Reveal>
          <h2 className="mt-2 text-[27px] sm:text-[40px] font-extrabold leading-[1.5]"><Words text="لماذا لم تنجح الطريقة القديمة؟" accentFrom={3} /></h2>
          <Reveal delay={0.1} className="mt-8">
            <div className="border-4 border-white bg-[#FBF6EC] shadow-[14px_14px_0_0_#F2B300]">
              <LoopVideo src="/lakaart/know.mp4" poster="/lakaart/know.jpg" className="block w-full aspect-video object-cover" />
            </div>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-4">
            {KNOW.map((k, i) => (
              <React.Fragment key={k.t}>
                <Reveal delay={i * 0.18} className="h-full">
                  <Lift className="h-full">
                    <div className="relative h-full overflow-hidden bg-white text-slate-900 border-t-[6px] border-[#F2B300] p-6">
                      <span aria-hidden className="absolute -left-2 -top-6 text-[110px] font-extrabold leading-none text-[#0E1240]/[0.06]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{i + 1}</span>
                      <Alive delay={i * 0.5} className="relative h-14 w-14 items-center justify-center bg-[#0E1240] text-[#F2B300]"><k.icon size={28} /></Alive>
                      <h3 className="relative mt-4 text-[19px] font-extrabold leading-snug text-[#0E1240]">{k.t}</h3>
                      <p className="relative mt-2 text-[15px] leading-relaxed text-[#454B6B]">{k.d}</p>
                    </div>
                  </Lift>
                </Reveal>
                {i < 2 && (
                  <Reveal delay={i * 0.18 + 0.2} className="hidden md:flex items-center">
                    <span className="flex h-12 w-12 items-center justify-center bg-[#F2B300] text-[28px] font-extrabold text-[#0E1240]">+</span>
                  </Reveal>
                )}
              </React.Fragment>
            ))}
          </div>
          <Reveal className="mt-12">
            <p className="text-center text-[22px] sm:text-[30px] font-extrabold leading-relaxed">
              الحل: <span className="text-[#F2B300]">أن تقرأ وتسمع وتنطق معًا</span>، في كل صفحة، من أول يوم.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4 · the demo */}
      <section id="demo" className="scroll-mt-4 px-5 py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto">
          <p className={KICK}>جرّب بنفسك الآن</p>
          <Reveal><h2 className={`${H2} mt-2`}>اقرأ… اسمع… كرّر. في ثلاثين ثانية</h2></Reveal>
          <p className="mt-3 text-[16.5px] leading-relaxed text-[#454B6B]">هذه صفحة حقيقية من الدرس الأول، بصوت الكتاب نفسه. اختر صورة، واسمعها، ثم كرّرها بصوتك.</p>
          <div className="mt-8"><Reveal><WordDemo cards={cards} /></Reveal></div>
          <p className="mt-12 text-[16.5px] leading-relaxed text-[#454B6B]">وهكذا تسمع محادثة كاملة بصوتين، وتعيدها دورًا بدور:</p>
          <div className="mt-4"><Reveal><TalkDemo lines={lines} /></Reveal></div>
        </div>
      </section>

      {/* where it takes you */}
      <section className="px-5 pb-14 sm:pb-20">
        <div className="max-w-[1100px] mx-auto">
          <h2 className={`${H2} text-center`}>وبعد أسابيع، تكون أنت من يتكلّم</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[['/home/art/cafe.jpg', 'تطلب في المقهى'], ['/home/art/souk.jpg', 'تسأل وتشتري'], ['/home/art/talk.jpg', 'تتعرّف على الناس'], ['/home/art/airport.jpg', 'تسافر بثقة']].map(([src, t], i) => (
              <Reveal key={t} delay={i * 0.1}><figure className="bg-white border border-[#D9D2C3] shadow-[5px_5px_0_0_#0E1240] transition-transform hover:-translate-y-1">
                <Image src={src} alt="" width={400} height={300} className="w-full aspect-[4/3] object-cover" />
                <figcaption className="p-3 text-center text-[14.5px] font-extrabold text-[#0E1240]">{t}</figcaption>
              </figure></Reveal>
            ))}
          </div>
          <ul className="mt-9 max-w-[640px] mx-auto space-y-2.5">
            {level.outcomes.map(o => (
              <li key={o} className="flex items-start gap-3 text-[16px] font-bold leading-relaxed">
                <span className="mt-1 w-6 h-6 shrink-0 bg-[#0E1240] text-[#F2B300] flex items-center justify-center"><Check size={15} strokeWidth={3.5} /></span> {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · the solution: the bundle */}
      <section className="bg-white border-y border-[#D9D2C3] px-5 py-14 sm:py-20">
        <div className="max-w-[1100px] mx-auto">
          <p className={KICK}>الحل</p>
          <h2 className={`${H2} mt-2`}>كل ما تحتاجه في باقة واحدة: LA KAART</h2>
          <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="grid grid-cols-3 gap-4">
                {level.books.map(b => (
                  <div key={b.kind} className="text-center">
                    <Image src={b.cover} alt={b.en} width={240} height={320} className="w-full aspect-[3/4] object-cover shadow-[6px_6px_0_0_#F2B300]" />
                    <p className="mt-3 text-[13.5px] font-extrabold text-[#0E1240]">{b.ar}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <Image src="/lakaart/app-home.png" alt="الكتاب التفاعلي" width={390} height={780} className="w-full border-2 border-[#0E1240] shadow-[6px_6px_0_0_#A3262A]" />
                <Image src="/lakaart/app-unit.png" alt="درس في الكتاب التفاعلي" width={390} height={780} className="w-full border-2 border-[#0E1240] shadow-[6px_6px_0_0_#A3262A]" />
              </div>
            </div>
            <ol className="space-y-4">
              {LAKAART_BUNDLE.map((b, i) => (
                <Reveal key={b.id} delay={0.05} x={40} y={0}>
                  <li className={`flex gap-4 border border-r-4 p-5 ${'star' in b ? 'bg-[#0E1240] text-white border-[#F2B300] border-r-[#F2B300]' : 'bg-[#FBF6EC] border-[#D9D2C3] border-r-[#0E1240]'}`}>
                    <span className={`shrink-0 w-10 h-10 flex items-center justify-center text-[18px] font-extrabold ${'star' in b ? 'bg-[#F2B300] text-[#0E1240]' : 'bg-[#0E1240] text-[#F2B300]'}`}>{i + 1}</span>
                    <div>
                      <h3 className={`text-[18px] font-extrabold ${'star' in b ? 'text-[#F2B300]' : 'text-[#0E1240]'}`}>{b.title}</h3>
                      <p className={`mt-1 text-[15px] leading-relaxed ${'star' in b ? 'text-white/85' : 'text-[#454B6B]'}`}>{b.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
              <li className="text-[15px] leading-relaxed text-[#454B6B] pr-2">
                يوم دراستك: <b className="text-[#0E1240]">تقرأ الصفحة، تمسح الرمز لتسمعها، ثم تفتح صفحة التدريب وتكرّر وتلعب</b>. بين الورق والهاتف، في عشرين دقيقة.
              </li>
            </ol>
          </div>
          <div className="mt-12 grid grid-cols-3 sm:grid-cols-6 gap-3">
            {pages.map((src, i) => (
              <Image key={src} src={src} alt={`صفحة ${i + 1}`} width={240} height={320} className="w-full aspect-[3/4] object-cover border border-[#D9D2C3]" />
            ))}
          </div>
          <p className="mt-3 text-center text-[13px] text-[#454B6B]">صفحات حقيقية من الكتاب</p>
        </div>
      </section>

      {/* 6 · who made it */}
      <section className="px-5 py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto grid sm:grid-cols-[200px_1fr] gap-7 items-center">
          <Image src="/home/teacher.jpg" alt="حمزة القصراوي" width={400} height={500} className="mx-auto w-[200px] border-4 border-white shadow-[8px_8px_0_0_#0E1240]" />
          <div>
            <p className={KICK}>من صنع هذه الكتب؟</p>
            <h2 className="mt-2 text-[24px] sm:text-[30px] font-extrabold leading-[1.5] text-[#0E1240]">حمزة القصراوي</h2>
            <p className="mt-3 text-[16px] leading-loose text-[#454B6B]">
              أعلّم الإنجليزية للمغاربة، داخل المغرب وخارجه، وتعلّم معنا أكثر من 3000 طالب. بنيت هذه الكتب من حاجة طلابي الفعلية: كلمات من حياتهم، وصورة لكل كلمة، وصوت يسمعونه ويكرّرونه، حتى يتكلّموا من أول أسبوع.
            </p>
          </div>
        </div>
      </section>

      {/* 7 · offer */}
      <section id="offer" className="relative overflow-hidden bg-[#0E1240] border-y-[6px] border-[#A3262A] px-5 py-14 sm:py-20 text-white">
        <Drift from={60} to={-90} className="pointer-events-none absolute -right-20 top-0 h-[360px] w-[360px] rounded-full bg-[#F2B300]/15 blur-3xl" />
        <div className="relative max-w-[660px] mx-auto text-center">
          <Reveal><p className="text-[13px] font-extrabold text-[#F2B300]">العرض</p>
          <h2 className="mt-2 text-[27px] sm:text-[38px] font-extrabold leading-[1.45]">باقة LA KAART ENGLISH كاملة</h2></Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="bg-white text-slate-900 border-t-[8px] border-[#F2B300] p-7 sm:p-9 text-right">
              <ul className="space-y-3">
                {LAKAART_BUNDLE.map(b => (
                  <li key={b.id} className="flex items-start gap-3 text-[16px] font-bold">
                    <span className="mt-1 w-6 h-6 shrink-0 bg-[#0E1240] text-[#F2B300] flex items-center justify-center"><Check size={15} strokeWidth={3.5} /></span>
                    <span>{b.title}{'star' in b && <span className="mr-2 inline-block bg-[#F2B300] px-2 py-0.5 text-[12px] font-extrabold text-[#0E1240]">تُباع وحدها بـ {COURSE_ALONE_MAD} د.م</span>}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-[#D9D2C3] pt-6 text-center">
                <p className="text-[14px] font-bold text-[#A3262A]">الدورة وحدها بـ {COURSE_ALONE_MAD} د.م، وفي الباقة معها كل ما سبق</p>
                <p className="mt-2 text-[64px] sm:text-[76px] font-extrabold leading-none text-[#0E1240]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}><CountUp to={LAKAART_PRICE_MAD} duration={2.2} /> <span className="text-[24px]">د.م</span></p>
                <p className="mt-3 inline-block bg-[#A3262A] px-3 py-1 text-[13px] font-extrabold text-white">السعر ساري {OFFER_ENDS_AR}</p>
                <p className="mt-2 text-[14px] text-[#454B6B]">دفعة واحدة. بلا اشتراك شهري ولا تجديد تلقائي.</p>
                <ShineButton href={order} className="mt-6 w-full text-[18px] py-4">اطلب الآن على واتساب</ShineButton>
                <a href="/lakart/1" className="mt-4 inline-block text-[14px] font-bold text-[#0E1240] underline underline-offset-4">أو افتح الدرس الأول مجانًا قبل أن تقرّر</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 · questions and the last call */}
      <section className="px-5 py-14 sm:py-20">
        <h2 className={`${H2} text-center`}>أسئلة قبل أن تطلب</h2>
        <div className="mt-9"><FaqList items={FAQ} moreHref={null} /></div>
        <div className="mt-12 text-center">
          <p className="text-[20px] sm:text-[24px] font-extrabold text-[#0E1240]">ابدأ اليوم من أول حرف. وبعد أسابيع، ستتكلّم.</p>
          <ShineButton href={order} className="mt-6 text-[18px] px-10 py-4">اطلب الباقة الآن</ShineButton>
        </div>
      </section>

      <footer className="px-5 pb-6 text-center text-[12.5px] text-[#454B6B]">© Inglizi.com · إنجليزي.كوم</footer>
      <StickyBuy price={LAKAART_PRICE_MAD} href={order} />
    </div>
  )
}
