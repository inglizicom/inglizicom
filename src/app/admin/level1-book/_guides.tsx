'use client'

/**
 * Teaching diagrams of the LA KAART book that are drawn, not photographed: the
 * clock (two faces: telling the time simply, then with past / to), AM and PM,
 * the week, how often (a week of dots for each adverb), this / that / these /
 * those at a distance, and the verb table. Plain SVG and CSS, so they stay
 * sharp in print and cost nothing to change.
 */
import { Briefcase, Moon, Sun, Sunrise, Sunset, Coffee, GraduationCap } from 'lucide-react'
import type { ReactNode } from 'react'

const C = { navy: '#0F1240', red: '#A3262A', saffron: '#F2B705', soft: '#FDF1CC', paper: '#F5EFE3', line: '#E2DACB', grey: '#4F5373', blueSoft: '#E4E6F4', redSoft: '#F6E3E0' }
const pic = (key: string) => `/books/lakaart/pictures/${key}.webp`
const arStyle = { fontWeight: 700, color: C.grey } as const

/* ── The clock ───────────────────────────────────────────────────────── */

const rad = (deg: number) => ((deg - 90) * Math.PI) / 180
const at = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))] as const

/** One big clock face. `pastTo` tints the right half (past) and the left half (to) and labels every five minutes. */
function Face({ time, pastTo = false }: { time: string; pastTo?: boolean }) {
  const [h, m] = time.split(':').map(Number)
  const mDeg = m * 6, hDeg = (h % 12) * 30 + m * 0.5
  const c = 130, R = 92
  const half = (side: 'r' | 'l') => {
    const [x0, y0] = at(c, c, R, 0), [x1, y1] = at(c, c, R, 180)
    return <path d={`M ${c} ${c} L ${x0} ${y0} A ${R} ${R} 0 0 ${side === 'r' ? 1 : 0} ${x1} ${y1} Z`} fill={side === 'r' ? C.soft : C.blueSoft} />
  }
  return (
    <svg viewBox="0 0 260 260" className="w-full" aria-label={time}>
      <circle cx={c} cy={c} r={R + 4} fill="#fff" stroke={C.navy} strokeWidth={5} />
      {pastTo && <>{half('r')}{half('l')}</>}
      {Array.from({ length: 60 }, (_, i) => {
        const [x0, y0] = at(c, c, i % 5 ? R - 5 : R - 10, i * 6), [x1, y1] = at(c, c, R, i * 6)
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.navy} strokeWidth={i % 5 ? 1 : 2.4} />
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i === 0 ? 12 : i, [x, y] = at(c, c, R - 24, n * 30)
        return <text key={n} x={x} y={y + 6} fontSize={18} fontWeight={800} textAnchor="middle" fill={C.navy}>{n}</text>
      })}
      {pastTo && Array.from({ length: 12 }, (_, i) => {
        const min = i * 5, [x, y] = at(c, c, R + 21, min * 6)
        if (min === 0) return null
        return <g key={min}><circle cx={x} cy={y} r={11} fill={min < 30 ? C.saffron : min === 30 ? C.navy : C.navy} /><text x={x} y={y + 4} fontSize={11} fontWeight={800} textAnchor="middle" fill={min < 30 ? C.navy : '#fff'}>{min < 30 ? min : min > 30 ? 60 - min : 30}</text></g>
      })}
      {pastTo && <>
        <text x={c + 38} y={c + 4} fontSize={15} fontWeight={800} textAnchor="middle" fill={C.red}>PAST</text>
        <text x={c - 38} y={c + 4} fontSize={15} fontWeight={800} textAnchor="middle" fill={C.navy}>TO</text>
      </>}
      {[[hDeg, 44, 7, C.navy], [mDeg, 70, 4.5, C.red]].map(([d, len, w, col], i) => {
        const [x, y] = at(c, c, len as number, d as number)
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke={col as string} strokeWidth={w as number} strokeLinecap="round" />
      })}
      <circle cx={c} cy={c} r={6} fill={C.navy} />
    </svg>
  )
}

const Chip = ({ children, tone = C.navy, ink = '#fff' }: { children: ReactNode; tone?: string; ink?: string }) =>
  <span className="inline-block px-2 py-[2px] text-[12.5px] font-extrabold leading-tight" style={{ background: tone, color: ink, borderRadius: 3 }}>{children}</span>

