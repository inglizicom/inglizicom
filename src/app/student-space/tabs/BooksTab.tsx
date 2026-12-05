'use client'

/* BooksTab — the printed books, for students: the three levels, their covers,
   real inside pages, ordering on WhatsApp, and the interactive version.
   No prices, like the public site (src/data/books.ts is the one description).
   BooksNews is the one-time announcement that the books have arrived. */

import { useState } from 'react'
import Image from 'next/image'
import { BookOpen, MessageCircle, MonitorSmartphone, X } from 'lucide-react'
import { BOOK_LEVELS, orderLink, type LevelId } from '@/data/books'
import { PageViewer } from '@/components/site/BooksShowcase'
import { Head, BOX, BTN_SAFFRON, BTN_LINE, BTN_NAVY } from '../_style'

export const BOOKS_SEEN_KEY = 'inglizi.books_news_v1'
export const BOOKS_NEWS_TITLE = 'كتبنا المطبوعة وصلت أخيرا — تصفحها من الداخل واطلب نسختك'

/** The interactive book of each level (students sign in with the same code). */
const APP: Record<LevelId, string> = { lakaart: '/lakart', piirmi: '/piirmi', viiza: '/viiza' }

export default function BooksTab() {
  const [lv, setLv] = useState<LevelId>('lakaart')
  const [viewing, setViewing] = useState(false)
  const level = BOOK_LEVELS.find(l => l.id === lv)!
  const order = orderLink(`السلام عليكم، أنا طالب في Inglizi.com وأريد طلب كتب ${level.name} (${level.ar})`)

  return (
    <div className="space-y-5">
      <div role="tablist" aria-label="المستويات" className="grid grid-cols-3 gap-2">
        {BOOK_LEVELS.map(l => (
          <button key={l.id} role="tab" aria-selected={l.id === lv} onClick={() => setLv(l.id)}
            className={`border-2 px-1 py-2.5 text-center ${l.id === lv ? 'text-white' : 'bg-white border-[#E2DACB] text-[#0F1240]'}`}
            style={l.id === lv ? { background: l.colour, borderColor: l.colour } : undefined}>
            <span dir="ltr" className="block text-[15px] font-extrabold leading-tight">{l.name.replace(' ENGLISH', '')}</span>
            <span dir="ltr" className="block text-[11px] font-bold opacity-80">{l.cefr}</span>
          </button>
        ))}
      </div>

      <div className="text-white p-4" style={{ background: level.colour }}>
        <div className="text-[18px] font-extrabold">{level.tag}</div>
        <p className="mt-1 text-[13px] text-white/85">{level.forWho}</p>
      </div>

      <section>
        <Head ar="الكتب الثلاثة" en="The set" />
        <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl mx-auto">
          {level.books.map(b => (
            <figure key={b.kind} className="min-w-0">
              <div className="relative aspect-[2481/3509] shadow-[0_14px_24px_-12px_rgba(15,18,64,0.55)]" style={{ background: level.colour }}>
                <Image src={b.cover} alt={`${level.name} — ${b.en}`} fill sizes="(max-width: 640px) 33vw, 220px" className="object-contain" />
              </div>
              <figcaption className="mt-2 text-center">
                <div className="text-[13px] font-extrabold text-[#0F1240]">{b.ar}</div>
                <div className="text-[11.5px] text-[#4F5373] leading-snug hidden sm:block">{b.about}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="grid xl:grid-cols-3 gap-2">
        <button onClick={() => setViewing(true)} className={BTN_LINE}><BookOpen size={16} /> تصفح الكتاب من الداخل</button>
        <a href={order} target="_blank" rel="noopener" className={BTN_SAFFRON}><MessageCircle size={17} /> اطلب النسخة المطبوعة عبر واتساب</a>
        <a href={APP[lv]} target="_blank" rel="noopener" className={BTN_NAVY}><MonitorSmartphone size={16} /> الكتاب التفاعلي</a>
      </div>

      <section className={`${BOX} p-4`}>
        <div className="text-[14px] font-extrabold text-[#0F1240] mb-2">في نهاية هذا المستوى، ستستطيع أن:</div>
        <ul className="space-y-1.5">
          {level.outcomes.map(o => <li key={o} className="flex gap-2 text-[13.5px] text-[#4F5373]"><span className="mt-2 w-1.5 h-1.5 shrink-0" style={{ background: level.colour }} />{o}</li>)}
        </ul>
      </section>

      {viewing && <PageViewer level={level} start={0} order={order} onClose={() => setViewing(false)} />}
    </div>
  )
}

export function BooksNews({ onBrowse, onLater }: { onBrowse: () => void; onLater: () => void }) {
  return (
    <div className="fixed inset-0 z-[95] bg-black/60 flex items-end sm:items-center justify-center vp-fade" onClick={onLater}>
      <div role="dialog" aria-label="كتبنا المطبوعة" className="w-full sm:max-w-md bg-white" onClick={e => e.stopPropagation()}>
        <div className="bg-[#0F1240] text-white border-b-4 border-[#A3262A] px-5 py-4 flex items-start gap-3">
          <div className="flex-1">
            <div className="text-[20px] font-extrabold">أخيرا: كتب متينة نطبعها لك</div>
            <p className="mt-1 text-[13px] text-white/75">ثلاثة مستويات، بشرح عربي وأمثلة من حياتك. تصفحها من الداخل قبل أن تطلب.</p>
          </div>
          <button onClick={onLater} aria-label="إغلاق" className="text-white/70 hover:text-white"><X size={20} /></button>
        </div>
        <div className="grid grid-cols-3 gap-3 p-5">
          {BOOK_LEVELS.map(l => (
            <div key={l.id} className="relative aspect-[2481/3509] shadow-lg" style={{ background: l.colour }}>
              <Image src={l.books[0].cover} alt={l.name} fill sizes="140px" className="object-contain" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[2fr_1fr] gap-2 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <button onClick={onBrowse} className={BTN_SAFFRON}>تصفح الكتب</button>
          <button onClick={onLater} className={BTN_LINE}>لاحقا</button>
        </div>
      </div>
    </div>
  )
}
