/* /challenge, the public front page of English Shortcut (the 30-day speaking challenge, 200 MAD): what it is, what a
   day asks, the five weeks, the price, and one action: day 1, free, with no sign-in (/shortcut/1). Buying goes
   through the academy's WhatsApp, which sends the buyer their token; the app itself lives at /shortcut. Every number
   here is counted from src/data/shortcut, so the page follows the content. It is a page of the public site (header,
   footer, wide on a computer), not a screen of the app. */

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, Ban, Camera, Check, ChevronDown, Download, MessageSquareText, GraduationCap, Image as ImageIcon, KeyRound, MessageCircle, MessagesSquare, Mic, Minus, Route, Users } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CARD, CTA_GOLD, FaqList, ICON_TILE, NavyGround, SectionTitle } from '@/components/site/kit'
import { DAYS, TOTAL, WEEKS } from '@/data/shortcut/days'
import { CONTENT } from '@/data/shortcut/content'
import { LAKAART_WHATSAPP } from '@/data/lakaart-offer'

import { SHORTCUT_PRICE_MAD } from '@/data/shortcut/price'

/** The whole challenge's price in dirhams (src/data/shortcut/price.ts). */
export const PRICE_MAD = SHORTCUT_PRICE_MAD

const SENTENCES = DAYS.reduce((n, d) => n + d.sentences.length, 0)
const WORDS = new Set(CONTENT.flatMap(c => c.words.map(w => w.en.toLowerCase()))).size
const FINAL_SECONDS = CONTENT[TOTAL - 1].seconds

