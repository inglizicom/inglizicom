/**
 * Reel 01 — "What is Inglizi Academy?" (~39 s, 9:16, Arabic).
 *
 * The same story as the home page, told in the order a scroller decides:
 *   hook (the pain every Arab learner knows) → it's not you, it's the method
 *   → the brand → the three steps (short lessons, voice correction, personal
 *   follow-up) → A0 to B2 → proof → one action: the free level test.
 *
 * Copy and numbers come from the site (home page, src/data/testimonials.ts),
 * so the reel never promises more than the landing page does. The first two
 * seconds carry the hook with no logo: reels that open on a logo get skipped.
 */
import React from 'react'
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { slide } from '@remotion/transitions/slide'
import {
  ArrowDown, BriefcaseBusiness, Check, GraduationCap, Headphones, MessageCircle, Mic, PlayCircle,
  ShieldCheck, Sparkles, Star, Trophy, UserRound, type LucideIcon,
} from 'lucide-react'
import { C, cardShadow, goldFill, goldText, navyFill } from '../brand'
import { Logo, Ltr, Pill, Pop, ReelRoot, Stage, StepTile, Swoosh, Words, useEnter, useProgress } from '../kit'

const T = 12 // transition length, frames

/* ── 1. Hook ─────────────────────────────────────────────── */

function Hook() {
  return (
    <Stage>
      <Words text="درست الإنجليزية سنوات..." delay={2} stagger={5}
        style={{ fontSize: 104, fontWeight: 900, lineHeight: 1.25 }} />
      <Pop delay={34} from={70} style={{ marginTop: 40, position: 'relative' }}>
        <div style={{ fontSize: 132, fontWeight: 900, lineHeight: 1.2, ...goldText }}>وما زلت</div>
        <div style={{ position: 'relative', fontSize: 132, fontWeight: 900, lineHeight: 1.25, ...goldText }}>
          لا تتكلّم؟
          <Swoosh delay={50} />
        </div>
      </Pop>
    </Stage>
  )
}

/* ── 2. It's not you ─────────────────────────────────────── */

const GRAMMAR = [
  { t: 'Present Perfect Continuous', x: 80, y: 330, r: -6 },
  { t: 'Irregular Verbs', x: 560, y: 470, r: 5 },
  { t: 'Conditionals Type 3', x: 120, y: 610, r: 3 },
  { t: 'Passive Voice', x: 600, y: 740, r: -4 },
]

