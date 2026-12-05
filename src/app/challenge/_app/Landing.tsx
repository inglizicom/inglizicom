'use client'

/* /challenge, the front page: what the 30-day challenge is, what a day asks,
   the road, the price, and one action: day 1, free. It is a page of the public
   site (header, footer, wide on a computer), not a screen of the app; the app's
   own screens start at /challenge/1. A returning student sees where they are
   and can continue from the first section. */

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, Ban, Camera, Check, ChevronDown, Clock, Ear, GraduationCap, Headphones, Lock, MessageCircle, Mic, Minus, Repeat, Route, Smartphone, Users } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SubscribeHost from '@/components/SubscribeHost'
import Loop from '@/components/site/Loop'
import { CARD, CTA_GOLD, FaqList, ICON_TILE, NavyGround, SectionTitle } from '@/components/site/kit'
import { DAYS, stepsOf, TOTAL_DAYS } from '@/data/challenge/days'
import { openSubscribe } from '@/lib/lead-source'
import { isDone, useProgress } from './progress'
import { Days } from './ui'

/** The full challenge's price in dirhams. Null until the academy sets it: the
 *  table then says the price is given on WhatsApp. */
const PRICE_MAD: number | null = null

const MINUTES = Math.round(DAYS.reduce((all, d) => all + stepsOf(d).reduce((s, x) => s + x.min, 0), 0) / DAYS.length)

const FACTS = [
  { Icon: Route, big: `${TOTAL_DAYS}`, title: 'يومًا بترتيب واضح', text: 'خمسة أيام دروس ثم يوم مراجعة بالكلام، خمس مرات. كل يوم يفتح بعد إنهاء الذي قبله.' },
  { Icon: Clock, big: `${MINUTES}`, title: 'دقيقة تقريبًا في اليوم', text: 'جلسة واحدة قصيرة. تتوقف متى شئت وتكمل من نفس الخطوة على جهازك.' },
  { Icon: Camera, big: `${TOTAL_DAYS}`, title: 'فيديو تثبت به تقدّمك', text: 'كل يوم ينتهي بتحدٍّ تصوّره بوجهك أو بدونه. فيديو اليوم الأول تقارنه بفيديو اليوم الأخير.' },
  { Icon: Smartphone, big: 'A0', title: 'تبدأ من الصفر', text: 'مبني على كتاب LA KAART للمستوى الأول. تحتاج هاتفًا أو حاسوبًا وسماعة فقط.' },
]

const FOR = [
  'تعرف كلمات كثيرة ولا تستطيع تركيب جملة وأنت تتكلم',
  'تفهم حين تقرأ ولا تفهم حين تسمع',
  'تخجل من سماع صوتك بالإنجليزية',
  'بدأت دورات كثيرة ولم تكمل لأنها طويلة',
]

const A_DAY = [
  { Icon: Headphones, title: 'الكلمات', text: 'كلمات الدرس وصوتها قبل المحادثة، حتى تعرفها حين تسمعها.' },
  { Icon: Ear, title: 'استمع دون قراءة', text: 'محادثة من الحياة اليومية، ثم أسئلة تجيب عنها بأذنك.' },
  { Icon: Repeat, title: 'ردّد المحادثة', text: 'جملة بجملة خلف الصوت، ثم تأخذ دور أحد المتحدثين.' },
  { Icon: Mic, title: 'ردّد مع الفيديو', text: 'فيديو قصير تتكلم معه بصوت عالٍ قبل أن ينتهي العدّ.' },
  { Icon: Camera, title: 'تحدي الفيديو', text: 'تصوّر نفسك دون قراءة وترسل الفيديو. به يكتمل اليوم.' },
]

const LOOPS = [
  { name: 'step-listen', title: 'تسمع وتجيب' },
  { name: 'step-repeat', title: 'تردّد بصوتك' },
  { name: 'step-speak', title: 'تصوّر تحدي اليوم' },
]

const BLOCKS = ['أعرّف بنفسي', 'عالمي: القسم والبيت', 'يومي والمدينة', 'أساعد وأطلب المساعدة', 'مواقف حقيقية']

