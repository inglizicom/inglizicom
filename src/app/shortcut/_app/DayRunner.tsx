'use client'

/* One day of English Shortcut as a nine-phase lesson, each phase opening only when the one before it is passed:
   1 Words · 2 Word test · 3 Expressions (listen, say) · 4 Expression tests · 5 Conversation (listen twice or three
   times) · 6 The same conversation with blanks · 7 Film the conversation (camera or voice only) · 8 Speech (listen)
   · 9 Film the speech, as a challenge (only the first words of each sentence show). The camera is therefore the last
   thing the student meets: it opens only for someone who has mastered the day. */

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Eye, Lock, Pause, Play, Video, Volume2 } from 'lucide-react'
import { dayOf, TOTAL, WEEKS } from '@/data/shortcut/days'
import { contentOf } from '@/data/shortcut/content'
import { speechOf } from '@/data/shortcut/speeches'
import { isDayDone, PASS, PHASES, phaseDone, starsOf, useStore, unlockedDay, type Phase } from './store'
import { similarity, speak, stopSpeaking, useRecorder } from './speech'
import { Cloze, ExprTests, VocabTest } from './Tests'
import { IntroScene, WinScene } from './scenes'
import { VideoRec } from './VideoRec'
import { sfx } from './sfx'
import { BRICO, Btn, C, Card, Ring, Stage } from './ui'
import { Mic, Square } from 'lucide-react'

const LABEL: Record<Phase, { ar: string; sub: string; cam?: boolean }> = {
  words: { ar: 'تعلّم الكلمات', sub: 'اقلب كل بطاقة واستمع' },
  vtest: { ar: 'اختبار الكلمات', sub: `تحتاج ${PASS.vtest}% لتنتقل` },
  expr: { ar: 'عبارات اليوم', sub: 'استمع ثم انطق' },
  etest: { ar: 'اختبارات العبارات', sub: 'ثلاثة اختبارات متتابعة' },
  talkListen: { ar: 'استمع للحوار', sub: `${PASS.talkListens} مرات على الأقل، والأفضل 3` },
  cloze: { ar: 'أكمل الحوار', sub: 'الحوار نفسه وفيه كلمات ناقصة' },
  talkRec: { ar: 'صوّر الحوار', sub: 'بالكاميرا أو بالصوت فقط', cam: true },
  speechListen: { ar: 'استمع للخطاب', sub: 'مرة أو مرتين' },
  speechRec: { ar: 'صوّر الخطاب', sub: 'تحدٍّ: النص يختفي تدريجيًا', cam: true },
}
const CHAPTERS: { ar: string; phases: Phase[] }[] = [
  { ar: 'الكلمات', phases: ['words', 'vtest'] }, { ar: 'العبارات', phases: ['expr', 'etest'] },
  { ar: 'الحوار', phases: ['talkListen', 'cloze', 'talkRec'] }, { ar: 'الخطاب', phases: ['speechListen', 'speechRec'] },
]
const POSE: Record<Phase | 'done', string> = { words: 'talk', vtest: 'listen', expr: 'listen', etest: 'listen', talkListen: 'talk', cloze: 'talk', talkRec: 'record', speechListen: 'talk', speechRec: 'record', done: 'cheer' }