function NotYou() {
  const frame = useCurrentFrame()
  return (
    <AbsoluteFill>
      {GRAMMAR.map((g, i) => <GrammarChip key={g.t} {...g} delay={i * 5} strikeAt={44 + i * 4} />)}
      <AbsoluteFill style={{ padding: '880px 90px 400px', alignItems: 'center', textAlign: 'center' }}>
        <Pop delay={8}>
          <div style={{ fontSize: 92, fontWeight: 900 }}>المشكلة ليست فيك.</div>
        </Pop>
        <Pop delay={58} style={{ marginTop: 50 }}>
          <div style={{ fontSize: 58, fontWeight: 700, color: C.blueText }}>المدرسة علّمتك القواعد...</div>
        </Pop>
        <Pop delay={72} from={60} scaleFrom={0.7}>
          <div style={{ fontSize: 120, fontWeight: 900, marginTop: 10, ...goldText }}>لا الكلام.</div>
        </Pop>
      </AbsoluteFill>
      {/* a soft vignette so the struck-out grammar recedes behind the answer */}
      <AbsoluteFill style={{
        pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 30%, transparent 40%, rgba(7,18,51,${interpolate(frame, [50, 80], [0, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}))`,
      }} />
    </AbsoluteFill>
  )
}

function GrammarChip({ t, x, y, r, delay, strikeAt }: { t: string; x: number; y: number; r: number; delay: number; strikeAt: number }) {
  const frame = useCurrentFrame()
  const s = useEnter(delay)
  const strike = useProgress(strikeAt, 10)
  const float = Math.sin((frame + delay * 7) / 18) * 8
  return (
    <div dir="ltr" style={{
      position: 'absolute', left: x, top: y + float, transform: `rotate(${r}deg) scale(${0.6 + 0.4 * s})`,
      opacity: Math.min(1, s) * (1 - 0.55 * strike),
      padding: '18px 30px', borderRadius: 22, background: 'rgba(255,255,255,0.08)',
      boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.16)', fontSize: 38, fontWeight: 700, color: '#E0E7FF',
      fontFamily: 'inherit', whiteSpace: 'nowrap',
    }}>
      {t}
      <div style={{
        position: 'absolute', left: 16, top: '50%', height: 6, borderRadius: 3, background: '#F87171',
        width: `calc(${strike * 100}% - 32px)`, opacity: strike > 0 ? 1 : 0,
      }} />
    </div>
  )
}

/* ── 3. The brand ────────────────────────────────────────── */

function Brand() {
  const s = useEnter(0, { damping: 10, stiffness: 120 })
  const ring = useProgress(8, 40, Easing.out(Easing.quad))
  return (
    <Stage>
      <div style={{ position: 'relative', width: 340, height: 340 }}>
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 80, border: `4px solid ${C.gold}`,
          transform: `scale(${1 + ring * 0.6})`, opacity: (1 - ring) * 0.8,
        }} />
        <div style={{ transform: `scale(${0.3 + 0.7 * s}) rotate(${(1 - s) * -14}deg)`, opacity: Math.min(1, s * 1.5) }}>
          <Logo size={340} />
        </div>
      </div>
      <Pop delay={16} style={{ marginTop: 70 }}>
        <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1.15 }}>
          أكاديمية <span style={goldText}>إنجليزي</span>
        </div>
      </Pop>
      <Pop delay={24}>
        <div dir="ltr" style={{ marginTop: 18, fontSize: 44, fontWeight: 800, letterSpacing: 14, color: 'rgba(255,255,255,0.7)' }}>
          INGLIZI.COM
        </div>
      </Pop>
      <Pop delay={40} style={{ marginTop: 60 }}>
        <Pill icon={<Sparkles size={36} color={C.gold} />} style={{ fontSize: 42 }}>
          تكلّم الإنجليزية بثقة — بشرح عربي
        </Pill>
      </Pop>
    </Stage>
  )
}

/* ── shared: scene heading ───────────────────────────────── */

function StepHead({ n, title, sub }: { n: number; title: React.ReactNode; sub: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <StepTile n={n} />
      <Pop delay={6} style={{ marginTop: 34 }}>
        <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{title}</div>
      </Pop>
      <Pop delay={12} style={{ marginTop: 16 }}>
        <div style={{ fontSize: 42, fontWeight: 700, color: C.blueText }}>{sub}</div>
      </Pop>
    </div>
  )
}

/* ── 4. Short lessons ────────────────────────────────────── */

function Lessons() {
  const frame = useCurrentFrame()
  const card = useEnter(20)
  const fill = useProgress(50, 50) * 42
  const ping = (frame % 30) / 30
  return (
    <Stage>
      <StepHead n={1} title={<>دروس قصيرة <span style={goldText}>بشرح عربي</span></>}
        sub="من 5 إلى 8 دقائق · وتمارين بعد كل درس" />
      <div style={{
        position: 'relative', marginTop: 70, width: 860, borderRadius: 52, background: C.white, padding: 36,
        boxShadow: cardShadow, textAlign: 'right', color: C.ink,
        opacity: Math.min(1, card), transform: `translateY(${(1 - card) * 160}px) rotate(${(1 - card) * 4}deg)`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 30, fontWeight: 800, color: C.slate }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 16, height: 16, borderRadius: 8, background: C.gold, opacity: 0.5 + 0.5 * Math.sin(frame / 5) }} />
            درسك اليوم
          </span>
          <span style={{ borderRadius: 999, background: '#EFF6FF', color: C.blueDark, padding: '6px 22px' }}>
            المستوى <Ltr>A1</Ltr>
          </span>
        </div>
        <div style={{
          position: 'relative', marginTop: 26, height: 394, borderRadius: 36, overflow: 'hidden',
          background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark} 45%, ${C.navy})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ position: 'absolute', top: -80, left: -80, width: 320, height: 320, borderRadius: '50%', background: 'rgba(251,191,36,0.25)', filter: 'blur(40px)' }} />
          <span dir="ltr" style={{ position: 'absolute', top: 26, right: 34, color: 'rgba(255,255,255,0.88)', fontSize: 34, fontWeight: 800 }}>Introduce yourself</span>
          <div style={{ position: 'relative', width: 150, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '4px solid rgba(255,255,255,0.5)', transform: `scale(${1 + ping * 0.5})`, opacity: 1 - ping }} />
            <PlayCircle size={96} color="#fff" strokeWidth={1.6} />
          </div>
          <span style={{ position: 'absolute', bottom: 24, left: 30, borderRadius: 12, background: 'rgba(0,0,0,0.35)', color: '#fff', fontSize: 28, fontWeight: 800, padding: '6px 16px' }}>6 دقائق</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 40, fontWeight: 900 }}>عرّف بنفسك بثقة — بدون ترجمة في رأسك</div>
        <div style={{ marginTop: 24, height: 18, borderRadius: 9, background: '#F1F5F9', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${fill}%`, borderRadius: 9, background: `linear-gradient(to left, #FCD34D, ${C.goldDeep})` }} />
        </div>
        <div style={{ marginTop: 14, fontSize: 28, fontWeight: 700, color: C.slate }}>الدرس 5 من 12</div>

        <Pop delay={78} from={30} scaleFrom={0.5} style={{ position: 'absolute', top: -38, left: -24 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, borderRadius: 28, background: '#FCD34D', color: C.ink,
            padding: '16px 26px', fontSize: 32, fontWeight: 900, boxShadow: '0 20px 40px -12px rgba(245,158,11,0.8)',
            transform: `rotate(-4deg) translateY(${Math.sin(frame / 12) * 6}px)`,
          }}>
            <Sparkles size={32} /> +12 كلمة جديدة اليوم
          </div>
        </Pop>
      </div>
    </Stage>
  )
}

/* ── 5. Voice correction ─────────────────────────────────── */

const BARS = [16, 28, 40, 22, 34, 44, 18, 30, 38, 14, 26, 36, 20, 32, 24, 40, 18, 28]

function Voice() {
  const frame = useCurrentFrame()
  const playing = frame > 24 && frame < 84
  const typing = frame >= 80 && frame < 100
  return (
    <Stage>
      <Sequence from={100} layout="none"><Audio src={staticFile('sfx/correct.wav')} volume={0.5} /></Sequence>
      <StepHead n={2} title={<>تكلّم... <span style={goldText}>ونصحّح نطقك</span></>}
        sub="ترسل تسجيلك الصوتي — والأستاذ يردّ عليك" />
      <div style={{
        marginTop: 70, width: 860, borderRadius: 52, background: C.white, padding: 34, boxShadow: cardShadow,
        display: 'flex', flexDirection: 'column', gap: 26, minHeight: 470,
      }}>
        {/* the student's voice note */}
        <Pop delay={18} from={40} style={{ alignSelf: 'flex-end', width: '82%' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 22, borderRadius: 36, borderTopLeftRadius: 12,
            background: '#EFF6FF', boxShadow: 'inset 0 0 0 2px #DBEAFE', padding: '22px 26px',
          }}>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: navyFill, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Mic size={36} color="#fff" />
            </div>
            <div dir="ltr" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, height: 60 }}>
              {BARS.map((h, i) => {
                const live = playing ? 0.55 + 0.45 * Math.abs(Math.sin(frame / 3 + i * 0.9)) : 1
                return <span key={i} style={{ width: 8, borderRadius: 4, height: h * live, background: 'rgba(37,99,235,0.7)' }} />
              })}
            </div>
            <span style={{ fontSize: 28, fontWeight: 800, color: C.slate }}>0:24</span>
          </div>
        </Pop>

        {/* "typing…", then the teacher's correction */}
        {typing && (
          <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 10, borderRadius: 30, background: '#F1F5F9', padding: '24px 30px' }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{ width: 16, height: 16, borderRadius: 8, background: C.slate, opacity: 0.35 + 0.65 * Math.abs(Math.sin(frame / 4 - i)) }} />
            ))}
          </div>
        )}
        {frame >= 100 && (
          <Pop delay={100} from={40} style={{ alignSelf: 'flex-start', width: '90%' }}>
            <div style={{ borderRadius: 36, borderTopRightRadius: 12, background: navyFill, padding: '26px 32px', textAlign: 'right', boxShadow: '0 16px 30px -12px rgba(11,27,77,0.6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 30, fontWeight: 900, color: '#FCD34D' }}>
                <Headphones size={30} /> الأستاذ حمزة
              </div>
              <div style={{ marginTop: 10, fontSize: 40, fontWeight: 700, lineHeight: 1.55, color: '#fff' }}>
                ممتاز! ركّز فقط على نطق <Ltr style={{ fontWeight: 900 }}>th</Ltr> في <Ltr style={{ fontWeight: 900 }}>think</Ltr> — اسمع التسجيل وأعِد
              </div>
            </div>
          </Pop>
        )}
      </div>
      <Pop delay={124} from={30} scaleFrom={0.6} style={{ marginTop: 44 }}>
        <Pill icon={<Check size={36} color={C.green} strokeWidth={3.5} />}>تصحيح شخصي — بلا إحراج</Pill>
      </Pop>
    </Stage>
  )
}

