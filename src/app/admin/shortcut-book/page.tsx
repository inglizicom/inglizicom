'use client'

/**
 * /admin/shortcut-book — the English Shortcut challenge as printed mini books:
 * five A5 booklets of sixteen pages, built from the same plan and content as
 * /challenge, so a change there shows here too. Print one booklet at a time and
 * choose "booklet" in the printer dialog to fold A4 sheets into A5.
 */

import { useState } from 'react'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { useFonts } from '@/app/viiza/_app/kit'
import { Booklet, BOOKLETS, BOOKLET_PAGES } from './_pages'

const ALL = Array.from({ length: BOOKLETS }, (_, i) => i + 1)

export default function ShortcutBookPage() {
  useFonts()
  const [view, setView] = useState(1)   // 0 = every booklet
  const shown = view ? [view] : ALL

  return (
    <div className="px-4 lg:px-10 py-8 max-w-[1100px] mx-auto">
      <GamesHeader title="English Shortcut — كتيبات تحدي 30 يوما" back="/admin" />
      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        <aside className="space-y-4 print:hidden lg:sticky lg:top-24 self-start">
          <Field label="عرض" hint="خمسة كتيبات A5، كل واحد 16 صفحة. للطي والتدبيس: اختر Booklet في إعدادات الطابعة.">
            <select value={view} onChange={e => setView(Number(e.target.value))} className={INP}>
              {ALL.map(n => <option key={n} value={n}>الكتيّب {n} — الأيام {n * 6 - 5} إلى {n * 6}</option>)}
              <option value={0}>الكتيبات الخمسة</option>
            </select>
          </Field>
          <PrintAllButton count={shown.length * BOOKLET_PAGES} />
        </aside>

        <div className="space-y-8 min-w-0">
          {shown.map(n => <Booklet key={n} n={n} />)}
        </div>
      </div>
      <style jsx global>{`
        @media print {
          @page { size: A5; margin: 0; }
          html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
          body *:not(:has(.print-sheet)):not(.print-sheet-wrap):not(.print-sheet-wrap *) { display: none !important; }
          body *:has(.print-sheet):not(.print-sheet-wrap *) {
            display: block !important; position: static !important; margin: 0 !important; padding: 0 !important;
            border: 0 !important; gap: 0 !important; width: auto !important; max-width: none !important;
            height: auto !important; min-height: 0 !important; overflow: visible !important;
            box-shadow: none !important; border-radius: 0 !important; background: none !important; transform: none !important;
          }
          .print-sheet-wrap { display: block !important; break-after: page; break-inside: avoid; margin: 0 !important; }
          .print-sheet-wrap > div { overflow: visible !important; width: auto !important; max-width: none !important; margin: 0 !important; box-shadow: none !important; }
          .print-sheet-wrap:last-of-type { break-after: auto; }
          .print-sheet { width: 148mm !important; height: 210mm !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </div>
  )
}
