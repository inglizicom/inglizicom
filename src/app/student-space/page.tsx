'use client'

/* Which student space to open. The redesign is rolled out student by student
   (migration 071): chosen students get NewSpace, everyone else keeps
   classic/ClassicSpace, and a founder can later turn the new one on for all.

   The login screen of an unknown device is the classic one; once the code is
   known, this switches to that student's version. If the server cannot be
   asked, the student keeps the last answer, or the classic space.

   The public demo (?demo=1) shows the classic space; &new=1 shows the new one. */

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import InstallAppBanner from '@/components/InstallAppBanner'
import { isDemo } from '@/lib/demo'
import { cachedNewSpace, fetchNewSpace } from '@/lib/student-space-rollout'
import { PortalErrorBoundary, TOKEN_KEY } from './_shared'
import ClassicSpace from './classic/ClassicSpace'
import NewSpace from './NewSpace'

const Blank = () => <div className="min-h-screen bg-[#2a1d12] flex items-center justify-center"><Loader2 className="animate-spin text-[#facc15]" size={28} /></div>

export default function StudentSpacePage() {
  return (
    <PortalErrorBoundary>
      <Suspense fallback={<Blank />}><Switch /></Suspense>
      <InstallAppBanner />
    </PortalErrorBoundary>
  )
}

function Switch() {
  const sp = useSearchParams()
  const [isNew, setNew] = useState<boolean | null>(null)
  const asked = useRef('')

  async function choose(token: string) {
    const t = token.trim().toUpperCase()
    if (asked.current === t) return
    asked.current = t
    const cached = cachedNewSpace(t)
    if (cached !== null) setNew(cached)
    const fresh = await fetchNewSpace(t)
    if (asked.current !== t) return
    setNew(prev => fresh ?? cached ?? prev ?? false)
  }

  useEffect(() => {
    if (isDemo()) { setNew(sp.get('new') === '1'); return }
    let token: string | null = sp.get('token')
    if (!token) { try { token = localStorage.getItem(TOKEN_KEY) } catch {} }
    if (token) choose(token)
    else setNew(false)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (isNew === null) return <Blank />
  const onSession = (t: string) => { if (!isDemo()) choose(t) }
  return isNew ? <NewSpace onSession={onSession} /> : <ClassicSpace onSession={onSession} />
}
