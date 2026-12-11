'use client'

/* One day of English Shortcut as a ten-phase lesson, each phase opening only when the one before it is passed:
   1 Words · 2 Word test · 3 Expressions (listen, say) · 4 Expression tests · 5 Conversation (listen twice or three
   times) · 6 The same conversation with blanks · 7 Film the conversation (camera or voice only) · 8 Speech (listen)
   · 9 Film the speech, as a challenge (only the first words of each sentence show). The camera is therefore the last
   thing the student meets: it opens only for someone who has mastered the day. */

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Camera, Check, Eye, ImagePlus, Lock, Pause, PenLine, Play, Video, Volume2, X } from 'lucide-react'
import { dayOf, TOTAL, WEEKS } from '@/data/shortcut/days'
import { contentOf } from '@/data/shortcut/content'
import { speechOf, speechTitle, speechToWrite } from '@/data/shortcut/speeches'
import { isDayDone, PASS, PHASES, phaseDone, starsOf, useStore, unlockedDay, type Phase } from './store'
import { similarity, speak, stopSpeaking, useRecorder } from './speech'
import { Cloze, ExprTests, VocabTest } from './Tests'
import { WinScene } from './scenes'
import { VideoRec } from './VideoRec'
import { sfx } from './sfx'
import { BRICO, Btn, C, Card, Label, Result, Ring, Segs, Stage, TopBar } from './ui'
import { LAKAART_WHATSAPP } from '@/data/lakaart-offer'
import { SHORTCUT_PRICE_MAD } from '@/data/shortcut/price'
import { InboxBell } from './Inbox'
import { rememberSrc, reportTrial, sendLead, visitorId } from './trial'
import { Certificate } from './Certificate'
import { SheetButton } from './Sheet'
import { Mic, Square } from 'lucide-react'

const LABEL: Record<Phase, { ar: string; sub: string; cam?: boolean }> = {
  words: { ar: 'تعلّم الكلمات', sub: 'اقلب كل بطاقة واستمع' },
  vtest: { ar: 'اختبار الكلمات', sub: `تحتاج ${PASS.vtest}% لتنتقل` },
  expr: { ar: 'عبارات اليوم', sub: 'استمع ثم انطق' },
  etest: { ar: 'اختبارات العبارات', sub: 'ثلاثة اختبارات متتابعة' },
  talkListen: { ar: 'استمع للحوار', sub: `${PASS.talkListens} مرات على الأقل، والأفضل 3` },
  cloze: { ar: 'أكمل الحوار', sub: 'الحوار نفسه وفيه كلمات ناقصة' },
  talkRec: { ar: 'صوّر الحوار', sub: 'فيديو مطلوب: بالكاميرا أو بالصوت فقط', cam: true },
  speechListen: { ar: 'استمع: خطاب «عنّي»', sub: 'نفس القصة تكبر كل يوم' },
  speechRec: { ar: 'صوّر: تحدّث عن نفسك', sub: 'تحدٍّ: النص يختفي تدريجيًا', cam: true },
  write: { ar: 'اكتب بخط يدك وأرسل الصورة', sub: 'الحوار وجديد خطابك من ذاكرتك' },
}
const CHAPTERS: { ar: string; phases: Phase[] }[] = [
  { ar: 'الكلمات', phases: ['words', 'vtest'] }, { ar: 'العبارات', phases: ['expr', 'etest'] },
  { ar: 'الحوار', phases: ['talkListen', 'cloze', 'talkRec'] }, { ar: 'عنّي', phases: ['speechListen', 'speechRec'] },
  { ar: 'اكتب', phases: ['write'] },
]
const POSE: Record<Phase | 'done', string> = { words: 'talk', vtest: 'listen', expr: 'listen', etest: 'listen', talkListen: 'talk', cloze: 'talk', talkRec: 'record', speechListen: 'talk', speechRec: 'record', write: 'talk', done: 'cheer' }

