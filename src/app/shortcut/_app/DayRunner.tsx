'use client'

/* One day of English Shortcut: Listen (all five sentences, slow or normal), Speak (record each sentence, hear
   yourself, get a score), Play (four games). A day is finished when the three are, and the next day opens. */

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Headphones, Lock, Mic, Play, Square, Gamepad2, Volume2 } from 'lucide-react'
import { dayOf, TOTAL } from '@/data/shortcut/days'
import { GAMES, isDayDone, stepsDone, unlockedDay, useStore, type GameId } from './store'
import { similarity, speak, stopSpeaking, useRecorder } from './speech'
import { HearPick, Missing, Order, Pairs } from './Games'
import { BRICO, Btn, C, Card, Ring, Stage } from './ui'

type Step = 'listen' | 'speak' | 'play'
const POSE: Record<Step | 'done', string> = { listen: 'listen', speak: 'record', play: 'talk', done: 'cheer' }

export function DayRunner({ n }: { n: number }) {
  const day = dayOf(n)
  const { store, ready, heard, said, played } = useStore()
  const [step, setStep] = useState<Step>('listen')
  useEffect(() => () => stopSpeaking(), [])
  if (!day) return null
  const st = store.days[n]
  const done = stepsDone(st)
  const finished = isDayDone(st)
  const locked = ready && !unlockedDay(store, n)

  const tabs: { id: Step; ar: string; Icon: typeof Mic; ok: boolean }[] = [
    { id: 'listen', ar: 'استمع', Icon: Headphones, ok: done.listen },
    { id: 'speak', ar: 'تكلّم', Icon: Mic, ok: done.speak },
    { id: 'play', ar: 'العب', Icon: Gamepad2, ok: done.play },
  ]

  return (
    <Stage art={day.art}>
      <div className="mx-auto max-w-xl px-4 pb-28 pt-5">
        <div className="flex items-center justify-between">
          <Link href="/shortcut" className="flex items-center gap-1 text-[14px] font-bold text-white/80 no-underline"><ArrowRight size={18} /> لوحتي</Link>
          <span className="text-[13px] font-extrabold tracking-widest" style={{ ...BRICO, color: C.saff }}>DAY {n} / {TOTAL}</span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <img src={`/shortcut/${POSE[finished ? 'done' : step]}.png`} alt="" className="h-28 w-28 shrink-0 object-contain" />
          <div>
            <h1 className="text-[26px] font-extrabold leading-snug">{day.ar}</h1>
            <p className="text-[18px] font-bold" dir="ltr" style={{ ...BRICO, color: C.saff }}>{day.title}</p>
          </div>
        </div>

        {locked ? (
          <Card className="mt-6 p-8 text-center" shadow={C.red}>
            <Lock className="mx-auto" size={40} />
            <p className="mt-3 text-[18px] font-extrabold">أنهِ اليوم {n - 1} أولًا لتفتح هذا اليوم</p>
            <Btn href={`/shortcut/${n - 1}`} className="mt-5">اذهب إلى اليوم {n - 1}</Btn>
          </Card>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {tabs.map(({ id, ar, Icon, ok }) => (
                <button key={id} type="button" onClick={() => { stopSpeaking(); setStep(id) }} className="flex flex-col items-center gap-1 rounded-sm py-3 text-[14px] font-extrabold transition" style={{ background: step === id ? C.saff : 'rgba(255,255,255,.1)', color: step === id ? C.navy : '#fff', boxShadow: step === id ? '0 4px 0 #8A6400' : 'none' }}>
                  {ok ? <Check size={20} /> : <Icon size={20} />}{ar}
                </button>
              ))}
            </div>

            <div className="mt-5">
              {step === 'listen' && <Listen n={n} onHeard={i => heard(n, i)} done={st?.heard ?? []} next={() => setStep('speak')} />}
              {step === 'speak' && <Speak n={n} said={st?.said ?? {}} onSaid={(i, s) => said(n, i, s)} next={() => setStep('play')} />}
              {step === 'play' && <PlayStep n={n} games={st?.games ?? {}} onPlayed={(g, s) => played(n, g, s)} />}
            </div>

            <Card className="mt-6 p-5" shadow={C.red}>
              <p className="text-[13px] font-extrabold" style={{ color: C.red }}>مهمة اليوم في الحياة الحقيقية</p>
              <p className="mt-1 text-[17px] font-bold leading-relaxed">{day.task}</p>
            </Card>

            {finished && (
              <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-6 text-center">
                <p className="text-[22px] font-extrabold" style={{ color: C.saff }}>أنهيت اليوم {n}! 🎉</p>
                <Btn href={n < TOTAL ? `/shortcut/${n + 1}` : '/shortcut'} className="mt-3">{n < TOTAL ? `اليوم ${n + 1}` : 'لوحتي'}</Btn>
              </motion.div>
            )}
          </>
        )}
      </div>
    </Stage>
  )
}

