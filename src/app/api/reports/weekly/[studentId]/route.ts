import { NextResponse, type NextRequest } from 'next/server'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { waConfigured } from '@/lib/whatsapp'
import { fileName, loadWeeklyReport, markSent, openBrowser, renderPdf, sendReport } from '@/lib/weekly-report-server'

/** One student's weekly report, for staff: GET downloads the PDF, POST sends it on WhatsApp. */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

async function staffDb(req: NextRequest): Promise<SupabaseClient | NextResponse> {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceKey) return NextResponse.json({ error: 'Server not configured.' }, { status: 500 })
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey, { auth: { persistSession: false } })
  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim()
  if (!token) return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 })
  const { data: caller, error } = await db.auth.getUser(token)
  if (error || !caller?.user) return NextResponse.json({ error: 'Session invalid.' }, { status: 401 })
  const { data: profile } = await db.from('profiles').select('role, is_admin').eq('id', caller.user.id).maybeSingle()
  const isStaff = profile?.role === 'founder' || profile?.role === 'assistant' || profile?.is_admin === true
  return isStaff ? db : NextResponse.json({ error: 'Staff only.' }, { status: 403 })
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

async function handle(req: NextRequest, studentId: string, send: boolean) {
  const db = await staffDb(req)
  if (db instanceof NextResponse) return db
  if (!UUID.test(studentId)) return NextResponse.json({ error: 'Student not found.' }, { status: 404 })
  if (send && !waConfigured()) return NextResponse.json({ error: 'whatsapp_not_configured' }, { status: 409 })

  const week = await loadWeeklyReport(db, studentId)
  if (!week) return NextResponse.json({ error: 'Student not found.' }, { status: 404 })
  if (send && !week.phone) return NextResponse.json({ error: 'no_phone' }, { status: 409 })

  const browser = await openBrowser()
  try {
    const pdf = await renderPdf(browser, week.report)
    if (!send) {
      return new NextResponse(new Uint8Array(pdf), {
        headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${fileName(week.report)}"`, 'Cache-Control': 'no-store' },
      })
    }
    const ok = await sendReport(week.phone!, week.report, pdf)
    if (ok) await markSent(db, studentId, week.report)
    return NextResponse.json({ sent: ok }, { status: ok ? 200 : 502 })
  } finally { await browser.close() }
}

export const GET = (req: NextRequest, { params }: { params: { studentId: string } }) => handle(req, params.studentId, false)
export const POST = (req: NextRequest, { params }: { params: { studentId: string } }) => handle(req, params.studentId, true)
