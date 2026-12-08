'use client'

import type { CSSProperties, ReactNode } from 'react'
import { BareSheet, THEMES } from '../games/_shared'
import { BIZ_STEPS, bizPic, type BizUnit } from '@/data/business-book/units'
import { useBizVersion } from './_version'

/**
 * English for Work: the five pages of a unit (vocabulary, vocabulary in use, questions and answers, conversation,
 * one-minute speech). The look is the mascot's business outfit: forest-green bands with cream text (never black
 * on green), cream paper, white cards with a sage rule, square corners, text in deep green ink. Arabic is set in the
 * books' face ('Kaart Arabic', Alexandria at 80%, loaded by useBookFonts). Every body fills its page: rows share the
 * free height, so a page is never half empty and never crowded (a long unit is split over two pages instead).
 */

export const FOREST = '#0A2F1C', SAGE = '#3F7D5A', CREAM = '#FCF6E8', SOFT = '#E4EDE3', LINE = '#C9D3C2', INK = '#0A2F1C', MUTED = '#4B5650'
const EN = "'Bricolage Grotesque', 'Kaart Arabic', sans-serif"
const AR = "'Kaart Arabic', 'Alexandria', sans-serif"
const THEME = THEMES[1]

const card: CSSProperties = { background: '#fff', border: `1px solid ${LINE}`, borderTop: `3px solid ${SAGE}` }
const ar = (size: number, extra?: CSSProperties): CSSProperties => ({ fontFamily: AR, fontSize: Math.round(size * 1.2 * 10) / 10, fontWeight: 500, color: MUTED, lineHeight: 1.5, ...extra })

function Marked({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/).map((p, i) => (p.startsWith('**')
    ? <b key={i} style={{ color: FOREST, background: SOFT, padding: '0 3px', borderBottom: `2px solid ${SAGE}` }}>{p.slice(2, -2)}</b>
    : <span key={i}>{p}</span>))}</>
}

/** A picture that fills its box (cover), with an optional number badge. */
function Fill({ u, k, no, size = 20 }: { u: number; k: string; no?: number; size?: number }) {
  const v = useBizVersion()
  return (
    <div className="relative h-full w-full" style={{ background: CREAM }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bizPic(v, u, k)} alt="" loading="eager" decoding="sync" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      {no != null && <span className="absolute top-0 left-0 flex items-center justify-center" style={{ width: size, height: size, background: FOREST, color: CREAM, fontSize: size * .55, fontWeight: 800 }}>{no}</span>}
    </div>
  )
}

function Page({ u, no, filename, label, children }: { u: BizUnit; no: number; filename: string; label: string; children: ReactNode }) {
  const v = useBizVersion()
  return (
    <BareSheet theme={THEME} label={label} filename={filename}>
      <div dir="ltr" className="absolute inset-0" style={{ background: CREAM, color: INK, fontFamily: EN }}>
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-9" style={{ height: 70, background: FOREST, color: CREAM }}>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center justify-center leading-none" style={{ width: 54, height: 54, border: `2px solid ${CREAM}` }}>
              <span style={{ fontSize: 9, letterSpacing: 2, opacity: .85 }}>UNIT</span>
              <span style={{ fontSize: 26, fontWeight: 800 }}>{String(u.n).padStart(2, '0')}</span>
            </div>
            <div className="leading-tight">
              <div style={{ fontSize: 11, letterSpacing: 2.5, opacity: .8 }}>{v.edition.en.toUpperCase()}</div>
              <div style={{ fontSize: u.titleEn.length > 30 ? 17 : 21, fontWeight: 800 }}>{u.titleEn}</div>
            </div>
          </div>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: u.titleAr.length > 26 ? 18 : 22, fontWeight: 700 }}>{u.titleAr}</div>
        </div>
        <div className="absolute inset-x-0 px-9 flex flex-col" style={{ top: 86, bottom: 46 }}>{children}</div>
        <div className="absolute bottom-0 inset-x-0 flex items-center justify-between px-9" style={{ height: 32, background: FOREST, color: CREAM, fontSize: 12 }} dir="ltr">
          <span style={{ fontWeight: 800 }}>inglizi.com</span>
          <span style={{ letterSpacing: 2 }}>{v.edition.en.toUpperCase()} · {v.levels}</span>
          <span style={{ fontWeight: 800 }}>{String(no).padStart(2, '0')}</span>
        </div>
      </div>
    </BareSheet>
  )
}