/* ── 6. Follow-up and the three ways ─────────────────────── */

const WAYS: { icon: LucideIcon; title: React.ReactNode; lead: string; top?: boolean }[] = [
  { icon: GraduationCap, title: 'الدورة + المتابعة', lead: 'دروس مسجّلة بوتيرتك + متابعة أسبوعية', top: true },
  { icon: UserRound, title: <>حصص خاصة <Ltr>1:1</Ltr></>, lead: 'حصة مباشرة وجهًا لوجه مع الأستاذ' },
  { icon: BriefcaseBusiness, title: 'الإنجليزية المهنية', lead: 'للاجتماعات والعروض والمقابلات' },
]

function Ways() {
  return (
    <Stage>
      <StepHead n={3} title={<>متابعة <span style={goldText}>حتى لا تتوقف</span></>}
        sub={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <MessageCircle size={40} color={C.whatsapp} /> مجموعة واتساب · لايفات · متابعة أسبوعية
        </span>} />
      <Pop delay={30} style={{ marginTop: 64 }}>
        <div style={{ fontSize: 36, fontWeight: 800, color: 'rgba(255,255,255,0.7)' }}>اختر طريقتك في التعلّم</div>
      </Pop>
      <div style={{ marginTop: 28, width: 880, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {WAYS.map((w, i) => <WayCard key={i} {...w} delay={38 + i * 12} />)}
      </div>
    </Stage>
  )
}

function WayCard({ icon: Icon, title, lead, top, delay }: { icon: LucideIcon; title: React.ReactNode; lead: string; top?: boolean; delay: number }) {
  const s = useEnter(delay)
  return (
    <div style={{
      position: 'relative', display: 'flex', alignItems: 'center', gap: 30, borderRadius: 40, padding: '30px 34px',
      textAlign: 'right',
      background: top ? navyFill : C.white, color: top ? '#fff' : C.ink,
      boxShadow: top ? `inset 0 0 0 4px rgba(252,211,77,0.75), ${cardShadow}` : cardShadow,
      opacity: Math.min(1, s), transform: `translateX(${(1 - s) * -220}px)`,
    }}>
      <div style={{
        width: 104, height: 104, borderRadius: 30, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: top ? goldFill : '#EFF6FF', color: top ? C.navy : C.blueDark,
      }}>
        <Icon size={52} />
      </div>
      <div>
        <div style={{ fontSize: 50, fontWeight: 900 }}>{title}</div>
        <div style={{ marginTop: 6, fontSize: 32, fontWeight: 700, color: top ? C.blueText : C.slate }}>{lead}</div>
      </div>
      {top && (
        <div style={{
          position: 'absolute', top: -22, left: 34, display: 'flex', alignItems: 'center', gap: 8, borderRadius: 16,
          background: goldFill, color: C.navy, padding: '8px 20px', fontSize: 26, fontWeight: 900,
        }}>
          <Star size={24} fill={C.navy} /> الأكثر اختيارًا
        </div>
      )}
    </div>
  )
}

/* ── 7. A0 → B2 ──────────────────────────────────────────── */

const LEVELS = [
  { code: 'A0', name: 'الصفر', h: 160 },
  { code: 'A1', name: 'مبتدئ', h: 250 },
  { code: 'A2', name: 'أساسي', h: 340 },
  { code: 'B1', name: 'متوسط', h: 430 },
  { code: 'B2', name: 'طلاقة', h: 520 },
]

function Levels() {
  return (
    <Stage>
      <Pop delay={0}><div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1.15 }}>من الصفر</div></Pop>
      <Pop delay={10}><div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1.2, ...goldText }}>إلى الطلاقة</div></Pop>
      <div style={{ marginTop: 80, display: 'flex', alignItems: 'flex-end', gap: 22, height: 640 }}>
        {LEVELS.map((l, i) => <LevelBar key={l.code} {...l} i={i} last={i === LEVELS.length - 1} />)}
      </div>
    </Stage>
  )
}