const BUY = `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أريد الاشتراك في English Shortcut (تحدي 30 يومًا، ${PRICE_MAD} درهم).`)}`

const FACTS = [
  { Icon: Route, big: `${TOTAL}`, title: 'يومًا بترتيب واضح', text: 'خمسة أيام جديدة ثم يوم مراجعة بالكلام، خمس مرات. كل يوم يفتح بعد إنهاء الذي قبله.' },
  { Icon: MessagesSquare, big: `${SENTENCES}`, title: 'جملة من حياتك اليومية', text: 'من خمس إلى سبع جمل كل يوم: المقهى، السوق، العمل، الطريق… جمل تقولها فعلًا، لا جمل كتب.' },
  { Icon: ImageIcon, big: `${WORDS}`, title: 'كلمة بالصورة والصوت', text: 'كل كلمة برسمتها ونطقها بصوت حقيقي، بطيء وعادي.' },
  { Icon: Mic, big: `${FINAL_SECONDS}`, title: 'ثانية تتكلّمها في اليوم الأخير', text: 'كل يوم تتكلم عن نفسك أطول قليلًا، حتى دقيقة كاملة في اليوم 30.' },
]

const FOR = [
  'تعرف كلمات كثيرة ولا تستطيع تركيب جملة وأنت تتكلم',
  'تفهم حين تقرأ ولا تفهم حين تسمع',
  'تخجل من سماع صوتك بالإنجليزية',
  'بدأت دورات كثيرة ولم تكمل لأنها طويلة',
]

const A_DAY = [
  { img: 'day-words', title: 'الكلمات', text: 'تقلب بطاقات اليوم وتسمع كل كلمة، ثم اختبار قصير.' },
  { img: 'day-expr', title: 'العبارات', text: 'جمل اليوم (من خمس إلى سبع): تسمعها ثم تنطقها، والتطبيق يقيس نطقك.' },
  { img: 'day-talkRec', title: 'الحوار', text: 'تسمع حوارًا، تكمل كلماته الناقصة، ثم تصوّر نفسك وأنت تقوله.' },
  { img: 'day-speechRec', title: 'عنّي', text: 'تتكلم عن نفسك والنص يختفي تدريجيًا. كل يوم أطول قليلًا.' },
]

const ROWS: [string, boolean | string, boolean | string][] = [
  ['عدد الأيام', 'اليوم الأول', `${TOTAL} يومًا`],
  ['الكلمات بالصور والصوت الحقيقي', 'كلماته', `${WORDS} كلمة`],
  ['الجمل من حياتك اليومية', 'جمل اليوم', `${SENTENCES} جملة`],
  ['الحوارات', 'حواره', `${TOTAL} حوارًا`],
  ['الألعاب والاختبارات', true, true],
  ['تصوير الحوار والتكلّم عن نفسك', true, true],
  ['5 أيام مراجعة بالكلام', false, true],
  ['متابعة تقدّمك من الأكاديمية', false, true],
]

const FAQ = [
  { q: 'ما هو English Shortcut؟', a: `تحدّي كلام يومي لمدة ${TOTAL} يومًا: كل يوم كلمات وجمل وحوار من الحياة اليومية، تسمعها وتقولها بصوتك. الهدف أن يتعوّد لسانك وأذنك، لا أن تحفظ قواعد.` },
  { q: 'هل اليوم الأول مجاني فعلًا؟', a: 'نعم. تفتحه وتكمله كاملًا دون دفع ودون تسجيل. يكفي أن تضغط «ابدأ اليوم الأول».' },
  { q: 'هل أحتاج كتابًا؟', a: 'لا. كل شيء في التطبيق: الكلمات، الصور، الأصوات والتمارين. تحتاج هاتفًا أو حاسوبًا فقط.' },
  { q: 'هل يجب أن أظهر وجهي؟', a: 'لا. كل يوم ينتهي بتسجيلين قصيرين وأنت تتكلم، ولا تنتقل إلى الخطوة التالية بدونهما. لكن لا يلزمك إظهار وجهك أو أي جزء من جسمك: اختر «بالصوت فقط» فيتحوّل صوتك إلى فيديو بلا صورة. التسجيلات تبقى في هاتفك ولا تُرسل لأحد.' },
  { q: 'كيف أشترك في الأيام الباقية؟', a: `تكتب لنا على واتساب، تدفع ${PRICE_MAD} درهم، ويصلك التوكن الخاص بك. تفتح به التحدي برقم هاتفك وتكمل من حيث توقفت، فاليوم الأول الذي أنهيته يبقى محفوظًا.` },
  { q: 'ماذا لو فاتني يوم؟', a: 'لا يضيع شيء. تقدّمك محفوظ وتكمل من نفس الخطوة.' },
]

const Section = ({ children, tone = 'white', id }: { children: ReactNode; tone?: 'white' | 'paper'; id?: string }) =>
  <section id={id} className={`scroll-mt-20 px-5 sm:px-6 py-14 sm:py-20 ${tone === 'paper' ? 'bg-[#F5EFE3]' : 'bg-white'}`}><div className="max-w-[1160px] mx-auto">{children}</div></section>

const Start = ({ className = '' }: { className?: string }) => (
  <Link href="/shortcut/1" className={`${CTA_GOLD} text-[17px] px-8 py-4 ${className}`}>
    ابدأ اليوم الأول مجانًا <ArrowLeft size={18} />
  </Link>
)

const Buy = ({ className = '' }: { className?: string }) => (
  <a href={BUY} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 bg-[#1FA855] font-extrabold text-white no-underline transition hover:bg-[#1A9049] ${className}`}>
    <MessageCircle size={17} /> اشترك بـ {PRICE_MAD} درهم
  </a>
)

const Cell = ({ value }: { value: boolean | string }) =>
  value === true ? <Check size={20} strokeWidth={3} className="mx-auto text-[#1E8E5A]" aria-label="نعم" />
    : value === false ? <Minus size={18} className="mx-auto text-[#8F90A4]" aria-label="لا" />
      : <span className="text-[13px] sm:text-[14px] font-bold text-[#0E1240]">{value}</span>

