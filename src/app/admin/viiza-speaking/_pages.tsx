'use client'

import { Fragment, type ReactNode } from 'react'
import type { Photo, Talk, Unit } from '@/data/viiza-speaking/types'
import { NAME } from '@/data/viiza-speaking/plan'
import { Ar, C, EN, Footer, Sheet } from '../level2-book/_kit'

/**
 * The pages of the MOSSAFIR ENGLISH Student's Book: an adult course book, not a
 * picture book. Square corners, thin rules, navy ink with the cover's red
 * and saffron; no emoji and no icons. One English face (Bricolage Grotesque)
 * and one Arabic face (Noto Kufi Arabic), the covers' own, on every page.
 *
 * A unit is ten pages: opener · voices · words · functional English · four
 * conversations with notes in the margin · debate and discussion · decide,
 * react and speak.
 */

export const BOOK = 'SPEAKING · LEVEL 3'
export const pad = (n: number) => String(n).padStart(2, '0')

/** A square-cornered photograph. Give the box the picture's own shape, so nothing is cut off. */
function Shot({ photo, width, height }: { photo: Photo; width: number; height: number }) {
  return (
    <span className="block shrink-0 overflow-hidden" style={{ width, height }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- printed pages need the plain file */}
      <img src={photo.src} alt="" className="block h-full w-full object-cover" />
    </span>
  )
}

/** The width of a scene picture's box at a given height, and the other way round. */
const shape = (photo: Photo) => photo.ratio ?? 16 / 9

/** {braces} mark the unit's functional language: bold, with a saffron underline. */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{[^}]+\})/).map((p, i) => (p.startsWith('{')
        ? <span key={i} className="font-bold" style={{ boxShadow: `inset 0 -0.38em 0 #FBE3A1` }}>{p.slice(1, -1)}</span>
        : <Fragment key={i}>{p}</Fragment>))}
    </>
  )
}

/** A page: the running head, the body filling the height, the footer. */
export function Page({ unit, section, no, children, label, file }: { unit: Pick<Unit, 'n' | 'title' | 'titleAr'>; section: string; no: number; children: ReactNode; label?: string; file?: string }) {
  return (
    <Sheet label={`${label ?? `Unit ${unit.n}`} · ${section} · p. ${no}`} filename={file ?? `mossafir-unit-${pad(unit.n)}-${pad(no)}`}>
      <div className="flex h-[40px] items-stretch" dir="ltr" style={{ borderBottom: `1.5px solid ${C.navy}` }}>
        <span className="flex w-[64px] items-center justify-center text-[15px] font-extrabold text-white" style={{ background: C.navy }}>{pad(unit.n)}</span>
        <span className="flex flex-1 items-center gap-3 px-4 text-[11px] font-extrabold uppercase tracking-[0.16em]">
          {unit.title}<span className="h-[12px] w-px" style={{ background: C.line }} /><span style={{ color: C.red }}>{section}</span>
        </span>
        <Ar as="span" className="flex items-center pr-6 text-[13px] font-bold">{unit.titleAr}</Ar>
      </div>
      <div className="absolute inset-x-0 flex flex-col px-10 pt-5" dir="ltr" style={{ top: 40, bottom: 34 }}>
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 pb-4" data-body>{children}</div>
      </div>
      <Footer pageNo={no} book={BOOK} brand={NAME} />
    </Sheet>
  )
}

/** A section heading: a red bar, the English in capitals, a hairline, the Arabic. */
export function Head({ en, ar }: { en: string; ar: string }) {
  return (
    <div className="mb-2.5 flex items-center gap-3" dir="ltr">
      <span className="h-[18px] w-[5px]" style={{ background: C.red }} />
      <span className="text-[14px] font-extrabold uppercase tracking-[0.1em]">{en}</span>
      <span className="h-px flex-1" style={{ background: C.navy, opacity: 0.25 }} />
      <Ar as="span" className="text-[13.5px] font-bold" style={{ color: C.red }}>{ar}</Ar>
    </div>
  )
}

