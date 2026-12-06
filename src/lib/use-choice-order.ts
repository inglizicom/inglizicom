'use client'

/* The order a student sees a test's choices in: shuffled per opening, because
   most stored tests keep the right answer first. Display only — answers are
   still recorded by the stored index. */

import { useMemo } from 'react'

const shuffled = (n: number) => Array.from({ length: n }, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1])

export function useChoiceOrder(questions: { choices: string[] }[] | undefined): number[][] {
  return useMemo(() => (questions ?? []).map(q => shuffled(q.choices.length)), [questions])
}
