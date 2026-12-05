'use client'

/* Where the student is in the challenge, kept on this device: steps finished
   per day. A day opens when the day before it is finished. `?open=1` lifts that
   order for whoever is reviewing the course (it lasts for the browser tab); it
   never lifts the book access that the day page checks on the server. */

import { useEffect, useState } from 'react'
import { DAYS, stepsOf, TOTAL_DAYS } from '@/data/challenge/days'

const KEY = 'shortcut.progress'
const OPEN = 'shortcut.open'

export type Progress = Record<number, number>

function read(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}') as Progress
    // The Day 1 demo kept its own counter.
    const demo = Number(localStorage.getItem('shortcut.day1')) || 0
    if (demo > (saved[1] ?? 0)) saved[1] = demo
    return saved
  } catch { return {} }
}

export const isDone = (p: Progress, day: number) => {
  const plan = DAYS[day - 1]
  return !!plan && (p[day] ?? 0) >= stepsOf(plan).length
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({})
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setProgress(read())
    try {
      if (new URLSearchParams(window.location.search).get('open') === '1') sessionStorage.setItem(OPEN, '1')
      setOpen(sessionStorage.getItem(OPEN) === '1')
    } catch {}
    setReady(true)
  }, [])

  const save = (day: number, steps: number) => {
    const next = { ...read(), [day]: Math.max(steps, read()[day] ?? 0) }
    setProgress(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
  }

  const unlocked = (day: number) => open || day === 1 || isDone(progress, day - 1)
  const today = DAYS.find(d => !isDone(progress, d.day))?.day ?? TOTAL_DAYS

  return { progress, save, unlocked, today, ready }
}
