import { NextResponse, type NextRequest } from 'next/server'

/**
 * admin.inglizi.com — CRM routing middleware
 *
 * On the admin subdomain every request is internally rewritten so the
 * CRM pages serve at clean paths. The browser URL never shows /sales.
 *
 * UNAUTHENTICATED flow (fixed):
 *   1. admin.inglizi.com/          → rewrite → /sales (StaffGuard runs)
 *   2. Not signed in               → StaffGuard → router.replace('/crm-login')
 *   3. admin.inglizi.com/crm-login → rewrite → /crm-login  ← unprotected ✓
 *   4. Enter code → sign in        → router.replace('/sales')
 *   5. admin.inglizi.com/sales     → passes through → CRM dashboard ✓
 */

const ADMIN_ROUTES: Record<string, string> = {
  '/':            '/sales',
  '/crm-login':   '/crm-login',   // CRM access gate — unprotected
  '/dashboard':   '/sales/dashboard',
  '/workspace':   '/sales/workspace',
  '/verify':      '/sales/verify',
  '/courses':     '/sales/courses',
  '/classes':     '/sales/classes',
  '/announcements': '/sales/announcements',
  '/gamification': '/sales/gamification',
  '/submissions': '/sales/submissions',
  '/bac-results': '/sales/bac-results',
  '/leads':       '/sales/leads',
  '/today':       '/sales/today',
  '/students':    '/sales/students',
  '/payments':    '/sales/payments',
  '/renewals':    '/sales/renewals',
  '/broadcast':   '/sales/broadcast',
  '/revenue':     '/sales/revenue',
  '/support':     '/sales/support',
  '/teachers':    '/sales/teachers',   // founders and assistants (058)
  '/notifications': '/sales/notifications',   // 062
  '/channels':      '/sales/channels',        // 063
  '/challenge-videos': '/sales/challenge-videos',   // 073
  '/shortcut':    '/sales/shortcut',            // 075
  '/books':       '/admin/books',
  '/games':       '/admin/games',
  '/vocab-book':  '/admin/vocab-book',
  '/level1-book': '/admin/level1-book',
  '/bac-pack': '/admin/bac-pack',
  '/everyday-book': '/admin/everyday-book',
  '/business-book': '/admin/business-book',
  '/business-book-v1': '/admin/business-book-v1',
  '/level2-book': '/admin/level2-book',
  '/viiza-speaking': '/admin/viiza-speaking',
  '/level2-workbook': '/admin/level2-workbook',
  '/level1-cards': '/admin/level1-cards',
  '/level1-vocab': '/admin/level1-vocab',
  '/level1-wordbook': '/admin/level1-wordbook',
  '/piirmi-wordbook': '/admin/piirmi-wordbook',
  '/piirmi-workbook': '/admin/piirmi-workbook',
  '/level1-workbook': '/admin/level1-workbook',
  '/level2-vocab': '/admin/level2-vocab',
  '/covers': '/admin/covers',
  '/shortcut-book': '/admin/shortcut-book',
  '/team':        '/admin/team',
  '/analytics':   '/admin/analytics',
  '/activity':    '/admin/activity',
  '/settings':    '/admin/settings',
}

/** PWA assets must resolve as-is on EVERY domain (main, student, admin) —
 *  otherwise the subdomain rewrites would swallow the service worker. */
function isPwaAsset(pathname: string): boolean {
  return (
    pathname === '/sw.js' ||
    pathname === '/manifest.webmanifest' ||
    pathname === '/offline' ||
    pathname.startsWith('/icons/')
  )
}

/** Images, audio and video from /public, also on every domain: on the admin
 *  domain /everyday-book/vocab/u01/wake-up.webp would otherwise match the
 *  /everyday-book route prefix and be rewritten to a page. No page route
 *  ends in one of these extensions. */
function isMediaFile(pathname: string): boolean {
  return /\.(png|jpe?g|webp|avif|gif|svg|ico|mp3|m4a|wav|ogg|mp4|webm)$/i.test(pathname)
}

