'use client'

import type { ReactNode } from 'react'
import { UNITS } from '@/data/viiza-speaking'
import { FRONT_PAGES as FRONT, NAME, PARTS, PART_PAGES, UNIT_PAGES, partFirstPage as partStart, unitFirstPage, type Part } from '@/data/viiza-speaking/plan'
import { REVIEWS, type Review } from '@/data/viiza-speaking/reviews'
import type { Unit } from '@/data/viiza-speaking/types'
import { Ar, C, Footer, Sheet } from '../level2-book/_kit'
import { BOOK, Grid, Head, Page, Tasks, pad, unitSheets } from './_pages'

/**
 * The book around the units: title page, how to use it, contents, the opener
 * and review of each part, and all the functional English at the back. Page
 * numbers are worked out here, so the contents can never disagree with them.
 */

const REF_PER_PAGE = 4

const unitStart = (p: Part, i: number) => unitFirstPage(p.units[i])
const reviewStart = (n: number) => partStart(n) + 1 + 4 * UNIT_PAGES
const REF_START = FRONT + PARTS.length * PART_PAGES + 1
const unitByN = (n: number) => UNITS.find(u => u.n === n) as Unit

/** A page outside the units: the same frame, headed by what it is. */
function Plain({ label, file, no, children }: { label: string; file: string; no: number; children: ReactNode }) {
  return (
    <Sheet label={`${label} · p. ${no}`} filename={file}>
      <div className="absolute inset-x-0 flex flex-col px-10 pt-8" dir="ltr" style={{ top: 0, bottom: 34 }}>
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 pb-4" data-body>{children}</div>
      </div>
      <Footer pageNo={no} book={BOOK} brand={NAME} />
    </Sheet>
  )
}

/* ── Front ──────────────────────────────────────────────────────────── */

function TitlePage() {
  return (
    <Plain label="Title" file="mossafir-title" no={1}>
      <div className="flex flex-1 flex-col justify-center">
        <div className="h-[8px] w-[120px]" style={{ background: C.red }} />
        <div className="mt-6 text-[74px] font-extrabold leading-[0.95] tracking-[-0.03em]"><span style={{ color: C.red }}>{NAME}</span><br />ENGLISH</div>
        <div className="mt-5 text-[20px] font-extrabold uppercase tracking-[0.2em]">Speaking · Level 3</div>
        <div className="mt-2 text-[16px] font-semibold" style={{ color: C.grey }}>Student&apos;s Book · Conversational and functional English · B1</div>
        <Ar className="mt-8 text-left text-[30px] font-bold leading-[1.7]">تكلم بالإنجليزية كما يتكلم الناس</Ar>
        <Ar className="mt-1 text-left text-[15px] font-medium" style={{ color: C.grey }}>24 وحدة · 96 محادثة · الإنجليزية الوظيفية كاملة</Ar>
      </div>
      <div className="text-[18px] font-extrabold">Inglizi<span style={{ color: C.red }}>.com</span></div>
    </Plain>
  )
}

const PAGES_OF_A_UNIT: [string, string, string][] = [
  ['1', 'Start here', 'ما ستتعلمه، ومواقف تقيمها من 1 إلى 5، ثم حديث أول.'],
  ['2', 'Four voices', 'أربعة أشخاص يقولون رأيهم. ترد عليهم وتسأل زملاءك.'],
  ['3', 'Words', 'إحدى وعشرون كلمة مع أمثلة، وكلمات تأتي معا.'],
  ['4', 'Functional English', 'كل غرض بثلاث طرق: مع الأصدقاء، في العادة، وبأدب رسمي.'],
  ['5-8', 'Conversations', 'أربع محادثات. العبارات المسطرة هي لغة الوحدة، والهامش يشرحها.'],
  ['9', 'Debate', 'طالبان يتناقشان والثالث يحكم، ثم بطاقات للنقاش.'],
  ['10', 'Speak', 'قرار جماعي، وموقف حقيقي، وردود سريعة، ومهمة مسجلة.'],
]

