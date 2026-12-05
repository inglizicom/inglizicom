import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { waConfigured } from '@/lib/whatsapp'
import { alreadySent, loadWeeklyReport, markSent, openBrowser, renderPdf, sendReport } from '@/lib/weekly-report-server'

/**
 * The Monday job (vercel.json): every active, enrolled student with a phone gets
 * last week's report as a PDF on WhatsApp.
 *
 * It sends nothing until WEEKLY_REPORT_ENABLED=1 is set (and the WhatsApp keys
 * and the approved template exist). Switched off, or with ?dry=1, it only says
 * how many students would get it. A week is never sent twice to one student, so
 * a run cut short by the time limit can simply be run again.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 300

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret) return NextResponse.json({ error: 'cron secret not configured' }, { status: 500 })
  if (req.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceKey) return NextResponse.json({ error: 'SUPABASE_SERVICE_ROLE_KEY missing' }, { status: 500 })
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey, { auth: { persistSession: false } })

  const { data, error } = await db.from('crm_students')
    .select('id, phone_number, lms_enrollments!inner(course_id)').eq('is_active', true).is('deleted_at', null)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const students = (data ?? []).filter(s => (s.phone_number ?? '').replace(/\D/g, '').length >= 9)

  const enabled = process.env.WEEKLY_REPORT_ENABLED === '1' && waConfigured()
  if (!enabled || new URL(req.url).searchParams.get('dry') === '1') {
    return NextResponse.json({ ok: true, enabled, would_send_to: students.length, sent: 0 })
  }

  const started = Date.now()
  let sent = 0, skipped = 0, failed = 0, left = 0
  const browser = await openBrowser()
  try {
    for (const [i, s] of students.entries()) {
      if (Date.now() - started > (maxDuration - 30) * 1000) { left = students.length - i; break }
      try {
        const week = await loadWeeklyReport(db, s.id)
        if (!week?.phone || await alreadySent(db, s.id, week.report)) { skipped++; continue }
        if (await sendReport(week.phone, week.report, await renderPdf(browser, week.report))) {
          await markSent(db, s.id, week.report); sent++
        } else failed++
      } catch (e) { console.error('[weekly-report]', s.id, e); failed++ }
    }
  } finally { await browser.close() }

  return NextResponse.json({ ok: true, enabled, students: students.length, sent, skipped, failed, left })
}
