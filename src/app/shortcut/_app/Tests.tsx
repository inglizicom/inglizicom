'use client'

/* The three automatic checks that guard the camera: the word test (right after the word cards), the expression
   tests (three short games, run one after the other), and the conversation fill-in (the same conversation with
   words missing). Each reports a 0–100 score; the pass marks are in store.ts (PASS). Failing is never a dead end:
   the missed ones come back and the student can retry at once. */

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import type { Line, Word } from '@/data/shortcut/content'
import type { Sentence } from '@/data/shortcut/days'
import { HearPick, Missing, Order } from './Games'
import { speak } from './speech'
import { sfx } from './sfx'
import { BRICO, Btn, C, Card } from './ui'

const shuffle = <T,>(xs: T[]) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

/** One word per round, three kinds of question in turn: picture→English, Arabic→English, hear→Arabic. */
export function VocabTest({ words, pass, onDone }: { words: Word[]; pass: number; onDone: (score: number) => void }) {
  const qs = useMemo(() => shuffle(words).map((w, k) => ({ w, kind: (['pic', 'ar', 'hear'] as const)[k % 3] })), [words])
  const [n, setN] = useState(0), [miss, setMiss] = useState(0), [pick, setPick] = useState<string | null>(null), [round, setRound] = useState(0)
  const q = qs[n]
  const opts = useMemo(() => {
    if (!q) return []
    const others = shuffle(words.filter(x => x.en !== q.w.en)).slice(0, 3)
    return shuffle([q.w, ...others]).map(x => ({ id: x.en, text: q.kind === 'hear' ? x.ar : x.en, w: x }))
  }, [q, words, round]) // eslint-disable-line react-hooks/exhaustive-deps
  const score = Math.round(((words.length - miss) / words.length) * 100)
  if (!q) {
    const ok = score >= pass
    return (
      <Card className="p-7 text-center" shadow={ok ? C.ok : C.red}>
        <p className="text-[46px]">{ok ? '🏆' : '💪'}</p>
        <p className="mt-1 text-[56px] font-extrabold leading-none" style={BRICO}>{score}%</p>
        <p className="mt-2 text-[17px] font-extrabold">{ok ? 'أتقنت كلمات اليوم!' : `تحتاج ${pass}% لتنتقل. حاول مرة أخرى`}</p>
        <div className="mt-5 flex justify-center gap-3">
          {!ok && <Btn tone="ghost" onClick={() => { setN(0); setMiss(0); setRound(r => r + 1) }} className="!text-[#0E1240] !shadow-[inset_0_0_0_2px_#0E1240]">أعد الاختبار</Btn>}
          {ok && <Btn onClick={() => onDone(score)}>متابعة ←</Btn>}
        </div>
        {!ok && <button type="button" onClick={() => onDone(score)} className="mt-3 text-[12px] font-bold underline opacity-60">احفظ نتيجتي</button>}
      </Card>
    )
  }
  const choose = (id: string) => {
    if (pick === q.w.en) return
    setPick(id)
    if (id === q.w.en) { sfx.ok(); speak(q.w.en, 0.85); setTimeout(() => { setPick(null); setN(n + 1) }, 800) } else { sfx.bad(); setMiss(m => m + 1) }
  }
  return (
    <div>
      <div className="mb-4 flex justify-center gap-1.5">{qs.map((_, k) => <span key={k} className="h-2 flex-1 rounded-full" style={{ background: k < n ? C.saff : k === n ? '#fff' : 'rgba(255,255,255,.25)' }} />)}</div>
      <Card className="p-6 text-center">
        <p className="text-[14px] font-extrabold opacity-60">{q.kind === 'hear' ? 'اسمع واختر المعنى' : q.kind === 'ar' ? 'ما الكلمة بالإنجليزية؟' : 'ما هذه؟'}</p>
        <div className="my-4 flex min-h-[170px] items-center justify-center">
          {q.kind === 'pic' && (q.w.img ? <img src={q.w.img} alt="" className="h-[170px] w-[170px] object-contain" /> : <span className="text-[110px] leading-none">{q.w.pic}</span>)}
          {q.kind === 'ar' && <p className="text-[48px] font-extrabold leading-tight" style={{ color: C.red }}>{q.w.ar}</p>}
          {q.kind === 'hear' && <button type="button" onClick={() => speak(q.w.en, 0.8)} className="flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.saff, boxShadow: '0 6px 0 #8A6400' }} aria-label="Play"><Volume2 size={44} color={C.navy} /></button>}
        </div>
        <div className="grid grid-cols-2 gap-3" dir={q.kind === 'hear' ? 'rtl' : 'ltr'}>
          {opts.map(o => {
            const st = pick === o.id ? (o.id === q.w.en ? 'right' : 'wrong') : 'idle'
            return <motion.button key={o.id} type="button" onClick={() => choose(o.id)} animate={st === 'wrong' ? { x: [0, -8, 8, -4, 0] } : {}} className="rounded-sm border-2 px-3 py-4 text-[20px] font-extrabold" style={{ ...BRICO, borderColor: st === 'right' ? C.ok : st === 'wrong' ? C.red : 'rgba(14,18,64,.15)', background: st === 'right' ? '#E5F5EC' : st === 'wrong' ? '#FDECEC' : '#fff' }}>{o.text}</motion.button>
          })}
        </div>
      </Card>
    </div>
  )
}

/** Expression tests: hear & pick, then word order, then the missing word, in a row. */
export function ExprTests({ sentences, scores, onScore, onPass }: { sentences: Sentence[]; scores: { hear?: number; order?: number; missing?: number }; onScore: (g: 'hear' | 'order' | 'missing', s: number) => void; onPass: () => void }) {
  const [i, setI] = useState(0)
  const [seq, setSeq] = useState(0)
  const games = ['hear', 'order', 'missing'] as const
  const names = ['اسمع واختر', 'رتّب الجملة', 'الكلمة الناقصة']
  const done = (s: number) => { onScore(games[i], s); if (i < 2) setI(i + 1); else setI(3) }
  const hearOk = (scores.hear ?? 0) >= 80, restOk = scores.order !== undefined && scores.missing !== undefined && ((scores.order ?? 0) + (scores.missing ?? 0)) / 2 >= 60
  const pass = hearOk && restOk
  if (i >= 3) {
    return (
      <Card className="p-6 text-center" shadow={pass ? C.ok : C.red}>
        <p className="text-[44px]">{pass ? '🏆' : '💪'}</p>
        <p className="text-[19px] font-extrabold">{pass ? 'فهمت عبارات اليوم!' : 'قريب! تحتاج رفع بعض النتائج'}</p>
        <div className="mt-4 space-y-2 text-right">
          {games.map((g, k) => <div key={g} className="flex items-center justify-between rounded-sm px-4 py-2 text-[15px] font-extrabold" style={{ background: '#fff' }}><span>{names[k]}</span><span style={{ ...BRICO, color: (scores[g] ?? 0) >= (g === 'hear' ? 80 : 60) ? C.ok : C.red }}>{scores[g] ?? 0}%</span></div>)}
        </div>
        <p className="mt-3 text-[12px] font-bold opacity-60">المطلوب: اسمع واختر 80% فأكثر، ومعدّل اللعبتين الأخريين 60% فأكثر</p>
        <div className="mt-4 flex justify-center gap-3">
          {!pass && <Btn onClick={() => { setSeq(q => q + 1); setI(0) }}>أعد الاختبارات</Btn>}
          {pass && <Btn onClick={() => { sfx.win(); onPass() }}>متابعة ←</Btn>}
        </div>
      </Card>
    )
  }
  return (
    <div>
      <p className="mb-3 text-center text-[14px] font-extrabold text-white/90">اختبار {i + 1} من 3 · {names[i]}</p>
      <div key={`${seq}-${i}`}>
        {i === 0 ? <HearPick sentences={sentences} onDone={done} /> : i === 1 ? <Order sentences={sentences} onDone={done} /> : <Missing sentences={sentences} onDone={done} />}
      </div>
    </div>
  )
}

/** The blanks of a conversation: the longest word of each line (and a second one in long lines). */
export function blanksOf(lines: Line[]) {
  return lines.map(l => {
    const ws = l.en.split(' ')
    const cand = ws.map((w, k) => ({ k, w: w.replace(/[.?!,…]/g, '') })).filter(x => x.w.length >= 4 && x.k > 0)
    const sorted = [...cand].sort((a, b) => b.w.length - a.w.length)
    const take = ws.length >= 7 ? sorted.slice(0, 2) : sorted.slice(0, 1)
    return take.map(x => x.k)
  })
}

/** The same conversation with words missing. One blank is active at a time (highlighted, scrolled into view) and its
    three choices sit in a bar fixed above the bottom button, so the student never scrolls between the blank and the
    words: tap the right one and the next blank takes over. */
export function Cloze({ lines, pass, onDone }: { lines: Line[]; pass: number; onDone: (score: number) => void }) {
  const blanks = useMemo(() => blanksOf(lines), [lines])
  const ids = useMemo(() => lines.flatMap((_, li) => blanks[li].map(k => `${li}-${k}`)), [lines, blanks])
  const wordOf = (id: string) => { const [li, k] = id.split('-').map(Number); return lines[li].en.split(' ')[k].replace(/[.?!,…]/g, '') }
  const [filled, setFilled] = useState<Record<string, boolean>>({})
  const [pickedId, setPickedId] = useState<string | null>(null)
  const [miss, setMiss] = useState(0), [bad, setBad] = useState<string | null>(null), [finished, setFinished] = useState(false)
  const firstOpen = ids.find(i => !filled[i]) ?? null
  const active = pickedId && !filled[pickedId] ? pickedId : firstOpen
  const total = ids.length
  const score = Math.max(0, 100 - miss * 12)
  const choices = useMemo(() => {
    if (!active) return []
    const right = wordOf(active)
    const pool = Array.from(new Set(ids.map(wordOf))).filter(w => w.toLowerCase() !== right.toLowerCase())
    return shuffle([right, ...shuffle(pool).slice(0, 2)])
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (active) document.getElementById(`bl-${active}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [active])

  const choose = (w: string) => {
    if (!active) return
    if (w.toLowerCase() === wordOf(active).toLowerCase()) {
      sfx.ok(); speak(lines[+active.split('-')[0]].en, 0.9)
      const next = { ...filled, [active]: true }; setFilled(next); setPickedId(null)
      if (Object.keys(next).length >= total) setTimeout(() => setFinished(true), 900)
    } else { sfx.bad(); setMiss(m => m + 1); setBad(w); setTimeout(() => setBad(null), 400) }
  }
  if (finished) {
    const ok = score >= pass
    return (
      <Card className="p-7 text-center" shadow={ok ? C.ok : C.red}>
        <p className="text-[46px]">{ok ? '🏆' : '💪'}</p>
        <p className="mt-1 text-[56px] font-extrabold leading-none" style={BRICO}>{score}%</p>
        <p className="mt-2 text-[17px] font-extrabold">{ok ? 'تعرف الحوار جيدًا. أنت جاهز للتصوير!' : `تحتاج ${pass}% لتنتقل. أعد المحاولة`}</p>
        <div className="mt-5 flex justify-center gap-3">
          {!ok && <Btn onClick={() => { setFilled({}); setPickedId(null); setMiss(0); setFinished(false) }}>أعد</Btn>}
          {ok && <Btn onClick={() => { sfx.win(); onDone(score) }}>افتح التصوير 🎬</Btn>}
        </div>
      </Card>
    )
  }
  return (
    <div className="pb-40">
      <p className="mb-3 text-center text-[13px] font-bold text-white/85">{Object.keys(filled).length}/{total} · اضغط أي فراغ لتنتقل إليه</p>
      <div className="space-y-3 rounded-sm p-4" style={{ background: C.paper, color: C.navy, boxShadow: `8px 8px 0 ${C.saff}` }}>
        {lines.map((l, li) => (
          <div key={li} className={`flex items-end gap-3 ${l.who === 'A' ? '' : 'flex-row-reverse'}`}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[18px] font-extrabold" style={{ background: l.who === 'A' ? C.navy : C.red, color: '#fff', ...BRICO }}>{l.who}</span>
            <div className="max-w-[84%] rounded-3xl px-4 py-3" style={{ background: l.who === 'A' ? '#fff' : '#F6DEDE', border: '2px solid rgba(14,18,64,.12)' }}>
              <p className="flex flex-wrap gap-x-1.5 gap-y-1 text-[20px] font-extrabold leading-snug" dir="ltr" style={BRICO}>
                {l.en.split(' ').map((w, k) => {
                  if (!blanks[li].includes(k)) return <span key={k}>{w}</span>
                  const id = `${li}-${k}`, word = w.replace(/[.?!,…]/g, ''), tail = w.slice(word.length), isA = id === active
                  return (
                    <motion.button key={k} id={`bl-${id}`} type="button" onClick={() => !filled[id] && setPickedId(id)} animate={isA ? { scale: [1, 1.06, 1] } : {}} transition={{ repeat: isA ? Infinity : 0, duration: 1.3 }} className="rounded-md px-2 py-0.5" style={{ minWidth: 70, background: filled[id] ? '#CFEFD9' : isA ? '#FFF1BF' : '#EFE6D2', border: `2px ${filled[id] ? 'solid' : 'dashed'} ${filled[id] ? C.ok : isA ? C.saff : 'rgba(14,18,64,.3)'}`, boxShadow: isA ? `0 0 0 4px ${C.saff}66` : 'none', color: filled[id] ? C.ok : 'transparent' }}>
                      {filled[id] ? word : '＿＿'}{filled[id] ? tail : ''}
                    </motion.button>
                  )
                })}
              </p>
              <p className="mt-0.5 text-[13px] font-bold opacity-60">{l.ar}</p>
            </div>
          </div>
        ))}
      </div>

      {/* the choices, fixed above the bottom button */}
      <div className="fixed inset-x-0 z-30 px-3" style={{ bottom: 84 }}>
        <div className="mx-auto max-w-xl rounded-sm p-3" style={{ background: C.navy2, boxShadow: '0 -6px 24px rgba(0,0,0,.45)', border: `2px solid ${C.saff}` }}>
          <p className="mb-2 text-center text-[12px] font-extrabold" style={{ color: C.saff }}>ما الكلمة الناقصة؟</p>
          <div className="grid grid-cols-3 gap-2" dir="ltr">
            {choices.map(w => (
              <motion.button key={w} type="button" onClick={() => choose(w)} animate={bad === w ? { x: [0, -8, 8, -4, 0] } : {}} className="rounded-sm py-3.5 text-[20px] font-extrabold" style={{ ...BRICO, background: bad === w ? '#FDECEC' : '#fff', color: C.navy, boxShadow: '0 4px 0 rgba(0,0,0,.3)' }}>{w}</motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
