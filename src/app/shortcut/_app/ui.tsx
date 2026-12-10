'use client'

/* Look of English Shortcut: the books' look and the LA KAART board's. Paper ground, navy ink, a navy header with the
   saffron wordmark, white cards with a navy line and a thick coloured rule on top, near-square corners, red small
   capitals for labels, flat buttons. No glow, no blur, no moving blobs: the page is a printed sheet that happens to
   react. Drawings (the book's pictures, the teacher) do the decorating. */

import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'framer-motion'

export const C = { navy: '#0E1240', navy2: '#1B2470', saff: '#F2B705', saffSoft: '#FDF1CC', red: '#A3262A', redSoft: '#F6DEDE', paper: '#F5EEE3', line: '#E2DACB', grey: '#4F5373', ok: '#1E7A4F', okSoft: '#DDF1E5' }
export const KUFI: CSSProperties = { fontFamily: "'Noto Kufi Arabic', system-ui, sans-serif" }
export const BRICO: CSSProperties = { fontFamily: "'Bricolage Grotesque', 'Noto Kufi Arabic', system-ui, sans-serif" }

/** The page: paper, navy ink. */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative min-h-screen ${className}`} style={{ background: C.paper, color: C.navy, ...KUFI }} dir="rtl">{children}</div>
}

/** The navy header of the board: wordmark on one side, whatever the page needs on the other. */
export function TopBar({ children, back }: { children?: ReactNode; back?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30" style={{ background: C.navy }}>
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-3">{back}
          <div className="flex items-baseline gap-2 whitespace-nowrap" dir="ltr" style={BRICO}>
            <span className="text-[18px] font-extrabold tracking-[-0.02em]" style={{ color: C.saff }}>SHORTCUT</span>
            <span className="text-[10px] font-extrabold tracking-[0.3em] text-white">ENGLISH</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white">{children}</div>
      </div>
    </header>
  )
}

/** A white sheet with a navy line and a thick rule on top (`shadow` is that rule's colour). */
export function Card({ children, className = '', shadow = C.saff, style }: { children: ReactNode; className?: string; shadow?: string; style?: CSSProperties }) {
  return <div className={className} style={{ background: '#fff', color: C.navy, border: `2px solid ${C.navy}`, borderTop: `6px solid ${shadow}`, borderRadius: 3, ...style }}>{children}</div>
}

/** Red small capitals: the label of a block, as in the books. */
export function Label({ children, className = '', color = C.red }: { children: ReactNode; className?: string; color?: string }) {
  return <p className={`text-[11px] font-extrabold uppercase tracking-[0.12em] ${className}`} style={{ color, ...BRICO }}>{children}</p>
}

export function Btn({ children, onClick, href, tone = 'saff', className = '', disabled }: { children: ReactNode; onClick?: () => void; href?: string; tone?: 'saff' | 'navy' | 'ghost' | 'red'; className?: string; disabled?: boolean }) {
  const t = tone === 'saff' ? { background: C.saff, color: C.navy, border: `2px solid ${C.navy}` }
    : tone === 'navy' ? { background: C.navy, color: C.saff, border: `2px solid ${C.navy}` }
    : tone === 'red' ? { background: C.red, color: '#fff', border: `2px solid ${C.navy}` }
    : { background: 'transparent', color: C.navy, border: `2px solid ${C.navy}` }
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3 text-[16px] font-extrabold no-underline transition active:translate-y-[1px] disabled:opacity-35 ${className}`
  const st = { ...t, borderRadius: 3 }
  return href
    ? <a href={href} className={cls} style={st}>{children}</a>
    : <button type="button" onClick={onClick} disabled={disabled} className={cls} style={st}>{children}</button>
}

/** Progress as flat segments: done navy, current saffron, to come pale. */
export function Segs({ total, done, current, className = '' }: { total: number; done: number | ((i: number) => boolean); current?: number; className?: string }) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: total }, (_, i) => {
        const d = typeof done === 'function' ? done(i) : i < done
        return <span key={i} className="h-[7px] flex-1" style={{ background: d ? C.navy : i === current ? C.saff : C.line, borderRadius: 1 }} />
      })}
    </div>
  )
}

/** The result of a test: a band that says passed or not, the score, and what to do next. */
export function Result({ ok, score, title, sub, children }: { ok: boolean; score?: number; title: string; sub?: string; children?: ReactNode }) {
  return (
    <Card className="overflow-hidden text-center" shadow={ok ? C.ok : C.red}>
      <div className="px-4 py-2 text-[12px] font-extrabold tracking-[0.2em]" style={{ background: ok ? C.ok : C.red, color: '#fff', ...BRICO }}>{ok ? 'PASSED' : 'TRY AGAIN'}</div>
      <div className="p-6">
        {score !== undefined && <p className="text-[64px] font-extrabold leading-none" style={{ ...BRICO, color: ok ? C.ok : C.navy }}>{score}<span className="text-[28px]">%</span></p>}
        <p className="mt-3 text-[18px] font-extrabold leading-snug">{title}</p>
        {sub && <p className="mt-1 text-[13px] font-bold" style={{ color: C.grey }}>{sub}</p>}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">{children}</div>
      </div>
    </Card>
  )
}

export const Ring = ({ pct, size = 120, stroke = 12, children, color = C.saff, track = C.line }: { pct: number; size?: number; stroke?: number; children?: ReactNode; color?: string; track?: string }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - Math.min(100, pct) / 100) }} transition={{ duration: 1.1, ease: 'easeOut' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-center">{children}</div>
    </div>
  )
}
