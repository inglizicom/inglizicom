'use client'

/* One day of English Shortcut, five steps in a fixed order: Expressions (listen, then say each one), Words (eight
   picture cards), Conversation (a six-line talk, filmed), Speech (a video that grows from 20 s on day 1 to 60 s on
   day 30) and Games. A day is finished when all five are, and the next day opens. */

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Check, Gamepad2, Headphones, Layers, Lock, MessageCircle, Mic, Play, Square, Timer, Video, Volume2 } from 'lucide-react'
import { dayOf, TOTAL, WEEKS } from '@/data/shortcut/days'
import { contentOf } from '@/data/shortcut/content'
import { speechOf } from '@/data/shortcut/speeches'
import { GAMES, isDayDone, starsOf, stepsDone, unlockedDay, useStore, type GameId } from './store'
import { similarity, speak, stopSpeaking, useRecorder } from './speech'
import { HearPick, Missing, Order, Pairs } from './Games'
import { VideoRec } from './VideoRec'
import { BRICO, Btn, C, Card, Ring, Stage } from './ui'

type Step = 'expr' | 'words' | 'talk' | 'speech' | 'play'
const STEPS: { id: Step; ar: string; Icon: typeof Mic }[] = [
  { id: 'expr', ar: 'عبارات', Icon: Headphones }, { id: 'words', ar: 'كلمات', Icon: Layers },
  { id: 'talk', ar: 'حوار', Icon: MessageCircle }, { id: 'speech', ar: 'خطاب', Icon: Timer }, { id: 'play', ar: 'ألعاب', Icon: Gamepad2 },
]
const POSE: Record<Step | 'done', string> = { expr: 'listen', words: 'talk', talk: 'talk', speech: 'record', play: 'talk', done: 'cheer' }

