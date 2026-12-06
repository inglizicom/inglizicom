'use client'

import { useMemo, useState } from 'react'
import { bindBook, sideOf } from '@/data/level1-book-pages'
import { buildWordbookPages } from '@/data/level1-wordbook'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { BlankPage, DEFAULT_INFO, KAART_LOOK, KaartContents, kaartTone, LessonPage, PageSide, ThanksPage, type BookInfo } from '../level1-book/_blocks'
import { SeriesCover } from '../level2-book/_cover'

/**
 * /admin/level1-wordbook — the LA KAART vocabulary book: every word of the
 * Starter and the 25 lessons as a picture card with the book's own drawing,
 * the unit's sentences as picture cards, and an A–Z index. Printed with the
 * course book's renderer, look and binding (on the right, double-sided), from
 * the same words the course book and /lakart teach (data/level1-wordbook.ts).
 */

const prefix = 'level1-words'

export default function Level1WordbookPage() {
  const [view, setView] = useState<string>('book')
  const info: BookInfo = { ...DEFAULT_INFO, ...KAART_LOOK, title: 'كتاب المفردات المصوّر — المستوى الأول', level: 'Level 1 · A0 → A1' }
  const { pages, contents } = useMemo(() => buildWordbookPages(prefix), [])
  const bound = useMemo(() => bindBook(pages).map((slot, i) => ({ slot, no: i + 1 })), [pages])
  const shown = view === 'book' ? bound : bound.filter(b => b.slot.kind === 'page' && b.slot.page.sign === view)
  const signs = [...new Set(pages.map(p => p.sign))]

  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1300px] mx-auto">
      <GamesHeader title="كتاب المفردات المصوّر — LA KAART" back="/admin" />
      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        <aside className="space-y-4 print:hidden lg:sticky lg:top-24 self-start">
          <Field label="عرض" hint={`${pages.length} صفحة مرقّمة. اطبع على الوجهين، والتجليد من اليمين.`}>
            <select value={view} onChange={e => setView(e.target.value)} className={INP}>
              <option value="book">الكتاب كاملًا ({bound.length} صفحة)</option>
              {signs.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <PrintAllButton count={shown.length} />
        </aside>
        <div className="space-y-8 min-w-0" style={{ ['--ar-up' as string]: '1px' }}>
          {shown.map(({ slot, no }) => (
            <PageSide.Provider key={no} value={sideOf(no)}>
              {slot.kind === 'cover-front' ? <SeriesCover series="lakaart" book="vocab" side="front" filename={`${prefix}-00-cover`} />
                : slot.kind === 'cover-back' ? <SeriesCover series="lakaart" book="vocab" side="back" filename={`${prefix}-99-back-cover`} />
                : slot.kind === 'blank' ? <BlankPage filename={`${prefix}-blank-${no}`} />
                : slot.kind === 'thanks' ? <ThanksPage info={{ ...info, showCode: false }} filename={`${prefix}-00-thanks`} />
                : slot.kind === 'contents' ? <KaartContents info={info} entries={contents} part={slot.part} filename={`${prefix}-00-contents`} />
                : slot.page.divider ? null
                : <LessonPage info={info} lesson={slot.page.lesson} pageNo={slot.page.pageNo} pageLabel={slot.page.label} talkNo={new Map()} exNo={new Map()}
                    filename={slot.page.filename} qr={slot.page.qr} toneOf={kaartTone} stackCards spread workbook />}
            </PageSide.Provider>
          ))}
        </div>
      </div>
    </div>
  )
}