/** Two clocks: the everyday way, then the past / to way (every five minutes on the rim). */
export function ClockGuide() {
  return (
    <div className="grid grid-cols-2 gap-3 items-stretch">
      <div className="p-2.5 flex flex-col gap-1.5" style={{ border: `2px solid ${C.navy}`, background: '#fff' }}>
        <div className="flex items-center gap-2"><span className="w-6 h-6 flex items-center justify-center text-[13px] font-extrabold text-white" style={{ background: C.navy }}>1</span>
          <div><div className="text-[14.5px] font-extrabold leading-tight" style={{ color: C.navy }}>The easy way</div><div dir="rtl" className="text-[12px]" style={arStyle}>الطريقة السهلة: الساعة ثم الدقائق</div></div></div>
        <div className="mx-auto w-[262px]"><Face time="7:25" /></div>
        <div className="flex items-center justify-center gap-2 text-[13px] font-bold"><Chip tone={C.red}>7:25</Chip><span>→</span><span style={{ color: C.navy }}>seven twenty-five</span></div>
        <div className="grid gap-1 text-[12px] font-bold leading-snug">
          <div className="flex items-center gap-2"><span className="w-5 h-[5px]" style={{ background: C.navy }} /><span>short hand = <b>hour</b></span><span dir="rtl" className="mr-auto" style={arStyle}>القصيرة = الساعة</span></div>
          <div className="flex items-center gap-2"><span className="w-5 h-[4px]" style={{ background: C.red }} /><span>long hand = <b>minutes</b></span><span dir="rtl" className="mr-auto" style={arStyle}>الطويلة = الدقائق</span></div>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center text-[11.5px] font-extrabold" style={{ color: C.navy }}>
          <div className="py-1" style={{ background: C.soft }}>3:00<br /><span className="font-bold">three o&apos;clock</span></div>
          <div className="py-1" style={{ background: C.soft }}>9:40<br /><span className="font-bold">nine forty</span></div>
          <div className="py-1" style={{ background: C.soft }}>12:15<br /><span className="font-bold">twelve fifteen</span></div>
        </div>
      </div>
      <div className="p-2.5 flex flex-col gap-1.5" style={{ border: `2px solid ${C.red}`, background: '#fff' }}>
        <div className="flex items-center gap-2"><span className="w-6 h-6 flex items-center justify-center text-[13px] font-extrabold text-white" style={{ background: C.red }}>2</span>
          <div><div className="text-[14.5px] font-extrabold leading-tight" style={{ color: C.red }}>past and to</div><div dir="rtl" className="text-[12px]" style={arStyle}>الطريقة الكاملة: و (past) وإلا (to)</div></div></div>
        <div className="mx-auto w-[262px]"><Face time="4:20" pastTo /></div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[12px] font-bold leading-snug">
          <div className="px-1.5 py-1" style={{ background: C.soft }}><b style={{ color: C.red }}>PAST</b> = right side: 1–30 min<div dir="rtl" style={arStyle}>الجهة اليمنى: و… (وخمسة، ونص)</div></div>
          <div className="px-1.5 py-1" style={{ background: C.blueSoft }}><b style={{ color: C.navy }}>TO</b> = left side: count back<div dir="rtl" style={arStyle}>الجهة اليسرى: إلا… (إلا ربع)</div></div>
        </div>
        <div className="grid grid-cols-2 gap-1 text-[11.5px] font-bold" style={{ color: C.navy }}>
          <div>4:20 → <b>twenty past four</b> <span dir="rtl" style={arStyle}>الرابعة وعشرين</span></div>
          <div>4:15 → <b>quarter past four</b> <span dir="rtl" style={arStyle}>الرابعة وربع</span></div>
          <div>4:30 → <b>half past four</b> <span dir="rtl" style={arStyle}>الرابعة ونص</span></div>
          <div>4:45 → <b>quarter to five</b> <span dir="rtl" style={arStyle}>الخامسة إلا ربع</span></div>
        </div>
      </div>
    </div>
  )
}

