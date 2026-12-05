'use client'

/* The challenge's front page: today's card (what the student home will show),
   the 30-day grid, and every day's title so the student sees the road. */

import Link from 'next/link'
import { Check, Lock, Play } from 'lucide-react'
import { DAYS, dayPlan, stepsOf, TOTAL_DAYS } from '@/data/challenge/days'
import { Ar, useFonts, V } from '../../viiza/_app/kit'
import { isDone, useProgress } from './progress'
import { card, Days, Page } from './ui'

export function Home({ locked }: { locked: number | null }) {
  useFonts()
  const { progress, unlocked, today, ready } = useProgress()
  const plan = dayPlan(today)!
  const minutes = stepsOf(plan).reduce((sum, s) => sum + s.min, 0)
  const started = (progress[today] ?? 0) > 0
  const finished = isDone(progress, TOTAL_DAYS)

  return (
    <Page tag={`${DAYS.filter(d => isDone(progress, d.day)).length} / ${TOTAL_DAYS}`}>
      {locked && (
        <div className={`${card} mb-3`} style={{ borderColor: V.red }}>
          <Ar className="text-[14px] font-bold leading-[1.8]">{`اليوم ${locked} يحتاج إلى كتاب LA KAART التفاعلي. اليوم الأول مجاني.`}</Ar>
          <Link href="/lakart#signin" className="mt-2 block border-2 px-4 py-2 text-center text-[14px] font-extrabold" style={{ borderColor: V.navy, color: V.navy }}>
            Sign in to LA KAART
          </Link>
        </div>
      )}

      <div className="p-4 text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.red}` }}>
        <div className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: V.saff }}>
          {finished ? 'CHALLENGE COMPLETE' : `DAY ${today} · ABOUT ${minutes} MINUTES`}
        </div>
        <h1 className="mt-1 text-[26px] font-extrabold leading-tight" style={{ color: '#fff' }}>{plan.title}</h1>
        <Ar className="mt-1 text-[14px] font-bold text-white/85">{plan.goal}</Ar>
        <Link href={`/challenge/${today}`} className="mt-4 flex items-center justify-center gap-2 px-4 py-3 text-[14px] font-extrabold" style={{ background: V.saff, color: V.navy }}>
          <Play size={17} /> {!ready ? 'Open' : finished ? 'Do it again' : started ? `Continue day ${today}` : `Start day ${today}`}
        </Link>
      </div>

      <Days progress={progress} today={today} unlocked={unlocked} />

      <ol className="mt-3 space-y-1.5">
        {DAYS.map(d => {
          const open = unlocked(d.day), done = isDone(progress, d.day)
          const row = (
            <>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center text-[13px] font-extrabold text-white" style={{ background: done ? V.green : d.kind === 'review' ? V.red : V.navy }}>
                {done ? <Check size={18} /> : d.day}
              </span>
              <span className="min-w-0 flex-1 text-[14px] font-extrabold">{d.title}</span>
              {!open && <Lock size={15} color={V.grey} className="shrink-0" />}
            </>
          )
          const cls = 'flex items-center gap-3 border bg-white p-2.5'
          return (
            <li key={d.day}>
              {open
                ? <Link href={`/challenge/${d.day}`} className={cls} style={{ borderColor: V.line }}>{row}</Link>
                : <div className={`${cls} opacity-55`} style={{ borderColor: V.line }}>{row}</div>}
            </li>
          )
        })}
      </ol>
    </Page>
  )
}