function Listen({ n, onHeard, done, next }: { n: number; onHeard: (i: number) => void; done: number[]; next: () => void }) {
  const day = dayOf(n)
  const [on, setOn] = useState<number | null>(null)
  const play = async (i: number, rate: number) => { setOn(i); await speak(day.sentences[i].en, rate); setOn(null); onHeard(i) }
  return (
    <div className="space-y-3">
      <p className="text-center text-[14px] font-bold text-white/80">اضغط كل جملة واسمعها ({done.length}/5)</p>
      {day.sentences.map((s, i) => (
        <Card key={i} className="flex items-center gap-3 p-4" shadow={done.includes(i) ? C.ok : C.saff}>
          <button type="button" onClick={() => play(i, 0.9)} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full" style={{ background: on === i ? C.red : C.navy }} aria-label="Play">
            {on === i ? <Volume2 size={26} color="#fff" /> : <Play size={26} color={C.saff} />}
          </button>
          <div className="min-w-0 flex-1" style={{ direction: 'ltr' }}>
            <p className="text-[19px] font-extrabold leading-snug" style={BRICO}>{s.en}</p>
            <p className="mt-0.5 text-[14px] font-bold opacity-70" dir="rtl" style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>{s.ar}</p>
          </div>
          <button type="button" onClick={() => play(i, 0.6)} className="shrink-0 rounded-full px-3 py-2" style={{ background: '#EFE6D2' }} aria-label="Slow"><span className="text-[12px] font-extrabold">بطيء</span></button>
          {done.includes(i) && <Check size={22} color={C.ok} />}
        </Card>
      ))}
      {done.length >= 5 && <div className="text-center"><Btn onClick={next}>التالي: تكلّم ←</Btn></div>}
    </div>
  )
}