/** What a guest who finished the free day is sent to: the academy's WhatsApp, to buy the whole challenge. */
const BUY = `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أنهيت اليوم الأول من English Shortcut وأريد التحدي كاملًا (${SHORTCUT_PRICE_MAD} درهم).`)}`

/** `guest`: someone without a token doing the free day 1. They come back to /challenge, not to the (locked) dashboard. */
export function DayRunner({ n, guest = false }: { n: number; guest?: boolean }) {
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
  // a guest's free day is counted (how far they got), so the CRM can see where people stop
  useEffect(() => { if (guest) rememberSrc() }, [guest])
  useEffect(() => { if (guest && ready) reportTrial(doneCount, finished) }, [guest, ready, doneCount, finished])

  return (
    <Stage>
      <TopBar back={<Link href={guest ? '/challenge' : '/shortcut'} className="flex items-center text-white" aria-label={guest ? 'التحدي' : 'لوحتي'}><ArrowRight size={20} /></Link>}>
        {!guest && <InboxBell />}
        <span className="text-[12px] font-extrabold tracking-[0.14em]" style={BRICO}><bdi>DAY {n} / {TOTAL}</bdi></span>
      </TopBar>

      <div className="mx-auto max-w-2xl px-4 pb-32 pt-4">
        {/* the day: its title, and the path in four chapters with the steps of each */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <Label>{`الأسبوع ${day.week + 1} · ${WEEKS[day.week]}${day.review ? ' · مراجعة' : ''}`}</Label>
            <h1 className="mt-1 text-[26px] font-extrabold leading-tight">{day.ar}</h1>
            <p className="text-[14px] font-extrabold" dir="ltr" style={{ ...BRICO, color: C.grey, textAlign: 'right' }}>{day.title}</p>
          </div>
          <Ring pct={(doneCount / PHASES.length) * 100} size={52} stroke={6}><span className="text-[13px] font-extrabold" style={BRICO}>{doneCount}/{PHASES.length}</span></Ring>
        </div>

        {locked ? (
          <Card className="mt-6 p-8 text-center" shadow={C.red}>
            <Lock className="mx-auto" size={38} />
            <p className="mt-3 text-[18px] font-extrabold">أنهِ اليوم {n - 1} أولًا لتفتح هذا اليوم</p>
            <Btn href={`/shortcut/${n - 1}`} className="mt-5">اذهب إلى اليوم {n - 1}</Btn>
          </Card>
        ) : (
          <>
            <div ref={panel} className="mt-4 flex scroll-mt-14 gap-2">
              {CHAPTERS.map((ch, ci) => {
                const idxs = ch.phases.map(p => PHASES.indexOf(p))
                return (
                  <div key={ch.ar} style={{ flex: ch.phases.length }}>
                    <p className="mb-1.5 text-[11.5px] font-extrabold" style={{ color: ci === chapterOf ? C.red : C.grey }}>{ch.ar}</p>
                    <div className="flex gap-1">
                      {idxs.map(i => {
                        const p = PHASES[i], ok = done[p], on = p === phase, open = reachable(i)
                        return <button key={p} type="button" disabled={!open} onClick={() => go(p)} aria-label={LABEL[p].ar} className="h-[10px] flex-1 disabled:cursor-not-allowed" style={{ background: ok ? C.navy : on ? C.saff : C.line, border: on ? `2px solid ${C.navy}` : '2px solid transparent', borderRadius: 1, boxSizing: 'border-box' }} />
                      })}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 border-t-2 pt-4" style={{ borderColor: C.navy }}>
              <Label>{`Step ${idx + 1} / ${PHASES.length}${LABEL[phase].cam ? ' · VIDEO' : ''}`}</Label>
              <div className="mt-1 flex items-baseline justify-between gap-3">
                <h2 className="text-[22px] font-extrabold">{LABEL[phase].ar}</h2>
                <span className="text-[12px] font-bold" style={{ color: C.grey }}>{LABEL[phase].sub}</span>
              </div>
            </div>

            <AnimatePresence initial={false}>
              <motion.div key={phase} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className="mt-4">
                {phase === 'words' && <>
                  <Words n={n} seen={st?.words ?? []} onSeen={i => S.seen(n, i)} next={next} />
                  <Card className="mt-6 p-4" shadow={C.red}>
                    <Label>مهمة اليوم في الحياة الحقيقية</Label>
                    <p className="mt-1 text-[16px] font-bold leading-relaxed">{day.task}</p>
                  </Card>
                </>}
                {phase === 'vtest' && <Gate pass={done.vtest} score={st?.vtest} what="اختبار الكلمات" next={next}><VocabTest words={c.words} pass={PASS.vtest} onDone={s => { S.vtested(n, s); if (s >= PASS.vtest) { sfx.win(); next() } }} /></Gate>}
                {phase === 'expr' && <Expressions n={n} st={st} onHeard={i => S.heard(n, i)} onSaid={(i, s) => S.said(n, i, s)} next={next} />}
                {phase === 'etest' && <Gate pass={done.etest} score={st?.games.hear} what="اختبارات العبارات" next={next}><ExprTests sentences={day.sentences} scores={st?.games ?? {}} onScore={(g, s) => S.played(n, g, s)} onPass={next} /></Gate>}
                {phase === 'talkListen' && <TalkListen n={n} listens={st?.talkListens ?? 0} onListened={() => S.listened(n, 'talk')} />}
                {phase === 'cloze' && <Gate pass={done.cloze} score={st?.cloze} what="إكمال الحوار" next={next}><Cloze lines={c.talk} pass={PASS.cloze} onDone={s => { S.clozed(n, s); next() }} /></Gate>}
                {phase === 'talkRec' && <TalkRec n={n} guest={guest} saved={st?.talk} onSaved={m => S.video(n, 'talk', m)} />}
                {phase === 'speechListen' && <SpeechListen n={n} listens={st?.speechListens ?? 0} onListened={() => S.listened(n, 'speech')} />}
                {phase === 'speechRec' && <SpeechRec n={n} guest={guest} saved={st?.speech} onSaved={m => S.video(n, 'speech', m)} onHint={() => S.hinted(n)} />}
                {phase === 'write' && <WriteStep n={n} guest={guest} sent={st?.written?.n ?? 0} onSent={k => S.wrote(n, k)} />}
              </motion.div>
            </AnimatePresence>

            {finished && (
              <div className="mt-6 overflow-hidden" style={{ border: `2px solid ${C.navy}`, borderBottom: `6px solid ${C.saff}`, borderRadius: 3 }}>
                <WinScene headline={`أنهيت اليوم ${n}!`} sub={`${st?.talk?.secs ?? 0}ث حوار · ${st?.speech?.secs ?? 0}ث خطاب · ${c.words.length} كلمات`} stars={starsOf(st)} height={360} />
                <div className="space-y-2 bg-white px-4 pt-4">
                  <SheetButton day={n} />
                  {n >= TOTAL && !guest && <SheetButton day="all" />}
                </div>
                {guest ? (
                  <div className="bg-white p-5 text-center">
                    <p className="text-[17px] font-extrabold">هذا كان اليوم المجاني. باقي 29 يومًا حتى تتكلّم دقيقة كاملة.</p>
                    <p className="mt-1 text-[14px] font-bold" style={{ color: C.grey }}>التحدي كاملًا: <bdi style={BRICO}>{SHORTCUT_PRICE_MAD}</bdi> درهم. يصلك التوكن الخاص بك على واتساب وتكمل من اليوم 2، وتقدّمك محفوظ.</p>
                    <a href={BUY} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[16px] font-extrabold text-white no-underline" style={{ background: '#1FA855', borderRadius: 3 }}>أريد التحدي كاملًا <ArrowLeft size={18} /></a>
                    <LeadForm />
                  </div>
                ) : n >= TOTAL ? <div className="bg-white p-4"><Certificate home /></div>
                  : <div className="bg-white p-4 text-center"><Btn href={`/shortcut/${n + 1}`}>{`اليوم ${n + 1} ←`}</Btn></div>}
              </div>
            )}
          </>
        )}
      </div>

      {/* the one button that moves the lesson on */}
      {!locked && ready && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-4 py-3" style={{ background: '#fff', borderTop: `2px solid ${C.navy}` }}>
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <button type="button" onClick={() => idx > 0 && go(PHASES[idx - 1])} disabled={idx === 0} className="flex h-[52px] w-[52px] items-center justify-center disabled:opacity-30" style={{ border: `2px solid ${C.navy}`, borderRadius: 3 }} aria-label="Back"><ArrowRight size={20} /></button>
            <button type="button" onClick={next} disabled={!canNext} className="flex h-[52px] flex-1 items-center justify-center gap-2 text-[17px] font-extrabold transition active:translate-y-[1px]" style={{ background: canNext ? C.saff : C.paper, color: canNext ? C.navy : C.grey, border: `2px solid ${canNext ? C.navy : C.line}`, borderRadius: 3 }}>
              {canNext ? <>التالي <ArrowLeft size={19} /></> : <><Lock size={15} /> أكمل الخطوة لتفتح التالية</>}
            </button>
          </div>
        </div>
      )}
    </Stage>
  )
}

/** Shows a passed test as a result (with a retake), or the test itself. */
function Gate({ pass, score, what, next, children }: { pass: boolean; score?: number; what: string; next: () => void; children: React.ReactNode }) {
  const [retake, setRetake] = useState(false)
  if (pass && !retake) {
    return (
      <Result ok score={score} title={`اجتزت ${what}`}>
        <Btn tone="ghost" onClick={() => setRetake(true)}>أعد</Btn>
        <Btn onClick={next}>التالي ←</Btn>
      </Result>
    )
  }
  return <>{children}</>
}

/** Expressions: listen to the day's sentences (5 to 7), then say them. */
function Expressions({ n, st, onHeard, onSaid, next }: { n: number; st: ReturnType<typeof useStore>['store']['days'][number] | undefined; onHeard: (i: number) => void; onSaid: (i: number, s: number) => void; next: () => void }) {
  const [phase, setPhase] = useState<'listen' | 'speak'>((st?.heard.length ?? 0) >= 5 ? 'speak' : 'listen')
  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-2">
        {([['listen', '١ · استمع'], ['speak', '٢ · انطق (اختياري)']] as const).map(([id, t]) => (
          <button key={id} type="button" onClick={() => setPhase(id)} className="py-2.5 text-[14px] font-extrabold" style={{ background: phase === id ? C.navy : '#fff', color: phase === id ? C.saff : C.navy, border: `2px solid ${C.navy}`, borderRadius: 3 }}>{t}</button>
        ))}
      </div>
      {phase === 'listen'
        ? <Listen n={n} onHeard={onHeard} done={st?.heard ?? []} next={() => setPhase('speak')} />
        : <Speak n={n} said={st?.said ?? {}} onSaid={onSaid} next={next} />}
    </div>
  )
}

/** Words: the day's cards (8 in week 1, 10 on days 7–18, 12 after), tap to flip, hear each. */
function Words({ n, seen, onSeen, next }: { n: number; seen: number[]; onSeen: (i: number) => void; next: () => void }) {
  const words = contentOf(n).words
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const w = words[i]
  const show = () => { setFlip(f => !f); onSeen(i) }
  const go = (d: number) => { setFlip(false); setI(k => Math.min(words.length - 1, Math.max(0, k + d))) }
  return (
    <div>
      <Segs total={words.length} done={k => seen.includes(k)} current={i} className="mb-3" />
      <div style={{ perspective: 1000 }}>
        <motion.button type="button" onClick={show} animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.45 }} className="relative block h-[300px] w-full" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6" style={{ background: '#fff', color: C.navy, border: `2px solid ${C.navy}`, borderTop: `6px solid ${C.saff}`, borderRadius: 3, backfaceVisibility: 'hidden' }}>
            {w.img ? <motion.img key={i} src={w.img} alt="" initial={{ scale: 0.6, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 9 }} className="h-[180px] w-[180px] object-contain" /> : <motion.span key={i} initial={{ scale: 0.4, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 8 }} className="text-[120px] leading-none">{w.pic}</motion.span>}
            <p className="mt-3 text-[42px] font-extrabold leading-none" dir="ltr" style={BRICO}>{w.en}</p>
            <p className="mt-3 text-[12px] font-bold" style={{ color: C.grey }}>اضغط لترى المعنى</p>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6" style={{ background: C.navy, color: '#fff', borderTop: `6px solid ${C.red}`, borderRadius: 3, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            {w.img ? <img src={w.img} alt="" className="h-[120px] w-[120px] bg-[#F5EEE3] object-contain" style={{ borderRadius: 3 }} /> : <span className="text-[64px] leading-none">{w.pic}</span>}
            <p className="mt-4 text-[44px] font-extrabold leading-tight" style={{ color: C.saff }}>{w.ar}</p>
            <p className="mt-2 text-[22px] font-bold opacity-80" dir="ltr" style={BRICO}>{w.en}</p>
          </div>
        </motion.button>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Btn tone="ghost" onClick={() => go(-1)} disabled={i === 0}>السابق</Btn>
        <button type="button" onClick={() => { speak(w.en, 0.8); onSeen(i) }} className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: C.saff, border: `2px solid ${C.navy}` }} aria-label="Hear"><Volume2 size={28} color={C.navy} /></button>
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


/** The conversation as printed rows: a letter for the speaker, a rule in his colour, the English big, the Arabic small. `on` lights the line being read; tapping a row reads it. */
function Chat({ n, on, onTap }: { n: number; on: number | null; role?: 'A' | 'B'; onTap?: (k: number) => void }) {
  const lines = contentOf(n).talk
  useEffect(() => { if (on !== null) document.getElementById(`ln-${on}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [on])
  return (
    <div className="space-y-3">
      {lines.map((l, k) => (
        <div key={k} className="flex items-stretch gap-3">
          <span className="flex w-9 shrink-0 items-start justify-center pt-3 text-[18px] font-extrabold" style={{ ...BRICO, color: l.who === 'A' ? C.navy : C.red }}>{l.who}</span>
          <div id={`ln-${k}`} onClick={() => onTap?.(k)} className="min-w-0 flex-1 cursor-pointer px-4 py-3 transition" style={{ background: on === k ? C.saffSoft : '#fff', border: `2px solid ${C.navy}`, borderInlineStart: `6px solid ${l.who === 'A' ? C.navy : C.red}`, borderRadius: 3 }}>
            <p className="text-[21px] font-extrabold leading-snug" dir="ltr" style={BRICO}>{l.en}</p>
            <p className="mt-1 text-[14px] font-bold" style={{ color: C.grey }}>{l.ar}</p>
          </div>
        </div>
      ))}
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
    <div className="space-y-4">
      <div className="overflow-hidden" style={{ border: `2px solid ${C.navy}`, borderRadius: 3 }}>
        <img src={c.scene} alt="" className="block w-full" style={{ aspectRatio: '3 / 1', objectFit: 'cover' }} />
        <div className="flex items-center justify-between gap-3 px-4 py-3" style={{ background: C.navy }}>
          <div className="text-white">
            <p className="text-[16px] font-extrabold">الحوار كاملًا</p>
            <p className="mt-1 flex items-center gap-1.5">{Array.from({ length: 3 }, (_, i) => <span key={i} className="flex h-5 w-5 items-center justify-center" style={{ background: i < listens ? C.saff : 'rgba(255,255,255,.2)', borderRadius: 2 }}>{i < listens && <Check size={13} strokeWidth={3} color={C.navy} />}</span>)}<span className="mr-1 text-[11.5px] font-bold opacity-80">{listens}/{PASS.talkListens} مرات على الأقل</span></p>
          </div>
          <button type="button" onClick={playing ? stop : play} className="flex items-center gap-2 px-5 py-3 text-[16px] font-extrabold" style={{ background: C.saff, color: C.navy, borderRadius: 3 }}>
            {playing ? <><Pause size={18} /> إيقاف</> : <><Play size={18} /> استمع</>}
          </button>
        </div>
      </div>
      <Chat n={n} on={on} onTap={k => speak(c.talk[k].en, 0.85, c.talk[k].who === 'A' ? 1 : 1.3)} />
    </div>
  )
}

