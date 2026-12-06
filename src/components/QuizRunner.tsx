'use client'

/* The lesson's exercise, the step that follows its video. A full screen of
   its own, not a window on top of the page: one question at a time, the
   answer checked and explained on the spot. The questions missed come back
   until every one is right (the lesson still needs 100%), and from there the
   student goes straight on to the next lesson.

   Choices are shuffled here, so the order they are stored in gives nothing
   away. A question written "تعليمة: English" shows its instruction apart. */

import { useEffect, useState } from 'react'
import { X, Loader2, Check, ArrowLeft } from 'lucide-react'
import { fetchLessonQuiz, submitQuiz, type LessonQuiz } from '@/lib/lms'
import { useChoiceOrder } from '@/lib/use-choice-order'

interface Props {
  token: string; lessonId: string; title?: string; onClose: () => void; onPassed?: () => void
  /** The lesson after this one, offered once the exercise is done. */
  next?: { title: string; open: () => void }
}

const split = (q: string) => {
  const m = q.match(/^([؀-ۿ][^:]*):\s*([\s\S]+)$/)
  return m ? { instruction: m[1], text: m[2] } : { instruction: '', text: q }
}
const BUTTON = 'w-full py-3.5 font-extrabold text-[15px] flex items-center justify-center gap-2'

