'use client'

/* The four games of a day, all built from its five sentences. Each calls onDone(score 0–100) when it ends, and the
   score is "how much was right without a second try". Hear & pick and Missing word read the sentence aloud. */

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import type { Sentence } from '@/data/shortcut/days'
import { speak } from './speech'
import { BRICO, Btn, C, Card } from './ui'

const shuffle = <T,>(xs: T[]) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

/** Shared frame: progress dots, the prompt, and a result card when done. */
function Round({ n, total, children }: { n: number; total: number; children: ReactNodeLike }) {
  return (
    <div>
      <div className="mb-4 flex justify-center gap-2">{Array.from({ length: total }, (_, i) => <span key={i} className="h-2 w-8 rounded-full" style={{ background: i < n ? C.saff : i === n ? '#fff' : 'rgba(255,255,255,.25)' }} />)}</div>
      {children}
    </div>
  )
}
type ReactNodeLike = React.ReactNode

const choiceCls = (state: 'idle' | 'right' | 'wrong') => `w-full rounded-sm border-2 px-4 py-4 text-[17px] font-extrabold transition ${state === 'right' ? 'border-[#1E8E5A] bg-[#E5F5EC]' : state === 'wrong' ? 'border-[#A3262A] bg-[#FDECEC]' : 'border-[#0E1240]/15 bg-white hover:border-[#F2B300]'}`

/** Hear the sentence, pick its Arabic meaning. */
export function HearPick({ sentences, onDone }: { sentences: Sentence[]; onDone: (s: number) => void }) {
  const order = useMemo(() => shuffle(sentences.map((_, i) => i)), [sentences])
  const [n, setN] = useState(0), [miss, setMiss] = useState(0), [pick, setPick] = useState<number | null>(null)
  const i = order[n]
  const opts = useMemo(() => (i === undefined ? [] : shuffle([i, ...shuffle(sentences.map((_, k) => k).filter(k => k !== i)).slice(0, 2)])), [i, sentences])
  if (n >= order.length) return <Done score={Math.round(((order.length - miss) / order.length) * 100)} onDone={onDone} />
  const choose = (k: number) => {
    if (pick !== null && pick === i) return
    setPick(k)
    if (k === i) setTimeout(() => { setPick(null); setN(n + 1) }, 700); else setMiss(m => m + 1)
  }
  return (
    <Round n={n} total={order.length}>
      <Card className="p-6 text-center">
        <p className="text-[15px] font-bold opacity-70">اسمع ثم اختر المعنى</p>
        <button type="button" onClick={() => speak(sentences[i].en)} className="mx-auto mt-4 flex h-24 w-24 items-center justify-center rounded-full" style={{ background: C.saff, boxShadow: '0 6px 0 #8A6400' }} aria-label="Play"><Volume2 size={44} color={C.navy} /></button>
        <button type="button" onClick={() => speak(sentences[i].en, 0.6)} className="mt-3 text-[13px] font-bold underline opacity-70">أبطأ</button>
        <div className="mt-5 space-y-3">{opts.map(k => <button key={k} type="button" onClick={() => choose(k)} className={choiceCls(pick === k ? (k === i ? 'right' : 'wrong') : 'idle')}>{sentences[k].ar}</button>)}</div>
      </Card>
    </Round>
  )
}

/** Tap the words in order. */
export function Order({ sentences, onDone }: { sentences: Sentence[]; onDone: (s: number) => void }) {
  const [n, setN] = useState(0), [miss, setMiss] = useState(0), [built, setBuilt] = useState<number[]>([]), [wrong, setWrong] = useState(false)
  const target = sentences[n]?.en.split(' ') ?? []
  const chips = useMemo(() => shuffle(target.map((w, k) => ({ w, k }))), [n]) // eslint-disable-line react-hooks/exhaustive-deps
  if (n >= sentences.length) return <Done score={Math.round(((sentences.length - miss) / sentences.length) * 100)} onDone={onDone} />
  const tap = (k: number) => {
    if (built.includes(k)) return
    const expect = target[built.length]
    if (target[k] === expect) {
      const next = [...built, k]
      setBuilt(next)
      if (next.length === target.length) { speak(sentences[n].en); setTimeout(() => { setBuilt([]); setN(n + 1) }, 1100) }
    } else { setMiss(m => m + 1); setWrong(true); setTimeout(() => setWrong(false), 350) }
  }
  return (
    <Round n={n} total={sentences.length}>
      <Card className="p-6">
        <p className="text-center text-[15px] font-bold opacity-70">رتّب الكلمات لتكوّن الجملة</p>
        <p className="mt-2 text-center text-[22px] font-extrabold">{sentences[n].ar}</p>
        <motion.div animate={wrong ? { x: [0, -10, 10, -6, 6, 0] } : {}} className="mt-5 flex min-h-[64px] flex-wrap justify-center gap-2 border-b-4 border-dashed pb-3" style={{ borderColor: C.saff, direction: 'ltr', ...BRICO }}>
          {built.map(k => <span key={k} className="rounded-sm px-3 py-2 text-[20px] font-extrabold" style={{ background: C.navy, color: C.saff }}>{target[k]}</span>)}
        </motion.div>
        <div className="mt-5 flex flex-wrap justify-center gap-3" style={{ direction: 'ltr', ...BRICO }}>
          {chips.map(({ w, k }) => <button key={k} type="button" onClick={() => tap(k)} disabled={built.includes(k)} className="rounded-sm border-2 border-[#0E1240]/20 bg-white px-4 py-3 text-[20px] font-extrabold transition hover:border-[#F2B300] disabled:opacity-20">{w}</button>)}
        </div>
      </Card>
    </Round>
  )
}