export function DayRunner({ n }: { n: number }) {
  const day = dayOf(n)
  const { store, ready, heard, said, played, seen, video } = useStore()
  const [step, setStep] = useState<Step>('expr')
  useEffect(() => () => stopSpeaking(), [])
  // ?step=words opens that step (handy for review and screenshots)
  useEffect(() => { const q = new URLSearchParams(window.location.search).get('step'); if (STEPS.some(x => x.id === q)) setStep(q as Step) }, [])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [step])
  if (!day) return null
  const c = contentOf(n)
  const st = store.days[n]
  const done = stepsDone(st)
  const finished = isDayDone(st)
  const locked = ready && !unlockedDay(store, n)
  const go = (s: Step) => { stopSpeaking(); setStep(s) }
  const nextStep = () => { const i = STEPS.findIndex(x => x.id === step); if (i < STEPS.length - 1) go(STEPS[i + 1].id) }
  const doneCount = Object.values(done).filter(Boolean).length

  return (
    <Stage>
      <div className="mx-auto max-w-xl px-4 pb-28 pt-4">
        <div className="flex items-center justify-between">
          <Link href="/shortcut" className="flex items-center gap-1 text-[14px] font-bold text-white/80 no-underline"><ArrowRight size={18} /> لوحتي</Link>
          <span className="text-[13px] font-extrabold tracking-widest" style={{ ...BRICO, color: C.saff }}>DAY {n} / {TOTAL}</span>
        </div>

        {/* hero: the day's own drawing, in full colour */}
        <div className="relative mt-3 overflow-hidden rounded-sm border-2 border-white/25" style={{ boxShadow: `8px 8px 0 ${C.saff}` }}>
          <img src={`/home/art/${day.art}.jpg`} alt="" className="h-44 w-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(14,18,64,.96) 8%, rgba(14,18,64,.35) 70%, rgba(14,18,64,.1))' }} />
          <span className="absolute right-3 top-3 rounded-sm px-3 py-1 text-[12px] font-extrabold" style={{ background: C.saff, color: C.navy }}>الأسبوع {day.week + 1} · {WEEKS[day.week]}{day.review ? ' · مراجعة' : ''}</span>
          <img src={`/shortcut/${POSE[finished ? 'done' : step]}.png`} alt="" className="absolute -bottom-3 left-1 h-36 w-36 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,.5)]" />
          <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pr-4" style={{ paddingLeft: 150 }}>
            <h1 className="text-[25px] font-extrabold leading-snug" style={{ color: '#fff' }}>{day.ar}</h1>
            <p className="text-[17px] font-bold" dir="ltr" style={{ ...BRICO, color: C.saff, textAlign: 'right' }}>{day.title}</p>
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
            {/* stepper */}
            <div className="relative mt-6">
              <div className="absolute inset-x-8 top-6 h-1 rounded-full bg-white/15"><motion.div className="h-full rounded-full" style={{ background: C.saff }} animate={{ width: `${(doneCount / 5) * 100}%` }} /></div>
              <div className="relative grid grid-cols-5">
                {STEPS.map(({ id, ar, Icon }) => {
                  const ok = done[id], on = step === id
                  return (
                    <button key={id} type="button" onClick={() => go(id)} className="flex flex-col items-center gap-1.5">
                      <motion.span animate={{ scale: on ? 1.12 : 1 }} className="flex h-12 w-12 items-center justify-center rounded-full border-2" style={{ background: ok ? C.ok : on ? C.saff : C.navy2, borderColor: on ? '#fff' : 'rgba(255,255,255,.3)', color: on && !ok ? C.navy : '#fff', boxShadow: on ? `0 0 0 5px ${C.saff}44` : 'none' }}>
                        {ok ? <Check size={22} strokeWidth={3} /> : <Icon size={21} />}
                      </motion.span>
                      <span className="text-[12px] font-extrabold" style={{ opacity: on ? 1 : 0.7 }}>{ar}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <AnimatePresence initial={false}>
              <motion.div key={step} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mt-6">
                {step === 'expr' && <Expressions n={n} st={st} onHeard={i => heard(n, i)} onSaid={(i, s) => said(n, i, s)} next={nextStep} />}
                {step === 'words' && <Words n={n} seen={st?.words ?? []} onSeen={i => seen(n, i)} next={nextStep} />}
                {step === 'talk' && <Talk n={n} saved={st?.talk} onSaved={m => video(n, 'talk', m)} next={nextStep} />}
                {step === 'speech' && <Speech n={n} saved={st?.speech} onSaved={m => video(n, 'speech', m)} next={nextStep} />}
                {step === 'play' && <PlayStep n={n} games={st?.games ?? {}} onPlayed={(g, s) => played(n, g, s)} />}
              </motion.div>
            </AnimatePresence>

            <Card className="mt-6 p-5" shadow={C.red}>
              <p className="text-[13px] font-extrabold" style={{ color: C.red }}>مهمة اليوم في الحياة الحقيقية</p>
              <p className="mt-1 text-[17px] font-bold leading-relaxed">{day.task}</p>
            </Card>

            {finished && (
              <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 11 }} className="mt-6">
                <Card className="p-6 text-center" shadow={C.ok}>
                  <p className="text-[40px]">{'⭐'.repeat(starsOf(st)) || '⭐'}</p>
                  <p className="text-[24px] font-extrabold">أنهيت اليوم {n}! 🎉</p>
                  <p className="mt-1 text-[14px] font-bold opacity-70">{st?.talk?.secs ?? 0}ث حوار · {st?.speech?.secs ?? 0}ث خطاب · {c.words.length} كلمات</p>
                  <Btn href={n < TOTAL ? `/shortcut/${n + 1}` : '/shortcut'} className="mt-4">{n < TOTAL ? `اليوم ${n + 1} ←` : 'لوحتي'}</Btn>
                </Card>
              </motion.div>
            )}
          </>
        )}
      </div>
    </Stage>
  )
}