/** One step of the ladder: grows in, then lights gold as the learner climbs past it. */
function LevelBar({ code, name, h, i, last }: { code: string; name: string; h: number; i: number; last: boolean }) {
  const frame = useCurrentFrame()
  const grow = useProgress(18 + i * 7, 18, Easing.out(Easing.back(1.4)))
  const lit = frame >= 44 + i * 9
  return (
    <div style={{ width: 152, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {last && (
        <Pop delay={90} from={30} scaleFrom={0.3} style={{ marginBottom: 14 }}>
          <Trophy size={70} color={C.gold} fill="rgba(251,191,36,0.25)" />
        </Pop>
      )}
      <div style={{
        width: '100%', height: h * grow, borderRadius: 30, display: 'flex', justifyContent: 'center', paddingTop: 22,
        background: lit ? (last ? goldFill : 'linear-gradient(to bottom, rgba(252,211,77,0.95), rgba(245,158,11,0.55))') : 'rgba(255,255,255,0.10)',
        boxShadow: lit ? '0 20px 50px -16px rgba(245,158,11,0.7)' : 'inset 0 0 0 2px rgba(255,255,255,0.16)',
        color: lit ? C.navy : '#fff', overflow: 'hidden',
      }}>
        <span dir="ltr" style={{ fontSize: 50, fontWeight: 900, opacity: grow }}>{code}</span>
      </div>
      <div style={{ marginTop: 18, fontSize: 34, fontWeight: 800, color: lit ? '#fff' : 'rgba(255,255,255,0.55)', opacity: grow }}>{name}</div>
    </div>
  )
}

/* ── 8. Proof ────────────────────────────────────────────── */

function Proof() {
  return (
    <Stage>
      <div style={{ display: 'flex', gap: 14 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <Pop key={i} delay={i * 4} from={20} scaleFrom={0.2}><Star size={78} color={C.gold} fill={C.gold} /></Pop>
        ))}
      </div>
      <div style={{ marginTop: 60, display: 'flex', gap: 20 }}>
        <Stat delay={14} to={1200} prefix="+" label="طالب" />
        <Stat delay={20} to={22} label="دولة" />
        <Stat delay={26} to={4.9} decimals={1} label="تقييم" />
      </div>
      <Pop delay={56} from={80} style={{ marginTop: 80 }}>
        <div style={{ width: 880, borderRadius: 48, background: C.white, color: C.ink, padding: '44px 46px', boxShadow: cardShadow, textAlign: 'right' }}>
          <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.65 }}>
            «كنت خايف من الإنجليزية، دابا كنهضر مع أجانب بثقة كاملة.»
          </div>
          <div style={{ marginTop: 26, paddingTop: 24, borderTop: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#EFF6FF', color: C.blueDark, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 900 }}>م</div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>مهدي ع.</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: C.blueDark }}>وصل إلى مستوى <Ltr>B1</Ltr></div>
            </div>
          </div>
        </div>
      </Pop>
    </Stage>
  )
}

function Stat({ delay, to, label, prefix = '', decimals = 0 }: { delay: number; to: number; label: string; prefix?: string; decimals?: number }) {
  const p = useProgress(delay, 40)
  const value = (to * p).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <Pop delay={delay} style={{ width: 290 }}>
      <div dir="ltr" style={{ fontSize: 88, fontWeight: 900, lineHeight: 1.1, whiteSpace: 'nowrap', ...goldText }}>{prefix}{value}</div>
      <div style={{ marginTop: 14, fontSize: 40, fontWeight: 800, color: C.blueText }}>{label}</div>
    </Pop>
  )
}

