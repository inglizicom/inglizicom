'use client'

/* The course page's honest preview: four real lessons, each followed by its
   exercise, in one player with the list beside it. When a video ends its
   exercise takes its place (no window to close, no popup); the fifth step on is
   the sign-up, shown in the same place. YouTube's own controls are kept; its
   iframe API tells us when a video ends. */

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, Lock, MessageCircle, PenLine, Play, RotateCcw, X } from 'lucide-react'
import { CTA_GOLD, SectionTitle } from '@/components/site/kit'
import { FREE_LESSONS, LESSON_COUNT, OUTLINE, type Exercise } from '@/data/free-lessons'
import { openSubscribe } from '@/lib/lead-source'

type Stage = { lesson: number; part: 'video' | 'exercise' } | { part: 'join' }

interface YTPlayer { destroy: () => void }
interface YTApi { Player: new (el: HTMLElement, opts: object) => YTPlayer }
declare global { interface Window { onYouTubeIframeAPIReady?: () => void } }

const ytApi = () => (window as unknown as { YT?: YTApi }).YT

function whenYouTube(run: (api: YTApi) => void) {
  if (ytApi()?.Player) return run(ytApi()!)
  const before = window.onYouTubeIframeAPIReady
  window.onYouTubeIframeAPIReady = () => { before?.(); run(ytApi()!) }
  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(s)
  }
}