function HowTo() {
  return (
    <Plain label="How to use this book" file="mossafir-how-to" no={2}>
      <div>
        <Head en="How a unit works" ar="كيف تسير الوحدة" />
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {PAGES_OF_A_UNIT.map(([no, en, ar]) => (
            <div key={no} className="grid items-center gap-3 py-3" style={{ gridTemplateColumns: '48px 170px 1fr', borderBottom: `1px solid ${C.line}` }}>
              <span className="text-[19px] font-extrabold" style={{ color: C.red }}>{no}</span>
              <span className="text-[13.5px] font-extrabold">{en}</span>
              <Ar className="text-[13px] font-medium leading-[1.9]">{ar}</Ar>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Head en="How to learn from it" ar="كيف تتعلم منه" />
        <div className="grid grid-cols-2 gap-3">
          {[
            ['تكلم قبل أن تتقن', 'الخطأ جزء من التمرين. قل ما تستطيع ثم حسنه في المرة الثانية.'],
            ['اقرأ المحادثة بصوت عال', 'مرة للفهم، ومرة مع شريك، ومرة دون النظر إلى الكتاب.'],
            ['غير المحادثة لتشبهك', 'ضع أسماءك ومدينتك وعملك. ما تقوله عن نفسك لا ينسى.'],
            ['سجل صوتك', 'مهمة آخر الوحدة تسجل. قارن تسجيلك الأول بتسجيلك بعد شهر.'],
          ].map(([h, t]) => (
            <div key={h} className="p-4" style={{ border: `1px solid ${C.line}`, borderTop: `4px solid ${C.navy}` }}>
              <Ar className="text-[14px] font-bold">{h}</Ar>
              <Ar className="mt-1.5 text-[12.5px] font-medium leading-[2]" style={{ color: C.grey }}>{t}</Ar>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 text-white" style={{ background: C.navy }}>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: C.saff }}>Five sentences to use in every lesson</div>
        <div className="mt-2 grid grid-cols-1 gap-1 text-[15px] font-bold">
          {['Sorry, could you say that again?', 'What does that word mean?', 'How do you say it in English?', 'Do you mean …?', 'Can I try again?'].map(s => <span key={s}>{s}</span>)}
        </div>
      </div>
    </Plain>
  )
}

function Contents({ half, no }: { half: 0 | 1; no: number }) {
  return (
    <Plain label="Contents" file={`mossafir-contents-${half + 1}`} no={no}>
      <Head en={half ? 'Contents · continued' : 'Contents'} ar="الفهرس" />
      {PARTS.slice(half * 3, half * 3 + 3).map(p => (
        <div key={p.n}>
          <div className="flex items-center justify-between px-3 py-1.5 text-white" style={{ background: C.navy }}>
            <span className="text-[12.5px] font-extrabold uppercase tracking-[0.1em]">Part {p.n} · {p.title}</span>
            <Ar as="span" className="text-[13px] font-bold">{p.titleAr}</Ar>
          </div>
          {p.units.map((n, i) => {
            const u = unitByN(n)
            return (
              <div key={n} className="grid items-center gap-2 py-2" style={{ gridTemplateColumns: '34px 1fr 190px 34px', borderBottom: `1px solid ${C.line}` }}>
                <span className="text-[15px] font-extrabold" style={{ color: C.red }}>{pad(n)}</span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-extrabold leading-tight">{u.title}</span>
                  <span className="block text-[10.5px] font-medium leading-snug" style={{ color: C.grey }}>{u.functions.slice(0, 4).map(f => f.act).join(' · ')}</span>
                </span>
                <Ar as="span" className="text-[12px] font-bold">{u.titleAr}</Ar>
                <span className="text-right text-[12.5px] font-extrabold">{unitStart(p, i)}</span>
              </div>
            )
          })}
          <div className="flex justify-between py-1.5 text-[12px] font-bold" style={{ color: C.grey, borderBottom: `1px solid ${C.line}` }}>
            <span className="pl-[42px]">Review {p.n}</span><span>{reviewStart(p.n)}</span>
          </div>
        </div>
      ))}
      {half === 1 ? (
        <div className="flex justify-between px-3 py-2 text-[13px] font-extrabold" style={{ background: '#F5F2EA' }}>
          <span>All the functional English</span><span>{REF_START}</span>
        </div>
      ) : <span />}
    </Plain>
  )
}

/* ── Parts ──────────────────────────────────────────────────────────── */

function PartOpener({ p }: { p: Part }) {
  return (
    <Plain label={`Part ${p.n}`} file={`mossafir-part-${p.n}`} no={partStart(p.n)}>
      <div className="flex" style={{ background: C.navy, color: '#fff' }}>
        <div className="flex w-[170px] shrink-0 flex-col items-center justify-center py-8" style={{ background: C.red }}>
          <span className="text-[12px] font-extrabold tracking-[0.34em]">PART</span>
          <span className="text-[96px] font-extrabold leading-[0.95]">{p.n}</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center px-6 py-8">
          <div className="text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em]">{p.title}</div>
          <Ar className="mt-2 text-left text-[22px] font-bold" style={{ color: C.saff }}>{p.titleAr}</Ar>
          <Ar className="mt-3 text-left text-[13px] font-medium leading-[1.9] opacity-90">{p.about}</Ar>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {p.units.map((n, i) => {
          const u = unitByN(n)
          return (
            <div key={n} className="p-4" style={{ border: `1px solid ${C.line}`, borderTop: `4px solid ${i % 2 ? C.red : C.navy}` }}>
              <div className="flex items-baseline justify-between">
                <span className="text-[30px] font-extrabold leading-none" style={{ color: C.red }}>{pad(n)}</span>
                <span className="text-[11px] font-bold" style={{ color: C.grey }}>page {unitStart(p, i)}</span>
              </div>
              <div className="mt-2 text-[16px] font-extrabold leading-tight">{u.title}</div>
              <Ar className="text-left text-[12.5px] font-bold" style={{ color: C.grey }}>{u.titleAr}</Ar>
              <div className="mt-2.5 flex flex-col gap-1 pt-2.5" style={{ borderTop: `1px solid ${C.line}` }}>
                {u.outcomes.map(([en]) => <span key={en} className="text-[12px] font-medium leading-snug">{en}</span>)}
              </div>
            </div>
          )
        })}
      </div>
      <div>
        <Head en="Before you begin" ar="قبل أن تبدأ" />
        <Tasks items={['Which of these four units do you need most? Say why.', 'Write one situation from this part that is difficult for you in English.']} lines={2} />
      </div>
    </Plain>
  )
}

function ReviewTalk({ r, p }: { r: Review; p: Part }) {
  const first = r.lines[0][0]
  const unit = { n: p.n, title: `Review ${p.n}`, titleAr: `مراجعة الجزء ${p.n}` }
  return (
    <Page unit={unit} section="The long conversation" no={reviewStart(p.n)} file={`mossafir-review-${p.n}-1`} label={`Review ${p.n}`}>
      <div>
        <Head en={r.title} ar={r.titleAr} />
        <Ar className="mb-2 px-3 py-1.5 text-[12px] font-medium leading-[1.8]" style={{ background: '#F5F2EA', borderRight: `3px solid ${C.navy}` }}>{r.setting}</Ar>
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {r.lines.map(([who, text], k) => (
            <div key={k} className="grid" style={{ gridTemplateColumns: '80px 1fr', borderBottom: `1px solid ${C.line}` }}>
              <span className="py-[4px] pr-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em]" style={{ color: who === first ? C.red : C.navy }}>{who}</span>
              <span className="py-[3px] text-[13px] font-medium leading-[1.45]">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

function ReviewSpeak({ r, p }: { r: Review; p: Part }) {
  const unit = { n: p.n, title: `Review ${p.n}`, titleAr: `مراجعة الجزء ${p.n}` }
  return (
    <Page unit={unit} section="Your turn" no={reviewStart(p.n) + 1} file={`mossafir-review-${p.n}-2`} label={`Review ${p.n}`}>
      <div>
        <Head en="Find it in the conversation" ar="استخرج من المحادثة" />
        <Grid head={['Where …', 'Write the exact words']} cols="260px 1fr" rows={r.find} height={34} />
      </div>
      <div>
        <Head en="What would you say?" ar="ماذا تقول؟" />
        <div className="grid grid-cols-2 gap-2">
          {r.situations.map((s, i) => (
            <div key={s} className="flex min-h-[48px] gap-2.5 p-2.5" style={{ border: `1px solid ${C.navy}` }}>
              <span className="text-[13px] font-extrabold" style={{ color: C.red }}>{i + 1}</span>
              <span className="text-[12px] font-bold leading-snug">{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 text-white" style={{ background: C.navy }}>
        <div className="text-[10.5px] font-extrabold uppercase tracking-[0.2em]" style={{ color: C.saff }}>Speaking task · five minutes</div>
        <div className="mt-1.5 text-[16px] font-extrabold leading-snug">{r.mission.question}</div>
        <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
          {r.mission.points.map((x, i) => <div key={x} className="flex gap-2 text-[12px] font-medium"><span className="font-extrabold" style={{ color: C.saff }}>{i + 1}</span>{x}</div>)}
        </div>
      </div>
      <div>
        <Head en="Can you do it now?" ar="هل تستطيع الآن؟" />
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {p.units.map(n => unitByN(n)).map(u => (
            <div key={u.n} className="flex items-center gap-3 py-[5px]" style={{ borderBottom: `1px solid ${C.line}` }}>
              <span className="w-[22px] text-[12px] font-extrabold" style={{ color: C.red }}>{pad(u.n)}</span>
              <span className="min-w-0 flex-1 text-[12.5px] font-semibold">{u.outcomes[0][0]}</span>
              {['Not yet', 'Nearly', 'Yes'].map(x => <span key={x} className="flex w-[74px] items-center gap-1.5 text-[11px] font-bold" style={{ color: C.grey }}><span className="h-[13px] w-[13px] border" style={{ borderColor: C.navy }} />{x}</span>)}
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

/* ── Back ───────────────────────────────────────────────────────────── */

const REF_COLS = '140px 150px 190px 1fr'

function Reference({ units, no }: { units: Unit[]; no: number }) {
  return (
    <Plain label="Functional English" file={`mossafir-reference-${no}`} no={no}>
      <div>
        <Head en="All the functional English" ar="الإنجليزية الوظيفية كاملة" />
        <div className="grid text-white" style={{ gridTemplateColumns: REF_COLS, background: C.navy }}>
          {['You want to', 'With friends', 'Everyday', 'Formal · polite'].map(h => <span key={h} className="px-1.5 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.1em]">{h}</span>)}
        </div>
      </div>
      {units.map(u => (
        <div key={u.n}>
          <div className="flex items-center justify-between px-2 py-[3px]" style={{ background: '#F5F2EA', borderLeft: `4px solid ${C.red}` }}>
            <span className="text-[11.5px] font-extrabold">{pad(u.n)} · {u.title}</span>
            <Ar as="span" className="text-[11px] font-bold">{u.titleAr}</Ar>
          </div>
          {u.functions.map(f => (
            <div key={f.act} className="grid" style={{ gridTemplateColumns: REF_COLS, borderBottom: `1px solid ${C.line}` }}>
              <span className="px-1.5 py-[1px] text-[10px] font-extrabold leading-[1.5]">{f.act}</span>
              {[f.informal, f.neutral, f.formal].map((s, i) => <span key={i} className="px-1.5 py-[1px] text-[10px] font-medium leading-[1.5]">{s}</span>)}
            </div>
          ))}
        </div>
      ))}
    </Plain>
  )
}

/* ── The book ───────────────────────────────────────────────────────── */

export type Section = 'front' | 'back' | number

/** The sheets of one section: the front pages, a part (1–6), or the reference. */
export function sectionSheets(section: Section): ReactNode[] {
  if (section === 'front') return [<TitlePage key="title" />, <HowTo key="how" />, <Contents key="c1" half={0} no={3} />, <Contents key="c2" half={1} no={4} />]
  if (section === 'back') {
    return Array.from({ length: Math.ceil(UNITS.length / REF_PER_PAGE) }, (_, i) => (
      <Reference key={i} units={UNITS.slice(i * REF_PER_PAGE, (i + 1) * REF_PER_PAGE)} no={REF_START + i} />
    ))
  }
  const p = PARTS[section - 1]
  const r = REVIEWS.find(x => x.part === p.n) as Review
  return [
    <PartOpener key={`part-${p.n}`} p={p} />,
    ...p.units.flatMap((n, i) => unitSheets(unitByN(n), unitStart(p, i))),
    <ReviewTalk key={`review-talk-${p.n}`} r={r} p={p} />,
    <ReviewSpeak key={`review-speak-${p.n}`} r={r} p={p} />,
  ]
}