export function Landing() {
  return (
    <div className="site-theme" dir="rtl">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      <Header />
      <main className="overflow-x-clip bg-white">
        <NavyGround className="px-5 sm:px-6 pt-[96px] sm:pt-[116px] pb-14 sm:pb-16">
          <div className="max-w-[1160px] mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-right">
              <p className="book-en text-[14px] font-extrabold tracking-[0.2em] text-[#F2B300]" dir="ltr">ENGLISH SHORTCUT</p>
              <h1 className="mt-4 text-[30px] sm:text-[46px] font-extrabold leading-[1.5] text-white">
                تحدي {TOTAL} يومًا<span className="block text-[#F2B300]">لتبدأ تتكلّم الإنجليزية</span>
              </h1>
              <p className="mt-4 text-[16.5px] sm:text-[19px] leading-loose text-white/80 max-w-[34rem] mx-auto lg:mx-0">
                كل يوم كلمات وجمل وحوار من حياتك: تسمع، تنطق، تلعب، ثم تتكلّم. وفي اليوم {TOTAL} تتكلّم دقيقة كاملة عن نفسك بالإنجليزية.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Start className="w-full sm:w-auto" />
                <a href="#pricing" className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-bold text-white/90 hover:text-white no-underline">التحدي كاملًا بـ {PRICE_MAD} درهم <ChevronDown size={16} /></a>
              </div>
              <p className="mt-3 text-[13px] font-semibold text-white/65">اليوم الأول مجاني، دون تسجيل.</p>
            </div>
            {/* two real screens of the app, side by side like two phones */}
            <div className="relative mx-auto flex w-full max-w-[460px] items-start justify-center gap-4" aria-label="شاشات من التطبيق">
              {['day-words', 'day-expr'].map((img, i) => (
                <div key={img} className={`w-[46%] overflow-hidden border-[5px] border-white bg-white shadow-[10px_10px_0_0_#F2B300] ${i ? 'mt-10' : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/shortcut/screens/${img}.webp`} alt="" className="block w-full aspect-[540/1000] object-cover object-top" />
                </div>
              ))}
            </div>
          </div>
        </NavyGround>

        <div className="px-5 sm:px-6 pt-8">
          <div className="max-w-[760px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 border-2 border-[#0E1240] bg-[#FBF6EC] p-4">
            <p className="flex items-center gap-2 text-[14.5px] font-extrabold text-[#0E1240]"><KeyRound size={18} className="text-[#A3262A]" /> مشترك وعندك التوكن؟</p>
            <Link href="/shortcut" className="border-2 border-[#0E1240] px-5 py-2.5 text-[14px] font-extrabold text-[#0E1240] no-underline">افتح التحدي</Link>
          </div>
        </div>

        <Section>
          <SectionTitle kicker="ما هو التحدي؟" title="شهر واحد تتكلم فيه كل يوم" sub="ليس دورة تتفرّج عليها. هو تمرين يومي لأذنك ولسانك: كل ما تسمعه تقوله، وكل يوم ينتهي بكلامك أنت." />
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACTS.map(({ Icon, big, title, text }) => (
              <li key={title} className={`${CARD} ig-reveal p-5`}>
                <div className="flex items-center justify-between">
                  <span className={`${ICON_TILE} h-12 w-12`}><Icon size={24} /></span>
                  <span className="book-en text-[34px] font-extrabold text-[#A3262A]">{big}</span>
                </div>
                <h3 className="mt-4 text-[16px] font-extrabold text-[#0E1240]">{title}</h3>
                <p className="mt-2 text-[14px] leading-loose text-[#454B6B]">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 border border-[#D9D2C3] bg-[#FBF6EC] p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-[18px] font-extrabold text-[#0E1240]"><Users size={20} className="text-[#A3262A]" /> التحدي لك إذا كنت</h3>
            <ul className="mt-4 grid md:grid-cols-2 gap-x-8 gap-y-3">
              {FOR.map(t => <li key={t} className="flex items-start gap-2.5 text-[14.5px] font-semibold leading-loose text-[#1A1E55]"><Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-[#1E8E5A]" /> {t}</li>)}
            </ul>
            <p className="mt-4 flex items-start gap-2.5 text-[14px] leading-loose text-[#5B6474]"><Ban size={17} className="mt-1 shrink-0 text-[#A3262A]" /> ليس لك إذا كنت تبحث عن شرح طويل للقواعد أو تحضير لامتحان IELTS.</p>
          </div>
        </Section>

        <Section tone="paper">
          <SectionTitle kicker="يوم من التحدي" title="أربع محطات، بهذا الترتيب" sub="كل خطوة تفتح بعد التي قبلها. هذه شاشات التطبيق كما ستراها." />
          <ol className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {A_DAY.map(({ img, title, text }, i) => (
              <li key={title} className="ig-reveal">
                <div className="mx-auto max-w-[240px] overflow-hidden border-[6px] border-[#0E1240] rounded-[26px] bg-[#0E1240] shadow-[8px_8px_0_0_#F2B300]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/shortcut/screens/${img}.webp`} alt={title} loading="lazy" className="block w-full aspect-[540/1000] object-cover object-top rounded-[20px]" />
                </div>
                <div className="mt-5 flex gap-3">
                  <span className="book-en text-[28px] font-extrabold leading-none text-[#A3262A]">{i + 1}</span>
                  <div>
                    <h3 className="text-[16px] font-extrabold text-[#0E1240]">{title}</h3>
                    <p className="mt-1 text-[13.5px] leading-loose text-[#454B6B]">{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-[14px] font-semibold text-[#454B6B]"><Camera size={18} className="text-[#A3262A]" /> تسجيل مطلوب كل يوم، بالكاميرا أو بالصوت فقط كما تحب. تسجيلاتك تبقى على جهازك، ولا يراها أحد إلا أستاذك إذا أرسلتها له ليصحّحها.</p>
        </Section>

        <Section>
          <SectionTitle kicker="الطريق" title="خمسة أسابيع، من «أنا» إلى «قصّتي»" sub="اضغط الأسبوع لترى أيامه. اليوم السادس من كل أسبوع مراجعة بالكلام." />
          <div className="mt-10 space-y-3 max-w-[860px] mx-auto">
            {WEEKS.map((title, w) => (
              <details key={title} open={w === 0} className="group border border-[#D9D2C3] border-r-4 border-r-[#0E1240] open:border-r-[#F2B300] bg-white">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-3 p-4 sm:p-5">
                  <span className="text-[15.5px] font-extrabold text-[#0E1240]">الأسبوع {w + 1} · {title}</span>
                  <span className="flex items-center gap-2 text-[13px] font-bold text-[#A3262A]">الأيام {w * 6 + 1}–{w * 6 + 6} <ChevronDown size={16} className="transition-transform group-open:rotate-180" /></span>
                </summary>
                <ol className="grid sm:grid-cols-2 gap-px bg-[#E6E1D7] border-t border-[#E6E1D7]">
                  {DAYS.filter(d => d.week === w).map(d => (
                    <li key={d.day} className="flex gap-3 bg-white p-3.5">
                      <span className={`book-en flex h-8 w-8 shrink-0 items-center justify-center text-[13px] font-extrabold text-white ${d.review ? 'bg-[#A3262A]' : d.day === 1 ? 'bg-[#F2B300] !text-[#0E1240]' : 'bg-[#0E1240]'}`}>{d.day}</span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-extrabold text-[#0E1240]">{d.ar}</span>
                        <span className="block text-[13px] leading-relaxed text-[#5B6474]">{d.task}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </Section>

        <Section id="download">
          <SectionTitle kicker="ملفاتك" title="في نهاية كل يوم، ورقتك أنت بصيغة PDF" sub="كلماتك وعباراتك وحوارك وخطابك باسمك، بتصميم الكتب. وبعد اليوم الثلاثين يصير كل شيء دفترًا واحدًا." />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative mx-auto flex max-w-[460px] justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/shortcut/sheet-1.webp" alt="الصفحة الأولى من ورقة اليوم: الكلمات والعبارات" loading="lazy" className="relative z-10 w-[58%] -rotate-3 border-2 border-[#0E1240] shadow-[8px_8px_0_0_#F2B300]" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/shortcut/sheet-2.webp" alt="الصفحة الثانية: الحوار والخطاب" loading="lazy" className="-mr-10 mt-8 w-[58%] rotate-3 border-2 border-[#0E1240] shadow-[8px_8px_0_0_#A3262A]" />
            </div>
            <div>
              <ul className="space-y-3 text-[15.5px] font-bold leading-loose text-[#0E1240]">
                {['ورقة كل يوم: كلمات برسوماتها، العبارات، الحوار كاملًا وخطابك باسمك ومدينتك، في صفحة أو صفحتين.', 'تحمّلها بعد كل يوم، وتجدها كلها في «دفتري» على لوحتك لتعيد تحميلها متى شئت.', 'بعد اليوم الثلاثين: دفتر واحد بغلاف باسمك، الأيام الثلاثين وفهرس من A إلى Z لكل كلمة تعلّمتها.', 'تطبعها أو تراجعها على هاتفك قبل النوم. كل ما درسته في مكان واحد.'].map(t => (
                  <li key={t} className="flex gap-3"><Check size={20} strokeWidth={3} className="mt-1.5 shrink-0 text-[#1E8E5A]" />{t}</li>
                ))}
              </ul>
              <a href="/api/shortcut/sheet?day=1" className={`${CTA_GOLD} mt-7 text-[16px] px-7 py-3.5`}><Download size={18} /> حمّل نموذج ورقة اليوم الأول (PDF)</a>
              <p className="mt-3 flex items-center gap-2 text-[13.5px] font-semibold leading-relaxed text-[#454B6B]"><MessageSquareText size={16} className="shrink-0 text-[#A3262A]" /> وإذا أرسلت فيديو الحوار أو الخطاب إلى أستاذك، تصلك ملاحظاته مكتوبة في التطبيق.</p>
            </div>
          </div>
        </Section>

        <Section tone="paper" id="pricing">
          <SectionTitle kicker="السعر" title="جرّب يومًا، ثم قرّر" />
          <div className="mt-10 max-w-[860px] mx-auto overflow-hidden border-2 border-[#0E1240] bg-white">
            <table className="w-full border-collapse text-center">
              <thead>
                <tr>
                  <th className="w-[40%] p-3 sm:p-5 text-right align-bottom text-[14px] font-extrabold text-[#0E1240]">ماذا تأخذ</th>
                  <th className="p-3 sm:p-5 bg-[#FBF6EC] align-top">
                    <span className="block text-[13px] sm:text-[15px] font-extrabold text-[#0E1240]">اليوم الأول</span>
                    <span className="mt-1 block text-[22px] sm:text-[30px] font-extrabold text-[#A3262A]">مجانًا</span>
                  </th>
                  <th className="p-3 sm:p-5 bg-[#0E1240] align-top text-white">
                    <span className="block text-[13px] sm:text-[15px] font-extrabold">التحدي كاملًا</span>
                    <span className="mt-1 block text-[22px] sm:text-[30px] font-extrabold text-[#F2B300]"><bdi className="book-en">{PRICE_MAD}</bdi> درهم</span>
                    <span className="block text-[11.5px] sm:text-[12.5px] font-bold text-white/70">أقل من 7 دراهم في اليوم</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, free, full]) => (
                  <tr key={label} className="border-t border-[#E6E1D7]">
                    <th scope="row" className="p-3 sm:p-4 text-right text-[13px] sm:text-[14.5px] font-semibold leading-relaxed text-[#1A1E55]">{label}</th>
                    <td className="p-2 sm:p-4 bg-[#FBF6EC]"><Cell value={free} /></td>
                    <td className="p-2 sm:p-4"><Cell value={full} /></td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#0E1240]">
                  <td className="hidden sm:table-cell" />
                  <td colSpan={3} className="p-3 sm:hidden">
                    <div className="flex flex-col gap-3">
                      <Buy className="w-full py-3.5 text-[15px]" />
                      <Link href="/shortcut/1" className="border-2 border-[#0E1240] py-3 text-[14px] font-extrabold text-[#0E1240] no-underline">جرّب اليوم الأول</Link>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell p-4 bg-[#FBF6EC]"><Link href="/shortcut/1" className="block border-2 border-[#0E1240] py-3 text-[14px] font-extrabold text-[#0E1240] no-underline">جرّب الآن</Link></td>
                  <td className="hidden sm:table-cell p-4"><Buy className="w-full py-3 text-[14px]" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-[14px] font-semibold text-[#454B6B]">تدفع، ويصلك التوكن الخاص بك على واتساب، وتبدأ في نفس اليوم.</p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-2 text-center text-[14px] font-semibold text-[#454B6B]">
            <GraduationCap size={18} className="text-[#A3262A]" /> تريد دروسًا مع الأستاذ أيضًا؟
            <Link href="/courses/a0-a1" className="font-extrabold text-[#0E1240]">شاهد دروس المستوى الأول</Link>
          </p>
        </Section>

        <Section>
          <SectionTitle kicker="أسئلة" title="قبل أن تبدأ" />
          <div className="mt-8"><FaqList items={FAQ} /></div>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Start className="w-full sm:w-auto" />
            <Buy className="w-full sm:w-auto px-7 py-4 text-[16px]" />
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