/** AM and PM on one day bar. */
export function AmPm() {
  const part = (Icon: typeof Sun, en: string, ar: string, range: string, bg: string, ink: string) => (
    <div className="flex-1 min-w-0 flex flex-col items-center gap-0.5 py-1.5 px-1 text-center" style={{ background: bg, color: ink }}>
      <Icon size={22} strokeWidth={2.2} />
      <div className="text-[12.5px] font-extrabold leading-tight">{en}</div>
      <div dir="rtl" className="text-[11.5px] font-bold leading-tight">{ar}</div>
      <div className="text-[10.5px] font-bold opacity-80">{range}</div>
    </div>
  )
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-stretch overflow-hidden" style={{ border: `2px solid ${C.navy}` }}>
        {part(Moon, 'night', 'الليل', '12 AM – 6 AM', C.navy, '#fff')}
        {part(Sunrise, 'morning', 'الصباح', '6 AM – 12 PM', '#2B3170', '#fff')}
        {part(Sun, 'afternoon', 'بعد الظهر', '12 PM – 6 PM', C.saffron, C.navy)}
        {part(Sunset, 'evening', 'المساء', '6 PM – 12 AM', '#F0C94A', C.navy)}
      </div>
      <div className="grid grid-cols-[1fr_1fr] gap-2 text-[12.5px] font-bold">
        <div className="flex items-center gap-2 px-2 py-1" style={{ background: C.blueSoft }}><Chip>AM</Chip><span>after midnight → <b>noon</b></span><span dir="rtl" className="mr-auto" style={arStyle}>قبل الظهر</span></div>
        <div className="flex items-center gap-2 px-2 py-1" style={{ background: C.soft }}><Chip tone={C.saffron} ink={C.navy}>PM</Chip><span>after noon → <b>midnight</b></span><span dir="rtl" className="mr-auto" style={arStyle}>بعد الظهر</span></div>
      </div>
      <div className="grid grid-cols-4 gap-1.5 text-center text-[12px] font-extrabold" style={{ color: C.navy }}>
        <div className="py-1" style={{ background: '#fff', border: `1px solid ${C.line}` }}>7:00 AM<div className="font-bold" dir="rtl" style={arStyle}>7 صباحًا</div></div>
        <div className="py-1" style={{ background: '#fff', border: `1px solid ${C.line}` }}>12:00 PM<div className="font-bold" dir="rtl" style={arStyle}>الظهر (noon)</div></div>
        <div className="py-1" style={{ background: '#fff', border: `1px solid ${C.line}` }}>7:00 PM<div className="font-bold" dir="rtl" style={arStyle}>7 مساءً</div></div>
        <div className="py-1" style={{ background: '#fff', border: `1px solid ${C.line}` }}>12:00 AM<div className="font-bold" dir="rtl" style={arStyle}>منتصف الليل</div></div>
      </div>
    </div>
  )
}

/* ── The week ────────────────────────────────────────────────────────── */

const DAYS: [string, string, string][] = [['Monday', 'الإثنين', 'Mon'], ['Tuesday', 'الثلاثاء', 'Tue'], ['Wednesday', 'الأربعاء', 'Wed'], ['Thursday', 'الخميس', 'Thu'], ['Friday', 'الجمعة', 'Fri'], ['Saturday', 'السبت', 'Sat'], ['Sunday', 'الأحد', 'Sun']]

/** Seven days, weekdays and the weekend marked, and yesterday / today / tomorrow below. */
export function WeekGuide() {
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map(([en, ar], i) => {
          const weekend = i >= 5
          return (
            <div key={en} className="flex flex-col items-center gap-0.5 py-1.5 px-0.5 text-center" style={{ background: weekend ? C.saffron : C.navy, color: weekend ? C.navy : '#fff' }}>
              {weekend ? <Coffee size={18} /> : i === 4 ? <GraduationCap size={18} /> : <Briefcase size={18} />}
              <div className="text-[12.5px] font-extrabold leading-tight">{en}</div>
              <div dir="rtl" className="text-[11.5px] font-bold leading-tight">{ar}</div>
            </div>
          )
        })}
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: '5fr 2fr' }}>
        <div className="flex items-center justify-between px-2.5 py-1 text-[12.5px] font-extrabold" style={{ border: `2px solid ${C.navy}`, color: C.navy }}>
          <span>the weekdays <span className="font-bold">(Monday → Friday)</span></span><span dir="rtl" style={arStyle}>أيام العمل والدراسة</span>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1 text-[12.5px] font-extrabold" style={{ border: `2px solid ${C.saffron}`, background: C.soft, color: C.navy }}>
          <span>the weekend</span><span dir="rtl" style={arStyle}>نهاية الأسبوع</span>
        </div>
      </div>
      <div className="grid grid-cols-3 text-center text-[12.5px] font-extrabold" style={{ color: C.navy }}>
        {[['yesterday', 'أمس', C.blueSoft], ['today', 'اليوم', C.saffron], ['tomorrow', 'غدًا', C.blueSoft]].map(([en, ar, bg]) => (
          <div key={en} className="py-1" style={{ background: bg }}>{en}<span dir="rtl" className="mr-2 font-bold" style={arStyle}> {ar}</span></div>
        ))}
      </div>
      <div className="flex gap-3 text-[12.5px] font-bold" style={{ color: C.navy }}>
        <span><Chip>on</Chip> on Monday · on weekdays</span><span><Chip tone={C.saffron} ink={C.navy}>at</Chip> at the weekend</span>
        <span dir="rtl" className="mr-auto" style={arStyle}>أسماء الأيام تبدأ بحرف كبير</span>
      </div>
    </div>
  )
}