export default function QuizRunner({ token, lessonId, title, onClose, onPassed, next }: Props) {
  const [loading, setLoading] = useState(true)
  const [quiz, setQuiz] = useState<LessonQuiz | null>(null)
  /** The questions still to answer in this round, and where we are in it. */
  const [round, setRound] = useState<number[]>([])
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  const [stage, setStage] = useState<'asking' | 'again' | 'done'>('asking')

  useEffect(() => {
    let alive = true
    fetchLessonQuiz(token, lessonId).then(d => {
      if (!alive) return
      const qs = d?.quiz?.questions ?? []
      setQuiz(d?.quiz ?? null)
      setRound(qs.map((_, i) => i))
      setAnswers(new Array(qs.length).fill(-1))
      setLoading(false)
    })
    return () => { alive = false }
  }, [token, lessonId])

  const qs = quiz?.questions ?? []
  const orders = useChoiceOrder(quiz?.questions)
  const index = round[at]
  const question = qs[index]
  const missed = qs.map((_, i) => i).filter(i => answers[i] !== qs[i].answer)

  function choose(choice: number) {
    if (picked !== null) return
    setPicked(choice)
    setAnswers(a => a.map((v, i) => (i === index ? choice : v)))
  }

  async function forward() {
    setPicked(null)
    if (at + 1 < round.length) { setAt(at + 1); return }
    // End of the round: the result is recorded either way, passed only when all are right.
    const right = qs.length - missed.length
    setStage(missed.length ? 'again' : 'done')
    await submitQuiz(token, lessonId, right, qs.length, answers)
    if (!missed.length) onPassed?.()
  }

  function retry() { setRound(missed); setAt(0); setStage('asking') }

  const parts = question ? split(question.q) : null
  const progress = stage === 'done' ? 1 : round.length ? (at + (picked !== null ? 1 : 0)) / round.length : 0

  return (
    <div role="dialog" aria-modal="true" aria-label="تمرين الدرس" dir="rtl" className="fixed inset-0 z-[100] flex flex-col bg-[#F5EEE3] vp-fade">
      <div className="bg-[#0F1240] text-white">
        <div className="max-w-xl mx-auto flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-extrabold">تمرين الدرس</div>
            {title && <div className="text-[12px] text-white/60 truncate">{title}</div>}
          </div>
          {stage === 'asking' && round.length > 0 && <span dir="ltr" className="text-[13px] font-bold text-white/70">{at + 1} / {round.length}</span>}
          <button onClick={onClose} aria-label="إغلاق" className="w-9 h-9 flex items-center justify-center hover:bg-white/10"><X size={20} /></button>
        </div>
        <div className="h-1 bg-white/10"><div className="h-full bg-[#F2B705] transition-all duration-300" style={{ width: `${progress * 100}%` }} /></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-xl mx-auto px-4 py-6">
          {loading ? (
            <div className="py-16 flex justify-center"><Loader2 className="animate-spin text-[#0F1240]/40" size={28} /></div>
          ) : !qs.length ? (
            <div className="bg-white border border-[#E2DACB] p-6 text-center text-[14px] text-[#4F5373]">لا يوجد تمرين لهذا الدرس بعد.</div>
          ) : stage === 'done' ? (
            <div className="bg-white border border-[#E2DACB] border-b-4 border-b-[#0E6B4E] p-6 text-center">
              <div className="mx-auto w-14 h-14 bg-[#0E6B4E] text-white flex items-center justify-center"><Check size={30} /></div>
              <div className="mt-3 text-[22px] font-extrabold text-[#0F1240]">أحسنت، أنهيت الدرس</div>
              <p className="mt-1 text-[13.5px] text-[#4F5373]">كل إجاباتك صحيحة.</p>
              {next && (
                <button onClick={next.open} className={`${BUTTON} mt-5 bg-[#F2B705] text-[#0F1240]`}>
                  <span className="truncate">الدرس التالي: {next.title}</span> <ArrowLeft size={16} className="shrink-0" />
                </button>
              )}
              <button onClick={onClose} className={`${BUTTON} mt-2 border-2 border-[#E2DACB] text-[#0F1240]`}>العودة إلى دروسي</button>
            </div>
          ) : stage === 'again' ? (
            <div className="bg-white border border-[#E2DACB] border-b-4 border-b-[#A3262A] p-6 text-center">
              <div dir="ltr" className="text-[40px] font-extrabold text-[#0F1240] leading-none">{qs.length - missed.length} / {qs.length}</div>
              <p className="mt-2 text-[14px] font-bold text-[#4F5373]">
                {missed.length === 1 ? 'بقي سؤال واحد. أجب عنه من جديد لتنهي الدرس.' : `بقيت ${missed.length} أسئلة. أجب عنها من جديد لتنهي الدرس.`}
              </p>
              <button onClick={retry} className={`${BUTTON} mt-5 bg-[#F2B705] text-[#0F1240]`}>أعد ما أخطأت فيه</button>
              <button onClick={onClose} className={`${BUTTON} mt-2 border-2 border-[#E2DACB] text-[#0F1240]`}>لاحقا</button>
            </div>
          ) : question && parts && (
            <>
              <div className="bg-white border border-[#E2DACB] p-5">
                {parts.instruction && <div className="text-[13px] font-bold text-[#A3262A] mb-2">{parts.instruction}</div>}
                <div dir="auto" className="text-[21px] font-extrabold text-[#0F1240] leading-relaxed text-center">{parts.text}</div>
              </div>
              <div className="mt-4 space-y-2">
                {(orders[index] ?? []).map(c => {
                  const right = c === question.answer
                  const tone = picked === null ? 'bg-white border-[#E2DACB] text-[#0F1240] hover:border-[#0F1240]'
                    : right ? 'bg-[#0E6B4E] border-[#0E6B4E] text-white'
                    : picked === c ? 'bg-[#A3262A] border-[#A3262A] text-white' : 'bg-white border-[#E2DACB] text-[#0F1240] opacity-50'
                  return (
                    <button key={`${index}-${c}`} dir="auto" disabled={picked !== null} onClick={() => choose(c)}
                      className={`w-full border-2 px-4 py-3.5 text-[16px] font-bold text-center ${tone}`}>
                      {question.choices[c]}
                    </button>
                  )
                })}
              </div>
              {picked !== null && (
                <div className="mt-4">
                  <div role="status" className={`border-r-4 bg-white px-4 py-3 text-[13.5px] leading-relaxed ${picked === question.answer ? 'border-[#0E6B4E]' : 'border-[#A3262A]'}`}>
                    <b className={picked === question.answer ? 'text-[#0E6B4E]' : 'text-[#A3262A]'}>{picked === question.answer ? 'صحيح.' : 'ليست هذه.'}</b>{' '}
                    {question.explain}
                  </div>
                  <button onClick={forward} className={`${BUTTON} mt-3 bg-[#0F1240] text-white`}>{at + 1 < round.length ? 'السؤال التالي' : 'النتيجة'} <ArrowLeft size={16} /></button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
