'use client'

/* GamesTab — educational games: revise the words you missed, gain new ones by
   topic, then play the games fed by the course (vocabulary round, picture
   words, sentence building, translation), which are the ones that earn coins.
   An open game or topic is the page's state (`play`), so the phone's Back
   button closes it like every other overlay. */

import { useEffect, useState } from 'react'
import { Coins, ChevronLeft, RotateCcw, X, Layers, ListChecks, Shuffle, SpellCheck, ArrowLeftRight, type LucideIcon } from 'lucide-react'
import { WORD_PACKS, ALL_GAME_WORDS, wordPicture, type GameWord, type WordPack } from '@/data/game-words'
import type { KaartPack } from '@/data/kaart-packs'
import type { PiirmiPack } from '@/data/piirmi-vocab-app'
import type { KaartExtraPack } from '@/data/lakart-vocab-app'
import type { WordBox } from '@/lib/word-box'
import type { CoinSummary } from '@/lib/gamification'
import WordGame, { GAME_AR, type GameMode } from '../games/WordGame'
import { Head, BOX, BTN_SAFFRON } from '../_style'

/** What is open: a topic waiting for a game to be chosen, or a game. */
export type WordPlay =
  | { kind: 'pick'; pack: string }
  | { kind: 'game'; mode: GameMode; title: string; words: GameWord[] }
  | null

export interface GamesTabProps {
  box: WordBox
  onMark: (word: string, right: boolean) => void
  play: WordPlay
  setPlay: (p: WordPlay) => void
  coins: CoinSummary | null
  onRewards: () => void
  onVocab: () => void
  onPicture: () => void
  onSentence: () => void
  onTranslation: () => void
}

const MODES: { id: GameMode; icon: LucideIcon; hint: string }[] = [
  { id: 'cards', icon: Layers, hint: 'تعرّف على الكلمة واسمعها' },
  { id: 'quiz', icon: ListChecks, hint: 'اختبر فهمك للمعنى' },
  { id: 'pairs', icon: Shuffle, hint: 'اربط الكلمة بمعناها' },
  { id: 'letters', icon: SpellCheck, hint: 'أكمل الحرف الناقص في الكلمة' },
  { id: 'build', icon: ArrowLeftRight, hint: 'رتّب كلمات الجملة' },
]

/** The drawing that stands for each topic. */
const COVER: Record<string, string> = { food: 'breakfast', home: 'bedroom', city: 'street', daily: 'study', travel: 'luggage', work: 'meeting', health: 'appointment', feelings: 'happy' }