/** Conversation, filming: the lines scroll over the camera (like the speech), so nothing is read from a page above. */
function TalkRec({ n, guest, saved, onSaved }: { n: number; guest: boolean; saved?: ReturnType<typeof useStore>['store']['days'][number]['talk']; onSaved: (m: NonNullable<typeof saved>) => void }) {
  const lines = contentOf(n).talk
  return (
    <div className="space-y-4">
      <Card className="p-4" shadow={C.ok}>
        <Label color={C.ok}>أتقنت الكلمات والعبارات والحوار · الكاميرا جاهزة</Label>
        <p className="mt-1.5 text-[15px] font-bold leading-relaxed">صوّر الحوار كاملًا: بدورين، أو مع صديق. النص يمرّ أمامك على الكاميرا. A و B يتبادلان الكلام.</p>
      </Card>
      <VideoRec id={`d${n}-talk`} send={guest ? undefined : { day: n, kind: 'talk' }} target={30} free label="فيديو الحوار" saved={saved} onSaved={onSaved} script={lines.map(l => `${l.who}:  ${l.en}`)} />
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
  const field = 'w-full px-4 py-3 text-[18px] font-extrabold outline-none'
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-5 py-3.5" style={{ background: C.navy, borderRadius: 3, borderBottom: `6px solid ${C.red}` }}>
        <div className="text-white"><p className="text-[11px] font-extrabold uppercase tracking-[0.14em]" style={{ ...BRICO, color: C.saff }}>Today&apos;s speech</p><p className="mt-0.5 text-[22px] font-extrabold leading-tight" dir="ltr" style={BRICO}>{speechTitle(n)[0]}</p></div>
        <span className="px-3.5 py-1.5 text-[19px] font-extrabold" style={{ background: C.saff, color: C.navy, borderRadius: 3, ...BRICO }}>{c.seconds}s</span>
      </div>
      <Card className="p-4" shadow={C.saff}>
        <Label>اكتب اسمك ومدينتك ليصير الخطاب لك</Label>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <input value={me.name} onChange={e => setMe({ ...me, name: e.target.value })} placeholder="Name" dir="ltr" className={field} style={{ ...BRICO, border: `2px solid ${me.name ? C.navy : C.line}`, borderRadius: 3, background: C.paper }} />
          <input value={me.city} onChange={e => setMe({ ...me, city: e.target.value })} placeholder="City" dir="ltr" className={field} style={{ ...BRICO, border: `2px solid ${me.city ? C.navy : C.line}`, borderRadius: 3, background: C.paper }} />
        </div>
      </Card>
      <div className="flex items-center justify-between gap-3 px-1">
        <p className="flex items-center gap-1.5 text-[13px] font-extrabold">استمع مرة أو مرتين {Array.from({ length: 2 }, (_, i) => <span key={i} className="flex h-5 w-5 items-center justify-center" style={{ background: i < listens ? C.navy : C.line, borderRadius: 2 }}>{i < listens && <Check size={13} strokeWidth={3} color={C.saff} />}</span>)}</p>
        <button type="button" onClick={playing ? () => { (window as any).__stopSp = true; stopSpeaking() } : play} className="flex items-center gap-2 px-5 py-2.5 text-[15px] font-extrabold" style={{ background: C.saff, color: C.navy, border: `2px solid ${C.navy}`, borderRadius: 3 }}>
          {playing ? <><Square size={15} /> إيقاف</> : <><Play size={17} /> استمع</>}
        </button>
      </div>
      <div className="space-y-2.5">
        {text.map((l, k) => (
          <button key={k} id={`sl-${k}`} type="button" onClick={() => speak(l.en, 0.9)} className="block w-full px-4 py-3 text-right transition" style={{ background: on === k ? C.saffSoft : '#fff', border: `2px solid ${C.navy}`, borderInlineStart: `6px solid ${C.red}`, borderRadius: 3 }}>
            <p className="text-[20px] font-extrabold leading-snug" dir="ltr" style={{ ...BRICO, textAlign: 'left' }}>{l.en}</p>
            <p className="mt-0.5 text-[13.5px] font-bold" style={{ color: C.grey }}>{l.ar}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Speech, filming: a challenge. Only the first words of each sentence show; the rest comes from memory. */
function SpeechRec({ n, guest, saved, onSaved, onHint }: { n: number; guest: boolean; saved?: ReturnType<typeof useStore>['store']['days'][number]['speech']; onSaved: (m: NonNullable<typeof saved>) => void; onHint: () => void }) {
  const c = contentOf(n)
  const [me] = useMe()
  const text = speechOf(n, me.name.trim(), me.city.trim())
  const [full, setFull] = useState(false)
  const cue = (s: string) => s.split(' ').slice(0, 3).join(' ') + ' …'
  return (
    <div className="space-y-5">
      <Card className="p-5" shadow={C.red}>
        <Label>تحدّي الخطاب</Label>
        <p className="mt-1 text-[16px] font-bold leading-relaxed">يظهر أمامك أول 3 كلمات من كل جملة فقط. قل الباقي من ذاكرتك، وأضف في النهاية جملة من عندك. المدة {c.seconds} ثانية.</p>
        <button type="button" onClick={() => { setFull(f => !f); if (!full) onHint() }} className="mt-3 flex items-center gap-2 px-4 py-2 text-[13px] font-extrabold" style={{ background: full ? C.saff : '#fff', border: `2px solid ${C.navy}`, borderRadius: 3 }}><Eye size={15} /> {full ? 'النص الكامل ظاهر (مساعدة)' : 'أحتاج مساعدة: أظهر النص كاملًا'}</button>
      </Card>
      <VideoRec key={String(full)} id={`d${n}-speech`} send={guest ? undefined : { day: n, kind: 'speech' }} target={c.seconds} label={`قل الخطاب ${c.seconds} ثانية`} saved={saved} onSaved={onSaved} script={text.map(l => full ? l.en : cue(l.en))} />
    </div>
  )
}

function Listen({ n, onHeard, done, next }: { n: number; onHeard: (i: number) => void; done: number[]; next: () => void }) {
  const day = dayOf(n)
  const [on, setOn] = useState<number | null>(null)
  const play = async (i: number, rate: number) => { setOn(i); await speak(day.sentences[i].en, rate); setOn(null); onHeard(i) }
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><Label color={C.navy}>اضغط كل جملة واسمعها</Label><span className="text-[13px] font-extrabold" style={BRICO}>{done.length}/{day.sentences.length}</span></div>
      {day.sentences.map((s, i) => (
        <Card key={i} className="flex items-center gap-3 p-4" shadow={done.includes(i) ? C.ok : C.saff}>
          <button type="button" onClick={() => play(i, 0.9)} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full" style={{ background: on === i ? C.red : C.navy }} aria-label="Play">
            {on === i ? <Volume2 size={26} color="#fff" /> : <Play size={26} color={C.saff} />}
          </button>
          <div className="min-w-0 flex-1" style={{ direction: 'ltr' }}>
            <p className="text-[19px] font-extrabold leading-snug" style={BRICO}>{s.en}</p>
            <p className="mt-0.5 text-[14px] font-bold opacity-70" dir="rtl" style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>{s.ar}</p>
          </div>
          <button type="button" onClick={() => play(i, 0.6)} className="shrink-0 px-3 py-2" style={{ border: `2px solid ${C.navy}`, borderRadius: 3 }} aria-label="Slow"><span className="text-[12px] font-extrabold">بطيء</span></button>
          {done.includes(i) && <Check size={22} color={C.ok} />}
        </Card>
      ))}
      {done.length >= day.sentences.length && <div className="text-center"><Btn onClick={next}>التالي: تكلّم ←</Btn></div>}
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
      <Label>الجملة {i + 1} / 5 · أفضل نتيجة: {said[i] ?? '—'}</Label>
      <p className="mt-3 text-[26px] font-extrabold leading-snug" style={{ ...BRICO, direction: 'ltr' }}>{target}</p>
      <p className="mt-1 text-[15px] font-bold opacity-70">{day.sentences[i].ar}</p>
      <button type="button" onClick={() => speak(target, 0.85)} className="mt-3 inline-flex items-center gap-2 text-[14px] font-bold underline"><Volume2 size={16} /> اسمعها أولًا</button>

      <div className="mt-6 flex justify-center">
        {r.state !== 'recording'
          ? <button type="button" onClick={r.start} className="flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.red, border: `2px solid ${C.navy}` }} aria-label="Record"><Mic size={42} color="#fff" /></button>
          : <motion.button type="button" onClick={r.stop} animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.navy, boxShadow: `0 0 0 8px ${C.red}44` }} aria-label="Stop"><Square size={34} color="#fff" /></motion.button>}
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
                <Btn tone="ghost" onClick={r.reset}>أعد</Btn>
                <Btn onClick={() => save(auto)}>{i < 4 ? 'التالية' : 'إنهاء'}</Btn>
              </div>
            </>
          )}
          {shown && auto === null && (
            <>
              <p className="text-[14px] font-bold">{r.canScore ? 'لم أسمع شيئًا واضحًا. أعد، أو قيّم نفسك:' : 'كيف كان نطقك؟ قيّم نفسك بصدق:'}</p>
              <div className="flex justify-center gap-3">
                {[['😕', 50], ['🙂', 75], ['😎', 100]].map(([e, s]) => <button key={String(e)} type="button" onClick={() => save(s as number)} className="border-2 border-[#0E1240] bg-white px-5 py-3 text-[28px]" style={{ borderRadius: 3 }}>{e}</button>)}
              </div>
              <button type="button" onClick={r.reset} className="text-[13px] font-bold underline">أعد التسجيل</button>
            </>
          )}
        </div>
      )}
    </Card>
  )
}


