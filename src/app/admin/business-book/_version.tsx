'use client'

import { createContext, useContext } from 'react'
import { bizVersion, type BizVersion } from '@/data/business-book/units'

/**
 * The MODIIR version being rendered ('general', 'sales', ...; docs/MODIIR_SERIES.md). The page picks it from `?v=` and
 * every page component reads it here, so no component names a version and a new one only needs registering in
 * data/business-book/units.ts.
 */
const Ctx = createContext<BizVersion>(bizVersion())
export const BizVersionProvider = Ctx.Provider
export const useBizVersion = () => useContext(Ctx)
