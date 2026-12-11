'use client'

/* The student's dashboard, in the books' look: a navy header, a hero sheet with the day to do next, one strip of
   numbers, skills, the week, the speech curve (20 -> 60 s), the 30-day map made of the day scenes, and badges.
   Listening is the Hear & pick score, speaking the average of the recorded sentences, games the other games. All of
   it is computed from the device's store (store.ts), so it matches what the student sees after each action. */

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Award, Flame, Gamepad2, Layers, Lock, LogOut, Mic, Timer, Trophy, Video } from 'lucide-react'
import { DAYS, TOTAL, WEEKS } from '@/data/shortcut/days'
import { CONTENT } from '@/data/shortcut/content'
import { isDayDone, nextDay, starsOf, summary, unlockedDay, useStore } from './store'
import { BRICO, Btn, C, Card, Label, Ring, Stage, TopBar } from './ui'
import { InboxBanner, InboxBell } from './Inbox'
import { Certificate } from './Certificate'
import { Notebook } from './Sheet'

const Bar = ({ pct, color }: { pct: number; color: string }) => (
  <div className="h-[10px] w-full" style={{ background: C.line, borderRadius: 1 }}>
    <motion.div className="h-full" style={{ background: color, borderRadius: 1 }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} />
  </div>
)

export function Dashboard() {
  const router = useRouter()
  const { store, ready, reset } = useStore()
  const s = summary(store)
  const next = nextDay(store)
  const max = Math.max(1, ...s.week.map(w => w.n))
  const badges = [
    { ok: s.done >= 1, t: 'اليوم الأول' }, { ok: s.streak >= 3, t: '3 أيام متتالية' },
    { ok: s.sentencesSpoken >= 25, t: '25 جملة نطقتها' }, { ok: s.done >= 6, t: 'الأسبوع الأول' },
    { ok: s.gamesPlayed >= 20, t: '20 لعبة' }, { ok: s.done >= 30, t: 'أنهيت التحدي' },
  ]
  const skills = [
    { ar: 'المفردات', v: s.vocabScore, c: C.navy }, { ar: 'فهم العبارات', v: Math.round((s.listenScore + s.playScore) / (s.listenScore && s.playScore ? 2 : 1)), c: C.saff },
    { ar: 'الحوار', v: s.clozeScore, c: C.navy }, { ar: 'التحدّث', v: s.speakScore, c: C.red },
  ]
  const lock = async () => { await fetch('/api/shortcut/unlock', { method: 'DELETE' }); router.refresh() }

  return (
    <Stage>
      <TopBar><InboxBell /><button type="button" onClick={lock} className="flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-bold" style={{ border: '1px solid rgba(255,255,255,.35)', borderRadius: 3 }}><LogOut size={13} /> قفل</button></TopBar>
      <div className="mx-auto max-w-2xl px-4 pb-20 pt-5">
        <InboxBanner />

        {/* the hero: where the student is and the one button */}
        <div className="overflow-hidden" style={{ background: C.navy, borderRadius: 3, borderBottom: `6px solid ${C.saff}` }}>
          <div className="relative flex items-center gap-4 p-5">
            <Ring pct={(s.done / TOTAL) * 100} size={112} stroke={10} track="rgba(255,255,255,.18)">
              <div className="text-white"><p className="text-[32px] font-extrabold leading-none" style={BRICO}>{s.done}</p><p className="text-[11px] font-bold opacity-75">من {TOTAL} يومًا</p></div>
            </Ring>
            <div className="min-w-0 flex-1 text-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]" style={{ ...BRICO, color: C.saff }}>Level {s.level} · {s.xp} XP</p>
              <p className="mt-1 text-[21px] font-extrabold leading-snug">{s.done === 0 ? 'ابدأ رحلتك اليوم' : s.done >= TOTAL ? 'أنهيت التحدي!' : `أنت في اليوم ${next}`}</p>
              <Btn href={`/shortcut/${next}`} className="mt-3 !py-2.5">{s.done === 0 ? 'ابدأ اليوم 1' : `تابع اليوم ${next}`}</Btn>
            </div>
            <img src="/shortcut/cheer.png" alt="" className="pointer-events-none hidden h-[150px] w-auto shrink-0 object-contain sm:block" />
          </div>
        </div>

        {s.done >= TOTAL && <div className="mt-4"><Certificate /></div>}

        {/* a PDF sheet for each finished day, and the whole notebook after day 30 */}
        {ready && <div className="mt-4"><Notebook done={DAYS.filter(d => isDayDone(store.days[d.day])).map(d => d.day)} /></div>}

        {/* one strip of numbers */}
        <div className="mt-4 grid grid-cols-3 overflow-hidden bg-white" style={{ border: `2px solid ${C.navy}`, borderRadius: 3 }}>
          {[
            { v: s.streak, l: 'أيام متتالية', Icon: Flame }, { v: s.videos, l: 'فيديو أرسلته', Icon: Video }, { v: s.secsSpoken, l: 'ثانية تكلّمت', Icon: Timer },
            { v: s.sentencesSpoken, l: 'جملة نطقتها', Icon: Mic }, { v: s.wordsLearned, l: 'كلمة تعلّمتها', Icon: Layers }, { v: s.gamesPlayed, l: 'لعبة لعبتها', Icon: Gamepad2 },
          ].map(({ v, l, Icon }, i) => (
            <motion.div key={l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-3.5 text-center" style={{ borderInlineEnd: i % 3 !== 2 ? `1px solid ${C.line}` : 'none', borderTop: i > 2 ? `1px solid ${C.line}` : 'none' }}>
              <Icon size={16} color={C.red} className="mx-auto" />
              <p className="mt-1.5 text-[30px] font-extrabold leading-none" style={BRICO}>{v}</p>
              <p className="mt-1 text-[11.5px] font-bold" style={{ color: C.grey }}>{l}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <Label>مهاراتك</Label>
            <div className="mt-4 space-y-4">
              {skills.map(({ ar, v, c }) => (
                <div key={ar}>
                  <div className="mb-1.5 flex items-center justify-between text-[13.5px] font-extrabold"><span>{ar}</span><span style={BRICO}>{v}%</span></div>
                  <Bar pct={v} color={c} />
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5" shadow={C.red}>
            <Label>نشاط آخر 7 أيام</Label>
            <div className="mt-4 flex h-28 items-end gap-2">
              {s.week.map((w, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <motion.div className="w-full" style={{ background: w.n ? C.navy : C.line, borderRadius: '2px 2px 0 0' }} initial={{ height: 0 }} animate={{ height: `${Math.max(6, (w.n / max) * 100)}%` }} transition={{ delay: i * 0.05, duration: 0.6 }} />
                  <span className="text-[10px] font-bold" style={{ ...BRICO, color: C.grey }}>{w.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="mt-4 p-5" shadow={C.navy}>
          <div className="flex items-center justify-between"><Label>منحنى الكلام · 20 ← 60 ثانية</Label><span className="text-[12px] font-bold" style={{ color: C.grey }}>{s.wordsSaid} كلمة قلتها</span></div>
          <div className="mt-4 flex h-24 items-end gap-[3px]">
            {CONTENT.map((c, i) => {
              const got = store.days[i + 1]?.speech
              return <motion.div key={i} className="flex-1" style={{ background: got ? C.saff : C.line, borderTop: got ? `2px solid ${C.navy}` : 'none', outline: i + 1 === next && ready ? `2px solid ${C.red}` : 'none' }} initial={{ height: 0 }} animate={{ height: `${(c.seconds / 60) * 100}%` }} transition={{ delay: i * 0.02 }} title={`اليوم ${i + 1}: ${c.seconds} ثانية`} />
            })}
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] font-bold" style={{ ...BRICO, color: C.grey }}><span>Day 1 · 20s</span><span>Day 30 · 60s</span></div>
        </Card>

        <Card className="mt-4 p-5">
          <Label>خريطة الأيام الثلاثين</Label>
          <div className="mt-4 space-y-5">
            {WEEKS.map((w, wi) => (
              <div key={w}>
                <p className="mb-2 text-[12px] font-extrabold">الأسبوع {wi + 1} · <span style={{ color: C.red }}>{w}</span></p>
                <div className="grid grid-cols-6 gap-1.5">
                  {DAYS.filter(d => d.week === wi).map(d => {
                    const done = isDayDone(store.days[d.day]); const open = !ready || unlockedDay(store, d.day); const cur = d.day === next && ready
                    const scene = open ? CONTENT[d.day - 1].scene : null
                    const veil = done ? 'rgba(14,18,64,.78)' : cur ? 'rgba(242,183,5,.72)' : 'rgba(255,255,255,.82)'
                    const inner = (
                      <div className="relative flex aspect-square flex-col items-center justify-center text-center" style={{ background: scene ? `linear-gradient(${veil}, ${veil}), url(${scene}) center/cover` : C.line, color: done ? C.saff : C.navy, border: `2px ${d.review ? 'dashed' : 'solid'} ${cur ? C.red : C.navy}`, borderRadius: 3, outline: cur ? `2px solid ${C.red}` : 'none', outlineOffset: 2 }}>
                        {open ? <span className="text-[18px] font-extrabold leading-none" style={BRICO}>{d.day}</span> : <Lock size={15} />}
                        {done && <span className="text-[9px] leading-none">{'★'.repeat(starsOf(store.days[d.day]))}</span>}
                      </div>
                    )
                    return open ? <Link key={d.day} href={`/shortcut/${d.day}`}>{inner}</Link> : <div key={d.day} style={{ opacity: 0.55 }}>{inner}</div>
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] font-bold" style={{ color: C.grey }}>الإطار المتقطّع = يوم مراجعة · يوم 30 = فيديو الـ 60 ثانية</p>
        </Card>

        <Card className="mt-4 p-5" shadow={C.red}>
          <div className="flex items-center gap-2"><Trophy size={16} color={C.red} /><Label>إنجازاتك</Label></div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {badges.map(b => (
              <div key={b.t} className="p-3 text-center" style={{ background: b.ok ? C.saffSoft : C.paper, border: `2px solid ${b.ok ? C.navy : C.line}`, borderRadius: 3, opacity: b.ok ? 1 : 0.6 }}>
                <Award size={24} className="mx-auto" color={b.ok ? C.red : C.grey} />
                <p className="mt-1.5 text-[11.5px] font-extrabold leading-tight">{b.t}</p>
              </div>
            ))}
          </div>
        </Card>

        <button type="button" onClick={() => { if (confirm('مسح كل تقدّمك على هذا الجهاز؟')) reset() }} className="mx-auto mt-8 block text-[12px] font-bold underline" style={{ color: C.grey }}>ابدأ من جديد (مسح التقدّم)</button>
      </div>
    </Stage>
  )
}