/** Match each English sentence with its Arabic. */
export function Pairs({ sentences, onDone }: { sentences: Sentence[]; onDone: (s: number) => void }) {
  const en = useMemo(() => shuffle(sentences.map((_, i) => i)), [sentences])
  const ar = useMemo(() => shuffle(sentences.map((_, i) => i)), [sentences])
  const [a, setA] = useState<number | null>(null), [got, setGot] = useState<number[]>([]), [miss, setMiss] = useState(0), [bad, setBad] = useState<number | null>(null)
  if (got.length === sentences.length) return <Done score={Math.max(0, 100 - miss * 15)} onDone={onDone} />
  const pickAr = (k: number) => {
    if (a === null || got.includes(k)) return
    if (a === k) { setGot([...got, k]); setA(null) } else { setMiss(m => m + 1); setBad(k); setTimeout(() => setBad(null), 400) }
  }
  return (
    <Card className="p-4">
      <p className="mb-3 text-center text-[15px] font-bold opacity-70">اضغط الجملة الإنجليزية ثم معناها</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3" style={{ direction: 'ltr' }}>{en.map(i => <button key={i} type="button" disabled={got.includes(i)} onClick={() => { setA(i); speak(sentences[i].en) }} className="w-full rounded-sm border-2 px-2 py-3 text-[15px] font-extrabold transition disabled:opacity-25" style={{ ...BRICO, borderColor: a === i ? C.saff : 'rgba(14,18,64,.15)', background: a === i ? '#FFF3C4' : '#fff' }}>{sentences[i].en}</button>)}</div>
        <div className="space-y-3">{ar.map(i => <motion.button key={i} type="button" disabled={got.includes(i)} onClick={() => pickAr(i)} animate={bad === i ? { x: [0, -8, 8, 0] } : {}} className="w-full rounded-sm border-2 border-[#0E1240]/15 bg-white px-2 py-3 text-[14px] font-extrabold transition disabled:opacity-25">{sentences[i].ar}</motion.button>)}</div>
      </div>
    </Card>
  )
}

/** One word is missing: pick it. */
export function Missing({ sentences, onDone }: { sentences: Sentence[]; onDone: (s: number) => void }) {
  const pool = useMemo(() => Array.from(new Set(sentences.flatMap(s => s.en.replace(/[.?!,…]/g, '').split(' ')).filter(w => w.length > 2))), [sentences])
  const [n, setN] = useState(0), [miss, setMiss] = useState(0), [pick, setPick] = useState<string | null>(null)
  const round = useMemo(() => {
    const s = sentences[n]; if (!s) return null
    const ws = s.en.split(' ')
    const cand = ws.map((w, k) => ({ w: w.replace(/[.?!,…]/g, ''), k })).filter(x => x.w.length > 2)
    const hole = cand[Math.floor(Math.random() * cand.length)] ?? { w: ws[0].replace(/[.?!,…]/g, ''), k: 0 }
    const wrongs = shuffle(pool.filter(p => p.toLowerCase() !== hole.w.toLowerCase())).slice(0, 2)
    return { ws, hole, opts: shuffle([hole.w, ...wrongs]) }
  }, [n, sentences, pool])
  if (!round) return <Done score={Math.round(((sentences.length - miss) / sentences.length) * 100)} onDone={onDone} />
  const choose = (w: string) => {
    if (pick === round.hole.w) return
    setPick(w)
    if (w === round.hole.w) { speak(sentences[n].en); setTimeout(() => { setPick(null); setN(n + 1) }, 1000) } else setMiss(m => m + 1)
  }
  return (
    <Round n={n} total={sentences.length}>
      <Card className="p-6 text-center">
        <p className="text-[15px] font-bold opacity-70">أيّ كلمة ناقصة؟</p>
        <p className="mt-2 text-[20px] font-extrabold">{sentences[n].ar}</p>
        <p className="mt-5 flex flex-wrap justify-center gap-x-2 text-[28px] font-extrabold" style={{ direction: 'ltr', ...BRICO }}>
          {round.ws.map((w, k) => k === round.hole.k
            ? <span key={k} className="min-w-[90px] border-b-4 px-2" style={{ borderColor: C.saff, color: pick === round.hole.w ? C.ok : C.red }}>{pick === round.hole.w ? w : '＿＿'}</span>
            : <span key={k}>{w}</span>)}
        </p>
        <div className="mt-6 grid gap-3">{round.opts.map(w => <button key={w} type="button" onClick={() => choose(w)} className={choiceCls(pick === w ? (w === round.hole.w ? 'right' : 'wrong') : 'idle')} style={BRICO}>{w}</button>)}</div>
      </Card>
    </Round>
  )
}

function Done({ score, onDone }: { score: number; onDone: (s: number) => void }) {
  const stars = score >= 85 ? 3 : score >= 60 ? 2 : 1
  return (
    <AnimatePresence>
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 11 }}>
        <Card className="p-8 text-center">
          <div className="text-[44px]">{'⭐'.repeat(stars)}</div>
          <p className="mt-2 text-[54px] font-extrabold leading-none" style={BRICO}>{score}%</p>
          <p className="mt-2 text-[16px] font-bold">{score >= 85 ? 'ممتاز!' : score >= 60 ? 'جيّد، تقدر أحسن' : 'أعدها لتتحسّن'}</p>
          <Btn onClick={() => onDone(score)} className="mt-5">متابعة</Btn>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
