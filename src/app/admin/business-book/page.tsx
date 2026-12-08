'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { GamesHeader, PrintAllButton } from '../games/_shared'
import { useBookFonts } from '../level1-book/_blocks'
import { bizPageBase, bizPages, bizTotalPages, bizVersion } from '@/data/business-book/units'
import { BizVersionProvider } from './_version'
import { FocusPage, InUsePage, QAPage, SpeechPage, TalkPage, VocabPage } from './_unit'
import { BackCoverPage, BlankPage, ContentsPage, CoverPage, ImprintPage, IndexPage, ThankYouPage, TitlePage, indexPages } from './_matter'

/**
 * /admin/business-book: «English for Work», the business Student's Book in its final structure. Every unit is five pages:
 * vocabulary (one page, twenty words) · vocabulary in use · questions and answers · conversation · one-minute speech
 * (+ a sixth page, language focus, from unit 24 at B1),
 * all with drawings (public/books/business/uNN). ?unit=3 shows one unit, ?unit=3,4 a few; no parameter shows them all.
 * With no parameter the whole book prints in order: cover, inside cover, title, copyright, thank-you, contents (2),
 * the units, the A–Z word index and the back cover (_matter.tsx). ?unit=3 shows units only; ?matter=1 adds the covers and
 * the pages around them to a ?unit selection.
 * ?v=<version> picks the edition (default 'general'; see data/business-book/units.ts BIZ_VERSIONS and docs/MODIIR_SERIES.md).
 * The first draft (23 units, emoji) is at /admin/business-book-v1.
 */
function Book() {
  useBookFonts()
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  const sp = useSearchParams()
  const q = sp.get('unit')
  const want = q ? new Set(q.split(',').map(Number)) : null
  const whole = !want || sp.get('matter') === '1'
  const v = bizVersion(sp.get('v'))
  const units = v.units.filter(u => !want || want.has(u.n))
  const index = whole ? indexPages(v) : []
  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1300px] mx-auto">
      <GamesHeader title={`MODIIR English · ${v.edition.en} — ${units.length} وحدة`} back="/admin" />
      <div className="mb-4 print:hidden flex items-center gap-3"><PrintAllButton count={units.reduce((n, u) => n + bizPages(u), 0) + (whole ? 8 + index.length + 1 : 0)} /></div>
      {ready && (
        <BizVersionProvider value={v}>
        <div className="space-y-8 min-w-0">
          {whole && [
            <CoverPage key="cover" />,
            <BlankPage key="inside" label="Inside cover" filename="modiir-inside-cover" />,
            <TitlePage key="title" />,
            <ImprintPage key="imprint" />,
            <ThankYouPage key="thanks" />,
            <ContentsPage key="c1" half={0} />,
            <ContentsPage key="c2" half={1} />,
            <BlankPage key="blank" label="Blank" filename="modiir-blank" />,
          ]}
          {units.flatMap(u => {
            const base = bizPageBase(v, u.n)
            const f = (k: string) => `business-u${String(u.n).padStart(2, '0')}-${k}`
            return [
              <VocabPage key={`${u.n}a`} u={u} no={base + 1} filename={f('1-vocabulary')} />,
              <InUsePage key={`${u.n}b`} u={u} no={base + 2} filename={f('2-vocabulary-in-use')} />,
              <QAPage key={`${u.n}c`} u={u} no={base + 3} filename={f('3-questions')} />,
              <TalkPage key={`${u.n}d`} u={u} no={base + 4} filename={f('4-conversation')} />,
              <SpeechPage key={`${u.n}e`} u={u} no={base + 5} filename={f('5-speech')} />,
              ...(u.focus ? [<FocusPage key={`${u.n}f`} u={u} no={base + 6} filename={f('6-language-focus')} />] : []),
            ]
          })}
          {whole && [
            ...index.map((pg, i) => <IndexPage key={`i${i}`} page={pg} of={i + 1} no={bizTotalPages(v) + i + 1} />),
            <BackCoverPage key="back" />,
          ]}
        </div>
        </BizVersionProvider>
      )}
    </div>
  )
}

export default function BusinessBookPage() { return <Suspense><Book /></Suspense> }