function Speak({ n, said, onSaid, next }: { n: number; said: Record<number, number>; onSaid: (i: number, s: number) => void; next: () => void }) {
  const day = dayOf(n)
  const [i, setI] = useState(0)
  const r = useRecorder()
  const [shown, setShown] = useState(false)
  const target = day.sentences[i].en
  useEffect(() => { setShown(false); if (r.state === 'done') { const t = setTimeout(() => setShown(true), 900); return () => clearTimeout(t) } }, [r.state])
  const auto = r.canScore && r.heard.trim() ? similarity(target, r.heard) : null
  const save = (score: number) => { onSaid(i, score); r.reset(); if (i < 4) setI(i + 1); else next() }

  return (
    <Card className="p-6 text-center">
      <p className="text-[13px] font-bold opacity-70">الجملة {i + 1} / 5 · أفضل نتيجة: {said[i] ?? '—'}</p>
      <p className="mt-3 text-[26px] font-extrabold leading-snug" style={{ ...BRICO, direction: 'ltr' }}>{target}</p>
      <p className="mt-1 text-[15px] font-bold opacity-70">{day.sentences[i].ar}</p>
      <button type="button" onClick={() => speak(target, 0.85)} className="mt-3 inline-flex items-center gap-2 text-[14px] font-bold underline"><Volume2 size={16} /> اسمعها أولًا</button>

      <div className="mt-6 flex justify-center">
        {r.state !== 'recording'
          ? <button type="button" onClick={r.start} className="flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.red, boxShadow: '0 6px 0 #5C1519' }} aria-label="Record"><Mic size={42} color="#fff" /></button>
          : <motion.button type="button" onClick={r.stop} animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.navy, boxShadow: `0 0 0 8px ${C.red}55` }} aria-label="Stop"><Square size={34} color="#fff" /></motion.button>}
      </div>
      <p className="mt-2 text-[13px] font-bold opacity-70">{r.state === 'recording' ? 'جارٍ التسجيل… اضغط للإيقاف' : 'اضغط وانطق الجملة'}</p>
      {r.error && <p className="mt-2 text-[14px] font-bold" style={{ color: C.red }}>{r.error}</p>}

      {r.state === 'done' && r.url && (
        <div className="mt-5 space-y-3">
          <audio src={r.url} controls className="mx-auto w-full" />
          {shown && auto !== null && (
            <>
              {r.heard && <p className="text-[14px] opacity-70" style={{ direction: 'ltr' }}>“{r.heard}”</p>}
              <Ring pct={auto} size={110} color={auto >= 80 ? C.ok : auto >= 50 ? C.saff : C.red}><span className="text-[28px] font-extrabold" style={BRICO}>{auto}%</span></Ring>
              <div className="flex justify-center gap-3">
                <Btn tone="ghost" onClick={r.reset} className="!text-[#0E1240] !shadow-[inset_0_0_0_2px_#0E1240]">أعد</Btn>
                <Btn onClick={() => save(auto)}>{i < 4 ? 'التالية' : 'إنهاء'}</Btn>
              </div>
            </>
          )}
          {shown && auto === null && (
            <>
              <p className="text-[14px] font-bold">{r.canScore ? 'لم أسمع شيئًا واضحًا. أعد، أو قيّم نفسك:' : 'كيف كان نطقك؟ قيّم نفسك بصدق:'}</p>
              <div className="flex justify-center gap-3">
                {[['😕', 50], ['🙂', 75], ['😎', 100]].map(([e, s]) => <button key={String(e)} type="button" onClick={() => save(s as number)} className="rounded-sm border-2 border-[#0E1240]/20 bg-white px-5 py-3 text-[28px]">{e}</button>)}
              </div>
              <button type="button" onClick={r.reset} className="text-[13px] font-bold underline">أعد التسجيل</button>
            </>
          )}
        </div>
      )}
    </Card>
  )
}

function PlayStep({ n, games, onPlayed }: { n: number; games: Partial<Record<GameId, number>>; onPlayed: (g: GameId, s: number) => void }) {
  const day = dayOf(n)
  const [g, setG] = useState<GameId | null>(null)
  if (g) {
    const P = { sentences: day.sentences, onDone: (s: number) => { onPlayed(g, s); setG(null) } }
    return <div>{g === 'hear' ? <HearPick {...P} /> : g === 'order' ? <Order {...P} /> : g === 'pairs' ? <Pairs {...P} /> : <Missing {...P} />}<button type="button" onClick={() => setG(null)} className="mx-auto mt-4 block text-[13px] font-bold text-white/70 underline">رجوع للألعاب</button></div>
  }
  return (
    <div className="grid grid-cols-2 gap-3">
      {GAMES.map(x => (
        <button key={x.id} type="button" onClick={() => setG(x.id)} className="text-right">
          <Card className="h-full p-4" shadow={games[x.id] !== undefined ? C.ok : C.saff}>
            <p className="text-[17px] font-extrabold">{x.ar}</p>
            <p className="text-[13px] font-bold opacity-60" style={BRICO}>{x.en}</p>
            <p className="mt-3 text-[26px] font-extrabold" style={BRICO}>{games[x.id] !== undefined ? `${games[x.id]}%` : '—'}</p>
          </Card>
        </button>
      ))}
      <p className="col-span-2 text-center text-[13px] font-bold text-white/70">العب لعبتين على الأقل لتنهي اليوم</p>
    </div>
  )
}