const ROWS: [string, boolean | string, boolean | string][] = [
  ['عدد أيام التحدي', 'اليوم 1', `${TOTAL_DAYS} يومًا`],
  ['محادثات صوتية تسمعها وتردّدها', 'محادثة اليوم 1', true],
  ['فيديو الترديد', true, true],
  ['تحدي الفيديو اليومي يصل إلى الأكاديمية', true, true],
  ['5 أيام مراجعة بالكلام', false, true],
  ['كتاب LA KAART التفاعلي', 'الدرس المجاني', true],
  ['التسجيل النهائي ومقارنته باليوم الأول', false, true],
]

const FAQ = [
  { q: 'ما هو تحدي 30 يومًا؟', a: 'برنامج كلام يومي: كل يوم تسمع محادثة، تردّدها، ثم تتكلم أمام الكاميرا. الهدف أن يتعوّد لسانك وأذنك، لا أن تحفظ قواعد.' },
  { q: 'هل اليوم الأول مجاني فعلًا؟', a: 'نعم. تفتحه وتكمله كاملًا دون دفع. تكتب اسمك ورقمك فقط عند إرسال فيديو التحدي.' },
  { q: 'هل يجب أن أظهر وجهي؟', a: 'لا. تختار في كل يوم: بوجهك أو بالصوت فقط. ولا ينشر الفيديو إلا بإذن منك.' },
  { q: 'ماذا لو فاتني يوم؟', a: 'لا يضيع شيء. تقدّمك محفوظ على جهازك وتكمل من حيث توقفت.' },
  { q: 'كيف أشترك في الأيام الباقية؟', a: 'اضغط «اشترك في التحدي»، اترك اسمك ورقمك، ونكمل معك على واتساب. بعدها تدخل بحساب LA KAART وتفتح لك الأيام.' },
]

const subscribe = () => openSubscribe({ source: 'challenge_pricing' })

const Section = ({ children, tone = 'white', id }: { children: ReactNode; tone?: 'white' | 'paper'; id?: string }) =>
  <section id={id} className={`scroll-mt-20 px-5 sm:px-6 py-14 sm:py-20 ${tone === 'paper' ? 'bg-[#F5EFE3]' : 'bg-white'}`}><div className="max-w-[1160px] mx-auto">{children}</div></section>

const Start = ({ className = '' }: { className?: string }) => (
  <Link href="/challenge/1" className={`${CTA_GOLD} text-[17px] px-8 py-4 ${className}`}>
    ابدأ يومك الأول مجانًا <ArrowLeft size={18} />
  </Link>
)

const Cell = ({ value }: { value: boolean | string }) =>
  value === true ? <Check size={20} strokeWidth={3} className="mx-auto text-[#1E8E5A]" aria-label="نعم" />
    : value === false ? <Minus size={18} className="mx-auto text-[#8F90A4]" aria-label="لا" />
      : <span className="text-[13px] sm:text-[14px] font-bold text-[#0E1240]">{value}</span>

