import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Check, MessageCircle, Plus, ShieldCheck, Star } from 'lucide-react'
import { TESTIMONIALS, STATS } from '@/data/testimonials'
import { BUSINESS_PLANS, CLASS_PLANS, INDIVIDUAL_PLANS } from '@/data/plans'
import { challengeOf, dayPlan, stepsOf, TOTAL_DAYS } from '@/data/challenge/days'
import SubscribeButton from '@/components/SubscribeButton'
import BooksShowcase from '@/components/site/BooksShowcase'

/**
 * The home page — one story, one action, in the look of the books and apps:
 * navy, saffron and red on paper, sharp corners, heavy rules.
 *
 * Most visitors arrive from Instagram / TikTok / Facebook on a phone and decide
 * on the first screen. So: the promise and the free level test above the fold,
 * with free Day 1 of the 30-day challenge as the second way in; then what a day
 * of that challenge is, the three ways to learn (one recommended), the printed
 * books (BooksShowcase), what students say, four honest answers, and the same
 * single action again.
 *
 * The visual in the hero is the real Day 1 (its steps and its video task, read
 * from src/data/challenge/days.ts), not a mock-up. Prices come from
 * src/data/plans.ts.
 */

export const metadata: Metadata = { alternates: { canonical: 'https://www.inglizi.com' } }

const minPrice = (xs: { amount_mad: number }[]) => Math.min(...xs.map(x => x.amount_mad))
const fmt = (n: number) => n.toLocaleString('en-US')

const SAFF_BTN =
  'inline-flex items-center justify-center gap-2 bg-[#F2B300] text-[#0E1240] font-extrabold no-underline border-b-4 border-[#8A6400] transition hover:bg-[#FFC21A] active:translate-y-px active:border-b-2'
const NAVY_BTN =
  'inline-flex items-center justify-center gap-2 bg-[#0E1240] text-white font-extrabold no-underline border-b-4 border-[#F2B300] transition hover:bg-[#232A72] active:translate-y-px active:border-b-2'

export default function HomePage() {
  return (
    <div dir="rtl" className="book-face bg-[#FBF6EC] text-[#0E1240]">
      <Hero />
      <Challenge />
      <Offers />
      <BooksShowcase />
      <Voices />
      <Answers />
      <Closing />
    </div>
  )
}

function Title({ kicker, title, sub, onDark = false }: { kicker: string; title: string; sub?: string; onDark?: boolean }) {
  return (
    <div className="ig-reveal">
      <p className={`flex items-center gap-3 text-[13px] font-extrabold ${onDark ? 'text-[#F2B300]' : 'text-[#A3262A]'}`}>
        <span aria-hidden className="h-[3px] w-10 bg-current" /> {kicker}
      </p>
      <h2 className={`mt-3 text-[27px] sm:text-[40px] font-extrabold leading-[1.35] ${onDark ? 'text-white' : 'text-[#0E1240]'}`}>{title}</h2>
      {sub && <p className={`mt-2 max-w-[40rem] text-[15.5px] sm:text-[17px] leading-loose ${onDark ? 'text-white/80' : 'text-[#454B6B]'}`}>{sub}</p>}
    </div>
  )
}