function Bar({ en, ar: arText, note }: { en: string; ar: string; note?: string }) {
  return (
    <div className="flex items-end justify-between shrink-0 mb-3" style={{ borderBottom: `2px solid ${FOREST}`, paddingBottom: 6 }}>
      <div>
        <div style={{ fontSize: en.length > 34 ? 19 : 24, fontWeight: 800, color: FOREST, lineHeight: 1.1, whiteSpace: 'nowrap' }}>{en}</div>
        {note && <div style={{ fontSize: 12.5, color: MUTED, marginTop: 2 }}>{note}</div>}
      </div>
      <span dir="rtl" style={{ fontFamily: AR, fontSize: arText.length > 24 ? 15 : 19, fontWeight: 700, color: FOREST, whiteSpace: 'nowrap' }}>{arText}</span>
    </div>
  )
}

type P = { u: BizUnit; no: number; filename: string }

/** Page 1: twenty words, five in a row, only the words of this situation. */
export function VocabPage({ u, no, filename }: P) {
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · Vocabulary`}>
      <Bar en="Vocabulary" ar="المفردات" note={`${u.vocab.length} words · ${u.situation}`} />
      <div className="grid gap-x-[9px] gap-y-[10px] flex-1 min-h-0" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gridAutoRows: '1fr' }}>
        {u.vocab.map((w, i) => (
          <div key={i} className="flex flex-col min-h-0" style={card}>
            <div className="flex-1 min-h-0"><Fill u={u.n} k={`v${String(i + 1).padStart(2, '0')}`} no={i + 1} /></div>
            <div className="px-1.5 py-1.5 text-center shrink-0">
              <div style={{ fontSize: 16.5, fontWeight: 800, lineHeight: 1.15, color: FOREST }}>{w.en}</div>
              <div dir="rtl" style={ar(13, { marginTop: 1 })}>{w.ar}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 shrink-0 flex items-center gap-3 px-4 py-3" style={{ background: SOFT, border: `1px solid ${LINE}`, fontSize: 13, color: FOREST }}>
        <b style={{ background: FOREST, color: CREAM, padding: '1px 8px', letterSpacing: 1.5, fontSize: 11 }}>TIP</b>
        <span>Say each word aloud and look at the drawing. Then cover the English and say it again.</span>
        <span dir="rtl" style={ar(12.5, { marginInlineStart: 'auto' })}>قل الكلمة وانظر إلى الرسم، ثم غطِّ الإنجليزية وأعدها.</span>
      </div>
    </Page>
  )
}

/** Page 2: vocabulary in use, ten sentences each with its drawing. */
export function InUsePage({ u, no, filename }: P) {
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · Vocabulary in use`}>
      <Bar en="Vocabulary in use" ar="المفردات في جمل" note="The marked words are from page 1" />
      <div className="grid gap-x-3 gap-y-[10px] flex-1 min-h-0" style={{ gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr' }}>
        {u.inUse.map((s, i) => {
          // long sentences (B1 ones carry two or three unit words, and their Arabic is long too) get smaller type
          const m = s.en.length + s.ar.length * 0.6
          const [fe, fa] = m > 150 ? [11.2, 8.8] : m > 125 ? [11.9, 9.2] : m > 105 ? [12.8, 9.8] : m > 90 ? [14, 10.8] : [16, 13]
          return (
          <div key={i} className="flex min-h-0" style={card}>
            <div className="shrink-0 h-full" style={{ width: m > 105 ? 122 : 150 }}><Fill u={u.n} k={`s${String(i + 1).padStart(2, '0')}`} no={i + 1} /></div>
            <div className="flex flex-col justify-center px-3 py-1 min-w-0">
              <div style={{ fontSize: fe, fontWeight: 700, lineHeight: 1.3, color: INK }}><Marked text={s.en} /></div>
              <div dir="rtl" style={ar(fa, { marginTop: 2 })}>{s.ar}</div>
            </div>
          </div>
          )
        })}
      </div>
    </Page>
  )
}