/** Expressions: listen to the five, then say them. */
function Expressions({ n, st, onHeard, onSaid, next }: { n: number; st: ReturnType<typeof useStore>['store']['days'][number] | undefined; onHeard: (i: number) => void; onSaid: (i: number, s: number) => void; next: () => void }) {
  const [phase, setPhase] = useState<'listen' | 'speak'>((st?.heard.length ?? 0) >= 5 ? 'speak' : 'listen')
  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-2">
        {([['listen', '١ · استمع'], ['speak', '٢ · انطق']] as const).map(([id, t]) => (
          <button key={id} type="button" onClick={() => setPhase(id)} className="rounded-sm py-2 text-[14px] font-extrabold" style={{ background: phase === id ? '#fff' : 'rgba(255,255,255,.12)', color: phase === id ? C.navy : '#fff' }}>{t}</button>
        ))}
      </div>
      {phase === 'listen'
        ? <Listen n={n} onHeard={onHeard} done={st?.heard ?? []} next={() => setPhase('speak')} />
        : <Speak n={n} said={st?.said ?? {}} onSaid={onSaid} next={next} />}
    </div>
  )
}

/** Words: eight cards, tap to flip, hear each. */
function Words({ n, seen, onSeen, next }: { n: number; seen: number[]; onSeen: (i: number) => void; next: () => void }) {
  const words = contentOf(n).words
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const w = words[i]
  const show = () => { setFlip(f => !f); onSeen(i) }
  const go = (d: number) => { setFlip(false); setI(k => Math.min(words.length - 1, Math.max(0, k + d))) }
  return (
    <div>
      <div className="mb-3 flex justify-center gap-1.5">{words.map((_, k) => <span key={k} className="h-2 flex-1 rounded-full" style={{ background: seen.includes(k) ? C.saff : k === i ? '#fff' : 'rgba(255,255,255,.25)' }} />)}</div>
      <div style={{ perspective: 1000 }}>
        <motion.button type="button" onClick={show} animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.45 }} className="relative block h-[340px] w-full" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-sm p-6" style={{ background: C.paper, color: C.navy, boxShadow: `9px 9px 0 ${C.saff}`, backfaceVisibility: 'hidden' }}>
            {w.img ? <motion.img key={i} src={w.img} alt="" initial={{ scale: 0.6, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 9 }} className="h-[210px] w-[210px] object-contain" /> : <motion.span key={i} initial={{ scale: 0.4, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 8 }} className="text-[120px] leading-none">{w.pic}</motion.span>}
            <p className="mt-3 text-[42px] font-extrabold leading-none" dir="ltr" style={BRICO}>{w.en}</p>
            <p className="mt-3 text-[13px] font-bold opacity-50">اضغط لترى المعنى</p>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-sm p-6" style={{ background: C.navy2, color: '#fff', boxShadow: `9px 9px 0 ${C.red}`, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            {w.img ? <img src={w.img} alt="" className="h-[120px] w-[120px] rounded-sm bg-[#FBF6EC] object-contain" /> : <span className="text-[64px] leading-none">{w.pic}</span>}
            <p className="mt-4 text-[44px] font-extrabold leading-tight" style={{ color: C.saff }}>{w.ar}</p>
            <p className="mt-2 text-[22px] font-bold opacity-80" dir="ltr" style={BRICO}>{w.en}</p>
          </div>
        </motion.button>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Btn tone="ghost" onClick={() => go(-1)} disabled={i === 0}>السابق</Btn>
        <button type="button" onClick={() => { speak(w.en, 0.8); onSeen(i) }} className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: C.saff, boxShadow: '0 5px 0 #8A6400' }} aria-label="Hear"><Volume2 size={28} color={C.navy} /></button>
        {i < words.length - 1 ? <Btn onClick={() => go(1)}>التالية</Btn> : <Btn onClick={next} disabled={seen.length < words.length}>{seen.length < words.length ? `${seen.length}/${words.length}` : 'التالي ←'}</Btn>}
      </div>
    </div>
  )
}

