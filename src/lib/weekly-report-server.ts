/**
 * Server only: reads one student's week with the service-role client, prints the
 * report to PDF with headless Chrome (the only way Arabic comes out right), and
 * sends it on WhatsApp. Never import this from client code.
 */
import type { SupabaseClient } from '@supabase/supabase-js'
import { businessToday, casablancaWallTimeToIso } from './enrollment-metrics'
import { buildWeeklyReport, reportHtml, reportWeek, templateParams, type WeeklyReport, type WeeklyRows } from './weekly-report'
import { sendDocumentTemplate } from './whatsapp'

export async function loadWeeklyReport(db: SupabaseClient, studentId: string, today = businessToday()): Promise<{ report: WeeklyReport; phone: string | null } | null> {
  const week = reportWeek(today)
  const since = casablancaWallTimeToIso(week.from, '00:00')

  const { data: student, error } = await db.from('crm_students')
    .select('id, full_name, phone_number, deleted_at').eq('id', studentId).maybeSingle()
  if (error) throw new Error(error.message)
  if (!student || student.deleted_at) return null

  const rows = async <T>(query: PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T[]> => {
    const { data, error } = await query
    if (error) throw new Error(error.message)
    return (data ?? []) as T[]
  }

  const [activity, last, enrolled, progress, quizzes, exams, conversations, attendance] = await Promise.all([
    rows<WeeklyRows['activity'][number]>(db.from('student_activity').select('event_type, entity_title, created_at').eq('student_id', studentId).gte('created_at', since).limit(1000)),
    rows<{ created_at: string }>(db.from('student_activity').select('created_at').eq('student_id', studentId).order('created_at', { ascending: false }).limit(1)),
    rows<{ course_id: string }>(db.from('lms_enrollments').select('course_id').eq('student_id', studentId).order('enrolled_at', { ascending: false }).limit(1)),
    rows<WeeklyRows['progress'][number]>(db.from('lms_lesson_progress').select('lesson_id, status, opened_at, completed_at').eq('student_id', studentId)),
    rows<WeeklyRows['quizzes'][number]>(db.from('lms_quiz_results').select('score, total, passed, created_at').eq('student_id', studentId).gte('created_at', since)),
    rows<WeeklyRows['exams'][number]>(db.from('lms_unit_exam_results').select('passed, created_at').eq('student_id', studentId).gte('created_at', since)),
    rows<WeeklyRows['conversations'][number]>(db.from('lms_submissions').select('created_at, reviewed_at').eq('student_id', studentId)),
    rows<{ status: string; class_sessions: { starts_at: string; title: string | null } | null }>(
      db.from('class_attendance').select('status, class_sessions(starts_at, title)').eq('student_id', studentId)),
  ])

  let lessons: WeeklyRows['lessons'] = []
  if (enrolled[0]) {
    const modules = await rows<{ module_order: number; lms_lessons: { id: string; title: string; lesson_order: number }[] }>(
      db.from('lms_modules').select('module_order, lms_lessons(id, title, lesson_order)').eq('course_id', enrolled[0].course_id).order('module_order'))
    lessons = modules.flatMap(m => [...m.lms_lessons].sort((a, b) => a.lesson_order - b.lesson_order))
  }

  const report = buildWeeklyReport(student.full_name, today, {
    activity, lastActivityAt: last[0]?.created_at ?? null, lessons, progress, quizzes, exams, conversations,
    attendance: attendance.flatMap(a => (a.class_sessions ? [{ status: a.status, ...a.class_sessions }] : [])),
  })
  return { report, phone: student.phone_number }
}

/** A headless browser: the serverless Chromium in production, the installed Chrome on a developer's machine. */
export async function openBrowser() {
  const puppeteer = (await import('puppeteer-core')).default
  if (process.env.CHROME_PATH || process.platform !== 'linux') {
    const executablePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    return puppeteer.launch({ executablePath, headless: true })
  }
  const chromium = (await import('@sparticuz/chromium')).default
  return puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true })
}

export async function renderPdf(browser: Awaited<ReturnType<typeof openBrowser>>, report: WeeklyReport): Promise<Buffer> {
  const page = await browser.newPage()
  try {
    // 'load' covers the stylesheet; fonts.ready then waits for the Arabic web font.
    await page.setContent(reportHtml(report), { waitUntil: 'load', timeout: 20_000 })
    await page.evaluate(() => document.fonts.ready.then(() => true))
    return Buffer.from(await page.pdf({ format: 'A4', printBackground: true }))
  } finally { await page.close() }
}

export const fileName = (r: WeeklyReport) => `inglizi-weekly-${r.to}.pdf`

export function sendReport(phone: string, report: WeeklyReport, pdf: Buffer): Promise<boolean> {
  return sendDocumentTemplate(
    phone, process.env.WHATSAPP_TPL_WEEKLY || 'weekly_report', 'ar', templateParams(report),
    { bytes: pdf, filename: fileName(report), mime: 'application/pdf' },
  )
}

/** One mark per student per week, so a week is never sent twice. It also shows in the student's bell. */
export const weekKey = (r: WeeklyReport) => `weekly_report:${r.from}`

export async function alreadySent(db: SupabaseClient, studentId: string, r: WeeklyReport): Promise<boolean> {
  const { count, error } = await db.from('student_notifications').select('id', { count: 'exact', head: true })
    .eq('student_id', studentId).eq('dedupe_key', weekKey(r))
  if (error) throw new Error(error.message)
  return (count ?? 0) > 0
}

export async function markSent(db: SupabaseClient, studentId: string, r: WeeklyReport): Promise<void> {
  const { error } = await db.from('student_notifications').insert({
    student_id: studentId, type: 'weekly_report', title: 'تقريرك الأسبوعي',
    body: `أرسلنا إليك تقرير الأسبوع على واتساب: دخلت ${r.daysActive} من 7 أيام.`,
    tab: 'path', sent_whatsapp: true, dedupe_key: weekKey(r),
  })
  if (error && !/duplicate/i.test(error.message)) throw new Error(error.message)
}
