'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, ShieldAlert } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import { StaffContext, type StaffProfile } from '@/lib/staff-context'

type State = 'checking' | 'allowed' | 'denied' | 'blocked' | 'unauthenticated'

/** Shared auth gate.
 *
 * Modes:
 *   - 'staff'  — allow founder OR assistant (used by /sales/*)
 *   - 'founder' — allow founder only (used by /admin/*)
 *
 * If a non-founder hits a 'founder'-only area, they are redirected to /sales
 * instead of seeing an access-denied screen, which is friendlier for daily
 * use. Founders denied for any reason still get the diagnostic screen.
 *
 * Demo bypass: pass `demo={true}` prop (set by admin layout when `?demo=1`
 * or `?_admin=1` on /admin/level1-book) to preview without login
 * via a fake founder profile.
 *
 * Exposes the resolved profile via StaffContext for nested pages. */
export default function StaffGuard({
  children, mode = 'staff', loginNext, demo = false,
}: {
  children:    React.ReactNode
  mode?:       'staff' | 'founder'
  loginNext?:  string
  demo?:       boolean
}) {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [state, setState] = useState<State>('checking')
  const [staff, setStaff] = useState<StaffProfile | null>(null)
  const [diag, setDiag]   = useState<{ userId?: string; email?: string; role?: string; isAdmin?: boolean; error?: string } | null>(null)
  const [demoInitialized, setDemoInitialized] = useState(false)

  // Demo mode: immediate check (runs once in useEffect)
  useEffect(() => {
    if (demo && !demoInitialized) {
      const demoStaff: StaffProfile = {
        id: 'demo-founder',
        email: 'demo@inglizi.com',
        role: 'founder',
        isAdmin: true,
      }
      setStaff(demoStaff)
      setState('allowed')
      setDiag({ userId: 'demo-founder', email: 'demo@inglizi.com', role: 'founder', isAdmin: true })
      setDemoInitialized(true)
    }
  }, [demo, demoInitialized])

  // Normal auth check
  useEffect(() => {
    if (demo) return // Skip if demo mode already handled
    if (loading) return
    if (!user) { setState('unauthenticated'); return }
    let cancelled = false
    supabase
      .from('profiles')
      .select('id, email, is_admin, role, blocked')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return
        if ((data as { blocked?: boolean } | null)?.blocked) { setState('blocked'); return }
        const role: StaffProfile['role'] = (data?.role as any) ?? 'student'
        const isAdmin = !!data?.is_admin
        const effectiveRole: StaffProfile['role'] =
          role === 'student' && isAdmin ? 'founder' : role
        const isFounder   = effectiveRole === 'founder'
        const isStaff     = isFounder || effectiveRole === 'assistant'

        setDiag({ userId: user.id, email: user.email ?? undefined, role: effectiveRole, isAdmin, error: error?.message })

        if (mode === 'founder' && !isFounder) {
          if (isStaff) {
            router.replace('/sales')
            return
          }
          setState('denied'); return
        }
        if (mode === 'staff' && !isStaff) {
          setState('denied'); return
        }

        setStaff({
          id:      user.id,
          email:   user.email ?? null,
          role:    effectiveRole,
          isAdmin,
        })
        setState('allowed')
      })
    return () => { cancelled = true }
  }, [user, loading, mode, router, demo])

  useEffect(() => {
    if (state === 'unauthenticated') {
      const host = typeof window !== 'undefined' ? window.location.hostname : ''
      const isAdminDomain = host === 'admin.inglizi.com' || host.startsWith('admin.localhost')
      const loginPath = isAdminDomain
        ? '/crm-login'
        : '/login?next=' + encodeURIComponent(loginNext ?? '/sales')
      router.replace(loginPath)
    }
  }, [state, router, loginNext])

  if (state === 'checking' || state === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex items-center gap-3 text-gray-500">
          <Loader2 size={18} className="animate-spin" />
          <span className="text-sm font-semibold">Checking access…</span>
        </div>
      </div>
    )
  }

  if (state === 'blocked') {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#F1F5FB] px-4">
        <div className="max-w-md w-full bg-white rounded-[24px] border border-slate-200 p-8 text-center shadow-[0_10px_28px_-12px_rgba(30,58,138,.24)]">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-rose-50 flex items-center justify-center">
            <ShieldAlert size={26} className="text-rose-500" />
          </div>
          <h1 className="text-[#1E3A8A] font-extrabold text-lg mb-1">تم إيقاف هذا الحساب</h1>
          <p className="text-slate-500 text-sm mb-6">تواصل مع إدارة إنجليزي.كوم إذا كنت تعتقد أن هذا خطأ.</p>
          <button
            onClick={async () => { await supabase.auth.signOut(); router.replace('/') }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-l from-blue-600 to-blue-800 text-white text-sm font-bold"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>
    )
  }

  if (state === 'denied') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4 py-10">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-50 flex items-center justify-center">
              <ShieldAlert size={26} className="text-red-500" />
            </div>
            <h1 className="text-gray-900 font-black text-lg mb-1">Access denied</h1>
            <p className="text-gray-500 text-sm mb-5">
              {mode === 'founder'
                ? 'This area is for the founder only.'
                : 'This area is for Inglizi staff only.'}
            </p>
          </div>

          {diag && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-5 text-xs font-mono text-gray-700 space-y-1">
              <div className="font-bold text-gray-900 mb-2 text-sm">Debug info</div>
              <div><span className="text-gray-400">User ID:</span> {diag.userId}</div>
              <div><span className="text-gray-400">Email:</span> {diag.email || '—'}</div>
              <div><span className="text-gray-400">Role:</span> {diag.role}</div>
              <div><span className="text-gray-400">is_admin:</span> {String(diag.isAdmin)}</div>
              {diag.error && <div className="text-red-600">Error: {diag.error}</div>}
              <div className="pt-2 mt-2 border-t border-gray-200 text-[11px] text-gray-500 font-sans">
                Run in the SQL editor:<br />
                <code className="text-[11px] text-gray-700">update profiles set role = &apos;assistant&apos; where id = &apos;{diag.userId}&apos;;</code>
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={() => router.replace('/')}
              className="px-5 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition"
            >
              Back to site
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <StaffContext.Provider value={staff}>
      {children}
    </StaffContext.Provider>
  )
}