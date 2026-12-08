'use client'

import { useMemo, useState, type CSSProperties } from 'react'
import { buildBusinessBook, BUSINESS_UNITS, type BusinessPage } from '@/data/business-book'
import { KIND_TONE, type Tone } from '@/data/everyday-book'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { BlankPage, DEFAULT_INFO, LessonPage, PiirmiContents, type BookInfo, type TocRow } from '../level1-book/_blocks'
import { BOOK_FONT_VARS, EN_FONT } from '../everyday-book/_fonts'
import { BUSINESS_PLAN, PARTS } from '@/data/business-book/plan'

/**
 * /admin/business-book — «English for Work» (A0 → A2), the business Student's Book, version 1.
 * Same page frame, colour key and renderer as the PIIRMI Student's Book. The index it follows and the courses it
 * was drawn from are in data/business-book/plan.ts; the units are in data/business-book/units-*.ts. No cover yet.
 */

const TEAL_INK = '#0A2F1C'
const BOOK_INFO: BookInfo = {
  ...DEFAULT_INFO, title: 'الإنجليزية للعمل', level: 'English for Work · A0 → A2', ink: TEAL_INK, fontEn: EN_FONT, series: 'lakaart', seriesName: 'English for Work', soft: true,
}
/**
 * The book's palette is the mascot's business outfit (videos/trailer/character/business/biz-a.png): the forest-green
 * jacket, the cream shirt, the charcoal trousers. Forest green is the ink and the headers, sage its lighter
 * accent, cream the paper, charcoal the text; a muted brick red appears only for "wrong" marks.
 * Set through the layout's --kk-* variables, the hooks the other books repaint.
 */
const FOREST = '#0A2F1C', SAGE = '#3F7D5A', CREAM = '#FCF6E8', CHARCOAL = '#262A27'
const TONES: Record<Tone, { m: string; s: string }> = {
  vocab: { m: FOREST, s: '#E4EDE3' }, expr: { m: FOREST, s: '#EAF0E6' }, talk: { m: '#06210F', s: '#DFE9DD' },
  reading: { m: '#1D4D32', s: '#E8EFE4' }, practice: { m: FOREST, s: '#F1EBD8' }, brand: { m: FOREST, s: CREAM },
}
const PAGE_VARS = {
  ...BOOK_FONT_VARS, '--hl': FOREST, '--key': FOREST, '--key-s': '#EAF0E6',
  '--k-navy': FOREST, '--k-navy2': '#1D4D32', '--k-navy3': SAGE, '--k-ink': CHARCOAL, '--k-red': '#8F2D2D', '--k-redD': FOREST, '--k-redS': '#E4EDE3',
  '--k-saff': SAGE, '--k-saffD': FOREST, '--k-saffS': '#E4EDE3', '--k-cream': CREAM, '--k-paper': CREAM, '--k-line': '#CFD6C6', '--k-grey': '#4B5650', '--k-navyS': '#E4EDE3',
  '--k-green': SAGE, '--k-greenS': '#E4EDE3', '--kk-sp2': SAGE, '--kk-linebg': 'transparent',
  '--kk-navy': FOREST, '--kk-red': '#8F2D2D', '--kk-mustard': SAGE, '--kk-saffron': '#D9E5D4', '--kk-soft': '#E4EDE3', '--kk-paper': CREAM, '--kk-line': '#CFD6C6', '--kk-grey': '#4B5650', '--kk-beige': '#F1EBD8', '--kk-deep': FOREST,
} as CSSProperties
const pad = (n: number) => String(n).padStart(2, '0')

export default function BusinessBookV1Page() {
  const [view, setView] = useState<'book' | number>('book')
  const book = useMemo(buildBusinessBook, [])
  const shown = book.pages.filter((p: BusinessPage) => (view === 'book' ? true : p.unit === view))

  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1300px] mx-auto" style={PAGE_VARS}>
      <GamesHeader title="English for Work — النسخة الأولى (مؤرشفة)" back="/admin" />
      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        <aside className="space-y-4 print:hidden lg:sticky lg:top-24 self-start">
          <Field label="عرض" hint={`${book.pages.length} صفحة · ${book.stats.units} وحدة · ${book.stats.words} كلمة · ${book.stats.expressions} عبارة`}>
            <select value={String(view)} onChange={e => setView(e.target.value === 'book' ? 'book' : Number(e.target.value))} className={INP}>
              <option value="book">الكتاب كاملًا ({book.pages.length} صفحة)</option>
              {BUSINESS_UNITS.map(u => <option key={u.n} value={u.n}>الوحدة {u.n} — {u.titleAr}</option>)}
            </select>
          </Field>
          <PrintAllButton count={shown.length} />
        </aside>
        <div className="space-y-8 min-w-0">
          {shown.map(p => {
            const no = book.pageNo(p)
            const filename = `business-${String(no).padStart(3, '0')}-${p.unit ? `unit-${pad(p.unit)}-${p.kind}` : p.kind}`
            if (p.kind === 'contents') {
              const rows: TocRow[] = [
                ...PARTS.flatMap((part, pi) => [
                  { en: part.split(' - ')[0].toUpperCase(), ar: part.split(' - ')[1]?.split(':')[0] ?? '', page: '' },
                  ...BUSINESS_PLAN.filter(u => u.part === pi + 1).map(u => ({ no: pad(u.n), en: u.titleEn, ar: u.titleAr, page: pad(book.pages.findIndex(q => q.unit === u.n) + 1) })),
                ]),
                { en: 'Answer key', ar: 'الأجوبة', page: pad(book.pages.findIndex(q => q.kind === 'key') + 1) },
                { en: 'Word list A-Z', ar: 'قائمة الكلمات', page: pad(book.pages.findIndex(q => q.kind === 'wordlist') + 1) },
              ]
              return <PiirmiContents key={no} info={BOOK_INFO} rows={rows} filename={filename} />
            }
            if (p.kind === 'blank') return <BlankPage key={no} filename={filename} />
            return (
              <LessonPage key={no} info={BOOK_INFO} lesson={p} pageNo={no} talkNo={new Map()} exNo={book.exNo} spread
                colour={TONES[KIND_TONE[p.kind]]} toneOf={b => ('tone' in b && b.tone ? TONES[b.tone as Tone] : undefined)} filename={filename} />
            )
          })}
        </div>
      </div>
    </div>
  )
}
