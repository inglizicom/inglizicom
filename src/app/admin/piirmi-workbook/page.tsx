'use client'

import { useMemo, useState } from 'react'
import { bindBook, sideOf } from '@/data/level1-book-pages'
import { buildPiirmiWorkbookPages } from '@/data/piirmi-workbook'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { BlankPage, DEFAULT_INFO, KAART_LOOK, KaartContents, kaartTone, LessonPage, PageSide, type BookInfo } from '../level1-book/_blocks'
import { SeriesCover } from '../level2-book/_cover'
import { ImprintPage, ThankYouPage } from '../everyday-book/_front'
import { PIIRMI_VARS } from '../../piirmi/_app/theme'

/**
 * /admin/piirmi-workbook — the LA KAART workbook: every exercise of the Starter
 * and the 25 lessons, with its tests, reviews and the answer key, numbered as
 * in the app (data/piirmi-workbook.ts). Printed with the course book's look and
 * binding (on the right, double-sided).
 */

const prefix = 'piirmi-workbook'

export default function Level1WorkbookPage() {
  const [view, setView] = useState<string>('book')
  const info: BookInfo = { ...DEFAULT_INFO, ...KAART_LOOK, title: 'كتاب التمارين — الإنجليزية للمواقف اليومية', level: 'PIIRMI · A1 → A2', ink: '#1F2A5C', seriesName: 'PIIRMI English', soft: true }
  const { pages, contents, exNo } = useMemo(() => buildPiirmiWorkbookPages(prefix), [])
  const bound = useMemo(() => bindBook(pages, { lean: true, thanks: true }).map((slot, i) => ({ slot, no: i + 1 })), [pages])
  const shown = view === 'book' ? bound : bound.filter(b => b.slot.kind === 'page' && b.slot.page.sign === view)
  const signs = [...new Set(pages.map(p => p.sign))]

  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1300px] mx-auto" style={PIIRMI_VARS as React.CSSProperties}>
      <GamesHeader title="كتاب التمارين — PIIRMI" back="/admin" />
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
              {slot.kind === 'cover-front' ? <SeriesCover series="piirmi" book="workbook" side="front" filename={`${prefix}-00-cover`} />
                : slot.kind === 'cover-back' ? <SeriesCover series="piirmi" book="workbook" side="back" filename={`${prefix}-99-back-cover`} />
                : slot.kind === 'blank' ? <BlankPage filename={`${prefix}-blank-${no}`} />
                : slot.kind === 'thanks' ? (slot.imprint ? <ImprintPage info={info} which="workbook" title="PIIRMI English · Workbook (A1 → A2)" filename={`${prefix}-02-imprint`} /> : <ThankYouPage info={info} filename={`${prefix}-01-thank-you`} />)
                : slot.kind === 'contents' ? <KaartContents info={info} entries={contents} all part={slot.part} filename={`${prefix}-00-contents`} />
                : slot.page.divider ? null
                : <LessonPage info={info} lesson={slot.page.lesson} pageNo={slot.page.pageNo} pageLabel={slot.page.label} talkNo={new Map()} exNo={exNo}
                    filename={slot.page.filename} qr={slot.page.qr} toneOf={kaartTone} stackCards spread workbook />}
            </PageSide.Provider>
          ))}
        </div>
      </div>
    </div>
  )
}
