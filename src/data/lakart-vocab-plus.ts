/** LA KAART vocabulary book, extra content by unit (Starter 101-108, Lessons 1-25). */
import type { KUnit } from './lakart-vocab-types.ts'
import { K1 } from './lakart-vocab-1.ts'
import { K2 } from './lakart-vocab-2.ts'
import { K3 } from './lakart-vocab-3.ts'
import { K4 } from './lakart-vocab-4.ts'
import { K5 } from './lakart-vocab-5.ts'

export type { KUnit, KItem } from './lakart-vocab-types.ts'
export const KPLUS: Record<number, KUnit> = { ...K1, ...K2, ...K3, ...K4, ...K5 }