export function DayRunner({ n }: { n: number }) {
  const day = dayOf(n)
  const S = useStore()
  const { store, ready } = S
  const [phase, setPhase] = useState<Phase>('words')
  const [booted, setBooted] = useState(false)
  useEffect(() => () => stopSpeaking(), [])
  const st = store.days[n]
  const done = phaseDone(st)
  const finished = isDayDone(st)
  const locked = ready && !unlockedDay(store, n)
  const idx = PHASES.indexOf(phase)
  const firstOpen = PHASES.findIndex(p => !done[p])
  const reachable = (i: number) => i <= (firstOpen === -1 ? PHASES.length - 1 : firstOpen)

  // open at the first unfinished phase (or ?step=<phase> for review)
  useEffect(() => {
    if (!ready || booted) return
    const q = new URLSearchParams(window.location.search).get('step')
    setPhase((PHASES as readonly string[]).includes(q || '') ? (q as Phase) : PHASES[Math.max(0, firstOpen === -1 ? PHASES.length - 1 : firstOpen)])
    setBooted(true)
  }, [ready, booted, firstOpen])
  const panel = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  // a new step scrolls to its own content, not to the top of the page
  useEffect(() => { if (first.current) { first.current = false; return } setTimeout(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }, [phase])
  if (!day) return null
  const c = contentOf(n)
  const go = (p: Phase) => { stopSpeaking(); setPhase(p) }
  // `next` is only called by a pass the student has just earned (or by the bottom button, which is disabled until the step is done)
  const next = () => { if (idx + 1 < PHASES.length) { sfx.tap(); go(PHASES[idx + 1]) } }
  const canNext = done[phase] && idx < PHASES.length - 1
  const chapterOf = CHAPTERS.findIndex(ch => ch.phases.includes(phase))
  const doneCount = PHASES.filter(p => done[p]).length

  return (
    <Stage>
      <div className="mx-auto max-w-xl px-4 pb-36 pt-4">
        <div className="flex items-center justify-between">
          <Link href="/shortcut" className="flex items-center gap-1 text-[14px] font-bold text-white/80 no-underline"><ArrowRight size={18} /> لوحتي</Link>
          <span className="text-[13px] font-extrabold tracking-widest" style={{ ...BRICO, color: C.saff }}><bdi>DAY {n} / {TOTAL}</bdi> · {WEEKS[day.week]}{day.review ? ' · REVIEW' : ''}</span>
        </div>

        {/* the day's opening, a Remotion scene, in full on the first step; a slim strip after that so the work stays on screen */}
        {phase === 'words' || finished ? (
          <div className="mt-3 overflow-hidden rounded-sm border-2 border-white/25" style={{ boxShadow: `8px 8px 0 ${C.saff}` }}>
            <IntroScene title={day.title} ar={day.ar} scene={c.scene} chips={c.words.slice(0, 3).map(w => w.en)} pose={`/shortcut/${POSE[finished ? 'done' : phase]}.png`} />
          </div>
        ) : (
          <div className="relative mt-3 flex h-[64px] items-center overflow-hidden rounded-sm border-2 border-white/25" style={{ boxShadow: `5px 5px 0 ${C.saff}` }}>
            <img src={c.scene} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(14,18,64,.35), rgba(14,18,64,.92))' }} />
            <img src={`/shortcut/${POSE[phase]}.png`} alt="" className="relative h-[76px] w-[76px] shrink-0 object-contain" style={{ marginBottom: -10 }} />
            <div className="relative min-w-0 flex-1 px-3 text-right"><p className="truncate text-[17px] font-extrabold" style={{ color: '#fff' }}>{day.ar}</p><p className="truncate text-[13px] font-bold" dir="ltr" style={{ ...BRICO, color: C.saff, textAlign: 'right' }}>{day.title}</p></div>
          </div>
        )}

        {locked ? (
          <Card className="mt-6 p-8 text-center" shadow={C.red}>
            <Lock className="mx-auto" size={40} />
            <p className="mt-3 text-[18px] font-extrabold">أنهِ اليوم {n - 1} أولًا لتفتح هذا اليوم</p>
            <Btn href={`/shortcut/${n - 1}`} className="mt-5">اذهب إلى اليوم {n - 1}</Btn>
          </Card>
        ) : (
          <>
            {/* the path: nine phases in four chapters */}
            <div className="mt-5">
              <div className="mb-2 flex gap-1.5">
                {CHAPTERS.map((ch, ci) => (
                  <div key={ch.ar} className="text-center text-[11px] font-extrabold" style={{ flex: ch.phases.length, color: ci === chapterOf ? C.saff : 'rgba(255,255,255,.55)' }}>{ch.ar}</div>
                ))}
              </div>
              <div className="flex gap-1.5">
                {PHASES.map((p, i) => {
                  const ok = done[p], on = p === phase, open = reachable(i)
                  return (
                    <button key={p} type="button" disabled={!open} onClick={() => go(p)} aria-label={LABEL[p].ar} className="relative flex h-11 flex-1 items-center justify-center rounded-sm text-[13px] font-extrabold transition disabled:cursor-not-allowed" style={{ background: ok ? C.ok : on ? C.saff : 'rgba(255,255,255,.12)', color: on && !ok ? C.navy : '#fff', boxShadow: on ? `0 0 0 3px ${C.saff}55` : 'none', opacity: open ? 1 : 0.55, marginInlineEnd: [1, 3, 6].includes(i) ? 6 : 0 }}>
                      {ok ? <Check size={18} strokeWidth={3} /> : !open ? <Lock size={14} /> : LABEL[p].cam ? <Video size={17} /> : i + 1}
                    </button>
                  )
                })}
              </div>
              <motion.div ref={panel} key={phase} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex scroll-mt-3 items-baseline justify-between gap-3">
                <h2 className="text-[24px] font-extrabold" style={{ color: '#fff' }}>{LABEL[phase].cam && '🎬 '}{LABEL[phase].ar}</h2>
                <span className="text-[12px] font-bold text-white/70">{idx + 1}/9 · {LABEL[phase].sub}</span>
              </motion.div>
            </div>

            <AnimatePresence initial={false}>
              <motion.div key={phase} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mt-4">
                {phase === 'words' && <Words n={n} seen={st?.words ?? []} onSeen={i => S.seen(n, i)} next={next} />}
                {phase === 'vtest' && <Gate pass={done.vtest} score={st?.vtest} what="اختبار الكلمات" next={next}><VocabTest words={c.words} pass={PASS.vtest} onDone={s => { S.vtested(n, s); if (s >= PASS.vtest) { sfx.win(); next() } }} /></Gate>}
                {phase === 'expr' && <Expressions n={n} st={st} onHeard={i => S.heard(n, i)} onSaid={(i, s) => S.said(n, i, s)} next={next} />}
                {phase === 'etest' && <Gate pass={done.etest} score={st?.games.hear} what="اختبارات العبارات" next={next}><ExprTests sentences={day.sentences} scores={st?.games ?? {}} onScore={(g, s) => S.played(n, g, s)} onPass={next} /></Gate>}
                {phase === 'talkListen' && <TalkListen n={n} listens={st?.talkListens ?? 0} onListened={() => S.listened(n, 'talk')} />}
                {phase === 'cloze' && <Gate pass={done.cloze} score={st?.cloze} what="إكمال الحوار" next={next}><Cloze lines={c.talk} pass={PASS.cloze} onDone={s => { S.clozed(n, s); next() }} /></Gate>}
                {phase === 'talkRec' && <TalkRec n={n} saved={st?.talk} onSaved={m => S.video(n, 'talk', m)} />}
                {phase === 'speechListen' && <SpeechListen n={n} listens={st?.speechListens ?? 0} onListened={() => S.listened(n, 'speech')} />}
                {phase === 'speechRec' && <SpeechRec n={n} saved={st?.speech} onSaved={m => S.video(n, 'speech', m)} onHint={() => S.hinted(n)} />}
              </motion.div>
            </AnimatePresence>

            {finished && (
              <div className="mt-6 overflow-hidden rounded-sm" style={{ boxShadow: `8px 8px 0 ${C.ok}` }}>
                <WinScene headline={`أنهيت اليوم ${n}!`} sub={`${st?.talk?.secs ?? 0}ث حوار · ${st?.speech?.secs ?? 0}ث خطاب · ${c.words.length} كلمات`} stars={starsOf(st)} height={360} />
                <div className="p-4 text-center" style={{ background: C.paper }}><Btn href={n < TOTAL ? `/shortcut/${n + 1}` : '/shortcut'}>{n < TOTAL ? `اليوم ${n + 1} ←` : 'لوحتي'}</Btn></div>
              </div>
            )}

            <Card className="mt-6 p-5" shadow={C.red}>
              <p className="text-[13px] font-extrabold" style={{ color: C.red }}>مهمة اليوم في الحياة الحقيقية</p>
              <p className="mt-1 text-[17px] font-bold leading-relaxed">{day.task}</p>
            </Card>
          </>
        )}
      </div>

      {/* the one big button that moves the lesson on */}
      {!locked && ready && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 px-4 py-3" style={{ background: C.navy, borderColor: C.saff }}>
          <div className="mx-auto flex max-w-xl items-center gap-3">
            <button type="button" onClick={() => idx > 0 && go(PHASES[idx - 1])} disabled={idx === 0} className="flex h-14 w-14 items-center justify-center rounded-sm disabled:opacity-30" style={{ background: 'rgba(255,255,255,.12)' }} aria-label="Back"><ArrowRight size={22} /></button>
            <div className="min-w-0 flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full rounded-full" style={{ background: C.saff }} animate={{ width: `${(doneCount / 9) * 100}%` }} /></div>
              <p className="mt-1 text-[11px] font-bold text-white/70">{doneCount}/9 خطوات مكتملة</p>
            </div>
            <button type="button" onClick={next} disabled={!canNext} className="flex h-14 items-center gap-2 rounded-sm px-7 text-[17px] font-extrabold transition disabled:opacity-35" style={{ background: C.saff, color: C.navy, boxShadow: canNext ? '0 5px 0 #8A6400' : 'none' }}>
              {canNext ? 'التالي' : <><Lock size={16} /> أكمل الخطوة</>}<ArrowLeft size={20} />
            </button>
          </div>
        </div>
      )}
    </Stage>
  )
}

