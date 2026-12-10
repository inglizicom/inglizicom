'use client'

/* The student's dashboard: everything the three kinds of work add up to. Listening is the Hear & pick score,
   speaking is the average of the recorded sentences, games is the other three games. All of it is computed from the
   device's store (store.ts), so it is the same numbers the student sees after each action. */

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Flame, Gamepad2, Headphones, Layers, Lock, MessageCircle, Mic, Timer, Trophy, Video } from 'lucide-react'
import { DAYS, TOTAL, WEEKS } from '@/data/shortcut/days'
import { CONTENT } from '@/data/shortcut/content'
import { isDayDone, nextDay, starsOf, summary, unlockedDay, useStore } from './store'
import { BRICO, Btn, C, Card, Ring, Stage } from './ui'

const Bar = ({ pct, color }: { pct: number; color: string }) => (
  <div className="h-3 w-full overflow-hidden rounded-full bg-[#0E1240]/10">
    <motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} />
  </div>
)

export function Dashboard() {
  const { store, ready, reset } = useStore()
  const s = summary(store)
  const next = nextDay(store)
  const max = Math.max(1, ...s.week.map(w => w.n))
  const badges = [
    { ok: s.done >= 1, t: 'اليوم الأول', i: '🥇' }, { ok: s.streak >= 3, t: '3 أيام متتالية', i: '🔥' },
    { ok: s.sentencesSpoken >= 25, t: '25 جملة نطقتها', i: '🎤' }, { ok: s.done >= 6, t: 'الأسبوع الأول', i: '📘' },
    { ok: s.gamesPlayed >= 20, t: '20 لعبة', i: '🎮' }, { ok: s.done >= 30, t: 'أنهيت التحدي', i: '🏆' },
  ]
  const skills = [
    { ar: 'المفردات', v: s.vocabScore, Icon: Layers, c: C.sky }, { ar: 'فهم العبارات', v: Math.round((s.listenScore + s.playScore) / (s.listenScore && s.playScore ? 2 : 1)), Icon: Headphones, c: C.saff },
    { ar: 'الحوار', v: s.clozeScore, Icon: MessageCircle, c: C.sky }, { ar: 'التحدّث', v: s.speakScore, Icon: Mic, c: C.red },
  ]

  return (
    <Stage art="talk">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-6">
        <p className="text-[13px] font-extrabold tracking-[0.25em]" style={{ ...BRICO, color: C.saff }}>ENGLISH SHORTCUT · 30 DAYS</p>

        <div className="relative mt-3 overflow-hidden rounded-sm border-2 border-white/20 bg-white/10 p-5 backdrop-blur">
          <img src="/shortcut/cheer.png" alt="" className="pointer-events-none absolute -left-4 -bottom-6 h-44 w-44 object-contain opacity-95" />
          <div className="flex items-center gap-5 pr-1 sm:pr-4" style={{ paddingLeft: 150 }}>
            <Ring pct={(s.done / TOTAL) * 100} size={128}>
              <div><p className="text-[34px] font-extrabold leading-none" style={BRICO}>{s.done}</p><p className="text-[12px] font-bold opacity-80">من {TOTAL} يومًا</p></div>
            </Ring>
            <div className="min-w-0 flex-1">
              <p className="text-[22px] font-extrabold leading-snug">{s.done === 0 ? 'ابدأ رحلتك اليوم' : s.done >= TOTAL ? 'أنهيت التحدي!' : `أنت في اليوم ${next}`}</p>
              <p className="mt-1 text-[14px] opacity-80">المستوى {s.level} · {s.xp} نقطة</p>
              <Btn href={`/shortcut/${next}`} className="mt-3">{s.done === 0 ? 'ابدأ اليوم 1' : `تابع اليوم ${next}`}</Btn>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { v: s.streak, l: 'أيام متتالية', Icon: Flame, c: C.red }, { v: s.videos, l: 'فيديو أرسلته', Icon: Video, c: C.sky },
            { v: s.secsSpoken, l: 'ثانية تكلّمت', Icon: Timer, c: C.saff }, { v: s.sentencesSpoken, l: 'جملة نطقتها', Icon: Mic, c: C.red },
            { v: s.wordsLearned, l: 'كلمة تعلّمتها', Icon: Layers, c: C.sky }, { v: s.gamesPlayed, l: 'لعبة لعبتها', Icon: Gamepad2, c: C.saff },
          ].map(({ v, l, Icon, c }, i) => (
            <motion.div key={l} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.07 }}>
              <Card className="p-4" shadow={c}>
                <Icon size={22} color={c === C.saff ? '#B98700' : c} />
                <p className="mt-2 text-[34px] font-extrabold leading-none" style={BRICO}>{v}</p>
                <p className="mt-1 text-[13px] font-bold opacity-70">{l}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Card className="p-5" shadow={C.sky}>
            <p className="text-[16px] font-extrabold">مهاراتك</p>
            <div className="mt-4 space-y-4">
              {skills.map(({ ar, v, Icon, c }) => (
                <div key={ar}>
                  <div className="mb-1 flex items-center justify-between text-[14px] font-extrabold"><span className="flex items-center gap-2"><Icon size={16} />{ar}</span><span style={BRICO}>{v}%</span></div>
                  <Bar pct={v} color={c} />
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5" shadow={C.red}>
            <p className="text-[16px] font-extrabold">نشاط آخر 7 أيام</p>
            <div className="mt-4 flex h-28 items-end gap-2">
              {s.week.map((w, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <motion.div className="w-full rounded-t-sm" style={{ background: w.n ? C.saff : '#0E1240' + '18' }} initial={{ height: 0 }} animate={{ height: `${Math.max(6, (w.n / max) * 100)}%` }} transition={{ delay: i * 0.05, duration: 0.6 }} />
                  <span className="text-[10px] font-bold opacity-60" style={BRICO}>{w.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>


        <Card className="mt-5 p-5" shadow={C.red}>
          <div className="flex items-center justify-between"><p className="text-[16px] font-extrabold">منحنى الكلام: 20 ← 60 ثانية</p><span className="text-[12px] font-bold opacity-60">{s.wordsSaid} كلمة قلتها</span></div>
          <div className="mt-4 flex h-24 items-end gap-[3px]">
            {CONTENT.map((c, i) => {
              const got = store.days[i + 1]?.speech
              return <motion.div key={i} className="flex-1 rounded-t-sm" style={{ background: got ? C.saff : '#0E1240' + '22', outline: i + 1 === next && ready ? `2px solid ${C.red}` : 'none' }} initial={{ height: 0 }} animate={{ height: `${(c.seconds / 60) * 100}%` }} transition={{ delay: i * 0.02 }} title={`اليوم ${i + 1}: ${c.seconds} ثانية`} />
            })}
          </div>
          <div className="mt-1 flex justify-between text-[11px] font-bold opacity-60" style={BRICO}><span>Day 1 · 20s</span><span>Day 30 · 60s</span></div>
        </Card>

        <Card className="mt-5 p-5" shadow={C.saff}>
          <p className="text-[16px] font-extrabold">خريطة الأيام الثلاثين</p>
          <div className="mt-4 space-y-4">
            {WEEKS.map((w, wi) => (
              <div key={w}>
                <p className="mb-2 text-[12px] font-extrabold" style={{ color: C.red }}>الأسبوع {wi + 1} · {w}</p>
                <div className="grid grid-cols-6 gap-2">
                  {DAYS.filter(d => d.week === wi).map(d => {
                    const done = isDayDone(store.days[d.day]); const open = !ready || unlockedDay(store, d.day); const cur = d.day === next && ready
                    const bg = done ? C.navy : cur ? C.saff : open ? '#fff' : '#E8E0CD'
                    const scene = open ? CONTENT[d.day - 1].scene : null
                    const fg = done ? C.saff : C.navy
                    const inner = (
                      <div className="relative flex aspect-square flex-col items-center justify-center rounded-sm text-center" style={{ background: scene ? `linear-gradient(${done ? 'rgba(14,18,64,.55)' : cur ? 'rgba(242,179,0,.55)' : 'rgba(255,255,255,.6)'}, ${done ? 'rgba(14,18,64,.8)' : cur ? 'rgba(242,179,0,.8)' : 'rgba(255,255,255,.85)'}), url(${scene}) center/cover` : bg, color: fg, border: d.review ? `2px dashed ${C.red}` : '2px solid transparent', boxShadow: cur ? `0 0 0 3px ${C.red}` : 'none' }}>
                        {open ? <span className="text-[18px] font-extrabold leading-none" style={BRICO}>{d.day}</span> : <Lock size={16} />}
                        {done && <span className="text-[9px] leading-none">{'★'.repeat(starsOf(store.days[d.day]))}</span>}
                      </div>
                    )
                    return open ? <Link key={d.day} href={`/shortcut/${d.day}`}>{inner}</Link> : <div key={d.day}>{inner}</div>
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] font-bold opacity-60">الإطار المتقطّع = يوم مراجعة · يوم 30 = فيديو الـ 60 ثانية</p>
        </Card>

        <Card className="mt-5 p-5" shadow={C.navy2}>
          <p className="flex items-center gap-2 text-[16px] font-extrabold"><Trophy size={18} /> إنجازاتك</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {badges.map(b => (
              <div key={b.t} className="rounded-sm p-3 text-center" style={{ background: b.ok ? '#FFF3C4' : '#EFE6D2', opacity: b.ok ? 1 : 0.5 }}>
                <div className="text-[30px]" style={{ filter: b.ok ? 'none' : 'grayscale(1)' }}>{b.i}</div>
                <p className="mt-1 text-[12px] font-extrabold">{b.t}</p>
              </div>
            ))}
          </div>
        </Card>

        <button type="button" onClick={() => { if (confirm('مسح كل تقدّمك على هذا الجهاز؟')) reset() }} className="mx-auto mt-8 block text-[12px] font-bold text-white/50 underline">ابدأ من جديد (مسح التقدّم)</button>
      </div>
    </Stage>
  )
}
