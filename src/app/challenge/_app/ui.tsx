'use client'

/* The pieces the challenge's screens share: the buttons, the top bar and the
   30-day grid. */

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, Mic } from 'lucide-react'
import { DAYS, TOTAL_DAYS } from '@/data/challenge/days'
import { Ar, EN, V } from '../../viiza/_app/kit'
import { isDone, type Progress } from './progress'

export const card = 'border bg-white p-4'

export function Button({ children, onClick, tone = 'navy', disabled, className = '' }: { children: ReactNode; onClick: () => void; tone?: 'navy' | 'saff' | 'line' | 'red'; disabled?: boolean; className?: string }) {
  const look = { navy: { background: V.navy, color: '#fff', borderColor: V.navy }, saff: { background: V.saff, color: V.navy, borderColor: V.saff }, red: { background: V.red, color: '#fff', borderColor: V.red }, line: { background: '#fff', color: V.navy, borderColor: V.navy } }[tone]
  return (
    <button type="button" onClick={onClick} disabled={disabled} style={look}
      className={`inline-flex items-center justify-center gap-2 border-2 px-4 py-2.5 text-[14px] font-extrabold transition active:scale-[0.98] disabled:opacity-40 ${className}`}>
      {children}
    </button>
  )
}

export const Next = ({ onClick, disabled, children = 'Next step' }: { onClick: () => void; disabled?: boolean; children?: ReactNode }) =>
  <Button tone="saff" onClick={onClick} disabled={disabled} className="mt-4 w-full">{children}</Button>

export const Hint = ({ children }: { children: string }) =>
  <Ar className="mb-3 text-[13.5px] font-bold leading-[1.8]" style={{ color: V.grey }}>{children}</Ar>

/** The navy bar and the paper ground. `back` is a link or a step back inside the day. */
export function Page({ back, tag, bar, children }: { back?: string | (() => void); tag: string; bar?: ReactNode; children: ReactNode }) {
  const arrow = <ArrowLeft size={18} />
  return (
    <div className="min-h-screen" dir="ltr" style={{ background: V.paper, color: V.ink, fontFamily: EN }}>
      <header className="sticky top-0 z-30" style={{ background: V.navy }}>
        <div className="mx-auto flex max-w-2xl items-center gap-2 px-3 py-2.5">
          {typeof back === 'string' && <Link href={back} aria-label="All days" className="p-1.5 text-white">{arrow}</Link>}
          {typeof back === 'function' && <button onClick={back} aria-label="Back to the day" className="p-1.5 text-white">{arrow}</button>}
          <span className="text-[15px] font-extrabold" style={{ color: V.saff }}>ENGLISH SHORTCUT</span>
          <span className="ml-auto px-2 py-1 text-[12px] font-extrabold text-white" style={{ background: V.red }}>{tag}</span>
        </div>
        {bar}
      </header>
      <main className="mx-auto max-w-2xl px-3 py-4">{children}</main>
    </div>
  )
}

/** The 30 days: five lessons, then a speaking review, six times over (day 30 is the final recording). */
export function Days({ progress, today, unlocked }: { progress: Progress; today: number; unlocked: (day: number) => boolean }) {
  return (
    <div className={`${card} mt-3`} style={{ borderColor: V.line }}>
      <div className="mb-2 text-[12px] font-extrabold tracking-[0.12em]" style={{ color: V.red }}>YOUR {TOTAL_DAYS} DAYS</div>
      <div className="grid grid-cols-6 gap-1">
        {DAYS.map(({ day, kind }) => {
          const done = isDone(progress, day), review = kind === 'review'
          const cls = 'flex h-10 items-center justify-center text-[13px] font-extrabold'
          const style = done ? { background: V.green, color: '#fff' } : day === today ? { background: V.saff, color: V.navy } : review ? { background: V.redS, color: V.red } : { background: V.navyS, color: V.grey }
          const face = review && !done ? <><Mic size={12} className="mr-0.5" />{day}</> : day
          return unlocked(day)
            ? <Link key={day} href={`/challenge/${day}`} aria-label={`Day ${day}`} className={cls} style={style}>{face}</Link>
            : <span key={day} className={`${cls} opacity-60`} style={style}>{face}</span>
        })}
      </div>
    </div>
  )
}