/** Numbered tasks, each with writing lines under it when asked. */
export function Tasks({ items, lines = 0, size = 13.5 }: { items: string[]; lines?: number; size?: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      {items.map((t, i) => (
        <div key={i}>
          <div className="flex gap-2.5 font-semibold leading-snug" style={{ fontSize: size }}>
            <span className="w-[16px] shrink-0 text-right font-extrabold" style={{ color: C.red }}>{i + 1}</span>
            <span className="min-w-0 flex-1">{t}</span>
          </div>
          {Array.from({ length: lines }, (_, k) => <div key={k} className="ml-[26px] h-[24px] border-b" style={{ borderColor: '#C9C2B5' }} />)}
        </div>
      ))}
    </div>
  )
}

/** A ruled table to fill in: the first column is given, the rest is the student's. */
export function Grid({ head, cols, rows, height }: { head: string[]; cols: string; rows: string[]; height: number }) {
  return (
    <div style={{ borderTop: `1.5px solid ${C.navy}`, borderLeft: `1px solid ${C.line}` }}>
      <div className="grid" style={{ gridTemplateColumns: cols, background: '#F5F2EA' }}>
        {head.map(h => <span key={h} className="px-2 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.1em]" style={{ borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>{h}</span>)}
      </div>
      {rows.map(r => (
        <div key={r} className="grid" style={{ gridTemplateColumns: cols, minHeight: height }}>
          {head.map((h, i) => <span key={h} className="flex items-center px-2 text-[12px] font-semibold leading-snug" style={{ borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>{i ? '' : r}</span>)}
        </div>
      ))}
    </div>
  )
}

/* ── 1. Opener ──────────────────────────────────────────────────────── */

function Opener({ u, no }: { u: Unit; no: number }) {
  return (
    <Page unit={u} section="Start here" no={no}>
      {u.photo ? (
        /* With a picture: title beside it, so the whole picture fits the page. */
        <div className="flex" style={{ background: C.navy, color: '#fff' }}>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-baseline gap-2.5 px-4 py-2" style={{ background: C.red }}>
              <span className="text-[11px] font-extrabold tracking-[0.34em]">UNIT</span>
              <span className="text-[44px] font-extrabold leading-none tracking-[-0.03em]">{pad(u.n)}</span>
            </div>
            <div className="flex flex-1 flex-col justify-center px-4 py-3">
              <div className="text-[27px] font-extrabold leading-[1.08] tracking-[-0.02em]">{u.title}</div>
              <Ar className="mt-1 text-left text-[18px] font-bold" style={{ color: C.saff }}>{u.titleAr}</Ar>
              <Ar className="mt-1.5 text-left text-[11.5px] font-medium leading-[1.8] opacity-90">{u.promise}</Ar>
            </div>
          </div>
          <Shot photo={u.photo} width={470} height={Math.round(470 / shape(u.photo))} />
        </div>
      ) : (
      <div className="flex" style={{ background: C.navy, color: '#fff' }}>
        <div className="flex w-[170px] shrink-0 flex-col items-center justify-center py-5" style={{ background: C.red }}>
          <span className="text-[11px] font-extrabold tracking-[0.34em]">UNIT</span>
          <span className="text-[84px] font-extrabold leading-[0.95] tracking-[-0.03em]">{pad(u.n)}</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center px-6 py-5">
          <div className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.02em]">{u.title}</div>
          <Ar className="mt-1 text-left text-[22px] font-bold" style={{ color: C.saff }}>{u.titleAr}</Ar>
          <Ar className="mt-2 text-left text-[13px] font-medium leading-[1.9] opacity-90">{u.promise}</Ar>
        </div>
      </div>
      )}

      <div>
        <Head en="You will be able to" ar="ستستطيع" />
        <div className="grid grid-cols-2" style={{ borderTop: `1px solid ${C.line}`, borderLeft: `1px solid ${C.line}` }}>
          {u.outcomes.map(([en, ar], i) => (
            <div key={en} className="flex gap-3 p-3" style={{ borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
              <span className="text-[22px] font-extrabold leading-none" style={{ color: C.red }}>{i + 1}</span>
              <div className="min-w-0">
                <div className="text-[13px] font-bold leading-snug">{en}</div>
                <Ar className="mt-1 text-left text-[11.5px] font-medium" style={{ color: C.grey }}>{ar}</Ar>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Head en="Where do you stand?" ar="ما موقفك؟" />
        <div className="mb-1.5 text-[12px] font-medium" style={{ color: C.grey }}>Mark each one: 1 = I strongly disagree · 5 = I strongly agree. Then find someone with a different mark.</div>
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {u.stand.map(s => (
            <div key={s} className="flex items-center gap-3 py-[6px]" style={{ borderBottom: `1px solid ${C.line}` }}>
              <span className="min-w-0 flex-1 text-[13.5px] font-semibold">{s}</span>
              <span className="flex shrink-0 gap-1">{[1, 2, 3, 4, 5].map(n => <span key={n} className="flex h-[24px] w-[24px] items-center justify-center border text-[11px] font-bold" style={{ borderColor: C.navy }}>{n}</span>)}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Head en="Talk first" ar="تحدثوا" />
        <Tasks items={u.talkFirst} lines={u.photo ? 0 : 1} />
      </div>
    </Page>
  )
}

/* ── 2. Voices ──────────────────────────────────────────────────────── */

function Voices({ u, no }: { u: Unit; no: number }) {
  return (
    <Page unit={u} section="Four voices" no={no}>
      <div>
        <Head en="What people say" ar="ماذا يقول الناس" />
        <div className="flex flex-col gap-2">
          {u.voices.map((v, i) => (
            <div key={v.name} className="flex" style={{ border: `1px solid ${C.line}`, background: '#FDFCF9' }}>
              <span className="w-[5px] shrink-0" style={{ background: i % 2 ? C.red : C.navy }} />
              {v.photo && <Shot photo={v.photo} width={128} height={128} />}
              <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-extrabold">{v.name}</span>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: C.grey }}>{v.who}</span>
                </div>
                <div className="mt-1 text-[14px] font-medium leading-[1.65]"><Marked text={v.text} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Head en="Answer them" ar="رد عليهم" />
        <Tasks items={u.voiceTasks} lines={1} size={13.5} />
      </div>
      <div>
        <Head en="Ask three people" ar="اسأل ثلاثة أشخاص" />
        <Grid head={['Question', 'Name', 'Answer', 'Their reason']} cols="1.7fr 0.6fr 0.5fr 1.2fr" rows={u.survey} height={32} />
      </div>
    </Page>
  )
}

/* ── 3. Words ───────────────────────────────────────────────────────── */

function Words({ u, no }: { u: Unit; no: number }) {
  return (
    <Page unit={u} section="Words" no={no}>
      <div>
        <Head en="Words you need" ar="الكلمات التي تحتاجها" />
        {u.words.map(g => (
          <div key={g.group} className="mb-1.5">
            <div className="flex items-center justify-between px-2 py-1 text-white" style={{ background: C.navy }}>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em]">{g.group}</span>
              <Ar as="span" className="text-[11.5px] font-bold">{g.groupAr}</Ar>
            </div>
            {g.items.map(([en, ar, ex]) => (
              <div key={en} className="grid items-center gap-2 px-2 py-[2px]" style={{ gridTemplateColumns: '138px 130px 1fr', borderBottom: `1px solid ${C.line}` }}>
                <span className="text-[13px] font-extrabold">{en}</span>
                <Ar as="span" className="text-[11.5px] font-medium" style={{ color: C.grey }}>{ar}</Ar>
                <span className="text-[12.5px] font-medium">{ex}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div>
        <Head en="Words that go together" ar="كلمات تأتي معا" />
        <div className="grid grid-cols-3" style={{ borderTop: `1px solid ${C.line}`, borderLeft: `1px solid ${C.line}` }}>
          {u.collocations.map(([en, ar]) => (
            <div key={en} className="flex items-center justify-between gap-2 px-2 py-[3px]" style={{ borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
              <span className="text-[11.5px] font-bold">{en}</span>
              <Ar as="span" className="shrink-0 text-[10.5px] font-medium" style={{ color: C.grey }}>{ar}</Ar>
            </div>
          ))}
        </div>
        <div className="mt-2.5 text-[12.5px] font-bold">Say three true things about your life with words from this page.</div>
        <div className="h-[24px] border-b" style={{ borderColor: '#C9C2B5' }} />
      </div>
    </Page>
  )
}

/* ── 4. Functional English ──────────────────────────────────────────── */

function Functions({ u, no }: { u: Unit; no: number }) {
  const cols = '150px 1fr 1.15fr 1.3fr'
  return (
    <Page unit={u} section="Functional English" no={no}>
      <div>
        <Head en="Say it three ways" ar="ثلاث طرق للتعبير" />
        <div className="grid text-white" style={{ gridTemplateColumns: cols, background: C.navy }}>
          {['What you want to do', 'With friends', 'Everyday', 'Formal · polite'].map(h => <span key={h} className="px-2 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em]">{h}</span>)}
        </div>
        {u.functions.map((f, i) => (
          <div key={f.act} className="grid items-center" style={{ gridTemplateColumns: cols, borderBottom: `1px solid ${C.line}`, background: i % 2 ? '#FAF8F3' : '#fff' }}>
            <div className="px-2 py-[5px]" style={{ borderLeft: `3px solid ${C.red}` }}>
              <div className="text-[12px] font-extrabold leading-tight">{f.act}</div>
              <Ar className="text-left text-[10.5px] font-medium" style={{ color: C.grey }}>{f.ar}</Ar>
            </div>
            {[f.informal, f.neutral, f.formal].map(s => <span key={s} className="px-2 py-1 text-[12.5px] font-semibold leading-snug">{s}</span>)}
          </div>
        ))}
      </div>
      <div>
        <Head en="Join your ideas" ar="اربط أفكارك" />
        <div className="grid grid-cols-2 gap-x-4">
          {u.linkers.map(([p, ar, ex]) => (
            <div key={p} className="py-1.5" style={{ borderBottom: `1px solid ${C.line}` }}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-extrabold">{p}</span>
                <Ar as="span" className="text-[11px] font-medium" style={{ color: C.grey }}>{ar}</Ar>
              </div>
              <div className="text-[12px] font-medium" style={{ color: C.grey }}>{ex}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Head en="Watch out" ar="انتبه" />
        {u.mistakes.map(([w, r, why]) => (
          <div key={w} className="grid items-center gap-3 py-[5px]" style={{ gridTemplateColumns: '1fr 1fr 1.15fr', borderBottom: `1px solid ${C.line}` }}>
            <span className="text-[12.5px] font-semibold line-through" style={{ color: C.red }}>{w}</span>
            <span className="text-[12.5px] font-extrabold" style={{ color: '#12704A' }}>{r}</span>
            <Ar as="span" className="text-[11px] font-medium" style={{ color: C.grey }}>{why}</Ar>
          </div>
        ))}
      </div>
    </Page>
  )
}

/* ── 5–8. Conversations ─────────────────────────────────────────────── */

function Conversation({ u, talk, i, no }: { u: Unit; talk: Talk; i: number; no: number }) {
  const first = talk.lines[0][0]
  const gap = talk.photo ? 3 : 5 // tighter lines make room for the picture
  const shotH = (talk.photo?.height ?? 164) + 28
  return (
    <Page unit={u} section={`Conversation ${i + 1}`} no={no}>
      <div>
        <Head en={`${i + 1} · ${talk.title}`} ar={talk.titleAr} />
        {talk.photo ? (
          /* The picture whole, the setting beside it. */
          <div className="mb-2 flex" style={{ background: '#F5F2EA' }}>
            <Shot photo={talk.photo} width={Math.round(shotH * shape(talk.photo))} height={shotH} />
            <div className="flex min-w-0 flex-1 items-center px-4" style={{ borderRight: `3px solid ${C.navy}` }}>
              <Ar className="w-full text-[13px] font-medium leading-[2]">{talk.setting}</Ar>
            </div>
          </div>
        ) : (
          <Ar className="mb-2 px-3 py-1.5 text-[12px] font-medium leading-[1.8]" style={{ background: '#F5F2EA', borderRight: `3px solid ${C.navy}` }}>{talk.setting}</Ar>
        )}
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {talk.lines.map(([who, text], k) => {
            const note = talk.notes.find(n => n.line === k)
            return (
              <div key={k} className="grid" style={{ gridTemplateColumns: `74px 1fr ${talk.photo ? 186 : 196}px` }}>
                <span className="pr-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em]" style={{ paddingBlock: gap, color: who === first ? C.red : C.navy, borderBottom: `1px solid ${C.line}` }}>{who}</span>
                <span className="pr-3 text-[13px] font-medium leading-[1.5]" style={{ paddingBlock: gap - 1, borderBottom: `1px solid ${C.line}` }}><Marked text={text} /></span>
                <div className="relative pl-3" style={{ borderLeft: `1px solid ${C.navy}`, background: '#FBF9F4' }}>
                  {note && (
                    <div className="py-[3px] pr-1 leading-tight">
                      <div className="text-[10.5px] font-extrabold" style={{ color: C.red }}>{note.head}</div>
                      <div className="text-[10.5px] font-medium" style={{ color: C.grey }}>{note.text}</div>
                      {note.ar && <Ar className="text-left text-[10.5px] font-bold">{note.ar}</Ar>}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div>
        <Head en="Answer back" ar="أجب بأسلوبك" />
        <div className="grid grid-cols-3 gap-2">
          {talk.reply.map(([says, start]) => (
            <div key={says} className="flex flex-col justify-between gap-1.5 p-2.5" style={{ border: `1px solid ${C.navy}` }}>
              <span className="text-[12px] font-bold leading-snug">{says}</span>
              <span className="pt-1 text-[11.5px] font-extrabold" style={{ color: C.red, borderTop: `1px solid ${C.line}` }}>{start}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Head en="Now you" ar="دورك" />
        <Tasks items={talk.after} />
      </div>
    </Page>
  )
}

/* ── 9. Debate and discussion ───────────────────────────────────────── */

function Debate({ u, no }: { u: Unit; no: number }) {
  const d = u.debate
  return (
    <Page unit={u} section="Debate" no={no}>
      <div>
        <Head en="Take a side" ar="خذ موقفا" />
        <div className="px-4 py-3 text-center text-white" style={{ background: C.navy }}>
          <div className="text-[20px] font-extrabold">“{d.motion}”</div>
          <Ar className="text-center text-[12.5px] font-bold" style={{ color: C.saff }}>{d.motionAr}</Ar>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[d.a, d.b].map((c, i) => (
            <div key={c.role} className="p-3.5" style={{ border: `1.5px solid ${i ? C.navy : C.red}` }}>
              <div className="text-[13px] font-extrabold uppercase tracking-[0.06em]" style={{ color: i ? C.navy : C.red }}>Student {c.role}</div>
              <div className="mt-1 text-[12.5px] font-medium" style={{ color: C.grey }}>{c.brief}</div>
              <div className="mt-2"><Tasks items={c.points} size={12.5} /></div>
              <div className="mt-2.5 pt-2" style={{ borderTop: `1px solid ${C.line}` }}>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.14em]" style={{ color: C.grey }}>Useful</div>
                {c.useful.map(s => <div key={s} className="text-[12.5px] font-bold">{s}</div>)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-px text-center">
          {['2 min · prepare', '3 min · A and B argue', '2 min · change sides', '1 min · agree on a solution'].map(s => <span key={s} className="flex-1 py-1.5 text-[11px] font-extrabold" style={{ background: '#F5F2EA' }}>{s}</span>)}
        </div>
      </div>
      <div>
        <Head en="Student C is the judge" ar="الطالب الثالث هو الحكم" />
        <Grid head={['Who …', 'A', 'B']} cols="1fr 90px 90px" rows={u.judge} height={24} />
      </div>
      <div>
        <Head en="Discussion cards" ar="بطاقات النقاش" />
        <div className="mb-2 text-[12px] font-medium" style={{ color: C.grey }}>Cut or cover. Pick a number, speak for one minute, then your partner challenges one thing you said.</div>
        <div className="grid grid-cols-3 gap-2">
          {u.cards.map((c, i) => (
            <div key={c} className="flex min-h-[84px] flex-col p-2.5" style={{ border: `1px dashed ${C.navy}` }}>
              <span className="text-[18px] font-extrabold leading-none" style={{ color: C.red }}>{pad(i + 1)}</span>
              <span className="mt-2 text-[12.5px] font-bold leading-snug">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

/* ── 10. Decide, react, speak ───────────────────────────────────────── */

function Speak({ u, no }: { u: Unit; no: number }) {
  return (
    <Page unit={u} section="Speak" no={no}>
      <div>
        <Head en="Decide together" ar="قرروا معا" />
        <div className="text-[13.5px] font-bold">{u.decide.task}</div>
        <Ar className="text-left text-[11.5px] font-medium" style={{ color: C.grey }}>{u.decide.taskAr}</Ar>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {u.decide.items.map(x => (
            <div key={x} className="flex items-center gap-2 px-2.5 py-2" style={{ border: `1px solid ${C.navy}` }}>
              <span className="h-[22px] w-[22px] shrink-0 border" style={{ borderColor: C.navy }} />
              <span className="text-[12.5px] font-bold">{x}</span>
            </div>
          ))}
        </div>
        <div className="mt-2"><Tasks items={u.decide.steps} size={12.5} /></div>
      </div>
      <div>
        <Head en="A real situation" ar="موقف حقيقي" />
        <div className="text-[13.5px] font-bold">{u.roleplay.situation}</div>
        <Ar className="text-left text-[11.5px] font-medium" style={{ color: C.grey }}>{u.roleplay.situationAr}</Ar>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[u.roleplay.a, u.roleplay.b].map((side, i) => (
            <div key={side} className="p-2.5" style={{ border: `1.5px solid ${i ? C.navy : C.red}` }}>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.1em]" style={{ color: i ? C.navy : C.red }}>{i ? 'B' : 'A'}</div>
              <div className="mt-0.5 text-[12px] font-medium leading-snug">{side}</div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 text-[12px] font-extrabold">{u.roleplay.goal}</div>
      </div>
      <div>
        <Head en="React in ten seconds" ar="رد في عشر ثوان" />
        <div className="grid grid-cols-2 gap-x-4">
          {u.react.map(s => (
            <div key={s}>
              <div className="text-[12.5px] font-bold leading-snug">{s}</div>
              <div className="h-[26px] border-b" style={{ borderColor: '#C9C2B5' }} />
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 text-white" style={{ background: C.navy }}>
        <div className="text-[10.5px] font-extrabold uppercase tracking-[0.2em]" style={{ color: C.saff }}>Speaking mission · record one minute</div>
        <div className="mt-1.5 text-[17px] font-extrabold">{u.mission.question}</div>
        <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
          {u.mission.points.map((p, i) => <div key={p} className="flex gap-2 text-[12px] font-medium"><span className="font-extrabold" style={{ color: C.saff }}>{i + 1}</span>{p}</div>)}
        </div>
      </div>
      <div>
        <Head en="Check yourself" ar="قيم نفسك" />
        <div style={{ borderTop: `1.5px solid ${C.navy}` }}>
          {u.check.map(s => (
            <div key={s} className="flex items-center gap-3 py-[5px]" style={{ borderBottom: `1px solid ${C.line}` }}>
              <span className="min-w-0 flex-1 text-[12.5px] font-semibold">{s}</span>
              {['Not yet', 'Nearly', 'Yes'].map(x => <span key={x} className="flex w-[78px] items-center gap-1.5 text-[11px] font-bold" style={{ color: C.grey }}><span className="h-[13px] w-[13px] border" style={{ borderColor: C.navy }} />{x}</span>)}
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

/** A unit's pages in order; `first` is the page number of its opener. */
export function unitSheets(u: Unit, first = 1): ReactNode[] {
  let no = first
  return [
    <Opener key={`u${u.n}-opener`} u={u} no={no++} />,
    <Voices key={`u${u.n}-voices`} u={u} no={no++} />,
    <Words key={`u${u.n}-words`} u={u} no={no++} />,
    <Functions key={`u${u.n}-functions`} u={u} no={no++} />,
    ...u.talks.map((talk, i) => <Conversation key={`u${u.n}-talk-${i}`} u={u} talk={talk} i={i} no={no++} />),
    <Debate key={`u${u.n}-debate`} u={u} no={no++} />,
    <Speak key={`u${u.n}-speak`} u={u} no={no++} />,
  ]
}