/** Shows a passed test as a card (with a retake), or the test itself. */
function Gate({ pass, score, what, next, children }: { pass: boolean; score?: number; what: string; next: () => void; children: React.ReactNode }) {
  const [retake, setRetake] = useState(false)
  if (pass && !retake) {
    return (
      <Card className="p-7 text-center" shadow={C.ok}>
        <p className="text-[44px]">🏆</p>
        <p className="text-[19px] font-extrabold">اجتزت {what}</p>
        {score !== undefined && <p className="mt-1 text-[40px] font-extrabold leading-none" style={{ ...BRICO, color: C.ok }}>{score}%</p>}
        <div className="mt-5 flex justify-center gap-3">
          <Btn tone="ghost" onClick={() => setRetake(true)} className="!text-[#0E1240] !shadow-[inset_0_0_0_2px_#0E1240]">أعد</Btn>
          <Btn onClick={next}>التالي ←</Btn>
        </div>
      </Card>
    )
  }
  return <>{children}</>
}

/** Expressions: listen to the five, then say them. */
function Expressions({ n, st, onHeard, onSaid, next }: { n: number; st: ReturnType<typeof useStore>['store']['days'][number] | undefined; onHeard: (i: number) => void; onSaid: (i: number, s: number) => void; next: () => void }) {
  const [phase, setPhase] = useState<'listen' | 'speak'>((st?.heard.length ?? 0) >= 5 ? 'speak' : 'listen')
  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-2">
        {([['listen', '١ · استمع'], ['speak', '٢ · انطق (اختياري)']] as const).map(([id, t]) => (
          <button key={id} type="button" onClick={() => setPhase(id)} className="rounded-sm py-2.5 text-[14px] font-extrabold" style={{ background: phase === id ? '#fff' : 'rgba(255,255,255,.12)', color: phase === id ? C.navy : '#fff' }}>{t}</button>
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


/** The chat, in big bubbles. `on` lights the line being read; tapping a bubble reads it. */
function Chat({ n, on, role, onTap }: { n: number; on: number | null; role?: 'A' | 'B'; onTap?: (k: number) => void }) {
  const lines = contentOf(n).talk
  useEffect(() => { if (on !== null) document.getElementById(`ln-${on}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [on])
  return (
    <div className="space-y-4 rounded-sm p-4 sm:p-5" style={{ background: C.paper, boxShadow: `8px 8px 0 ${C.saff}`, color: C.navy }}>
      {lines.map((l, k) => (
        <div key={k} className={`flex items-end gap-3 ${l.who === 'A' ? '' : 'flex-row-reverse'}`}>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[20px] font-extrabold" style={{ background: l.who === 'A' ? C.navy : C.red, color: '#fff', ...BRICO }}>{l.who}</span>
          <motion.div id={`ln-${k}`} animate={{ scale: on === k ? 1.03 : 1 }} onClick={() => onTap?.(k)} className="max-w-[82%] cursor-pointer rounded-3xl px-5 py-3.5" style={{ background: on === k ? '#FFE9A0' : l.who === 'A' ? '#fff' : '#F6DEDE', border: `2.5px solid ${role && l.who === role ? C.saff : 'rgba(14,18,64,.12)'}`, boxShadow: '0 3px 0 rgba(14,18,64,.1)' }}>
            <p className="text-[22px] font-extrabold leading-snug" dir="ltr" style={BRICO}>{l.en}</p>
            <p className="mt-1 text-[15px] font-bold opacity-65">{l.ar}</p>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

/** A row of dots: how many full listens are done, and how many are needed. */
function Dots({ n, need, best }: { n: number; need: number; best: number }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: best }, (_, i) => <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-extrabold" style={{ background: i < n ? C.saff : 'rgba(255,255,255,.15)', color: i < n ? C.navy : '#fff', outline: i === need - 1 ? `2px dashed ${C.saff}` : 'none', outlineOffset: 2 }}>{i < n ? <Check size={18} strokeWidth={3} /> : i + 1}</span>)}
      <span className="mr-2 text-[13px] font-bold text-white/85">{n >= need ? 'يمكنك المتابعة (الأفضل أن تزيد)' : `استمع ${need - n} مرة أخرى على الأقل`}</span>
    </div>
  )
}

/** Conversation, listening: the scene, the chat, and a counter of full listens. */
function TalkListen({ n, listens, onListened }: { n: number; listens: number; onListened: () => void }) {
  const c = contentOf(n)
  const [on, setOn] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const play = async () => {
    setPlaying(true); let ok = true
    for (let k = 0; k < c.talk.length; k++) {
      setOn(k)
      if (!(window as any).__stopTalk) await speak(c.talk[k].en, 0.85, c.talk[k].who === 'A' ? 1 : 1.3); else { ok = false; break }
    }
    (window as any).__stopTalk = false; setOn(null); setPlaying(false)
    if (ok) { sfx.ok(); onListened() }
  }
  const stop = () => { (window as any).__stopTalk = true; stopSpeaking() }
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-sm border-2 border-white/30" style={{ boxShadow: `8px 8px 0 ${C.sky}` }}>
        <img src={c.scene} alt="" className="block w-full" style={{ aspectRatio: '3 / 1', objectFit: 'cover' }} />
        <div className="flex items-center justify-between gap-3 px-4 py-3" style={{ background: C.navy2 }}>
          <div><p className="text-[17px] font-extrabold">الحوار الكامل</p><p className="text-[12px] font-bold text-white/75">{listens}/{PASS.talkListens} مرات · الأفضل 3</p></div>
          <button type="button" onClick={playing ? stop : play} className="flex items-center gap-2 rounded-full px-6 py-3 text-[16px] font-extrabold" style={{ background: C.saff, color: C.navy, boxShadow: '0 4px 0 #8A6400' }}>
            {playing ? <><Pause size={18} /> إيقاف</> : <><Play size={18} /> استمع</>}
          </button>
        </div>
      </div>
      <Chat n={n} on={on} onTap={k => speak(c.talk[k].en, 0.85, c.talk[k].who === 'A' ? 1 : 1.3)} />
    </div>
  )
}

/** Conversation, filming: the lines scroll over the camera (like the speech), so nothing is read from a page above. */
function TalkRec({ n, saved, onSaved }: { n: number; saved?: ReturnType<typeof useStore>['store']['days'][number]['talk']; onSaved: (m: NonNullable<typeof saved>) => void }) {
  const lines = contentOf(n).talk
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-sm"><WinScene headline="الكاميرا جاهزة!" sub="أتقنت الكلمات والعبارات والحوار" stars={0} height={240} /></div>
      <Card className="p-4" shadow={C.sky}>
        <p className="text-[15px] font-bold leading-relaxed">صوّر الحوار كاملًا: بدورين، أو مع صديق. النص يمرّ أمامك على الكاميرا. A و B يتبادلان الكلام.</p>
      </Card>
      <VideoRec id={`d${n}-talk`} target={30} label="فيديو الحوار" saved={saved} onSaved={onSaved} script={lines.map(l => `${l.who}:  ${l.en}`)} />
    </div>
  )
}

function Fields() { return null }

/** Speech, listening: name and city fill it in, then it is heard once or twice. */
function SpeechListen({ n, listens, onListened }: { n: number; listens: number; onListened: () => void }) {
  const c = contentOf(n)
  const [me, setMe] = useMe()
  const text = speechOf(n, me.name.trim(), me.city.trim())
  const [on, setOn] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const play = async () => {
    setPlaying(true); let ok = true
    for (let k = 0; k < text.length; k++) { setOn(k); if (!(window as any).__stopSp) await speak(text[k].en, 0.9); else { ok = false; break } }
    (window as any).__stopSp = false; setOn(null); setPlaying(false)
    if (ok) { sfx.ok(); onListened() }
  }
  useEffect(() => { if (on !== null) document.getElementById(`sl-${on}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [on])
  const field = 'w-full rounded-sm border-2 px-4 py-3 text-[18px] font-extrabold outline-none'
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-sm" style={{ boxShadow: `8px 8px 0 ${C.red}` }}>
        <div className="flex items-center justify-between px-5 py-3.5" style={{ background: C.navy2 }}>
          <div><p className="text-[13px] font-bold opacity-80">خطاب اليوم</p><p className="text-[24px] font-extrabold leading-tight" dir="ltr" style={BRICO}>{c.speech.topic}</p></div>
          <span className="rounded-full px-4 py-2 text-[19px] font-extrabold" style={{ background: C.saff, color: C.navy, ...BRICO }}>{c.seconds}s</span>
        </div>
        <div className="p-4" style={{ background: C.paper, color: C.navy }}>
          <p className="text-[14px] font-extrabold" style={{ color: C.red }}>اكتب اسمك ومدينتك ليصير الخطاب لك</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <input value={me.name} onChange={e => setMe({ ...me, name: e.target.value })} placeholder="Name" dir="ltr" className={field} style={{ ...BRICO, borderColor: me.name ? C.saff : 'rgba(14,18,64,.2)', background: '#fff' }} />
            <input value={me.city} onChange={e => setMe({ ...me, city: e.target.value })} placeholder="City" dir="ltr" className={field} style={{ ...BRICO, borderColor: me.city ? C.saff : 'rgba(14,18,64,.2)', background: '#fff' }} />
          </div>
          <div className="mt-5 flex items-center justify-between">
            <p className="text-[14px] font-extrabold" style={{ color: C.red }}>استمع مرة أو مرتين · {listens}/2</p>
            <button type="button" onClick={playing ? () => { (window as any).__stopSp = true; stopSpeaking() } : play} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-extrabold" style={{ background: C.navy, color: C.saff }}>
              {playing ? <><Square size={15} /> إيقاف</> : <><Play size={17} /> استمع</>}
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {text.map((l, k) => (
              <button key={k} id={`sl-${k}`} type="button" onClick={() => speak(l.en, 0.9)} className="block w-full rounded-xl px-4 py-3 text-right transition" style={{ background: on === k ? '#FFE9A0' : '#fff', border: `2px solid ${on === k ? C.saff : 'rgba(14,18,64,.1)'}` }}>
                <p className="text-[21px] font-extrabold leading-snug" dir="ltr" style={{ ...BRICO, textAlign: 'left' }}>{l.en}</p>
                <p className="mt-0.5 text-[14px] font-bold opacity-60">{l.ar}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Speech, filming: a challenge. Only the first words of each sentence show; the rest comes from memory. */
function SpeechRec({ n, saved, onSaved, onHint }: { n: number; saved?: ReturnType<typeof useStore>['store']['days'][number]['speech']; onSaved: (m: NonNullable<typeof saved>) => void; onHint: () => void }) {
  const c = contentOf(n)
  const [me] = useMe()
  const text = speechOf(n, me.name.trim(), me.city.trim())
  const [full, setFull] = useState(false)
  const cue = (s: string) => s.split(' ').slice(0, 3).join(' ') + ' …'
  return (
    <div className="space-y-5">
      <Card className="p-5" shadow={C.red}>
        <p className="text-[13px] font-extrabold" style={{ color: C.red }}>تحدّي الخطاب</p>
        <p className="mt-1 text-[17px] font-bold leading-relaxed">يظهر أمامك أول 3 كلمات من كل جملة فقط. قل الباقي من ذاكرتك، وأضف في النهاية جملة من عندك. المدة {c.seconds} ثانية.</p>
        <button type="button" onClick={() => { setFull(f => !f); if (!full) onHint() }} className="mt-3 flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-extrabold" style={{ background: full ? C.saff : '#EFE6D2' }}><Eye size={15} /> {full ? 'النص الكامل ظاهر (مساعدة)' : 'أحتاج مساعدة: أظهر النص كاملًا'}</button>
      </Card>
      <VideoRec key={String(full)} id={`d${n}-speech`} target={c.seconds} label={`قل الخطاب ${c.seconds} ثانية`} saved={saved} onSaved={onSaved} script={text.map(l => full ? l.en : cue(l.en))} />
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