/** How often: a week of seven dots for each adverb, so the word shows its size. */
export function FrequencyGuide() {
  const rows: [string, string, number, string][] = [
    ['always', 'دائمًا', 7, '100%'], ['usually', 'عادةً', 6, '90%'], ['often', 'غالبًا', 4, '70%'],
    ['sometimes', 'أحيانًا', 3, '50%'], ['rarely', 'نادرًا', 1, '10%'], ['never', 'أبدًا', 0, '0%'],
  ]
  return (
    <div className="flex flex-col gap-1" style={{ border: `2px solid ${C.navy}`, background: '#fff' }}>
      <div className="grid items-center px-2 pt-1.5" style={{ gridTemplateColumns: '120px 1fr 52px' }}>
        <span />
        <div className="grid grid-cols-7 gap-1 text-center text-[10.5px] font-extrabold" style={{ color: C.grey }}>{DAYS.map(([, , s]) => <span key={s}>{s}</span>)}</div>
        <span />
      </div>
      {rows.map(([en, ar, n, pct], i) => (
        <div key={en} className="grid items-center gap-1 px-2 py-[3px]" style={{ gridTemplateColumns: '120px 1fr 52px', background: i % 2 ? '#fff' : C.paper }}>
          <div className="leading-tight"><div className="text-[14px] font-extrabold" style={{ color: C.navy }}>{en}</div><div dir="rtl" className="text-[11.5px]" style={arStyle}>{ar}</div></div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }, (_, d) => {
              // the filled days are spread across the week as people do things: weekdays first, then the weekend
              const order = [0, 2, 4, 5, 1, 3, 6]
              const on = order.indexOf(d) < n
              return <span key={d} className="h-[22px] flex items-center justify-center text-[11px] font-extrabold" style={{ background: on ? (en === 'never' ? C.red : C.navy) : '#fff', border: `1.5px solid ${on ? C.navy : C.line}`, color: on ? '#fff' : C.line, borderRadius: 3 }}>{on ? '✓' : '·'}</span>
            })}
          </div>
          <div className="text-right text-[13px] font-extrabold" style={{ color: C.red }}>{pct}</div>
        </div>
      ))}
    </div>
  )
}

/* ── this / that / these / those ─────────────────────────────────────── */