/* ── 9. One action ───────────────────────────────────────── */

function Cta() {
  const frame = useCurrentFrame()
  const pulse = 1 + 0.03 * Math.sin(frame / 6)
  const shine = ((frame - 30) % 70) / 70
  return (
    <Stage>
      <Sequence from={22} layout="none"><Audio src={staticFile('sfx/correct.wav')} volume={0.4} /></Sequence>
      <Pop delay={0}><Logo size={170} /></Pop>
      <Pop delay={6} style={{ marginTop: 50 }}>
        <div style={{ fontSize: 96, fontWeight: 900 }}>ابدأ اليوم</div>
      </Pop>
      <Pop delay={20} from={60} scaleFrom={0.6} style={{ marginTop: 44 }}>
        <div style={{
          position: 'relative', overflow: 'hidden', borderRadius: 44, background: goldFill, color: C.navy,
          padding: '42px 72px', fontSize: 72, fontWeight: 900, transform: `scale(${pulse})`,
          boxShadow: '0 30px 70px -18px rgba(245,158,11,0.75), inset 0 3px 0 rgba(255,255,255,0.6)',
        }}>
          اختبر مستواك مجانًا
          {frame > 30 && (
            <div style={{
              position: 'absolute', top: 0, bottom: 0, width: 140, left: `${-30 + shine * 160}%`,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)', transform: 'skewX(-20deg)',
            }} />
          )}
        </div>
      </Pop>
      <Pop delay={30} style={{ marginTop: 26 }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.blueText }}>مجاني · يتوقف عند مستواك الحقيقي · ويقترح عليك المسار</div>
      </Pop>
      <Pop delay={42} style={{ marginTop: 50 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 22, borderRadius: 36, padding: '22px 34px', textAlign: 'right',
          background: 'rgba(255,255,255,0.10)', boxShadow: 'inset 0 0 0 2px rgba(252,211,77,0.35)',
        }}>
          <ShieldCheck size={56} color={C.gold} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 34, fontWeight: 700, color: '#EFF6FF' }}>لم تحسّ بالفرق في الأسبوع الأول؟</div>
            <div style={{ fontSize: 40, fontWeight: 900, color: '#FCD34D' }}>نعيد لك المبلغ كاملًا</div>
          </div>
        </div>
      </Pop>
      <Pop delay={56} style={{ marginTop: 70, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 40, fontWeight: 800, color: 'rgba(255,255,255,0.8)' }}>
          الرابط في البايو
          <ArrowDown size={40} style={{ transform: `translateY(${Math.abs(Math.sin(frame / 7)) * 10}px)` }} />
        </div>
        <div dir="ltr" style={{ marginTop: 10, fontSize: 84, fontWeight: 900, letterSpacing: 2 }}>inglizi.com</div>
      </Pop>
    </Stage>
  )
}