export function middleware(request: NextRequest) {
  const host     = request.headers.get('host') ?? ''
  const pathname = request.nextUrl.pathname

  if (isPwaAsset(pathname) || isMediaFile(pathname)) return NextResponse.next()

  // ── Student portal subdomain ──────────────────────────────
  // student.inglizi.com (also space./my. as aliases) → /student-space
  const isStudent =
    host === 'student.inglizi.com' ||
    host === 'space.inglizi.com' ||
    host === 'my.inglizi.com' ||
    host.startsWith('student.localhost') ||
    request.nextUrl.searchParams.get('_student') === '1'

  if (isStudent) {
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/auth') ||
      pathname.startsWith('/certificate') ||   // public certificate/print page
      pathname.startsWith('/viiza') ||         // the interactive books: VIIZA (travel guide)
      pathname.startsWith('/piirmi') ||        // PIIRMI (everyday English)
      pathname.startsWith('/lakart') ||        // LA KAART (Level 1)
      pathname.startsWith('/mossafir') ||      // and MOSSAFIR (conversation, B1)
      pathname.startsWith('/student-space')
    ) {
      return NextResponse.next()
    }
    const url = request.nextUrl.clone()
    url.pathname = '/student-space'
    return NextResponse.rewrite(url)
  }

  // ── Teacher public directory + private workspace ──────────
  // teacher.inglizi.com/ is the public directory. /teacher/* stays guarded.
  const isTeacherHost =
    host === 'teacher.inglizi.com' ||
    host === 'teachers.inglizi.com' ||          // plural kept as an alias only
    host.startsWith('teacher.localhost') ||
    host.startsWith('teachers.localhost') ||
    request.nextUrl.searchParams.get('_teacher') === '1'

  if (isTeacherHost) {
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/auth') ||
      pathname.startsWith('/certificate') ||
      pathname.startsWith('/teacher')
    ) {
      return NextResponse.next()
    }
    if (pathname === '/') {
      const url = request.nextUrl.clone()
      url.pathname = '/teacher-showcase'
      return NextResponse.rewrite(url)
    }
    // Everything else maps under /teacher, so the browser URL stays clean:
    // teacher.inglizi.com/classes → /teacher/classes
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/teacher' : `/teacher${pathname}`
    return NextResponse.rewrite(url)
  }

  const isAdmin =
    host === 'admin.inglizi.com' ||
    host.startsWith('admin.localhost') ||
    request.nextUrl.searchParams.get('_admin') === '1' ||
    // The CRM's demo. The teacher space has its own ?demo=1 and must not be taken for it.
    (request.nextUrl.searchParams.get('demo') === '1' && !pathname.startsWith('/teacher'))

  if (!isAdmin) return NextResponse.next()

  // Next.js internals + auth callbacks pass through unchanged
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/auth')
  ) {
    return NextResponse.next()
  }

  // Already on an internal CRM path, or the public certificate page — pass through
  if (
    pathname.startsWith('/sales') ||
    pathname.startsWith('/admin/level1-book') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/crm-login') ||
    pathname.startsWith('/certificate')   // public certificate/print page (opened from CRM)
  ) {
    return NextResponse.next()
  }

  // Exact match in route table
  const target = ADMIN_ROUTES[pathname]
  if (target) {
    const url = request.nextUrl.clone()
    url.pathname = target
    return NextResponse.rewrite(url)
  }

  // Prefix match for dynamic sub-paths (/leads?add=1, /support/123, etc.)
  for (const [prefix, dest] of Object.entries(ADMIN_ROUTES)) {
    if (prefix.length > 1 && pathname.startsWith(prefix + '/')) {
      const url = request.nextUrl.clone()
      url.pathname = dest + pathname.slice(prefix.length)
      return NextResponse.rewrite(url)
    }
  }

  // Unknown path → CRM dashboard
  const url = request.nextUrl.clone()
  url.pathname = '/sales'
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
