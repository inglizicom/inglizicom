import Image from 'next/image'
import { Check } from 'lucide-react'
import { BOOK_LEVELS, insidePages } from '@/data/books'
import { OFFER_ENDS_AR, PIIRMI_BUNDLE, PIIRMI_PRICE_MAD, PIIRMI_UNITS, piirmiOrderLink } from '@/data/piirmi-offer'
import { FaqList } from '@/components/site/kit'
import { Drift, Float, Lift, Marquee, ProgressBar, Reveal, ShineButton, Words } from '../lakaart/_Motion'

/**
 * /piirmi-english: the PIIRMI sales funnel, A1 → A2. Same road as /lakaart (hook, pain, the solution, the units, the
 * bundle, who made it, the offer, questions) in PIIRMI's own colours: blue #1F2A5C, mustard #E0A11A, burgundy #7A1F2C
 * on cream. Offer data lives in data/piirmi-offer.ts.
 */

const PAIN = [
  'تعرف الأساسيات، لكن في المقهى أو الصيدلية يضيع منك ما تريد قوله.',
  'تفهم الجملة المكتوبة، ولا تفهم الجواب حين يُقال لك بسرعة.',
  'تحتاج الإنجليزية في السفر والعمل، ولا تجد كتابًا يعلّمك مواقف حياتك أنت.',
  'تحفظ كلمات متفرّقة، ولا تعرف كيف تركّبها في جملة تنفع.',
]

const FAQ = [
  { q: 'هل يناسبني إن لم أدرس المستوى الأول؟', a: 'يناسب من يعرف الأساسيات: التحيّات، والأرقام، وجملًا قصيرة. إن كنت تبدأ من الصفر فابدأ بـ LA KAART ثم تنتقل إلى هنا.' },
  { q: 'هل الشرح بالعربية؟', a: 'نعم. التعليمات والترجمة بالعربية، والإنجليزية للعبارات والمحادثات.' },
  { q: 'ماذا أستلم بالضبط؟', a: 'ثلاثة كتب مطبوعة (كتاب الطالب، التمارين، المفردات)، والكتاب التفاعلي بالصوت، وصفحة التدريب.' },
  { q: 'كيف أطلب وأدفع؟', a: 'تضغط «اطلب الآن» فتفتح محادثة واتساب جاهزة. نؤكّد معك الطلب وطريقة الدفع والتوصيل.' },
  { q: 'وبعد هذا المستوى؟', a: 'تنتقل إلى VIIZA ENGLISH (A2 → B1) للسفر والعمل.' },
]