/* ── The cut ─────────────────────────────────────────────── */

type Cut = 'fade' | 'slide'
const SCENES: { id: string; frames: number; C: React.FC; cut?: Cut }[] = [
  { id: 'hook', frames: 105, C: Hook },
  { id: 'not-you', frames: 125, C: NotYou, cut: 'fade' },
  { id: 'brand', frames: 110, C: Brand, cut: 'fade' },
  { id: 'lessons', frames: 150, C: Lessons, cut: 'slide' },
  { id: 'voice', frames: 175, C: Voice, cut: 'slide' },
  { id: 'ways', frames: 155, C: Ways, cut: 'slide' },
  { id: 'levels', frames: 120, C: Levels, cut: 'fade' },
  { id: 'proof', frames: 135, C: Proof, cut: 'fade' },
  { id: 'cta', frames: 180, C: Cta, cut: 'fade' },
]

/** Scene start frames on the final timeline (transitions overlap scenes). */
const STARTS = SCENES.map((_, i) => SCENES.slice(0, i).reduce((n, s) => n + s.frames - T, 0))
export const ACADEMY_INTRO_FRAMES = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].frames

export function AcademyIntro() {
  return (
    <ReelRoot>
      <TransitionSeries>
        {SCENES.flatMap((s, i) => [
          ...(i > 0 ? [
            <TransitionSeries.Transition key={`${s.id}-in`} timing={linearTiming({ durationInFrames: T })}
              presentation={s.cut === 'slide' ? slide({ direction: 'from-left' }) : fade()} />,
          ] : []),
          <TransitionSeries.Sequence key={s.id} durationInFrames={s.frames}><s.C /></TransitionSeries.Sequence>,
        ])}
      </TransitionSeries>
      <Watermark from={STARTS[3]} to={STARTS[8]} />
    </ReelRoot>
  )
}

/** A small brand mark at the top while the product scenes play. */
function Watermark({ from, to }: { from: number; to: number }) {
  const frame = useCurrentFrame()
  const o = interpolate(frame, [from, from + 15, to - 5, to + 10], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  if (o <= 0) return null
  return (
    <div style={{ position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 32, fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>
        <Logo size={56} style={{ boxShadow: 'none' }} /> أكاديمية إنجليزي
      </div>
    </div>
  )
}