/* ── 1. Hero ─────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="bg-[#0E1240] px-5 sm:px-6 pt-[92px] sm:pt-[124px] pb-14 sm:pb-20 text-white border-b-[8px] border-[#F2B300]">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
        <div>
          <p className="ig-pop book-en text-[12px] sm:text-[13px] font-extrabold tracking-[0.22em] text-[#F2B300] text-right" dir="ltr">
            LA KAART · PIIRMI · VIIZA
          </p>
          <h1 className="ig-pop mt-4 text-[34px] sm:text-[52px] lg:text-[58px] font-extrabold leading-[1.35] text-white [animation-delay:80ms]">
            تكلّم الإنجليزية بثقة
            <span className="mt-2 block w-fit bg-[#F2B300] px-3 text-[#0E1240]">في 30 يومًا</span>
          </h1>
          <p className="ig-pop mt-6 max-w-[34rem] text-[16px] sm:text-[18px] leading-loose text-white/85 [animation-delay:160ms]">
            دروس قصيرة بشرح عربي، تصحيح صوتي لنطقك، ومتابعة شخصية من الأستاذ حمزة على واتساب — من الصفر إلى الطلاقة.
          </p>

          <div className="ig-pop mt-8 flex flex-col sm:flex-row gap-3 [animation-delay:240ms]">
            <Link href="/level-test" className={`${SAFF_BTN} px-7 py-4 text-[17px]`}>
              اختبر مستواك مجانًا <ArrowLeft size={19} />
            </Link>
            <Link href="/challenge" className="inline-flex items-center justify-center gap-2 border-2 border-white/40 px-6 py-4 text-[15.5px] font-extrabold text-white no-underline transition hover:border-white hover:bg-white/5">
              جرّب اليوم الأول من التحدي
            </Link>
          </div>
          <p className="mt-3 text-[13px] font-semibold text-white/65">الاختبار واليوم الأول مجانيان.</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-[13.5px] font-bold text-white/85">
            <span className="flex items-center gap-2">
              <span className="flex">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={14} className="fill-[#F2B300] text-[#F2B300]" />)}</span>
              {STATS.rating} · أكثر من {fmt(STATS.students)} طالب من {STATS.countries} دولة
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={18} className="shrink-0 text-[#F2B300]" />
              لم تحسّ بالفرق في الأسبوع الأول؟ نعيد لك المبلغ كاملًا.
            </span>
          </div>
        </div>

        <DayOne />
      </div>
    </section>
  )
}

/** The real first day of the challenge, as a printed card. */
function DayOne() {
  const steps = stepsOf(dayPlan(1)!)
  const task = challengeOf(1)
  return (
    <Link href="/challenge/1" className="ig-pop group block bg-[#FBF6EC] text-[#0E1240] no-underline shadow-[10px_10px_0_0_#A3262A] [animation-delay:200ms]">
      <div className="flex items-baseline justify-between gap-3 border-b-4 border-[#0E1240] px-5 py-4" dir="ltr">
        <span className="book-en text-[13px] font-extrabold tracking-[0.16em]">ENGLISH SHORTCUT</span>
        <span className="book-en bg-[#0E1240] px-2.5 py-1 text-[13px] font-extrabold text-white">DAY 1 / {TOTAL_DAYS}</span>
      </div>
      <ol className="px-5">
        {steps.map((s, i) => (
          <li key={s.key} className="flex items-center gap-3 border-b border-[#E6E1D7] py-3">
            <span className="book-en flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#0E1240] text-[14px] font-extrabold">{i + 1}</span>
            <span className="flex-1 text-[14.5px] font-extrabold">{s.ar}</span>
            <span className="book-en text-[12px] font-bold text-[#5B6474]" dir="ltr">{s.min} min</span>
          </li>
        ))}
      </ol>
      <div className="m-5 border-r-[6px] border-[#F2B300] bg-white px-4 py-3">
        <p className="text-[12px] font-extrabold text-[#A3262A]">تحدي اليوم بالفيديو</p>
        <p className="book-en mt-1 text-[16px] font-extrabold leading-snug" dir="ltr">{task.en}</p>
        <p className="mt-1 text-[13px] font-semibold leading-relaxed text-[#454B6B]">{task.ar}</p>
      </div>
      <p className="flex items-center justify-center gap-2 bg-[#F2B300] py-3 text-[15px] font-extrabold">
        ابدأ اليوم الأول مجانًا <ArrowLeft size={18} className="transition group-hover:-translate-x-1" />
      </p>
    </Link>
  )
}

/* ── 2. The 30-day challenge ─────────────────────────────── */