export default function GamesTab({ box, onMark, play, setPlay, coins, onRewards, onVocab, onPicture, onSentence, onTranslation }: GamesTabProps) {
  const due = ALL_GAME_WORDS.filter(w => box.review.includes(w.en))
  // The book's own words and sentences, by unit: built when the tab opens (it walks the whole book), so the page itself stays light.
  const [kaart, setKaart] = useState<KaartPack[]>([])
  useEffect(() => { let on = true; import('@/data/kaart-packs').then(m => { if (on) setKaart(m.kaartPacks()) }).catch(() => {}); return () => { on = false } }, [])
  const [piirmi, setPiirmi] = useState<PiirmiPack[]>([])
  useEffect(() => { let on = true; import('@/data/piirmi-vocab-app').then(m => { if (on) setPiirmi(m.piirmiPacks()) }).catch(() => {}); return () => { on = false } }, [])
  const [kextra, setKextra] = useState<KaartExtraPack[]>([])
  useEffect(() => { let on = true; import('@/data/lakart-vocab-app').then(m => { if (on) setKextra(m.kaartExtraPacks()) }).catch(() => {}); return () => { on = false } }, [])
  const picked: (WordPack & { sentences?: GameWord[] }) | undefined = play?.kind === 'pick' ? [...WORD_PACKS, ...kaart, ...kextra, ...piirmi].find(p => p.id === play.pack) : undefined

  const more: { picture: string; title: string; sub: string; on: () => void }[] = [
    { picture: 'study', title: 'مفردات دورتك', sub: 'استمع، اختر، رتّب الحروف', on: onVocab },
    { picture: 'apple', title: 'الكلمات المصورة', sub: 'تعلّم الإنجليزية بالصور', on: onPicture },
    { picture: 'interview', title: 'بناء الجمل', sub: 'رتّب الكلمات لتكوّن جملة', on: onSentence },
    { picture: 'call', title: 'ترجم الجمل', sub: 'من العربية إلى الإنجليزية', on: onTranslation },
  ]

  return (
    <div className="space-y-6">
      {/* revise */}
      <section className="bg-[#0F1240] text-white border-b-4 border-[#A3262A] p-5 sm:flex sm:items-center sm:gap-6">
        <div className="flex-1">
          <div dir="ltr" className="text-[11px] font-bold uppercase tracking-wider text-[#F2B705] text-right">Revise</div>
          <h2 className="text-[22px] font-extrabold text-white">راجع كلماتك</h2>
          <p className="mt-1 text-[13px] text-white/70">
            {due.length > 0 ? `${due.length} كلمة تنتظر المراجعة · تعرف ${box.known.length} كلمة`
              : box.known.length > 0 ? `لا شيء للمراجعة الآن · تعرف ${box.known.length} كلمة`
              : 'اختر موضوعا أسفله، وكل كلمة لا تعرفها ستجدها هنا.'}
          </p>
        </div>
        <button disabled={due.length === 0} onClick={() => setPlay({ kind: 'game', mode: 'quiz', title: 'كلماتي للمراجعة', words: due })} className={`${BTN_SAFFRON} disabled:!bg-white/10 disabled:!text-white/45 disabled:!opacity-100 mt-4 sm:mt-0 w-full sm:w-auto`}>
          <RotateCcw size={16} /> ابدأ المراجعة
        </button>
      </section>

      {/* new words */}
      <section>
        <Head ar="كلمات جديدة" en="New words" />
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5">
          {WORD_PACKS.map(p => {
            const n = p.words.filter(w => box.known.includes(w.en)).length
            return (
              <button key={p.id} onClick={() => setPlay({ kind: 'pick', pack: p.id })} className={`${BOX} p-3 text-right hover:border-[#0F1240] transition-colors`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={wordPicture(COVER[p.id])} alt="" width={360} height={320} loading="lazy" className="w-full aspect-[9/8] object-cover bg-[#F5EFE3] mb-2" />
                <div className="flex items-center justify-between"><span dir="ltr" className="text-[11px] font-bold text-[#A3262A]">{p.level}</span><span dir="ltr" className="text-[11px] font-bold text-[#4F5373]">{n}/{p.words.length}</span></div>
                <div className="mt-1 text-[15px] font-extrabold text-[#0F1240] leading-tight">{p.ar}</div>
                <div dir="ltr" className="text-[12px] text-[#4F5373] text-right">{p.en}</div>
                <div className="mt-2 h-1.5 bg-[#F5EEE3]"><div className="h-full bg-[#0E6B4E]" style={{ width: `${(n / p.words.length) * 100}%` }} /></div>
              </button>
            )
          })}
        </div>
      </section>

      {/* the book, unit by unit */}
      {kaart.length > 0 && (
        <section>
          <Head ar="كلمات الكتاب" en="From the LA KAART book" />
          <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-2">
            {kaart.map(p => {
              const n = p.words.filter(w => box.known.includes(w.en)).length
              return (
                <button key={p.id} onClick={() => setPlay({ kind: 'pick', pack: p.id })} className={`${BOX} p-2 text-right hover:border-[#0F1240] transition-colors`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.words[0]?.pic} alt="" width={360} height={320} loading="lazy" className="w-full aspect-[9/8] object-contain bg-[#F5EFE3] mb-1.5" />
                  <div dir="ltr" className="text-[11px] font-bold text-[#A3262A] text-right">{p.en}</div>
                  <div className="text-[12.5px] font-extrabold text-[#0F1240] leading-tight line-clamp-2">{p.ar}</div>
                  {p.words.length > 0 && <div className="mt-1.5 h-1 bg-[#F5EEE3]"><div className="h-full bg-[#0E6B4E]" style={{ width: `${(n / p.words.length) * 100}%` }} /></div>}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* LA KAART's vocabulary book (extra words), unit by unit */}
      {kextra.length > 0 && (
        <section>
          <Head ar="مفردات LA KAART الإضافية" en="From the LA KAART vocabulary book" />
          <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-2">
            {kextra.map(p => {
              const n = p.words.filter(w => box.known.includes(w.en)).length
              return (
                <button key={p.id} onClick={() => setPlay({ kind: 'pick', pack: p.id })} className={`${BOX} p-2 text-right hover:border-[#0F1240] transition-colors`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.words[0]?.pic && <img src={p.words[0].pic} alt="" width={360} height={320} loading="lazy" className="w-full aspect-[9/8] object-contain bg-[#F5EFE3] mb-1.5" />}
                  <div dir="ltr" className="text-[11px] font-bold text-[#A3262A] text-right">{p.en}</div>
                  <div className="text-[12.5px] font-extrabold text-[#0F1240] leading-tight line-clamp-2">{p.ar}</div>
                  {p.words.length > 0 && <div className="mt-1.5 h-1 bg-[#F5EEE3]"><div className="h-full bg-[#0E6B4E]" style={{ width: `${(n / p.words.length) * 100}%` }} /></div>}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* PIIRMI's vocabulary book, unit by unit */}
      {piirmi.length > 0 && (
        <section>
          <Head ar="مفردات PIIRMI" en="From the PIIRMI vocabulary book" />
          <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-2">
            {piirmi.map(p => {
              const n = p.words.filter(w => box.known.includes(w.en)).length
              return (
                <button key={p.id} onClick={() => setPlay({ kind: 'pick', pack: p.id })} className={`${BOX} p-2 text-right hover:border-[#0F1240] transition-colors`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.words[0]?.pic && <img src={p.words[0].pic} alt="" width={360} height={320} loading="lazy" className="w-full aspect-[9/8] object-contain bg-[#F5EFE3] mb-1.5" />}
                  <div dir="ltr" className="text-[11px] font-bold text-[#A3262A] text-right">Unit {p.unit}</div>
                  <div className="text-[12.5px] font-extrabold text-[#0F1240] leading-tight line-clamp-2">{p.ar}</div>
                  {p.words.length > 0 && <div className="mt-1.5 h-1 bg-[#F5EEE3]"><div className="h-full bg-[#0E6B4E]" style={{ width: `${(n / p.words.length) * 100}%` }} /></div>}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* course games */}
      <section>
        <Head ar="ألعاب الدورة" en="Play and earn" action={
          <button onClick={onRewards} className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#0F1240]"><Coins size={15} className="text-[#A3262A]" /> {coins?.balance ?? 0} كوين <ChevronLeft size={14} /></button>
        } />
        <div className="grid sm:grid-cols-2 gap-2.5">
          {more.map(m => (
            <button key={m.title} onClick={m.on} className={`${BOX} flex items-center gap-3 p-3.5 text-right hover:border-[#0F1240] transition-colors`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={wordPicture(m.picture)} alt="" width={360} height={320} loading="lazy" className="w-[72px] h-16 shrink-0 object-cover bg-[#F5EFE3]" />
              <span className="min-w-0 flex-1"><span className="block text-[14.5px] font-extrabold text-[#0F1240]">{m.title}</span><span className="block text-[12px] text-[#4F5373]">{m.sub}</span></span>
              <ChevronLeft size={17} className="text-[#4F5373]" />
            </button>
          ))}
        </div>
      </section>

      {/* choose how to play a topic */}
      {picked && (
        <div className="fixed inset-0 !m-0 z-[90] bg-black/50 flex items-end sm:items-center justify-center" onClick={() => setPlay(null)}>
          <div role="dialog" aria-label={picked.ar} className="w-full sm:max-w-sm bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1"><div className="text-[17px] font-extrabold text-[#0F1240]">{picked.ar}</div><div className="text-[12px] text-[#4F5373]">{picked.words.length || picked.sentences?.length} {picked.words.length ? 'كلمة' : 'جملة'} · اختر طريقة اللعب</div></div>
              <button onClick={() => setPlay(null)} aria-label="إغلاق" className="w-9 h-9 flex items-center justify-center text-[#4F5373]"><X size={19} /></button>
            </div>
            <div className="space-y-2">
              {MODES.filter(m => (m.id === 'build' ? (picked.sentences?.length ?? 0) >= 4 : picked.words.length >= 6)).map(m => (
                <button key={m.id} onClick={() => setPlay({ kind: 'game', mode: m.id, title: picked.ar, words: m.id === 'build' ? picked.sentences! : picked.words })} className="w-full flex items-center gap-3 border-2 border-[#E2DACB] hover:border-[#0F1240] p-3 text-right">
                  <m.icon size={20} className="text-[#A3262A]" />
                  <span className="flex-1"><span className="block text-[14px] font-extrabold text-[#0F1240]">{GAME_AR[m.id]}</span><span className="block text-[12px] text-[#4F5373]">{m.hint}</span></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {play?.kind === 'game' && <WordGame mode={play.mode} title={play.title} words={play.words} pool={ALL_GAME_WORDS} onMark={onMark} onClose={() => setPlay(null)} />}
    </div>
  )
}