export function Landing({ locked }: { locked: number | null }) {
  const { progress, unlocked, today, ready } = useProgress()
  const done = DAYS.filter(d => isDone(progress, d.day)).length
  const returning = ready && ((progress[1] ?? 0) > 0)
  const plan = DAYS[today - 1]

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
                تحدي {TOTAL_DAYS} يومًا<span className="block text-[#F2B300]">لتبدأ تتكلّم الإنجليزية</span>
              </h1>
              <p className="mt-4 text-[16.5px] sm:text-[19px] leading-loose text-white/80 max-w-[34rem] mx-auto lg:mx-0">
                جلسة قصيرة كل يوم: تسمع، تردّد، ثم تتكلم أمام الكاميرا. بعد شهر عندك {TOTAL_DAYS} فيديو تسمع فيها الفرق بنفسك.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Start className="w-full sm:w-auto" />
                <a href="#pricing" className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-bold text-white/90 hover:text-white no-underline">الأسعار والتفاصيل <ChevronDown size={16} /></a>
              </div>
            </div>
            <div className="w-full max-w-[520px] mx-auto">
              <Loop name="hero" label="الأستاذ حمزة يقوم بخطوات يوم من التحدي: يسمع ويردّد ويتكلم" className="border-4 border-white shadow-[14px_14px_0_0_#F2B300]" />
            </div>
          </div>
        </NavyGround>

        {locked && (
          <div className="px-5 sm:px-6 pt-8">
            <div className="max-w-[760px] mx-auto border-2 border-[#A3262A] bg-[#FBF6EC] p-5 text-center">
              <p className="flex items-center justify-center gap-2 text-[15px] font-extrabold text-[#0E1240]"><Lock size={17} className="text-[#A3262A]" /> اليوم {locked} يحتاج إلى كتاب LA KAART التفاعلي. اليوم الأول مجاني.</p>
              <div className="mt-3 flex flex-col sm:flex-row justify-center gap-3">
                <Link href="/lakart#signin" className="border-2 border-[#0E1240] px-5 py-2.5 text-[14px] font-extrabold text-[#0E1240] no-underline">Sign in to LA KAART</Link>
                <button type="button" onClick={subscribe} className={`${CTA_GOLD} px-5 py-2.5 text-[14px]`}>اشترك في التحدي</button>
              </div>
            </div>
          </div>
        )}

        {returning && (
          <div className="px-5 sm:px-6 pt-8">
            <div className="max-w-[760px] mx-auto">
              <div className="bg-[#0E1240] border-b-[6px] border-[#A3262A] p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-right">
                  <p className="text-[13px] font-extrabold text-[#F2B300]">أكملت {done} من {TOTAL_DAYS}</p>
                  <p className="book-en text-[20px] font-extrabold" dir="ltr">Day {today} · {plan.title}</p>
                </div>
                <Link href={`/challenge/${today}`} className={`${CTA_GOLD} px-6 py-3 text-[15px]`}>تابع اليوم {today} <ArrowLeft size={16} /></Link>
              </div>
              <div dir="ltr"><Days progress={progress} today={today} unlocked={unlocked} /></div>
            </div>
          </div>
        )}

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
          <SectionTitle kicker="يوم من التحدي" title="خمس خطوات، بهذا الترتيب" sub="شاهدني وأنا أقوم بها، ثم قم بها أنت." />
          <div className="mt-10 grid md:grid-cols-3 gap-6 lg:gap-10">
            {LOOPS.map(l => (
              <figure key={l.name} className="ig-reveal m-0 w-full max-w-[420px] mx-auto">
                <Loop name={l.name} label={l.title} className="shadow-[10px_10px_0_0_#0E1240]" />
                <figcaption className="mt-5 text-center text-[16px] font-extrabold text-[#0E1240]">{l.title}</figcaption>
              </figure>
            ))}
          </div>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {A_DAY.map(({ Icon, title, text }, i) => (
              <li key={title} className="ig-reveal bg-white border border-[#D9D2C3] border-t-4 border-t-[#F2B300] p-4">
                <div className="flex items-center justify-between"><Icon size={22} className="text-[#0E1240]" /><span className="book-en text-[24px] font-extrabold text-[#D9D2C3]">{i + 1}</span></div>
                <h3 className="mt-3 text-[15px] font-extrabold text-[#0E1240]">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-loose text-[#454B6B]">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section>
          <SectionTitle kicker="الطريق" title="ماذا ستقول في كل يوم" sub="خمس محطات. اضغط المحطة لترى أيامها وما ستستطيع قوله بعد كل يوم." />
          <div className="mt-10 space-y-3 max-w-[860px] mx-auto">
            {BLOCKS.map((title, b) => (
              <details key={title} open={b === 0} className="group border border-[#D9D2C3] border-r-4 border-r-[#0E1240] open:border-r-[#F2B300] bg-white">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-3 p-4 sm:p-5">
                  <span className="text-[15.5px] font-extrabold text-[#0E1240]">{title}</span>
                  <span className="flex items-center gap-2 text-[13px] font-bold text-[#A3262A]">الأيام {b * 6 + 1}–{b * 6 + 6} <ChevronDown size={16} className="transition-transform group-open:rotate-180" /></span>
                </summary>
                <ol className="grid sm:grid-cols-2 gap-px bg-[#E6E1D7] border-t border-[#E6E1D7]">
                  {DAYS.slice(b * 6, b * 6 + 6).map(d => (
                    <li key={d.day} className="flex gap-3 bg-white p-3.5">
                      <span className={`book-en flex h-8 w-8 shrink-0 items-center justify-center text-[13px] font-extrabold text-white ${d.kind === 'review' ? 'bg-[#A3262A]' : 'bg-[#0E1240]'}`}>{d.day}</span>
                      <span className="min-w-0">
                        <span className="book-en block text-[14px] font-extrabold text-[#0E1240]" dir="ltr">{d.title}</span>
                        <span className="block text-[13px] leading-relaxed text-[#5B6474]">{d.goal}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </Section>

        <Section tone="paper" id="pricing">
          <SectionTitle kicker="الأسعار" title="جرّب يومًا، ثم قرّر" />
          <div className="mt-10 max-w-[860px] mx-auto overflow-hidden border-2 border-[#0E1240] bg-white">
            <table className="w-full border-collapse text-center">
              <thead>
                <tr>
                  <th className="w-[44%] p-3 sm:p-5 text-right align-bottom text-[14px] font-extrabold text-[#0E1240]">ماذا تأخذ</th>
                  <th className="p-3 sm:p-5 bg-[#FBF6EC] align-top">
                    <span className="block text-[13px] sm:text-[15px] font-extrabold text-[#0E1240]">اليوم الأول</span>
                    <span className="mt-1 block text-[22px] sm:text-[30px] font-extrabold text-[#A3262A]">مجانًا</span>
                  </th>
                  <th className="p-3 sm:p-5 bg-[#0E1240] align-top text-white">
                    <span className="block text-[13px] sm:text-[15px] font-extrabold">التحدي كاملًا</span>
                    {PRICE_MAD
                      ? <span className="mt-1 block text-[22px] sm:text-[30px] font-extrabold text-[#F2B300]">{PRICE_MAD} د.م</span>
                      : <span className="mt-1 block text-[12.5px] sm:text-[14px] font-bold leading-relaxed text-[#F2B300]">السعر يصلك على واتساب</span>}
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
                      <button type="button" onClick={subscribe} className={`${CTA_GOLD} w-full py-3.5 text-[15px]`}><MessageCircle size={17} /> اشترك في التحدي</button>
                      <Link href="/challenge/1" className="border-2 border-[#0E1240] py-3 text-[14px] font-extrabold text-[#0E1240] no-underline">جرّب اليوم الأول</Link>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell p-4 bg-[#FBF6EC]"><Link href="/challenge/1" className="block border-2 border-[#0E1240] py-3 text-[14px] font-extrabold text-[#0E1240] no-underline">جرّب الآن</Link></td>
                  <td className="hidden sm:table-cell p-4"><button type="button" onClick={subscribe} className={`${CTA_GOLD} w-full py-3 text-[14px]`}>اشترك في التحدي</button></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-[14px] font-semibold text-[#454B6B]">
            <GraduationCap size={18} className="text-[#A3262A]" /> تريد دروس فيديو مع الأستاذ أيضًا؟
            <Link href="/courses/a0-a1" className="font-extrabold text-[#0E1240]">شاهد دروس المستوى الأول</Link>
          </p>
        </Section>

        <Section>
          <SectionTitle kicker="أسئلة" title="قبل أن تبدأ" />
          <div className="mt-8"><FaqList items={FAQ} /></div>
          <div className="mt-12 text-center"><Start className="w-full sm:w-auto" /></div>
        </Section>
      </main>
      <Footer />
      <SubscribeHost />
    </div>
  )
}
