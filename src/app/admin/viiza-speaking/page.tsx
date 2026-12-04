'use client'

import { useEffect, useState } from 'react'
import { NAME, PARTS } from '@/data/viiza-speaking/plan'
import { GamesHeader, PrintAllButton } from '../games/_shared'
import { sectionSheets, type Section } from './_book'

/**
 * /admin/viiza-speaking — the MOSSAFIR ENGLISH Student's Book (a temporary
 * name; B1, conversation and functional English). Shown a section at a time (?part=front, 1–6 or back),
 * because the whole book is more than 260 A4 pages. The VIIZA travel guide
 * stays at /admin/level2-book until this one replaces it.
 */

const SECTIONS: { id: Section; label: string }[] = [
  { id: 'front', label: 'المقدمة والفهرس' },
  ...PARTS.map(p => ({ id: p.n as Section, label: `الجزء ${p.n} · ${p.titleAr}` })),
  { id: 'back', label: 'ملحق الإنجليزية الوظيفية' },
]

export default function ViizaSpeakingPage() {
  const [section, setSection] = useState<Section>(1)
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('part')
    const found = SECTIONS.find(s => String(s.id) === asked)
    if (found) setSection(found.id)
  }, [])

  const sheets = sectionSheets(section)
  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1100px] mx-auto">
      <GamesHeader title={`${NAME} ENGLISH — الكتاب الجديد`} back="/admin" />
      <div className="mb-4 flex flex-wrap gap-2 print:hidden">
        {SECTIONS.map(s => (
          <button key={s.id} type="button" onClick={() => setSection(s.id)} aria-pressed={section === s.id}
            className={`border px-3 py-1.5 text-[12.5px] font-bold ${section === s.id ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-300 bg-white text-zinc-700'}`}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="mb-6 max-w-[320px] print:hidden"><PrintAllButton count={sheets.length} /></div>
      <div className="space-y-8">{sheets}</div>
    </div>
  )
}