function Challenge() {
  const DAY = [
    { title: 'تسمع قبل أن تقرأ', text: 'محادثة قصيرة من الحياة اليومية، وأسئلة تجيب عنها بأذنك فقط.' },
    { title: 'تردّد حتى يطاوعك لسانك', text: 'جملة بجملة خلف الصوت، ثم تأخذ دور أحد المتحدثين.' },
    { title: 'تنهي اليوم أمام الكاميرا', text: 'تحدٍّ قصير تصوّره بالفيديو، بوجهك أو بدونه. دون قراءة.' },
  ]
  return (
    <section id="challenge" className="scroll-mt-20 px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <Title kicker="تحدي 30 يومًا" title="كل يوم جلسة قصيرة، وكل يوم تتكلّم" sub="خمسة أيام دروس ثم يوم مراجعة بالكلام، خمس مرات. مبني على كتاب LA KAART." />
          <ol className="mt-8 border-t-4 border-[#0E1240]">
            {DAY.map((d, i) => (
              <li key={d.title} className="ig-reveal flex gap-4 border-b border-[#D9D2C3] py-5">
                <span className="book-en text-[34px] font-extrabold leading-none text-[#A3262A]">{i + 1}</span>
                <div>
                  <h3 className="text-[17px] font-extrabold text-[#0E1240]">{d.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-loose text-[#454B6B]">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="ig-reveal self-center">
          <div className="grid grid-cols-6 gap-1.5 sm:gap-2" dir="ltr" aria-label="خطة الثلاثين يومًا">
            {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map(day => (
              <span key={day} className={`book-en flex aspect-square items-center justify-center text-[15px] sm:text-[19px] font-extrabold ${
                day === 1 ? 'bg-[#F2B300] text-[#0E1240]' : day % 6 === 0 ? 'bg-[#A3262A] text-white' : 'border-2 border-[#0E1240]/20 bg-white text-[#0E1240]'
              }`}>{day}</span>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-bold text-[#454B6B]">
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 bg-[#F2B300]" /> مجاني</span>
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 border-2 border-[#0E1240]/20 bg-white" /> درس جديد</span>
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 bg-[#A3262A]" /> مراجعة بالكلام</span>
          </div>
          <Link href="/challenge" className={`${NAVY_BTN} mt-6 w-full py-4 text-[16px]`}>
            ادخل التحدي <ArrowLeft size={18} />
          </Link>
          <p className="mt-3 text-center text-[13px] font-semibold text-[#5B6474]">اليوم الأول مجاني، وباقي الأيام تُفتح مع كتاب LA KAART.</p>
        </div>
      </div>
    </section>
  )
}

/* ── 3. The three ways to learn ──────────────────────────── */

interface Door {
  href: string; title: string; lead: string; points: string[]
  price: string; priceNote: string; cta: string; recommended?: boolean
}

function Offers() {
  const DOORS: Door[] = [
    {
      href: '/courses', title: 'الدورة + المتابعة', recommended: true,
      lead: 'تتعلّم بوتيرتك بدروس مسجّلة، ومعك متابعة أسبوعية من الأستاذ.',
      points: ['من الصفر (A0) إلى الطلاقة (B2)', 'تصحيح صوتي لتسجيلاتك', 'مجموعة واتساب ولايفات للمشتركين'],
      price: `${fmt(minPrice(INDIVIDUAL_PLANS.filter(p => p.courseSlug)))} د.م`, priceNote: 'ابتداءً من · المستوى الواحد',
      cta: 'اكتشف الدورة',
    },
    {
      href: '/classes', title: 'حصص خاصة 1:1',
      lead: 'حصة مباشرة مدتها ساعة ونصف، وجهًا لوجه مع الأستاذ.',
      points: ['برنامج مخصص لهدفك', 'تصحيح فوري في كل حصة', 'متابعة بين الحصص على واتساب'],
      price: `${fmt(minPrice(CLASS_PLANS))} د.م`, priceNote: 'للحصة · أقل مع الباقات',
      cta: 'اكتشف الحصص',
    },
    {
      href: '/business', title: 'الإنجليزية المهنية',
      lead: 'للاجتماعات والعروض والمكالمات في بيئة العمل.',
      points: ['مفردات العمل والتفاوض', 'محاكاة اجتماعات حقيقية', 'تصحيح شخصي من الأستاذ'],
      price: `${fmt(minPrice(BUSINESS_PLANS))} د.م`, priceNote: 'البرنامج كاملًا',
      cta: 'اكتشف البرنامج',
    },
  ]
  return (
    <section id="offers" className="scroll-mt-20 bg-[#F5EFE3] px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto">
        <Title kicker="طرق التعلّم" title="اختر طريقتك في التعلّم" sub="ثلاث طرق واضحة — والاختبار المجاني يقترح عليك الأنسب." />
        <div className="mt-10 grid gap-5 lg:grid-cols-3 items-stretch">
          {DOORS.map(d => <DoorCard key={d.href} d={d} />)}
        </div>
        <p className="ig-reveal mt-8 text-center text-[15px] font-semibold text-[#454B6B]">
          محتار؟{' '}
          <Link href="/level-test" className="font-extrabold text-[#A3262A] underline underline-offset-4">اختبر مستواك مجانًا</Link>
          {' '}— ونقترح عليك الطريقة المناسبة.
        </p>
      </div>
    </section>
  )
}

function DoorCard({ d }: { d: Door }) {
  const dark = !!d.recommended
  return (
    <article className={`ig-reveal flex flex-col p-6 sm:p-7 ${dark ? 'bg-[#0E1240] text-white border-t-[10px] border-[#F2B300]' : 'bg-white border-t-[10px] border-[#0E1240]'}`}>
      {dark && <p className="mb-3 w-fit bg-[#F2B300] px-2.5 py-1 text-[12px] font-extrabold text-[#0E1240]">الأكثر اختيارًا</p>}
      <h3 className={`text-[22px] font-extrabold ${dark ? 'text-white' : 'text-[#0E1240]'}`}>{d.title}</h3>
      <p className={`mt-3 text-[14.5px] leading-loose ${dark ? 'text-white/80' : 'text-[#454B6B]'}`}>{d.lead}</p>
      <ul className={`mt-5 space-y-3 border-t pt-5 ${dark ? 'border-white/15' : 'border-[#E6E1D7]'}`}>
        {d.points.map(p => (
          <li key={p} className="flex items-start gap-2.5 text-[14px] font-bold">
            <Check size={17} strokeWidth={3} className={`mt-1 shrink-0 ${dark ? 'text-[#F2B300]' : 'text-[#A3262A]'}`} /> {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">
        <p className="text-[34px] font-extrabold leading-none">{d.price}</p>
        <p className={`mt-2 text-[12.5px] font-semibold ${dark ? 'text-white/70' : 'text-[#5B6474]'}`}>{d.priceNote}</p>
        <Link href={d.href} className={`${dark ? SAFF_BTN : NAVY_BTN} mt-5 w-full py-4 text-[15.5px]`}>
          {d.cta} <ArrowLeft size={18} />
        </Link>
      </div>
    </article>
  )
}

/* ── 5. What students say ────────────────────────────────── */

function Voices() {
  return (
    <section className="bg-[#F5EFE3] py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="px-5 sm:px-6">
          <Title kicker="آراء الطلاب" title="ماذا يقول الطلاب" sub={`${STATS.rating} من 5 · ${STATS.reviews} تقييم`} />
        </div>
        {/* Phone: swipe sideways inside the strip; desktop: three columns. */}
        <div className="mt-8 flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory px-5 sm:px-6 pb-4 [scrollbar-width:none]">
          {TESTIMONIALS.slice(0, 3).map(t => (
            <figure key={t.name} className="ig-reveal snap-start shrink-0 w-[84%] sm:w-[60%] lg:w-auto flex flex-col border-t-[6px] border-[#A3262A] bg-white p-6">
              <blockquote className="text-[15.5px] leading-[2.1] text-[#0E1240]">«{t.text}»</blockquote>
              <figcaption className="mt-auto pt-5">
                <span className="block text-[15px] font-extrabold">{t.name}</span>
                <span className="block text-[13px] font-semibold text-[#5B6474]">وصل إلى مستوى {t.level}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 6. Honest answers ───────────────────────────────────── */

function Answers() {
  const QA = [
    { q: 'درست الإنجليزية سنوات وما زلت لا أتكلم. أين المشكلة؟', a: 'المدرسة تعلّمك القواعد والكلمات، لا كيف تتكلم. هنا تبدأ الكلام من اليوم الأول: جمل قصيرة، محادثات حقيقية، وتصحيح لنطقك.' },
    { q: 'أنا خجول وأخاف من الخطأ. هل سأستطيع؟', a: 'نعم. ترسل تسجيلاتك الصوتية للأستاذ على واتساب، بعيدًا عن أعين الناس وبلا إحراج. كل خطأ يُصحَّح خطوة نحو الثقة.' },
    { q: 'هل 30 يومًا تكفي لأبدأ الكلام؟', a: 'إذا التزمت 15 إلى 20 دقيقة يوميًا، ففي اليوم الثلاثين تدير محادثة قصيرة بنفسك. السر هو الاستمرار، ونحن نتابعك حتى لا تتوقف.' },
    { q: 'هل يوجد ضمان؟', a: 'نعم. إن لم تقتنع خلال الأسبوع الأول نعيد لك المبلغ كاملًا، بلا أسئلة.' },
  ]
  return (
    <section className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-[760px] mx-auto">
        <Title kicker="أسئلة" title="قبل أن تبدأ" />
        <div className="mt-8 border-t-4 border-[#0E1240]">
          {QA.map(x => (
            <details key={x.q} className="group border-b border-[#D9D2C3]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[15.5px] font-extrabold">
                {x.q}
                <Plus size={20} strokeWidth={3} className="shrink-0 text-[#A3262A] transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-[15px] leading-loose text-[#454B6B]">{x.a}</p>
            </details>
          ))}
        </div>
        <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-extrabold text-[#A3262A] no-underline">
          كل الأسئلة الشائعة <ArrowLeft size={15} />
        </Link>
      </div>
    </section>
  )
}

/* ── 7. The same action again ────────────────────────────── */

function Closing() {
  return (
    <section className="bg-[#0E1240] border-t-[8px] border-[#F2B300] px-5 sm:px-6 py-16 sm:py-20 text-center text-white">
      <h2 className="ig-reveal text-[28px] sm:text-[42px] font-extrabold leading-[1.4] text-white">جاهز تبدأ تتكلّم؟</h2>
      <p className="mx-auto mt-3 max-w-[34rem] text-[15.5px] sm:text-[17px] leading-loose text-white/80">
        ابدأ باختبار مستواك المجاني: يتوقف عند مستواك الحقيقي، ويقترح عليك من أين تبدأ وما الطريقة الأنسب لك.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link href="/level-test" className={`${SAFF_BTN} w-full sm:w-auto px-9 py-4 text-[17px]`}>
          اختبر مستواك مجانًا <ArrowLeft size={18} />
        </Link>
        <SubscribeButton source="home_final_whatsapp"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/40 px-6 py-4 text-[15.5px] font-extrabold text-white transition hover:border-white hover:bg-white/5">
          <MessageCircle size={19} /> أو اسألنا على واتساب
        </SubscribeButton>
      </div>
    </section>
  )
}
