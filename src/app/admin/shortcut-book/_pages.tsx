/**
 * The pages of the English Shortcut mini books: the 30-day challenge on paper.
 *
 * Five A5 booklets, one per block (five lesson days and a speaking review), each
 * sixteen pages so it folds and staples: cover, plan, two pages a day, answers,
 * progress. A lesson day's listening questions are on the front of a leaf and
 * the conversation on its back, so the text is never beside its questions, and
 * every answer waits on page 15.
 */
import type { CSSProperties, ReactNode } from 'react'
import { challengeOf, DAYS, type DayPlan } from '@/data/challenge/days'
import { dayContent, type DayContent } from '@/data/challenge/content'
import { QrLink } from '@/components/QrLink'
import { AR, EN, V } from '@/app/viiza/_app/kit'

export const PAGE_W = 559, PAGE_H = 794
export const BOOKLETS = 5
export const BOOKLET_PAGES = 16

const dayUrl = (n: number) => `https://www.inglizi.com/challenge/${n}`
const letter = (i: number) => 'ABC'[i]

const ar: CSSProperties = { fontFamily: AR, direction: 'rtl' }

function Page({ booklet, no, children, dark }: { booklet: number; no: number; children: ReactNode; dark?: boolean }) {
  return (
    <div className="print-sheet-wrap">
      <div className="overflow-auto shadow-[0_2px_18px_rgba(0,0,0,0.1)] ring-1 ring-zinc-200 print:shadow-none print:ring-0 print:overflow-visible w-fit mx-auto max-w-full">
        <div className="print-sheet relative overflow-hidden" dir="ltr"
          style={{ width: PAGE_W, height: PAGE_H, background: dark ? V.navy : '#fff', color: dark ? '#fff' : V.ink, fontFamily: EN }}>
          {dark ? children : (
            <>
              <div className="sb-body px-8 pt-7" style={{ height: PAGE_H - 36, overflow: 'hidden' }}><div>{children}</div></div>
              <div className="absolute inset-x-8 bottom-3 flex justify-between text-[9px] font-bold border-t pt-1.5" style={{ borderColor: V.line, color: V.grey }}>
                <span>English Shortcut · {booklet}</span><span>{no}</span><span>Inglizi.com</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Heading({ en, arabic }: { en: string; arabic: string }) {
  return (
    <div className="flex items-baseline justify-between border-b-2 pb-1 mt-4 mb-2" style={{ borderColor: V.navy }}>
      <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide">{en}</h3>
      <span className="text-[12px] font-bold" style={{ ...ar, color: V.red }}>{arabic}</span>
    </div>
  )
}

function DayHead({ plan, title, side }: { plan: DayPlan; title?: string; side?: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="shrink-0 text-center px-2.5 py-1.5" style={{ background: V.navy, color: '#fff' }}>
        <div className="text-[8px] font-bold tracking-widest" style={{ color: V.saff }}>DAY</div>
        <div className="text-[24px] font-extrabold leading-none">{plan.day}</div>
      </div>
      <div className="flex-1 min-w-0">
        <h2 className="text-[17px] font-extrabold leading-tight">{title ?? plan.title}</h2>
        <p className="text-[11px] leading-relaxed mt-0.5" style={{ ...ar, color: V.grey }}>{plan.goal}</p>
      </div>
      {side}
    </div>
  )
}

const Box = () => <span className="inline-block w-[10px] h-[10px] border align-middle mr-1.5" style={{ borderColor: V.navy }} />

function Questions({ plan }: { plan: DayPlan }) {
  return (
    <ol className="space-y-2.5">
      {plan.questions.map((q, i) => (
        <li key={q.q}>
          <div className="flex justify-between gap-3">
            <span className="text-[11.5px] font-bold">{i + 1}. {q.q}</span>
            <span className="text-[10.5px] shrink-0" style={{ ...ar, color: V.grey }}>{q.ar}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {q.choices.map((c, k) => <span key={c} className="text-[10.5px] leading-snug"><Box />{letter(k)}. {c}</span>)}
          </div>
        </li>
      ))}
    </ol>
  )
}

const Lines = ({ n }: { n: number }) => <>{Array.from({ length: n }, (_, i) => <div key={i} className="h-[19px] border-b border-dotted" style={{ borderColor: '#9AA0AE' }} />)}</>

/** The day's video challenge: done on the phone, sent from the day's page (the QR code above). */
function Today({ day }: { day: number }) {
  const task = challengeOf(day)
  return (
    <div className="mt-2 p-2" style={{ background: V.paper, borderLeft: `5px solid ${V.saff}` }}>
      <p className="text-[10px] font-extrabold uppercase tracking-wide">5 · Video challenge · {task.seconds} s · with or without your face</p>
      <p className="text-[11.5px] font-bold leading-snug">{task.en}</p>
      <p className="text-[10.5px]" style={ar}><Box /> أرسلت الفيديو من صفحة اليوم</p>
    </div>
  )
}

/* ── A lesson day: leaf front, then leaf back ───────────────────────── */

function LearnPage({ plan, content }: { plan: DayPlan; content: DayContent }) {
  return (
    <>
      <DayHead plan={plan} side={<QrLink url={dayUrl(plan.day)} size={54} />} />
      {content.words.length > 0 && (
        <>
          <Heading en="1 · Words" arabic="اقرأ، استمع، ثم أعد بصوت عالٍ" />
          <div className="grid grid-cols-2 gap-x-5">
            {content.words.map(w => (
              <div key={w.en} className="flex justify-between gap-2 py-[3.5px] border-b" style={{ borderColor: V.line }}>
                <span className="text-[11.5px] font-bold">{w.en}</span>
                <span className="text-[11px] shrink-0" style={{ ...ar, color: V.grey }}>{w.ar}</span>
              </div>
            ))}
          </div>
        </>
      )}
      {content.phrases.length > 0 && (
        <>
          <Heading en="1 · Sentences" arabic="قل كل جملة ثلاث مرات" />
          {content.phrases.map(p => (
            <div key={p} className="flex justify-between py-[4px] border-b text-[12px] font-bold" style={{ borderColor: V.line }}>
              <span>{p}</span><span><Box /><Box /><Box /></span>
            </div>
          ))}
        </>
      )}
      <Heading en="2 · Listen" arabic="اسمع مرتين ثم أجب، ولا تقلب الصفحة" />
      <Questions plan={plan} />
      {content.words.length + content.phrases.length <= 12 && (
        <>
          <Heading en="Write what you hear" arabic="أوقف الصوت واكتب جملا سمعتها" />
          <Lines n={content.words.length + content.phrases.length <= 8 ? 8 : 5} />
        </>
      )}
    </>
  )
}

function SpeakPage({ plan, content }: { plan: DayPlan; content: DayContent }) {
  // A long conversation is set a little tighter so the page still holds the questions.
  const long = content.shadow.lines.length > 11 || content.shadow.lines.map(l => l.text).join('').length > 380
  return (
    <>
      <DayHead plan={plan} side={<QrLink url={dayUrl(plan.day)} size={46} />} />
      <Heading en="3 · Shadow" arabic="تكلّم مع الصوت في نفس اللحظة" />
      <p className="text-[11px] font-extrabold mb-1" style={{ color: V.red }}>{content.shadow.title}</p>
      {content.shadow.lines.map((l, i) => (
        <div key={i} className={`flex gap-2 ${long ? 'text-[10px] leading-[1.35]' : 'text-[11px] leading-[1.45] py-[1px]'}`}>
          <span className="w-[54px] shrink-0 font-extrabold truncate">{l.who}</span><span>{l.text}</span>
        </div>
      ))}
      <p className="text-[10.5px] mt-1.5 font-bold"><Box />1 · Listen&nbsp;&nbsp;&nbsp;<Box />2 · With the text&nbsp;&nbsp;&nbsp;<Box />3 · Without the text</p>
      <Heading en="4 · Speak" arabic="أجب بصوتك، ثم اكتب جوابك" />
      {plan.prompts.map(p => (
        <div key={p.q} className={long ? 'mb-0.5' : 'mb-1.5'}>
          <div className="flex justify-between gap-3">
            <span className="text-[11.5px] font-bold">{p.q}</span>
            <span className="text-[10.5px] shrink-0" style={{ ...ar, color: V.grey }}>{p.ar}</span>
          </div>
          <p className="text-[10px] italic" style={{ color: V.grey }}>{p.model}</p>
          {!long && <Lines n={1} />}
        </div>
      ))}
      <Today day={plan.day} />
    </>
  )
}

/* ── The review day ─────────────────────────────────────────────────── */

function RecallPage({ plan, content }: { plan: DayPlan; content: DayContent }) {
  return (
    <>
      <DayHead plan={plan} side={<QrLink url={dayUrl(plan.day)} size={54} />} />
      <Heading en="1 · Remember" arabic="اكتب الكلمة بالإنجليزية من ذاكرتك" />
      <div className="grid grid-cols-2 gap-x-5">
        {content.words.map((w, i) => (
          <div key={w.en} className="flex items-end gap-2 h-[27px] border-b" style={{ borderColor: V.line }}>
            <span className="text-[9.5px] font-bold w-4" style={{ color: V.grey }}>{i + 1}</span>
            <span className="flex-1" />
            <span className="text-[11px] pb-0.5" style={ar}>{w.ar}</span>
          </div>
        ))}
      </div>
      <Heading en="2 · A new conversation" arabic="لم تسمعها من قبل: اسمع ثم أجب" />
      <Questions plan={plan} />
    </>
  )
}

function ChallengePage({ plan }: { plan: DayPlan }) {
  const minutes = plan.day === 30 ? 3 : 1.5
  return (
    <>
      <DayHead plan={plan} title={plan.day === 30 ? 'Your final recording' : 'Speak without reading'} />
      <Today day={plan.day} />
      <Heading en={`3 · Talk for ${minutes} minutes`} arabic="دون قراءة، وصوّر فيديو" />
      {plan.prompts.map((p, i) => (
        <div key={p.q} className="mb-2">
          <div className="flex justify-between gap-3">
            <span className="text-[11.5px] font-bold">{i + 1}. {p.q}</span>
            <span className="text-[10.5px] shrink-0" style={{ ...ar, color: V.grey }}>{p.ar}</span>
          </div>
          <Lines n={1} />
        </div>
      ))}
      <Heading en="Listen to yourself" arabic="قيّم تسجيلك بصدق" />
      <div className="space-y-1.5 text-[11.5px]" style={ar}>
        <p><Box /> تكلمت دون أن أقرأ</p>
        <p><Box /> لم أتوقف أكثر من خمس ثوان</p>
        <p><Box /> نطقي أوضح من المرة السابقة</p>
        <p className="font-bold pt-1">الشيء الذي سأحسّنه:</p>
      </div>
      <Lines n={2} />
    </>
  )
}

/* ── Cover, plan, answers, progress ─────────────────────────────────── */

function Cover({ booklet, days }: { booklet: number; days: DayPlan[] }) {
  return (
    <div className="h-full flex flex-col p-9">
      <p className="text-[11px] font-bold tracking-[0.35em]" style={{ color: V.saff }}>INGLIZI.COM · LA KAART</p>
      <h1 className="text-[46px] font-extrabold leading-[1.02] mt-10" style={{ color: '#fff' }}>English<br />Shortcut</h1>
      <p className="text-[19px] font-bold mt-3" style={ar}>تكلّم الإنجليزية في 30 يوما</p>
      <div className="h-[6px] w-24 mt-6" style={{ background: V.red }} />
      <div className="mt-8 flex items-end gap-3">
        <span className="text-[96px] font-extrabold leading-[0.8]" style={{ color: V.saff }}>{booklet}</span>
        <span className="text-[13px] font-bold pb-1">of {BOOKLETS}<br />Days {days[0].day}–{days[days.length - 1].day}</span>
      </div>
      <ul className="mt-6 space-y-1 text-[12px]">
        {days.map(d => <li key={d.day} className="flex gap-3"><b className="w-6" style={{ color: V.saff }}>{d.day}</b>{d.title}</li>)}
      </ul>
      <p className="mt-auto text-[12px] border-t pt-3" style={{ ...ar, borderColor: 'rgba(255,255,255,0.25)' }}>الاسم: ............................................</p>
    </div>
  )
}

function PlanPage({ days }: { days: DayPlan[] }) {
  const steps: [string, string, string][] = [
    ['1 · Words', 'الكلمات', 'اقرأ كل كلمة وأعدها بصوت عالٍ.'],
    ['2 · Listen', 'الاستماع', 'امسح الرمز، اسمع المحادثة دون قراءتها، ثم أجب.'],
    ['3 · Shadow', 'الترديد', 'اقلب الصفحة وتكلّم مع الصوت في نفس اللحظة، ثلاث جولات.'],
    ['4 · Speak', 'التحدّث', 'أجب عن الأسئلة بصوتك.'],
    ['5 · Video', 'تحدي اليوم', 'صوّر التحدي بوجهك أو بدون وجه وأرسله. لا ينتهي اليوم دونه.'],
  ]
  return (
    <>
      <h2 className="text-[20px] font-extrabold">How it works</h2>
      <p className="text-[12px] mt-1" style={{ ...ar, color: V.grey }}>عشرون دقيقة كل يوم، بنفس الترتيب. الأجوبة في الصفحة 15.</p>
      {steps.map(([en, name, how]) => (
        <div key={en} className="border-b py-2.5" style={{ borderColor: V.line }}>
          <div className="flex justify-between"><b className="text-[13px]">{en}</b><b className="text-[12px]" style={{ ...ar, color: V.red }}>{name}</b></div>
          <p className="text-[11.5px] mt-0.5" style={ar}>{how}</p>
        </div>
      ))}
      <Heading en="My plan" arabic="اكتب التاريخ يوم تنهي" />
      {days.map(d => (
        <div key={d.day} className="flex items-center gap-3 h-[34px] border-b text-[12px]" style={{ borderColor: V.line }}>
          <Box /><b className="w-12">Day {d.day}</b><span className="flex-1 truncate">{d.title}</span><span style={{ color: '#9AA0AE' }}>___ / ___</span>
        </div>
      ))}
    </>
  )
}

function AnswersPage({ days, review }: { days: DayPlan[]; review: DayContent }) {
  return (
    <>
      <h2 className="text-[20px] font-extrabold">Answers</h2>
      <p className="text-[12px]" style={{ ...ar, color: V.grey }}>لا تنظر هنا قبل أن تجيب.</p>
      <Heading en="Listening" arabic="الاستماع" />
      {days.map(d => (
        <div key={d.day} className="flex gap-3 py-1 border-b text-[11px]" style={{ borderColor: V.line }}>
          <b className="w-12 shrink-0">Day {d.day}</b>
          <span>{d.questions.map((q, i) => `${i + 1}. ${letter(q.answer)} (${q.choices[q.answer]})`).join('  ·  ')}</span>
        </div>
      ))}
      <Heading en={`Day ${days[days.length - 1].day} · Remember`} arabic="الكلمات" />
      <div className="grid grid-cols-3 gap-x-3 text-[11px]">
        {review.words.map((w, i) => <span key={w.en} className="py-0.5">{i + 1}. {w.en}</span>)}
      </div>
    </>
  )
}

function ProgressPage({ booklet }: { booklet: number }) {
  return (
    <>
      <h2 className="text-[20px] font-extrabold">My progress</h2>
      <p className="text-[12px]" style={{ ...ar, color: V.grey }}>بعد تسجيل يوم المراجعة، لوّن من 1 إلى 5.</p>
      {([['I understand', 'أفهم ما أسمع'], ['I pronounce', 'نطقي'], ['I speak without stopping', 'أتكلم دون توقف'], ['I feel confident', 'ثقتي']] as const).map(([en, name]) => (
        <div key={en} className="py-3 border-b" style={{ borderColor: V.line }}>
          <div className="flex justify-between text-[12px] font-bold"><span>{en}</span><span style={ar}>{name}</span></div>
          <div className="grid grid-cols-5 gap-1.5 mt-1.5">{[1, 2, 3, 4, 5].map(n => <span key={n} className="h-6 border text-[10px] grid place-items-center" style={{ borderColor: V.navy }}>{n}</span>)}</div>
        </div>
      ))}
      <Heading en="Words I want to keep" arabic="كلمات أريد أن أحفظها" />
      <Lines n={8} />
      <div className="mt-6 p-4 text-center" style={{ background: V.paper }}>
        <p className="text-[13px] font-extrabold">{booklet < BOOKLETS ? `Next: booklet ${booklet + 1}` : 'You did it. 30 days.'}</p>
        <p className="text-[11.5px] mt-1" style={ar}>{booklet < BOOKLETS ? 'ابدأ الكتيّب التالي غدا، لا تترك يوما فارغا.' : 'اسمع تسجيل اليوم الأول ثم تسجيل اليوم الثلاثين.'}</p>
      </div>
    </>
  )
}

/** The sixteen pages of one booklet (1–5), in reading order. */
export function Booklet({ n }: { n: number }) {
  const days = DAYS.slice((n - 1) * 6, n * 6)
  const content = days.map(dayContent)
  const lessons = days.slice(0, -1)
  const review = days[days.length - 1]
  const reviewContent = content[content.length - 1]
  const pages: ReactNode[] = [
    <PlanPage key="plan" days={days} />,
    ...lessons.flatMap((d, i) => [
      <LearnPage key={`a${d.day}`} plan={d} content={content[i]} />,
      <SpeakPage key={`b${d.day}`} plan={d} content={content[i]} />,
    ]),
    <RecallPage key="recall" plan={review} content={reviewContent} />,
    <ChallengePage key="challenge" plan={review} />,
    <AnswersPage key="answers" days={days} review={reviewContent} />,
    <ProgressPage key="progress" booklet={n} />,
  ]
  return (
    <>
      <Page booklet={n} no={1} dark><Cover booklet={n} days={days} /></Page>
      {pages.map((p, i) => <Page key={i} booklet={n} no={i + 2}>{p}</Page>)}
    </>
  )
}