/** The student's own name and city, kept on this device: they fill the written speech. */
function useMe() {
  const [me, setMe] = useState({ name: '', city: '' })
  useEffect(() => { try { setMe(JSON.parse(localStorage.getItem('shortcut.me') || '') || { name: '', city: '' }) } catch {} }, [])
  const save = (m: { name: string; city: string }) => { setMe(m); try { localStorage.setItem('shortcut.me', JSON.stringify(m)) } catch {} }
  return [me, save] as const
}

/** Conversation: the scene drawn for it, then the chat in big type, heard in two voices, then filmed. */
function Talk({ n, saved, onSaved, next }: { n: number; saved?: ReturnType<typeof useStore>['store']['days'][number]['talk']; onSaved: (m: NonNullable<typeof saved>) => void; next: () => void }) {
  const c = contentOf(n)
  const lines = c.talk
  const [on, setOn] = useState<number | null>(null)
  const [role, setRole] = useState<'A' | 'B'>('A')
  const [me] = useMe()
  const play = async () => { for (let k = 0; k < lines.length; k++) { setOn(k); await speak(lines[k].en, 0.85, lines[k].who === 'A' ? 1 : 1.3) } setOn(null) }
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-sm border-2 border-white/30" style={{ boxShadow: `8px 8px 0 ${C.sky}` }}>
        <img src={c.scene} alt="" className="block w-full" style={{ aspectRatio: '3 / 1', objectFit: 'cover' }} />
        <div className="flex items-center justify-between gap-3 px-4 py-3" style={{ background: C.navy2 }}>
          <p className="text-[19px] font-extrabold">الحوار</p>
          <button type="button" onClick={on === null ? play : () => { stopSpeaking(); setOn(null) }} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-extrabold" style={{ background: C.saff, color: C.navy, boxShadow: '0 4px 0 #8A6400' }}>
            {on === null ? <><Play size={18} /> اسمع الحوار</> : <><Square size={16} /> إيقاف</>}
          </button>
        </div>
      </div>

      <div className="space-y-4 rounded-sm p-4 sm:p-5" style={{ background: C.paper, boxShadow: `8px 8px 0 ${C.saff}`, color: C.navy }}>
        {lines.map((l, k) => (
          <div key={k} className={`flex items-end gap-3 ${l.who === 'A' ? '' : 'flex-row-reverse'}`}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[20px] font-extrabold" style={{ background: l.who === 'A' ? C.navy : C.red, color: '#fff', ...BRICO }}>{l.who}</span>
            <motion.div animate={{ scale: on === k ? 1.03 : 1 }} onClick={() => speak(l.en, 0.85, l.who === 'A' ? 1 : 1.3)} className="max-w-[82%] cursor-pointer rounded-3xl px-5 py-3.5" style={{ background: on === k ? '#FFE9A0' : l.who === 'A' ? '#fff' : '#F6DEDE', border: `2.5px solid ${l.who === role ? C.saff : 'rgba(14,18,64,.12)'}`, boxShadow: '0 3px 0 rgba(14,18,64,.1)' }}>
              <p className="text-[22px] font-extrabold leading-snug" dir="ltr" style={BRICO}>{l.en.replace(/Sara|Omar/g, m => (me.name && m === 'Sara' ? me.name : m))}</p>
              <p className="mt-1 text-[15px] font-bold opacity-65">{l.ar}</p>
            </motion.div>
          </div>
        ))}
      </div>

      <p className="text-center text-[15px] font-bold leading-relaxed text-white/90">صوّر نفسك تقول الحوار كاملًا: بدورين، أو مع صديق. دورك الأساسي <button type="button" onClick={() => setRole(role === 'A' ? 'B' : 'A')} className="mx-1 rounded-sm px-3 py-0.5 font-extrabold" style={{ background: C.saff, color: C.navy }}>{role}</button> (اضغط للتبديل)</p>
      <VideoRec id={`d${n}-talk`} target={30} label="فيديو الحوار" saved={saved} onSaved={onSaved} />
      {saved && <div className="text-center"><Btn onClick={next}>التالي: الخطاب ←</Btn></div>}
    </div>
  )
}