/** The end of the free day: a guest who isn't ready to buy leaves a name and a WhatsApp number, and the academy
    writes to them (a lead in /sales/shortcut, source "free day"). The name is the one they gave the daily speech. */
function LeadForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  useEffect(() => {
    try { const me = JSON.parse(localStorage.getItem('shortcut.me') || '{}'); if (me?.name) setName(me.name); if (me?.city) setCity(me.city) } catch {}
    try { if (localStorage.getItem('shortcut.lead')) setState('sent') } catch {}
  }, [])
  const valid = name.trim().length >= 2 && phone.replace(/\D/g, '').length >= 9
  const send = async () => {
    if (!valid || state === 'sending') return
    setState('sending')
    const ok = await sendLead(name.trim(), phone, city.trim())
    if (ok) { try { localStorage.setItem('shortcut.lead', '1') } catch {} }
    setState(ok ? 'sent' : 'error')
  }
  if (state === 'sent') return (
    <p className="mt-5 flex items-center justify-center gap-2 p-3 text-[14.5px] font-extrabold" style={{ background: C.okSoft, color: C.ok, borderRadius: 3 }}><Check size={17} /> وصلنا رقمك، سنكتب لك على واتساب قريبًا.</p>
  )
  const field = 'w-full px-3 py-2.5 text-[15px] font-bold outline-none'
  const box = { border: `2px solid ${C.line}`, borderRadius: 3, background: '#fff' }
  return (
    <div className="mt-5 border-t pt-4 text-right" style={{ borderColor: C.line }}>
      <p className="text-[14.5px] font-extrabold">لست جاهزًا الآن؟ اترك رقمك ونرسل لك التفاصيل على واتساب.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <input className={field} style={box} placeholder="اسمك" value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
        <input className={field} style={{ ...box, textAlign: 'left' }} dir="ltr" inputMode="tel" placeholder="06 00 00 00 00" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" />
        <input className={`${field} sm:col-span-2`} style={box} placeholder="مدينتك (اختياري)" value={city} onChange={e => setCity(e.target.value)} />
      </div>
      <Btn onClick={send} disabled={!valid || state === 'sending'} tone="navy" className="mt-3 w-full">{state === 'sending' ? '...' : 'أرسل رقمي'}</Btn>
      {state === 'error' && <p className="mt-2 text-[13px] font-bold" style={{ color: C.red }}>لم يصل، جرّب مرة أخرى أو اضغط الزر الأخضر.</p>}
    </div>
  )
}

