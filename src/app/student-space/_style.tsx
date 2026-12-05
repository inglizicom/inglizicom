'use client'

/* The student space's visual identity ("style A"): navy, red and saffron on
   paper, the book covers' fonts, nearly sharp corners, stroke icons.

   SHEET_A also squares off the older tabs and overlays (they were drawn with
   large rounded corners), and the --ic-* variables they already read are set
   to these colours, so the whole space looks like one product. */

import type { ReactNode } from 'react'

export const A = {
  navy: '#0F1240', navy2: '#1A1E55', navy3: '#262B6B', red: '#A3262A', saffron: '#F2B705', saffronSoft: '#FDF1CC',
  paper: '#F5EEE3', grey: '#4F5373', line: '#E2DACB', green: '#0E6B4E',
}

export const A_VARS: Record<string, string> = {
  '--ic-dark': A.navy, '--ic-dark-2': A.navy2, '--ic-dark-3': A.navy3, '--ic-cream': A.paper,
  '--ic-gold': A.saffron, '--ic-gold-soft': A.saffronSoft, '--ic-grad-from': A.saffron, '--ic-grad-to': '#E0A800',
}

export const SHEET_A = `
.sa [class*="rounded-3xl"], .sa [class*="rounded-2xl"], .sa [class*="rounded-xl"], .sa [class*="rounded-lg"], .sa [class*="rounded-["] { border-radius: 3px; }
`

/** Section title: Arabic, a small red English label, a navy rule under both. */
export function Head({ ar, en, action }: { ar: string; en: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3 border-b-2 border-[#0F1240] pb-1.5 mb-3">
      <h2 className="flex items-baseline flex-wrap gap-x-2 min-w-0">
        <span className="text-[17px] font-extrabold text-[#0F1240]">{ar}</span>
        <span dir="ltr" className="text-[11px] font-bold uppercase tracking-wider text-[#A3262A]">{en}</span>
      </h2>
      {action}
    </div>
  )
}

export const BOX = 'bg-white border border-[#E2DACB] rounded-[3px]'
export const BTN_SAFFRON = 'inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#F2B705] px-5 py-3 text-[14px] font-extrabold text-[#0F1240] hover:brightness-105 active:scale-[0.98] transition disabled:opacity-50'
export const BTN_NAVY = 'inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#0F1240] px-4 py-2.5 text-[13px] font-extrabold text-white hover:bg-[#1A1E55] active:scale-[0.98] transition'
export const BTN_LINE = 'inline-flex items-center justify-center gap-2 rounded-[3px] border-2 border-[#0F1240] px-4 py-2.5 text-[13px] font-extrabold text-[#0F1240] hover:bg-[#0F1240] hover:text-white transition'
