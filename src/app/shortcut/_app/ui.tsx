'use client'

/* Look of English Shortcut: never a plain page. Every screen sits on the Stage: deep navy with slow colour blobs, a
   dot grid, and (on a day) the day's own drawing blurred behind. Cards are paper with a hard saffron or red shadow,
   as in the books. */

import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'framer-motion'

export const C = { navy: '#0E1240', navy2: '#1B2470', saff: '#F2B300', red: '#A3262A', paper: '#FBF6EC', sky: '#6FC3FF', ok: '#1E8E5A' }
export const KUFI: CSSProperties = { fontFamily: "'Noto Kufi Arabic', system-ui, sans-serif" }
export const BRICO: CSSProperties = { fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }

export function Stage({ art, children, className = '' }: { art?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative min-h-screen overflow-hidden text-white ${className}`} style={{ background: C.navy, ...KUFI }} dir="rtl">
      {art && <img src={`/home/art/${art}.jpg`} alt="" className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-[0.16] blur-[3px]" />}
      <motion.div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-[460px] w-[460px] rounded-full blur-3xl" style={{ background: '#2B3FB5', opacity: 0.55 }} animate={{ x: [0, 120, 0], y: [0, 60, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full blur-3xl" style={{ background: C.red, opacity: 0.5 }} animate={{ x: [0, -110, 0], y: [0, -70, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 2px)', backgroundSize: '44px 44px' }} />
      <div className="relative">{children}</div>
    </div>
  )
}

/** A paper card with the hard shadow. */
export function Card({ children, className = '', shadow = C.saff, style }: { children: ReactNode; className?: string; shadow?: string; style?: CSSProperties }) {
  return <div className={`text-[#0E1240] ${className}`} style={{ background: C.paper, boxShadow: `7px 7px 0 ${shadow}`, ...style }}>{children}</div>
}

export function Btn({ children, onClick, href, tone = 'saff', className = '', disabled }: { children: ReactNode; onClick?: () => void; href?: string; tone?: 'saff' | 'ghost' | 'red'; className?: string; disabled?: boolean }) {
  const t = tone === 'saff' ? { background: C.saff, color: C.navy, boxShadow: '0 4px 0 #8A6400' } : tone === 'red' ? { background: C.red, color: '#fff', boxShadow: '0 4px 0 #5C1519' } : { background: 'rgba(255,255,255,.12)', color: '#fff', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.35)' }
  const cls = `inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-[16px] font-extrabold no-underline transition active:translate-y-[2px] disabled:opacity-40 ${className}`
  return href
    ? <a href={href} className={cls} style={t}>{children}</a>
    : <button type="button" onClick={onClick} disabled={disabled} className={cls} style={t}>{children}</button>
}

export const Ring = ({ pct, size = 120, stroke = 12, children, color = C.saff }: { pct: number; size?: number; stroke?: number; children?: ReactNode; color?: string }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - Math.min(100, pct) / 100) }} transition={{ duration: 1.1, ease: 'easeOut' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-center">{children}</div>
    </div>
  )
}