/** Speech: already written. The student types their name and city, listens, then reads it to the camera. */
function Speech({ n, saved, onSaved, next }: { n: number; saved?: ReturnType<typeof useStore>['store']['days'][number]['speech']; onSaved: (m: NonNullable<typeof saved>) => void; next: () => void }) {
  const c = contentOf(n)
  const [me, setMe] = useMe()
  const text = speechOf(n, me.name.trim(), me.city.trim())
  const [on, setOn] = useState<number | null>(null)
  const play = async () => { for (let k = 0; k < text.length; k++) { setOn(k); await speak(text[k].en, 0.9) } setOn(null) }
  const field = 'w-full rounded-sm border-2 px-4 py-3 text-[18px] font-extrabold outline-none'
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-sm" style={{ boxShadow: `8px 8px 0 ${C.red}` }}>
        <div className="flex items-center justify-between px-5 py-3.5" style={{ background: C.navy2 }}>
          <div>
            <p className="text-[13px] font-bold opacity-80">خطاب اليوم</p>
            <p className="text-[24px] font-extrabold leading-tight" dir="ltr" style={BRICO}>{c.speech.topic}</p>
          </div>
          <span className="rounded-full px-4 py-2 text-[19px] font-extrabold" style={{ background: C.saff, color: C.navy, ...BRICO }}>{c.seconds}s</span>
        </div>
        <div className="p-4" style={{ background: C.paper, color: C.navy }}>
          <p className="text-[14px] font-extrabold" style={{ color: C.red }}>١ · اكتب اسمك ومدينتك ليصير الخطاب لك</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <input value={me.name} onChange={e => setMe({ ...me, name: e.target.value })} placeholder="Name" dir="ltr" className={field} style={{ ...BRICO, borderColor: me.name ? C.saff : 'rgba(14,18,64,.2)', background: '#fff' }} />
            <input value={me.city} onChange={e => setMe({ ...me, city: e.target.value })} placeholder="City" dir="ltr" className={field} style={{ ...BRICO, borderColor: me.city ? C.saff : 'rgba(14,18,64,.2)', background: '#fff' }} />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-[14px] font-extrabold" style={{ color: C.red }}>٢ · اسمع الخطاب</p>
            <button type="button" onClick={on === null ? play : () => { stopSpeaking(); setOn(null) }} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-extrabold" style={{ background: C.navy, color: C.saff }}>
              {on === null ? <><Play size={17} /> اسمعه كاملًا</> : <><Square size={15} /> إيقاف</>}
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {text.map((l, k) => (
              <button key={k} type="button" onClick={() => speak(l.en, 0.9)} className="block w-full rounded-xl px-4 py-3 text-right transition" style={{ background: on === k ? '#FFE9A0' : '#fff', border: `2px solid ${on === k ? C.saff : 'rgba(14,18,64,.1)'}` }}>
                <p className="text-[21px] font-extrabold leading-snug" dir="ltr" style={{ ...BRICO, textAlign: 'left' }}>{l.en}</p>
                <p className="mt-0.5 text-[14px] font-bold opacity-60">{l.ar}</p>
              </button>
            ))}
          </div>
          <p className="mt-4 text-[14px] font-extrabold" style={{ color: C.red }}>٣ · اقرأه أمام الكاميرا في {c.seconds} ثانية (النص يمرّ أمامك)</p>
        </div>
      </div>
      <VideoRec id={`d${n}-speech`} target={c.seconds} label={`اقرأ الخطاب ${c.seconds} ثانية`} saved={saved} onSaved={onSaved} script={text.map(l => l.en)} />
      {saved && <div className="text-center"><Btn onClick={next}>التالي: الألعاب ←</Btn></div>}
    </div>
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