/** Page 3: questions and answers of the same situation. */
export function QAPage({ u, no, filename }: P) {
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · Questions and answers`}>
      <Bar en="Questions and answers" ar="أسئلة وأجوبة" note="Ask, then answer" />
      <div className="grid gap-x-3 gap-y-[10px] flex-1 min-h-0" style={{ gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr' }}>
        {u.qa.map((c, i) => (
          <div key={i} className="flex min-h-0" style={card}>
            <div className="shrink-0 h-full" style={{ width: 150 }}><Fill u={u.n} k={`q${String(i + 1).padStart(2, '0')}`} no={i + 1} /></div>
            <div className="flex flex-col justify-center gap-2 px-2.5 py-2 min-w-0 flex-1">
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 800, lineHeight: 1.25, color: FOREST }}><span style={{ background: FOREST, color: CREAM, fontSize: 10, padding: '0 5px', marginInlineEnd: 6, letterSpacing: 1 }}>Q</span>{c.q}</div>
                <div dir="rtl" style={ar(12.5)}>{c.qAr}</div>
              </div>
              <div style={{ background: SOFT, borderInlineStart: `4px solid ${SAGE}`, padding: '5px 8px' }}>
                <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.25, color: INK }}><span style={{ background: SAGE, color: '#fff', fontSize: 10, padding: '0 5px', marginInlineEnd: 6, letterSpacing: 1 }}>A</span>{c.a}</div>
                <div dir="rtl" style={ar(12.5)}>{c.aAr}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 shrink-0 px-4 py-3" style={{ background: SOFT, border: `1px solid ${LINE}`, color: FOREST }}>
        <div className="flex items-baseline justify-between" style={{ marginBottom: 4 }}>
          <b style={{ fontSize: 14.5 }}>Practise</b><span dir="rtl" style={ar(14, { color: FOREST, fontWeight: 700 })}>تدرّب</span>
        </div>
        {[
          ['1. Read each question aloud and answer from memory.', 'اقرأ كل سؤال وأجب من ذاكرتك.'],
          ['2. Work with a partner: one asks, one answers. Then change roles.', 'اعمل مع زميل: أحدكما يسأل والآخر يجيب، ثم بدّلا الأدوار.'],
          ['3. Answer the same questions about yourself.', 'أجب عن الأسئلة نفسها عن نفسك.'],
        ].map(([en, a]) => (
          <div key={en} className="flex items-baseline justify-between gap-4" style={{ fontSize: 13.5, lineHeight: 1.6 }}>
            <span>{en}</span><span dir="rtl" style={ar(12)}>{a}</span>
          </div>
        ))}
      </div>
    </Page>
  )
}

const SPEAKERS: { bg: string; fg: string }[] = [
  { bg: FOREST, fg: CREAM }, { bg: SAGE, fg: '#fff' }, { bg: '#5B6B60', fg: '#fff' }, { bg: '#7BA38A', fg: FOREST }, { bg: '#2F5D45', fg: '#fff' },
]

/** Page 4: the conversation, with three scenes. */
export function TalkPage({ u, no, filename }: P) {
  const order = Array.from(new Set(u.talk.map(l => l.who)))
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · Conversation`}>
      <Bar en={`Conversation · ${u.talkTitle}`} ar={`المحادثة · ${u.talkTitleAr}`} />
      <div className="grid gap-2 mb-3 shrink-0" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {u.scenes.map((s, i) => (
          <div key={i} style={card}>
            <div style={{ aspectRatio: '16 / 10' }}><Fill u={u.n} k={`t${String(i + 1).padStart(2, '0')}`} no={i + 1} size={22} /></div>
            <div className="flex items-center justify-between gap-2 px-2 py-1.5" style={{ fontSize: 12.5, fontWeight: 700, color: FOREST }}>
              <span>{s.cap}</span><span dir="rtl" style={ar(12, { fontWeight: 600 })}>{s.capAr}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[6px] flex-1 min-h-0">
        {u.talk.map((l, i) => {
          const w = SPEAKERS[order.indexOf(l.who) % SPEAKERS.length]
          return (
            <div key={i} className="flex items-stretch flex-1 min-h-0" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
              <div className="shrink-0 flex flex-col justify-center px-2" style={{ width: 118, background: w.bg, color: w.fg, lineHeight: 1.15 }}>
                <b style={{ fontSize: 12.5 }}>{l.who}</b><span style={{ fontSize: 10.5, opacity: .85 }}>{l.role}</span>
              </div>
              <div className="px-3 flex flex-col justify-center min-w-0">
                <div style={{ fontSize: l.en.length > 95 ? 13.2 : l.en.length > 75 ? 14.3 : 15.5, fontWeight: 700, color: INK, lineHeight: 1.25 }}>{l.en}</div>
                <div dir="rtl" style={ar(l.en.length > 95 ? 10 : l.en.length > 75 ? 11 : 12.5)}>{l.ar}</div>
              </div>
            </div>
          )
        })}
      </div>
    </Page>
  )
}

/** Page 5: the one-minute speech, written in full to learn by heart. */
export function SpeechPage({ u, no, filename }: P) {
  const longest = Math.max(...u.parts.map(p => p.en.length))
  const en = Math.max(12.4, Math.min(16.5, 16.5 - (longest - 250) * 0.024))
  const arSize = Math.max(9.4, Math.min(13, en * 0.74))
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · One-minute speech`}>
      <Bar en="One-minute speech" ar="كلمة من دقيقة · واجب منزلي" note="Homework: learn it by heart and say it in the next class." />
      <div className="flex flex-col gap-[10px] flex-1 min-h-0">
        {u.parts.map((p, i) => (
          <div key={i} className="flex flex-1 min-h-0" style={card}>
            <div className="shrink-0 h-full" style={{ width: 215 }}><Fill u={u.n} k={`p${String(i + 1).padStart(2, '0')}`} no={i + 1} size={26} /></div>
            <div className="flex flex-col justify-center px-4 py-1 min-w-0">
              <div style={{ fontSize: en, fontWeight: 700, lineHeight: 1.42, color: INK }}>{p.en}</div>
              <div dir="rtl" style={ar(arSize, { marginTop: 4 })}>{p.ar}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 shrink-0 grid gap-3" style={{ gridTemplateColumns: '1.45fr 1fr' }}>
        <div className="px-4 py-3" style={{ background: SOFT, border: `1px solid ${LINE}` }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 5 }}>
            <b style={{ fontSize: 14.5, color: FOREST }}>How to practise</b><span dir="rtl" style={ar(14, { color: FOREST, fontWeight: 700 })}>كيف تتدرّب</span>
          </div>
          {BIZ_STEPS.map((s, i) => (
            <div key={i} style={{ marginBottom: 5 }}>
              <div className="flex gap-2 items-start" style={{ fontSize: 13, lineHeight: 1.35, color: INK }}>
                <span className="shrink-0 flex items-center justify-center" style={{ width: 18, height: 18, background: FOREST, color: CREAM, fontSize: 10.5, fontWeight: 800, marginTop: 1 }}>{i + 1}</span>
                <span>{s.en}</span>
              </div>
              <div dir="rtl" style={ar(11.5, { paddingInlineStart: 26 })}>{s.ar}</div>
            </div>
          ))}
        </div>
        <div className="px-4 py-3" style={{ background: '#fff', border: `1px solid ${LINE}`, borderTop: `3px solid ${FOREST}` }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 7 }}>
            <b style={{ fontSize: 14.5, color: FOREST }}>My checklist</b><span dir="rtl" style={ar(14, { color: FOREST, fontWeight: 700 })}>قائمتي</span>
          </div>
          {['I can read it', 'I know part 1', 'I know part 2', 'I know part 3', 'I said it in 1 minute'].map(t => (
            <div key={t} className="flex items-center gap-2" style={{ fontSize: 13, color: INK, marginBottom: 6 }}>
              <span style={{ width: 15, height: 15, border: `2px solid ${FOREST}`, display: 'inline-block' }} />{t}
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

/**
 * Page 6 (B1 units): language focus. Six patterns the unit's topic needs (phrasal verbs, collocations, presenting phrases),
 * each with an example, and four mistakes Arabic speakers typically make, wrong sentence struck through and the right one beside it.
 * No drawings: it is a page to study, so the type carries it.
 */
export function FocusPage({ u, no, filename }: P) {
  const BAD = '#8E3B2F'
  return (
    <Page u={u} no={no} filename={filename} label={`Unit ${u.n} · Language focus`}>
      <Bar en="Language focus" ar="تركيز لغوي" note="Patterns to use in your own speech" />
      <div className="grid gap-x-3 gap-y-[10px] flex-[1.25] min-h-0" style={{ gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr' }}>
        {(u.focus ?? []).map((f, i) => (
          <div key={i} className="flex min-h-0" style={card}>
            <div className="shrink-0 flex items-center justify-center" style={{ width: 34, background: FOREST, color: CREAM, fontSize: 16, fontWeight: 800 }}>{i + 1}</div>
            <div className="flex flex-col justify-center px-3 py-2 min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span style={{ fontSize: 17, fontWeight: 800, color: FOREST, lineHeight: 1.2 }}>{f.en}</span>
                <span dir="rtl" style={ar(13, { color: FOREST, fontWeight: 600, whiteSpace: 'nowrap' })}>{f.ar}</span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.35, marginTop: 5, color: INK }}>{f.ex}</div>
              <div dir="rtl" style={ar(12.5, { marginTop: 2 })}>{f.exAr}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 shrink-0 flex items-baseline justify-between" style={{ borderBottom: `2px solid ${BAD}`, paddingBottom: 4 }}>
        <b style={{ fontSize: 17, color: BAD, letterSpacing: .5 }}>Watch out!</b>
        <span dir="rtl" style={ar(14, { color: BAD, fontWeight: 700 })}>انتبه! أخطاء شائعة</span>
      </div>
      <div className="flex flex-col gap-[6px] mt-2 flex-1 min-h-0">
        {(u.watch ?? []).map((w, i) => (
          <div key={i} className="flex items-stretch flex-1 min-h-0" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
            <div className="shrink-0 flex items-center justify-center" style={{ width: 34, background: BAD, color: '#fff', fontSize: 17, fontWeight: 800 }}>✗</div>
            <div className="flex items-center px-3" style={{ width: '31%', fontSize: 14.5, color: BAD, textDecoration: 'line-through', textDecorationThickness: 1.5, lineHeight: 1.3 }}>{w.wrong}</div>
            <div className="shrink-0 flex items-center justify-center" style={{ width: 34, background: SAGE, color: '#fff', fontSize: 17, fontWeight: 800 }}>✓</div>
            <div className="flex flex-col justify-center px-3 min-w-0 flex-1">
              <div style={{ fontSize: 15, fontWeight: 800, color: FOREST, lineHeight: 1.3 }}>{w.right}</div>
              <div dir="rtl" style={ar(12)}>{w.ar}</div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
}