function Video({ id, title, onEnd }: { id: string; title: string; onEnd: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const end = useRef(onEnd)
  end.current = onEnd
  useEffect(() => {
    const host = box.current
    if (!host) return
    let player: YTPlayer | undefined
    let gone = false
    const slot = host.appendChild(document.createElement('div'))
    whenYouTube(api => {
      if (gone) return
      player = new api.Player(slot, {
        videoId: id, width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
        events: { onStateChange: (e: { data: number }) => { if (e.data === 0) end.current() } },
      })
    })
    return () => { gone = true; player?.destroy(); host.innerHTML = '' }
  }, [id])
  return <div ref={box} title={title} className="aspect-video w-full bg-black [&_iframe]:h-full [&_iframe]:w-full" dir="ltr" />
}

/** The same shuffle on the server and in the browser: it depends only on the text. */
function shuffled<T>(items: T[], seed: string): T[] {
  let n = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    const j = (n >>> 8) % (i + 1)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  if (out.every((x, i) => x === items[i])) out.push(out.shift()!)
  return out
}

function Question({ item, onAnswer }: { item: Exercise; onAnswer: (right: boolean) => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [built, setBuilt] = useState<string[]>([])
  const options = useMemo(() => item.kind === 'choose' ? shuffled<string>(item.choices, item.q) : shuffled(item.words, item.words.join(' ')), [item])
  const answer = item.kind === 'choose' ? item.choices[0] : item.words.join(' ')
  const done = item.kind === 'choose' ? picked !== null : built.length === item.words.length
  const right = item.kind === 'choose' ? picked === answer : built.join(' ') === answer

  const choose = (c: string) => { if (!done) { setPicked(c); onAnswer(c === answer) } }
  const add = (w: string) => {
    const next = [...built, w]
    setBuilt(next)
    if (item.kind === 'order' && next.length === item.words.length) onAnswer(next.join(' ') === answer)
  }

  return (
    <div>
      <p className="text-[14px] font-bold text-[#5B6474]">{item.ar}</p>
      {item.kind === 'choose' ? (
        <>
          <p className="book-en mt-2 text-[19px] sm:text-[22px] font-extrabold text-[#0E1240]" dir="ltr">{item.q}</p>
          <div className="mt-4 grid gap-2" dir="ltr">
            {options.map(c => {
              const state = !done ? 'border-[#D9D2C3] hover:border-[#0E1240]' : c === answer ? 'border-[#1E8E5A] bg-[#E5F5EC]' : c === picked ? 'border-[#A3262A] bg-[#FBEEEC]' : 'border-[#E6E1D7] opacity-60'
              return (
                <button key={c} type="button" onClick={() => choose(c)} disabled={done}
                  className={`book-en flex items-center justify-between gap-3 border-2 bg-white px-4 py-3 text-left text-[15.5px] font-bold text-[#0E1240] ${state}`}>
                  {c}
                  {done && c === answer && <Check size={18} className="text-[#1E8E5A]" />}
                  {done && c === picked && c !== answer && <X size={18} className="text-[#A3262A]" />}
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <div dir="ltr">
          <div className="mt-3 flex min-h-[58px] flex-wrap items-center gap-2 border-b-4 border-[#0E1240] pb-3" aria-label="Your sentence">
            {built.map((w, i) => (
              <button key={w} type="button" disabled={done} onClick={() => setBuilt(built.filter((_, k) => k !== i))}
                className="book-en bg-[#0E1240] px-3 py-2 text-[15px] font-bold text-white">{w}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {options.map(w => (
              <button key={w} type="button" disabled={built.includes(w)} onClick={() => add(w)}
                className="book-en border-2 border-[#0E1240] bg-white px-3 py-2 text-[15px] font-bold text-[#0E1240] disabled:opacity-25">{w}</button>
            ))}
          </div>
        </div>
      )}
      {done && (
        <div role="status" className={`mt-4 border-r-4 p-3.5 ${right ? 'border-[#1E8E5A] bg-[#E5F5EC]' : 'border-[#A3262A] bg-[#FBEEEC]'}`}>
          <p className="text-[15px] font-extrabold text-[#0E1240]">{right ? 'صحيح' : 'ليس بعد. الصحيح:'} {!right && <bdi dir="ltr" className="book-en">{answer}</bdi>}</p>
          <p className="mt-1 text-[14px] leading-loose text-[#454B6B]">{item.why}</p>
        </div>
      )}
    </div>
  )
}

function ExercisePanel({ lesson, onNext, last }: { lesson: number; onNext: () => void; last: boolean }) {
  const items = FREE_LESSONS[lesson].exercises
  const [at, setAt] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const finished = at === items.length

  return (
    <div className="bg-white p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-[#E6E1D7] pb-3">
        <p className="flex items-center gap-2 text-[15px] font-extrabold text-[#0E1240]"><PenLine size={18} className="text-[#A3262A]" /> تمرين: {FREE_LESSONS[lesson].title}</p>
        <span className="book-en text-[14px] font-extrabold text-[#A3262A]" dir="ltr">{Math.min(at + 1, items.length)} / {items.length}</span>
      </div>
      {finished ? (
        <div className="py-8 text-center">
          <p className="book-en text-[44px] font-extrabold text-[#0E1240]" dir="ltr">{score} / {items.length}</p>
          <p className="mt-2 text-[15px] font-bold text-[#454B6B]">{score === items.length ? 'كل أجوبتك صحيحة.' : 'أعد التمرين بعد أن تشاهد الفيديو مرة ثانية.'}</p>
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
            <button type="button" onClick={() => { setAt(0); setScore(0); setAnswered(false) }} className="inline-flex items-center justify-center gap-2 border-2 border-[#0E1240] px-5 py-3 text-[14px] font-extrabold text-[#0E1240]"><RotateCcw size={16} /> أعد التمرين</button>
            <button type="button" onClick={onNext} className={`${CTA_GOLD} px-6 py-3 text-[15px]`}>{last ? 'أكمل الدورة' : 'الدرس التالي'} <ArrowLeft size={17} /></button>
          </div>
        </div>
      ) : (
        <div className="pt-4">
          <Question key={at} item={items[at]} onAnswer={right => { setAnswered(true); if (right) setScore(s => s + 1) }} />
          {answered && (
            <button type="button" onClick={() => { setAt(at + 1); setAnswered(false) }} className={`${CTA_GOLD} mt-4 w-full py-3 text-[15px]`}>
              {at === items.length - 1 ? 'نتيجتي' : 'السؤال التالي'} <ArrowLeft size={17} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function Join({ price }: { price: number }) {
  return (
    <div className="bg-[#0E1240] px-6 py-10 sm:py-14 text-center text-white">
      <Lock size={34} className="mx-auto text-[#F2B300]" />
      <h3 className="mt-4 text-[22px] sm:text-[26px] font-extrabold leading-relaxed text-white">من الدرس الخامس تحتاج إلى التسجيل</h3>
      <p className="mx-auto mt-3 max-w-[30rem] text-[15px] leading-loose text-white/80">الدورة {LESSON_COUNT} درس فيديو في {OUTLINE.length} وحدة، مع متابعة الأستاذ. ثمنها {price} درهم.</p>
      <button type="button" onClick={() => openSubscribe({ source: 'course_free_lessons', planId: 'basic' })} className={`${CTA_GOLD} mt-6 px-8 py-4 text-[16px]`}>
        <MessageCircle size={18} /> سجّل في الدورة
      </button>
    </div>
  )
}

export default function FreeLessons({ price }: { price: number }) {
  const [stage, setStage] = useState<Stage>({ lesson: 0, part: 'video' })
  const top = useRef<HTMLDivElement>(null)
  const go = (next: Stage) => {
    setStage(next)
    const box = top.current
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: 'smooth' })
  }
  const at = (lesson: number, part: 'video' | 'exercise') => stage.part === part && 'lesson' in stage && stage.lesson === lesson
  const after = (lesson: number) => go(lesson === FREE_LESSONS.length - 1 ? { part: 'join' } : { lesson: lesson + 1, part: 'video' })
  const row = (on: boolean) => `flex w-full items-center gap-3 px-3.5 py-3 text-right ${on ? 'bg-[#FFF5D6]' : 'bg-white hover:bg-[#FBF6EC]'}`
  const first = new Set(FREE_LESSONS.map(l => `${l.unit - 1}:0`))

  return (
    <section id="free-lessons" className="scroll-mt-20 bg-[#F5EFE3] px-4 sm:px-6 py-14 sm:py-20" dir="rtl">
      <div className="max-w-[1160px] mx-auto">
        <SectionTitle kicker="مجانًا" title="شاهد أربعة دروس من الدورة نفسها" sub="درس من كل وحدة من الوحدات الأربع الأولى. بعد كل فيديو تمرين تطبّق فيه ما سمعت." />
        <div ref={top} className="mt-10 grid lg:grid-cols-[1fr_360px] gap-5 items-start scroll-mt-24">
          <div className="min-w-0 border-2 border-[#0E1240] bg-white" data-testid="stage">
            {stage.part === 'join' ? <Join price={price} /> : stage.part === 'video' ? (
              <>
                <Video id={FREE_LESSONS[stage.lesson].youtubeId} title={FREE_LESSONS[stage.lesson].title} onEnd={() => go({ lesson: stage.lesson, part: 'exercise' })} />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4">
                  <p className="text-[15px] font-extrabold text-[#0E1240]">الدرس {stage.lesson + 1}: {FREE_LESSONS[stage.lesson].title}</p>
                  <button type="button" onClick={() => go({ lesson: stage.lesson, part: 'exercise' })} className={`${CTA_GOLD} px-5 py-2.5 text-[14px]`}>إلى التمرين <ArrowLeft size={16} /></button>
                </div>
              </>
            ) : <ExercisePanel key={stage.lesson} lesson={stage.lesson} last={stage.lesson === FREE_LESSONS.length - 1} onNext={() => after(stage.lesson)} />}
          </div>

          <nav aria-label="دروس الدورة" className="border border-[#D9D2C3] bg-white lg:max-h-[640px] lg:overflow-y-auto">
            <p className="bg-[#0E1240] px-4 py-3 text-[14px] font-extrabold text-white">الدروس المفتوحة</p>
            <ol className="divide-y divide-[#E6E1D7]">
              {FREE_LESSONS.map((l, i) => (
                <li key={l.youtubeId}>
                  <button type="button" onClick={() => go({ lesson: i, part: 'video' })} aria-current={at(i, 'video')} className={row(at(i, 'video'))}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#0E1240] text-[#F2B300]"><Play size={14} /></span>
                    <span className="min-w-0"><span className="block text-[14px] font-extrabold text-[#0E1240]">{l.title}</span><span className="book-en block text-[12.5px] text-[#5B6474]">Unit {l.unit} · {l.en}</span></span>
                  </button>
                  <button type="button" onClick={() => go({ lesson: i, part: 'exercise' })} aria-current={at(i, 'exercise')} className={`${row(at(i, 'exercise'))} border-t border-dashed border-[#E6E1D7] pr-8`}>
                    <PenLine size={16} className="shrink-0 text-[#A3262A]" />
                    <span className="text-[13.5px] font-bold text-[#454B6B]">تمرين ({l.exercises.length} أسئلة)</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="bg-[#0E1240] px-4 py-3 text-[14px] font-extrabold text-white">باقي الدورة</p>
            <div className="max-h-[360px] overflow-y-auto lg:max-h-none">
            {OUTLINE.map((u, i) => u.lessons.every((_, k) => first.has(`${i}:${k}`)) ? null : (
              <div key={u.unit}>
                <p className="bg-[#FBF6EC] px-4 py-2 text-[12.5px] font-extrabold text-[#A3262A]">{u.unit}</p>
                {u.lessons.map((title, k) => first.has(`${i}:${k}`) ? null : (
                  <button key={title} type="button" onClick={() => go({ part: 'join' })} className="flex w-full items-center gap-3 border-t border-[#E6E1D7] px-4 py-2.5 text-right hover:bg-[#FBF6EC]">
                    <Lock size={14} className="shrink-0 text-[#8F90A4]" />
                    <span className="text-[13px] font-semibold text-[#5B6474]">{title}</span>
                  </button>
                ))}
              </div>
            ))}
            </div>
          </nav>
        </div>
      </div>
    </section>
  )
}
