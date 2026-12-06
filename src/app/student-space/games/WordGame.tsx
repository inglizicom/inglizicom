'use client'

/* The word games of the games section, full screen:
   cards:   meet a word, hear it, reveal its meaning, say if you know it;
   quiz:    choose the meaning;
   pairs:   match six words with their meanings;
   letters: the drawing and the meaning are shown, fill in the missing letters;
   build:   put a sentence's words in order (its Arabic shown above).
   Every word answer is reported with onMark, which feeds the student's word box;
   sentences are not words, so build keeps its score to itself. */

import { useMemo, useState } from 'react'
import { X, Volume2, Check, RotateCcw } from 'lucide-react'
import { wordPicture, type GameWord } from '@/data/game-words'
import { BTN_LINE, BTN_NAVY, BTN_SAFFRON } from '../_style'

export type GameMode = 'cards' | 'quiz' | 'pairs' | 'letters' | 'build'
export const GAME_AR: Record<GameMode, string> = { cards: 'بطاقات الكلمات', quiz: 'اختر المعنى', pairs: 'طابق الأزواج', letters: 'الحرف الناقص', build: 'رتّب الجملة' }

const shuffle = <T,>(a: T[]) => a.map(v => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v)
function speak(text: string) {
  try { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.85; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u) } catch {}
}

interface Props {
  mode: GameMode
  title: string
  /** The words to play. */
  words: GameWord[]
  /** Where wrong choices come from. */
  pool: GameWord[]
  onMark: (word: string, right: boolean) => void
  onClose: () => void
}

export default function WordGame(props: Props) {
  const [round, setRound] = useState(0)
  return <Round key={round} {...props} onAgain={() => setRound(r => r + 1)} />
}

function Round({ mode, title, words, pool, onMark, onClose, onAgain }: Props & { onAgain: () => void }) {
  // dealt once per round: marking a word must not reshuffle the game in progress
  const [deck] = useState(() => shuffle(words).slice(0, mode === 'pairs' ? 6 : mode === 'build' ? 8 : 12))
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const done = i >= deck.length

  function answer(right: boolean) {
    if (mode !== 'build') onMark(deck[i].en, right)
    if (right) setScore(s => s + 1)
    setI(n => n + 1)
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={GAME_AR[mode]} dir="rtl" className="fixed inset-0 !m-0 z-[100] flex flex-col bg-[#F5EEE3]">
      <div className="bg-[#0F1240] text-white">
        <div className="max-w-md mx-auto flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-extrabold">{GAME_AR[mode]}</div>
            <div className="text-[12px] text-white/60 truncate">{title}</div>
          </div>
          {!done && mode !== 'pairs' && <span dir="ltr" className="text-[13px] font-bold text-white/70">{i + 1} / {deck.length}</span>}
          <button onClick={onClose} aria-label="إغلاق" className="w-9 h-9 flex items-center justify-center hover:bg-white/10"><X size={20} /></button>
        </div>
        <div className="h-1 bg-white/10"><div className="h-full bg-[#F2B705] transition-all" style={{ width: `${deck.length ? (Math.min(i, deck.length) / deck.length) * 100 : 0}%` }} /></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-md mx-auto px-4 py-6">
          {done ? (
            <div className="bg-white border border-[#E2DACB] p-6 text-center">
              <div dir="ltr" className="text-[44px] font-extrabold text-[#0F1240] leading-none">{score} / {deck.length}</div>
              <p className="mt-2 text-[14px] font-bold text-[#4F5373]">
                {score === deck.length ? 'ممتاز، كلها صحيحة.' : 'الكلمات التي لم تعرفها محفوظة في المراجعة.'}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button onClick={onAgain} className={BTN_LINE}><RotateCcw size={15} /> جولة أخرى</button>
                <button onClick={onClose} className={BTN_NAVY}>إنهاء</button>
              </div>
            </div>
          ) : mode === 'cards' ? (
            <Card key={deck[i].en} word={deck[i]} onAnswer={answer} />
          ) : mode === 'quiz' ? (
            <Quiz key={deck[i].en} word={deck[i]} pool={pool} onAnswer={answer} />
          ) : mode === 'letters' ? (
            <Letters key={deck[i].en} word={deck[i]} onAnswer={answer} />
          ) : mode === 'build' ? (
            <Build key={deck[i].en} sentence={deck[i]} onAnswer={answer} />
          ) : (
            <Pairs deck={deck} onMark={onMark} onDone={right => { setScore(right); setI(deck.length) }} />
          )}
        </div>
      </div>
    </div>
  )
}