/** Shrinks a phone photo to at most 1600 px on its long side, as a JPEG (a page stays readable, the upload small). */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height))
  const cv = document.createElement('canvas')
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k)
  cv.getContext('2d')!.drawImage(bmp, 0, 0, cv.width, cv.height)
  bmp.close?.()
  const b = await new Promise<Blob | null>(r => cv.toBlob(r, 'image/jpeg', 0.82))
  if (!b) throw new Error('encode')
  return b
}

/** The last step of a day: the conversation and the speech written by hand from memory, corrected against the text,
    photographed and sent to the academy (/api/shortcut/writing, migration 077; the buyer's folder in the CRM). Writing
    it out fixes it in memory and brings down grammar and spelling mistakes. */
/** "6 أسطر", "12 سطرًا": Arabic counts 3–10 with a plural and 11 and up with a singular. */
const rows = (k: number) => `${k} ${k <= 10 ? 'أسطر' : 'سطرًا'}`

function WriteStep({ n, guest, sent, onSent }: { n: number; guest: boolean; sent: number; onSent: (k: number) => void }) {
  const lines = contentOf(n).talk
  const [me] = useMe()
  const speech = speechToWrite(n, me.name.trim(), me.city.trim())
  const [show, setShow] = useState(false)
  const [files, setFiles] = useState<{ file: File; url: string }[]>([])
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle')
  const [err, setErr] = useState('')
  const pick = (list: FileList | null) => {
    if (!list) return
    const add = Array.from(list).filter(f => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic)$/i.test(f.name)).slice(0, 4 - files.length)
    setFiles(fs => [...fs, ...add.map(file => ({ file, url: URL.createObjectURL(file) }))])
  }
  const drop = (i: number) => setFiles(fs => { URL.revokeObjectURL(fs[i].url); return fs.filter((_, k) => k !== i) })
  const send = async () => {
    if (!files.length || state === 'sending') return
    setState('sending'); setErr('')
    let ok = 0
    for (const f of files) {
      try {
        const body = await shrink(f.file)
        const q = `day=${n}${guest ? `&visitor=${visitorId()}` : ''}`
        const r = await fetch(`/api/shortcut/writing?${q}`, { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body })
        if (!r.ok) throw new Error(String(r.status))
        ok++
      } catch (e) {
        setErr(String((e as Error).message) === 'encode' || String((e as Error).message).includes('decode') ? 'لم نستطع قراءة هذه الصورة. صوّر الورقة من جديد بكاميرا الهاتف.' : 'لم تصل الصورة. تحقّق من الإنترنت وأعد الإرسال.')
        break
      }
    }
    if (ok) { onSent(ok); setFiles(fs => { fs.slice(0, ok).forEach(x => URL.revokeObjectURL(x.url)); return fs.slice(ok) }) }
    setState(ok === files.length ? 'idle' : 'error')
  }
  return (
    <div className="space-y-4">
      <Card className="p-5" shadow={C.red}>
        <Label>الخطوة الأخيرة: اكتب بخط يدك</Label>
        <ol className="mt-2 list-decimal space-y-1.5 pr-5 text-[15px] font-bold leading-relaxed">
          <li>على ورقة، اكتب <b>الحوار</b> كاملًا ({rows(lines.length)}) بالإنجليزية، من ذاكرتك.</li>
          <li>{speech.whole ? <>ثم اكتب <b>خطابك كاملًا</b> ({rows(speech.lines.length)}): اليوم يوم مراجعة أو بداية.</> : <>خطاب اليوم تقوله في الفيديو فقط، فلا تكتبه. تكتب الخطاب كاملًا في اليوم الأول وفي أيام المراجعة.</>}</li>
          <li>قارن بالنص وصحّح أخطاءك بلون آخر.</li>
          <li>صوّر الورقة وأرسلها. تصل إلى أستاذك في الأكاديمية ليتابع كتابتك.</li>
        </ol>
        <p className="mt-2 text-[13px] font-bold" style={{ color: C.grey }}>الكتابة تثبّت الجمل في ذاكرتك وتقلّل أخطاء القواعد والإملاء.</p>
        <button type="button" onClick={() => setShow(v => !v)} className="mt-3 flex items-center gap-2 px-4 py-2 text-[13px] font-extrabold" style={{ background: show ? C.saff : '#fff', border: `2px solid ${C.navy}`, borderRadius: 3 }}><Eye size={15} /> {show ? 'أخفِ النص' : 'كتبت؟ أظهر النص لأصحّح'}</button>
      </Card>

      {show && (
        <Card className="p-5" shadow={C.navy}>
          <Label color={C.navy}>الحوار</Label>
          <div className="mt-2 space-y-1" dir="ltr" style={BRICO}>
            {lines.map((l, k) => <p key={k} className="text-[15px] font-bold"><span style={{ color: C.red }}>{l.who}:</span> {l.en}</p>)}
          </div>
          {speech.lines.length > 0 && <>
            <Label color={C.navy} className="mt-4">{speech.whole ? 'خطابك كاملًا' : 'الجديد في خطابك'}</Label>
            <div className="mt-2 space-y-1" dir="ltr" style={BRICO}>
              {speech.lines.map((l, k) => <p key={k} className="text-[15px] font-bold">{l.en}</p>)}
            </div>
          </>}
        </Card>
      )}

      <div className="overflow-hidden bg-white" style={{ border: `2px solid ${C.navy}`, borderTop: `6px solid ${C.red}`, borderRadius: 3 }}>
        <div className="p-4">
          {files.length > 0 && (
            <div className="mb-3 grid grid-cols-2 gap-2">
              {files.map((f, i) => (
                <div key={f.url} className="relative">
                  <img src={f.url} alt={`صورة ${i + 1}`} className="h-40 w-full object-cover" style={{ border: `1px solid ${C.line}`, borderRadius: 3 }} />
                  <button type="button" onClick={() => drop(i)} aria-label="احذف" className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white"><X size={15} /></button>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {files.length < 4 && (
              <label className="inline-flex cursor-pointer items-center gap-2 px-5 py-3 text-[15px] font-extrabold" style={{ border: `2px solid ${C.navy}`, color: C.navy, borderRadius: 3 }}>
                {files.length ? <ImagePlus size={18} /> : <Camera size={18} />} {files.length ? 'أضف صفحة' : 'صوّر الورقة'}
                <input type="file" accept="image/*" multiple className="hidden" onChange={e => { pick(e.target.files); e.target.value = '' }} />
              </label>
            )}
            {files.length > 0 && <Btn onClick={send} disabled={state === 'sending'}><PenLine size={18} /> {state === 'sending' ? 'جارٍ الإرسال…' : `أرسل (${files.length})`}</Btn>}
          </div>
          {err && <p className="mt-3 text-center text-[13px] font-bold" style={{ color: C.red }}>{err}</p>}
          {sent > 0 && <p className="mt-3 text-center text-[14px] font-extrabold" style={{ color: C.ok }}>✓ أرسلت {sent} {sent === 1 ? 'صورة' : 'صور'}. يمكنك إضافة صفحة أخرى.</p>}
          <p className="mt-3 text-center text-[12px] font-bold" style={{ color: C.grey }}>صوّر الورقة فقط. الصورة تُرسل إلى الأكاديمية وحدها، ولا يراها غير فريقها.</p>
        </div>
      </div>
    </div>
  )
}