export default function PiirmiFunnel() {
  const level = BOOK_LEVELS.find(l => l.id === 'piirmi')!
  const order = piirmiOrderLink()
  const pages = insidePages('piirmi')
  const H2 = 'text-[27px] sm:text-[40px] font-extrabold leading-[1.45] text-[#1F2A5C]'
  const KICK = 'inline-flex items-center gap-2 text-[13px] font-extrabold text-[#7A1F2C]'
  const price = PIIRMI_PRICE_MAD

  return (
    <div className="bg-[#F7F0E2] text-slate-900 pb-20">
      <ProgressBar />
      <header className="relative overflow-hidden bg-[#1F2A5C] border-b-[6px] border-[#7A1F2C] text-white">
        <Drift from={0} to={-160} className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#34437F]/60 blur-3xl" />
        <Drift from={0} to={140} className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#7A1F2C]/45 blur-3xl" />
        <div className="relative max-w-[1100px] mx-auto px-5 pt-5 flex items-center justify-between">
          <span className="font-extrabold text-[17px]">إنجليزي<span className="text-[#E0A11A]">.كوم</span></span>
          <a href={order} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold text-white/80 underline underline-offset-4">اطلب الباقة</a>
        </div>
        <div className="relative max-w-[1100px] mx-auto px-5 pt-10 pb-16 sm:pt-16 sm:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div className="text-center lg:text-right">
            <Reveal y={14}><p className="text-[13.5px] font-extrabold text-[#E0A11A]">PIIRMI ENGLISH · A1 → A2</p></Reveal>
            <h1 className="mt-4 text-[31px] sm:text-[48px] font-extrabold leading-[1.5]">
              <Words text="دوّز البيرمي…" delay={0.15} />
              <span className="block text-[#E0A11A]"><Words text="بالإنجليزية!" delay={0.7} /></span>
            </h1>
            <Reveal delay={1.2}>
              <p className="mt-5 text-[17px] sm:text-[20px] leading-relaxed text-white/85 max-w-[34rem] mx-auto lg:mx-0">
                19 موقفًا من حياتك اليومية: تطلب، تسأل، تشتري، تحجز، وتتفاهم. بعبارات جاهزة تسمعها وتكرّرها حتى تصير لك.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <ShineButton href={order} className="text-[17px] px-9 py-4">اطلب الباقة على واتساب</ShineButton>
                <a href="#units" className="text-[15px] font-bold text-white/85 underline underline-offset-4">شاهد المواقف الـ 19 ↓</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.5} x={-30} className="relative mx-auto w-full max-w-[420px]">
            <div className="relative border-4 border-white shadow-[12px_12px_0_0_#E0A11A] bg-[#1F2A5C]">
              <Image src={level.books[0].cover} alt="PIIRMI ENGLISH" width={420} height={560} priority className="block w-full" />
            </div>
            <Float amp={9} period={4.2} className="absolute -right-3 -top-5 sm:-right-8">
              <span className="block bg-[#E0A11A] px-4 py-2 text-[15px] font-extrabold text-[#1F2A5C] shadow-[4px_4px_0_0_#1F2A5C]">☕ المقهى</span>
            </Float>
            <Float amp={12} period={5.4} className="absolute -left-3 top-1/3 sm:-left-9">
              <span className="block bg-[#EDDCC9] px-4 py-2 text-[15px] font-extrabold text-[#1F2A5C] shadow-[4px_4px_0_0_#1F2A5C]">💊 الصيدلية</span>
            </Float>
            <Float amp={8} period={3.8} className="absolute -bottom-4 right-6 sm:right-2">
              <span className="block bg-[#C9576A] px-4 py-2 text-[15px] font-extrabold text-white shadow-[4px_4px_0_0_#1F2A5C]">🚕 الطاكسي</span>
            </Float>
          </Reveal>
        </div>
      </header>

      <Marquee items={['Can I have a coffee, please?', 'How much is this?', 'Where is the pharmacy?', 'I have a headache.', 'I’d like to book a room.', 'Could you repeat that?']} />

      <section className="relative px-5 py-14 sm:py-20">
        <div className="max-w-[1000px] mx-auto">
          <Reveal><p className={KICK}>هل هذا أنت؟</p></Reveal>
          <h2 className={`${H2} mt-2`}><Words text="تعرف الإنجليزية… ولا تستعملها" /></h2>
          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {PAIN.map((p, i) => (
              <Reveal key={p} x={i % 2 ? -50 : 50} y={0} delay={0.04}>
                <Lift>
                  <li className="h-full bg-white border border-[#D6C29A] border-r-4 border-r-[#7A1F2C] p-5 text-[16.5px] font-bold leading-relaxed">{p}</li>
                </Lift>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <p className="text-center text-[22px] sm:text-[30px] font-extrabold leading-relaxed text-[#1F2A5C]">
              ما ينقصك ليس الكلمات، بل <span className="text-[#7A1F2C]">المواقف</span>.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="units" className="bg-[#1F2A5C] border-y-[6px] border-[#7A1F2C] px-5 py-14 sm:py-20 text-white">
        <div className="max-w-[1000px] mx-auto">
          <Reveal><p className="text-[13px] font-extrabold text-[#E0A11A]">المنهج</p></Reveal>
          <h2 className="mt-2 text-[27px] sm:text-[40px] font-extrabold leading-[1.5]">كل وحدة موقف حقيقي</h2>
          <p className="mt-3 text-[16.5px] text-white/80">في كل وحدة: كلمات الموقف بالصور، وعبارات جاهزة، ومحادثة تسمعها بصوتين، وجملة تقولها أنت.</p>
          <ol className="mt-9 grid grid-cols-2 md:grid-cols-3 gap-3">
            {PIIRMI_UNITS.map((u, i) => (
              <Reveal key={u} delay={(i % 3) * 0.06} y={14}>
                <li className="flex items-center gap-3 bg-white/10 border border-white/20 px-4 py-3 text-[15px] font-bold">
                  <span className="w-8 h-8 shrink-0 bg-[#E0A11A] text-[#1F2A5C] flex items-center justify-center font-extrabold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{i + 1}</span>{u}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-20">
        <div className="max-w-[1100px] mx-auto">
          <h2 className={`${H2} text-center`}>وبعد أسابيع، تتدبّر أمورك بنفسك</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[['/home/art/cafe.jpg', 'تطلب في المقهى'], ['/home/art/doctor.jpg', 'تشرح ما بك للطبيب'], ['/home/art/souk.jpg', 'تتفاوض في السوق'], ['/home/art/airport.jpg', 'تسافر بثقة']].map(([src, t], i) => (
              <Reveal key={t} delay={i * 0.1}><figure className="bg-white border border-[#D6C29A] shadow-[5px_5px_0_0_#1F2A5C] transition-transform hover:-translate-y-1">
                <Image src={src} alt="" width={400} height={300} className="w-full aspect-[4/3] object-cover" />
                <figcaption className="p-3 text-center text-[14.5px] font-extrabold text-[#1F2A5C]">{t}</figcaption>
              </figure></Reveal>
            ))}
          </div>
          <ul className="mt-9 max-w-[640px] mx-auto space-y-2.5">
            {level.outcomes.map(o => (
              <li key={o} className="flex items-start gap-3 text-[16px] font-bold leading-relaxed">
                <span className="mt-1 w-6 h-6 shrink-0 bg-[#1F2A5C] text-[#E0A11A] flex items-center justify-center"><Check size={15} strokeWidth={3.5} /></span> {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white border-y border-[#D6C29A] px-5 py-14 sm:py-20">
        <div className="max-w-[1100px] mx-auto">
          <p className={KICK}>الباقة</p>
          <h2 className={`${H2} mt-2`}>كل ما تحتاجه في باقة واحدة: PIIRMI</h2>
          <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
            <div className="grid grid-cols-3 gap-4">
              {level.books.map(b => (
                <div key={b.kind} className="text-center">
                  <Image src={b.cover} alt={b.en} width={240} height={320} className="w-full aspect-[3/4] object-cover shadow-[6px_6px_0_0_#E0A11A]" />
                  <p className="mt-3 text-[13.5px] font-extrabold text-[#1F2A5C]">{b.ar}</p>
                </div>
              ))}
            </div>
            <ol className="space-y-4">
              {PIIRMI_BUNDLE.map((b, i) => (
                <Reveal key={b.id} delay={0.05} x={40} y={0}>
                  <li className="flex gap-4 border border-r-4 border-[#D6C29A] border-r-[#1F2A5C] bg-[#F7F0E2] p-5">
                    <span className="shrink-0 w-10 h-10 flex items-center justify-center text-[18px] font-extrabold bg-[#1F2A5C] text-[#E0A11A]">{i + 1}</span>
                    <div>
                      <h3 className="text-[18px] font-extrabold text-[#1F2A5C]">{b.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#4B4A58]">{b.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="mt-12 grid grid-cols-3 sm:grid-cols-6 gap-3">
            {pages.map((src, i) => (
              <Image key={src} src={src} alt={`صفحة ${i + 1}`} width={240} height={320} className="w-full aspect-[3/4] object-cover border border-[#D6C29A]" />
            ))}
          </div>
          <p className="mt-3 text-center text-[13px] text-[#4B4A58]">صفحات حقيقية من الكتاب</p>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto grid sm:grid-cols-[200px_1fr] gap-7 items-center">
          <Image src="/home/teacher.jpg" alt="حمزة القصراوي" width={400} height={500} className="mx-auto w-[200px] border-4 border-white shadow-[8px_8px_0_0_#1F2A5C]" />
          <div>
            <p className={KICK}>من صنع هذه الكتب؟</p>
            <h2 className="mt-2 text-[24px] sm:text-[30px] font-extrabold leading-[1.5] text-[#1F2A5C]">حمزة القصراوي</h2>
            <p className="mt-3 text-[16px] leading-loose text-[#4B4A58]">
              أعلّم الإنجليزية للمغاربة، داخل المغرب وخارجه، وتعلّم معنا أكثر من 3000 طالب. اخترت مواقف هذا الكتاب من حياة طلابي الفعلية: ما يحتاجونه كل أسبوع في المقهى والصيدلية والسفر.
            </p>
          </div>
        </div>
      </section>

      <section id="offer" className="relative overflow-hidden bg-[#1F2A5C] border-y-[6px] border-[#7A1F2C] px-5 py-14 sm:py-20 text-white">
        <div className="relative max-w-[660px] mx-auto text-center">
          <Reveal><p className="text-[13px] font-extrabold text-[#E0A11A]">العرض</p>
          <h2 className="mt-2 text-[27px] sm:text-[38px] font-extrabold leading-[1.45]">باقة PIIRMI ENGLISH كاملة</h2></Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="bg-white text-slate-900 border-t-[8px] border-[#E0A11A] p-7 sm:p-9 text-right">
              <ul className="space-y-3">
                {PIIRMI_BUNDLE.map(b => (
                  <li key={b.id} className="flex items-start gap-3 text-[16px] font-bold">
                    <span className="mt-1 w-6 h-6 shrink-0 bg-[#1F2A5C] text-[#E0A11A] flex items-center justify-center"><Check size={15} strokeWidth={3.5} /></span>{b.title}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-[#D6C29A] pt-6 text-center">
                {price ? (
                  <p className="text-[64px] sm:text-[76px] font-extrabold leading-none text-[#1F2A5C]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{price} <span className="text-[24px]">د.م</span></p>
                ) : (
                  <p className="text-[24px] font-extrabold text-[#1F2A5C]">اسأل عن سعر الباقة على واتساب</p>
                )}
                <p className="mt-3 inline-block bg-[#7A1F2C] px-3 py-1 text-[13px] font-extrabold text-white">العرض ساري {OFFER_ENDS_AR}</p>
                <p className="mt-2 text-[14px] text-[#4B4A58]">دفعة واحدة. بلا اشتراك شهري ولا تجديد تلقائي.</p>
                <ShineButton href={order} className="mt-6 w-full text-[18px] py-4">اطلب الآن على واتساب</ShineButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-20">
        <h2 className={`${H2} text-center`}>أسئلة قبل أن تطلب</h2>
        <div className="mt-9"><FaqList items={FAQ} moreHref={null} /></div>
        <div className="mt-12 text-center">
          <p className="text-[20px] sm:text-[24px] font-extrabold text-[#1F2A5C]">ابدأ بأول موقف اليوم. وبعد أسابيع، ستتدبّر أمورك.</p>
          <ShineButton href={order} className="mt-6 text-[18px] px-10 py-4">اطلب الباقة الآن</ShineButton>
        </div>
      </section>

      <footer className="px-5 pb-6 text-center text-[12.5px] text-[#4B4A58]">© Inglizi.com · إنجليزي.كوم</footer>
      <div className="fixed inset-x-0 bottom-0 z-40 bg-[#1F2A5C] border-t-4 border-[#E0A11A] px-4 py-3 flex items-center justify-between gap-3">
        <p className="text-white text-[14px] font-extrabold">باقة PIIRMI كاملة{price ? ` · ${price} د.م` : ''}</p>
        <a href={order} target="_blank" rel="noopener noreferrer" className="inline-flex bg-[#E0A11A] text-[#1F2A5C] px-6 py-3 text-[16px] font-extrabold no-underline shadow-[0_3px_0_0_#8A6400]">اطلب الآن</a>
      </div>
    </div>
  )
}