function Say({ text }: { text: string }) {
  return (
    <button onClick={() => speak(text)} aria-label="استمع" className="mt-3 inline-flex items-center gap-1.5 border border-[#E2DACB] px-3 py-1.5 text-[12px] font-bold text-[#0F1240] hover:border-[#0F1240]">
      <Volume2 size={15} /> استمع
    </button>
  )
}

/** A word's drawing. Course words without one simply show no picture. */
function Picture({ word, className = '' }: { word: GameWord; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={word.pic ?? wordPicture(word.en)} alt="" width={360} height={320} onError={e => { e.currentTarget.style.display = 'none' }} className={`object-contain ${className}`} />
}

function Card({ word, onAnswer }: { word: GameWord; onAnswer: (right: boolean) => void }) {
  const [shown, setShown] = useState(false)
  return (
    <>
      <div className="bg-white border border-[#E2DACB] border-b-4 border-b-[#A3262A] min-h-[240px] flex flex-col items-center justify-center p-6 text-center">
        <Picture word={word} className="w-full max-w-[260px] h-auto mb-3" />
        <div dir="ltr" className="text-[38px] font-extrabold text-[#0F1240] break-words">{word.en}</div>
        <Say text={word.en} />
        {shown && <div className="mt-5 text-[28px] font-extrabold text-[#A3262A]">{word.ar}</div>}
      </div>
      {!shown ? (
        <button onClick={() => setShown(true)} className={`${BTN_SAFFRON} w-full mt-4`}>أظهر المعنى</button>
      ) : (
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button onClick={() => onAnswer(false)} className={BTN_LINE}>أراجعها لاحقا</button>
          <button onClick={() => onAnswer(true)} className={BTN_NAVY}><Check size={16} /> أعرفها</button>
        </div>
      )}
    </>
  )
}

function Quiz({ word, pool, onAnswer }: { word: GameWord; pool: GameWord[]; onAnswer: (right: boolean) => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [options] = useState(() => shuffle([word, ...shuffle(pool.filter(w => w.en !== word.en && w.ar !== word.ar)).slice(0, 3)]))
  return (
    <>
      <div className="bg-white border border-[#E2DACB] p-6 text-center">
        <div className="text-[12px] font-bold text-[#4F5373] mb-1">ما معنى هذه الكلمة؟</div>
        <div dir="ltr" className="text-[34px] font-extrabold text-[#0F1240] break-words">{word.en}</div>
        <Say text={word.en} />
        {/* the drawing would give the meaning away, so it comes with the answer */}
        {picked && <Picture word={word} className="mx-auto mt-3 w-full max-w-[200px] h-auto" />}
      </div>
      <div className="mt-4 space-y-2">
        {options.map(o => {
          const right = o.en === word.en
          const tone = !picked ? 'bg-white border-[#E2DACB] hover:border-[#0F1240]'
            : right ? 'bg-[#0E6B4E] border-[#0E6B4E] text-white'
            : picked === o.en ? 'bg-[#A3262A] border-[#A3262A] text-white' : 'bg-white border-[#E2DACB] opacity-50'
          return (
            <button key={o.en} disabled={!!picked} onClick={() => setPicked(o.en)} className={`w-full border-2 px-4 py-3.5 text-[18px] font-bold ${tone}`}>{o.ar}</button>
          )
        })}
      </div>
      {picked && <button onClick={() => onAnswer(picked === word.en)} className={`${BTN_SAFFRON} w-full mt-4`}>التالي</button>}
    </>
  )
}

/** Missing letters: one or two letters of the word are blank; tap the right ones from a short bank. */
function Letters({ word, onAnswer }: { word: GameWord; onAnswer: (right: boolean) => void }) {
  const text = word.en.toLowerCase()
  const [blanks] = useState(() => {
    const at = [...text].map((c, i) => (i > 0 && /[a-z]/.test(c) ? i : -1)).filter(i => i > 0)
    return shuffle(at).slice(0, text.replace(/[^a-z]/g, '').length > 5 ? 2 : 1).sort((a, b) => a - b)
  })
  const [bank] = useState(() => {
    const need = blanks.map(i => text[i])
    const extra = shuffle([...'abcdefghijklmnopqrstuvwxyz'].filter(c => !need.includes(c))).slice(0, 6 - need.length)
    return shuffle([...need, ...extra])
  })
  const [filled, setFilled] = useState(0)     // how many blanks are filled, left to right
  const [slip, setSlip] = useState(false)     // a wrong tap was made on this word
  const [wrong, setWrong] = useState<string | null>(null)
  const done = filled >= blanks.length
  function tap(c: string) {
    if (done) return
    if (c === text[blanks[filled]]) { setFilled(f => f + 1); setWrong(null) } else { setSlip(true); setWrong(c) }
  }
  return (
    <>
      <div className="bg-white border border-[#E2DACB] border-b-4 border-b-[#A3262A] p-6 text-center">
        <Picture word={word} className="mx-auto w-full max-w-[220px] h-auto mb-3" />
        <div className="text-[22px] font-extrabold text-[#A3262A]">{word.ar}</div>
        <div dir="ltr" className="mt-3 flex justify-center gap-1.5 flex-wrap">
          {[...text].map((c, i) => {
            const b = blanks.indexOf(i)
            const open = b >= filled
            return c === ' ' ? <span key={i} className="w-3" /> : (
              <span key={i} className={`w-9 h-11 flex items-center justify-center border-b-4 text-[26px] font-extrabold ${b >= 0 && open ? 'border-[#F2B705] bg-[#F5EFE3] text-transparent' : 'border-[#0F1240] text-[#0F1240]'}`}>{b >= 0 && open ? '_' : c}</span>
            )
          })}
        </div>
        {done && <Say text={word.en} />}
      </div>
      {!done ? (
        <div dir="ltr" className="mt-4 grid grid-cols-6 gap-2">
          {bank.map(c => (
            <button key={c} onClick={() => tap(c)} className={`h-12 border-2 text-[22px] font-extrabold ${wrong === c ? 'border-[#A3262A] text-[#A3262A] bg-white' : 'border-[#E2DACB] bg-white text-[#0F1240] hover:border-[#0F1240]'}`}>{c}</button>
          ))}
        </div>
      ) : (
        <button onClick={() => onAnswer(!slip)} className={`${BTN_SAFFRON} w-full mt-4`}>التالي</button>
      )}
    </>
  )
}

/** Sentence building: the Arabic is the prompt; tap the English words in order. */
function Build({ sentence, onAnswer }: { sentence: GameWord; onAnswer: (right: boolean) => void }) {
  const target = sentence.en.trim().split(/\s+/)
  const [bank] = useState(() => { let s = shuffle(target.map((w, i) => ({ w, i }))); for (let t = 0; t < 4 && s.every((x, k) => x.i === k); t++) s = shuffle(s); return s })
  const [taken, setTaken] = useState<number[]>([])      // bank positions, in the order tapped
  const [checked, setChecked] = useState<boolean | null>(null)
  const built = taken.map(k => bank[k].w)
  const full = taken.length === bank.length
  const right = built.join(' ') === target.join(' ')
  return (
    <>
      <div className="bg-white border border-[#E2DACB] border-b-4 border-b-[#A3262A] p-6 text-center">
        <div className="text-[12px] font-bold text-[#4F5373] mb-1">رتّب الكلمات لتكوّن هذه الجملة</div>
        <div className="text-[22px] font-extrabold text-[#0F1240]">{sentence.ar}</div>
        <div dir="ltr" className={`mt-4 min-h-[76px] border-2 border-dashed p-2 flex flex-wrap gap-1.5 justify-center content-start ${checked === null ? 'border-[#E2DACB]' : checked ? 'border-[#0E6B4E] bg-[#0E6B4E]/5' : 'border-[#A3262A] bg-[#A3262A]/5'}`}>
          {taken.map((k, n) => (
            <button key={k} disabled={checked !== null} onClick={() => setTaken(t => t.filter((_, j) => j !== n))} className="px-3 py-2 bg-[#0F1240] text-white text-[17px] font-bold">{bank[k].w}</button>
          ))}
        </div>
        {checked !== null && !checked && <div dir="ltr" className="mt-3 text-[15px] font-bold text-[#0E6B4E]">{sentence.en}</div>}
        {checked !== null && <Say text={sentence.en} />}
      </div>
      <div dir="ltr" className="mt-4 flex flex-wrap gap-2 justify-center">
        {bank.map((x, k) => (
          <button key={k} disabled={taken.includes(k) || checked !== null} onClick={() => setTaken(t => [...t, k])} className={`px-3 py-2 border-2 border-[#E2DACB] bg-white text-[17px] font-bold text-[#0F1240] ${taken.includes(k) ? 'opacity-25' : 'hover:border-[#0F1240]'}`}>{x.w}</button>
        ))}
      </div>
      {checked === null
        ? <button disabled={!full} onClick={() => setChecked(right)} className={`${BTN_SAFFRON} w-full mt-4 disabled:opacity-40`}>تحقق</button>
        : <button onClick={() => onAnswer(checked)} className={`${BTN_SAFFRON} w-full mt-4`}>التالي</button>}
    </>
  )
}

function Pairs({ deck, onMark, onDone }: { deck: GameWord[]; onMark: (w: string, right: boolean) => void; onDone: (right: number) => void }) {
  const [english] = useState(() => shuffle(deck))
  const [arabic] = useState(() => shuffle(deck))
  const [first, setFirst] = useState<{ side: 'en' | 'ar'; word: string } | null>(null)
  const [found, setFound] = useState<Set<string>>(new Set())
  const [missed, setMissed] = useState<Set<string>>(new Set())
  const [wrong, setWrong] = useState<string[]>([])

  function tap(side: 'en' | 'ar', word: string) {
    if (!first || first.side === side) { setFirst({ side, word }); setWrong([]); return }
    if (first.word === word) {
      const next = new Set(found).add(word)
      setFound(next); setFirst(null)
      if (!missed.has(word)) onMark(word, true)
      if (next.size === deck.length) onDone(deck.filter(w => !missed.has(w.en)).length)
      return
    }
    const en = side === 'en' ? word : first.word
    const ar = side === 'ar' ? word : first.word
    setMissed(m => new Set(m).add(en).add(ar))
    onMark(en, false)
    setWrong([`en:${en}`, `ar:${ar}`]); setFirst(null)
  }

  const tile = (side: 'en' | 'ar', w: GameWord) => {
    const done = found.has(w.en)
    const on = first?.side === side && first.word === w.en
    return (
      <button key={w.en} disabled={done} onClick={() => tap(side, w.en)} aria-pressed={on} dir={side === 'en' ? 'ltr' : 'rtl'}
        className={`w-full min-h-[58px] border-2 px-2 text-[15px] font-bold break-words ${done ? 'bg-[#0E6B4E] border-[#0E6B4E] text-white opacity-60'
          : wrong.includes(`${side}:${w.en}`) ? 'bg-white border-[#A3262A] text-[#A3262A]'
          : on ? 'bg-[#0F1240] border-[#0F1240] text-white' : 'bg-white border-[#E2DACB] text-[#0F1240]'}`}>
        {side === 'en' ? w.en : <span className="flex items-center gap-2"><Picture word={w} className="w-14 h-[50px] shrink-0 bg-[#F5EFE3]" /><span className="flex-1">{w.ar}</span></span>}
      </button>
    )
  }

  return (
    <>
      <p className="text-center text-[13px] font-bold text-[#4F5373] mb-3">اضغط الكلمة ثم معناها</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">{arabic.map(w => tile('ar', w))}</div>
        <div className="space-y-2">{english.map(w => tile('en', w))}</div>
      </div>
    </>
  )
}