/** Four panels: the speaker, the pointing hand, and the object near or far, one or many. */
export function DemoGuide({ thing = 'car', sing = 'a car', plural = 'cars' }: { thing?: string; sing?: string; plural?: string }) {
  const panel = (word: string, ar: string, far: boolean, many: boolean, say: string, sayAr: string) => {
    const size = many ? (far ? 26 : 36) : far ? 38 : 58
    return (
      <div className="flex flex-col min-w-0 overflow-hidden" style={{ border: `2px solid ${far ? C.red : C.navy}`, background: '#fff' }}>
        <div className="flex items-center justify-between px-2.5 py-1" style={{ background: far ? C.red : C.navy, color: '#fff' }}>
          <span className="text-[19px] font-extrabold tracking-wide">{word}</span><span dir="rtl" className="text-[12px] font-bold">{ar}</span>
        </div>
        <div dir="ltr" className="relative flex items-end gap-1 px-2 pt-4 pb-1 overflow-hidden" style={{ background: C.paper, height: 100 }}>
          <img src={pic('face-man')} alt="" className="h-[58px] w-[58px] object-contain shrink-0" />
          <img src={pic('point-hand')} alt="" className="h-[32px] w-[34px] object-contain shrink-0 mb-1" />
          <div className="flex-1 min-w-[6px] border-b-2 border-dashed self-center mb-5" style={{ borderColor: far ? C.red : C.navy, opacity: 0.55 }} />
          <div className="flex items-end shrink-0 pb-1">
            {Array.from({ length: many ? 3 : 1 }, (_, k) => <img key={k} src={pic(thing)} alt="" style={{ width: size, height: size * 0.9, objectFit: 'contain', marginLeft: k ? -4 : 0 }} />)}
          </div>
          <span className="absolute right-2 top-1 text-[10.5px] font-extrabold" style={{ color: far ? C.red : C.navy }}>{far ? 'there · بعيد' : 'here · قريب'}</span>
        </div>
        <div className="px-2.5 py-1.5 leading-tight"><div className="text-[14px] font-extrabold" style={{ color: C.navy }}>{say}</div><div dir="rtl" className="text-[12px]" style={arStyle}>{sayAr}</div></div>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {panel('THIS', 'شيء واحد قريب', false, false, `This is ${sing}.`, 'هذه سيارة.')}
      {panel('THAT', 'شيء واحد بعيد', true, false, `That is ${sing}.`, 'تلك سيارة.')}
      {panel('THESE', 'عدة أشياء قريبة', false, true, `These are ${plural}.`, 'هذه سيارات.')}
      {panel('THOSE', 'عدة أشياء بعيدة', true, true, `Those are ${plural}.`, 'تلك سيارات.')}
    </div>
  )
}

/* ── The verb table ──────────────────────────────────────────────────── */

/** A verb in three tenses of use: yes, no, question; the he / she / it row marked, since it is the one that changes. */
export function ConjTable({ rows }: { rows: [pron: string, ar: string, pos: string, neg: string, q: string][] }) {
  const head = (sign: string, en: string, ar: string, bg: string, ink: string) => (
    <div className="px-2 py-1.5 text-center leading-tight" style={{ background: bg, color: ink }}>
      <div className="text-[15px] font-extrabold">{sign} {en}</div><div dir="rtl" className="text-[12px] font-bold">{ar}</div>
    </div>
  )
  return (
    <div className="overflow-hidden" style={{ border: `2px solid ${C.navy}` }}>
      <div className="grid" style={{ gridTemplateColumns: '0.8fr 1fr 1.15fr 1.15fr' }}>
        <div style={{ background: C.paper }} />
        {head('✓', 'Positive', 'الإثبات', C.navy, '#fff')}
        {head('✗', 'Negative', 'النفي', C.red, '#fff')}
        {head('?', 'Question', 'السؤال', C.saffron, C.navy)}
        {rows.map(([pron, ar, pos, neg, q], i) => {
          const third = /^(he|she|it)$/i.test(pron)
          const bg = third ? C.soft : i % 2 ? '#fff' : C.paper
          const cell = (text: string, ink: string) => <div className="px-2.5 py-[7px] flex items-center text-[15px] font-extrabold" style={{ background: bg, color: ink, borderTop: `1px solid ${C.line}` }}>{text}</div>
          return (
            <div key={pron} className="contents">
              <div className="px-2.5 py-[7px] leading-tight" style={{ background: bg, borderTop: `1px solid ${C.line}` }}>
                <div className="text-[15px] font-extrabold" style={{ color: C.navy }}>{pron}</div><div dir="rtl" className="text-[12px]" style={arStyle}>{ar}</div>
              </div>
              {cell(pos, C.navy)}{cell(neg, C.red)}{cell(q, '#6B4E00')}
            </div>
          )
        })}
      </div>
      <div className="px-2.5 py-1 text-[12px] font-bold flex items-center gap-2" style={{ background: C.soft, borderTop: `1px solid ${C.line}`, color: C.navy }}>
        <span className="inline-block w-3 h-3" style={{ background: C.soft, border: `1.5px solid ${C.saffron}` }} />
        <span>he / she / it: <b>likes</b> · <b>doesn&apos;t</b> like · <b>Does</b> … like?</span><span dir="rtl" className="mr-auto" style={arStyle}>مع he / she / it نضيف s</span>
      </div>
    </div>
  )
}
