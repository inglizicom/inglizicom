/**
 * The student's weekly report: what the seven days before today held — the days
 * they came in and the days they did not, what they finished, what they missed,
 * and what to do next. Pure functions (no Supabase, no network) so the numbers
 * are unit-tested; the server module feeds them rows and prints the HTML to PDF.
 *
 * Days are Morocco business days (Africa/Casablanca).
 */
import { addDays, businessToday } from './enrollment-metrics.ts'

export const REPORT_DAYS = 7

/** The week a report made on `today` covers: the seven days ending yesterday. */
export function reportWeek(today: string): { from: string; to: string; days: string[] } {
  const days = Array.from({ length: REPORT_DAYS }, (_, i) => addDays(today, i - REPORT_DAYS))
  return { from: days[0], to: days[REPORT_DAYS - 1], days }
}

export interface WeeklyRows {
  /** student_activity of the week. */
  activity: { event_type: string; entity_title: string | null; created_at: string }[]
  /** The latest activity ever, for "last seen". */
  lastActivityAt: string | null
  /** Every lesson of the student's course, in course order. */
  lessons: { id: string; title: string }[]
  /** All of the student's lesson progress. */
  progress: { lesson_id: string; status: string; opened_at: string | null; completed_at: string | null }[]
  quizzes: { score: number; total: number; passed: boolean; created_at: string }[]
  exams: { passed: boolean; created_at: string }[]
  conversations: { created_at: string; reviewed_at: string | null }[]
  attendance: { status: string; starts_at: string; title: string | null }[]
}

export interface WeeklyReport {
  name: string
  from: string
  to: string
  days: { date: string; active: boolean }[]
  daysActive: number
  daysMissed: number
  /** Whole days since the student last did anything; null = never. */
  idleDays: number | null
  lessonsDone: string[]
  lessonsUnfinished: string[]
  quizzes: { taken: number; average: number | null; failed: number }
  exams: { passed: number; failed: number }
  videos: number
  games: number
  conversations: { sent: number; corrected: number }
  classes: { attended: number; missed: string[]; excused: number }
  next: string[]
  progress: { done: number; total: number }
}

const dayOf = (iso: string) => businessToday(new Date(iso))
const unique = <T,>(list: T[]) => Array.from(new Set(list))

export function buildWeeklyReport(name: string, today: string, rows: WeeklyRows): WeeklyReport {
  const week = reportWeek(today)
  const inWeek = (iso: string | null | undefined): boolean => {
    if (!iso) return false
    const d = dayOf(iso)
    return d >= week.from && d <= week.to
  }
  const activity = rows.activity.filter(a => inWeek(a.created_at))
  const seen = new Set(activity.map(a => dayOf(a.created_at)))
  const days = week.days.map(date => ({ date, active: seen.has(date) }))
  const daysActive = days.filter(d => d.active).length

  const title = new Map(rows.lessons.map(l => [l.id, l.title]))
  const named = (ids: string[]) => unique(ids.map(id => title.get(id)).filter((t): t is string => !!t))
  const done = new Set(rows.progress.filter(p => p.status === 'completed').map(p => p.lesson_id))

  const quizzes = rows.quizzes.filter(q => inWeek(q.created_at) && q.total > 0)
  const exams = rows.exams.filter(e => inWeek(e.created_at))
  const attendance = rows.attendance.filter(a => inWeek(a.starts_at))
  const idle = rows.lastActivityAt
    ? Math.max(0, Math.round((Date.parse(today) - Date.parse(dayOf(rows.lastActivityAt))) / 86_400_000))
    : null

  return {
    name, from: week.from, to: week.to, days, daysActive, daysMissed: REPORT_DAYS - daysActive, idleDays: idle,
    lessonsDone: named(rows.progress.filter(p => inWeek(p.completed_at)).map(p => p.lesson_id)),
    lessonsUnfinished: named(rows.progress.filter(p => !done.has(p.lesson_id) && inWeek(p.opened_at)).map(p => p.lesson_id)),
    quizzes: {
      taken: quizzes.length,
      average: quizzes.length ? Math.round(quizzes.reduce((s, q) => s + (q.score / q.total) * 100, 0) / quizzes.length) : null,
      failed: quizzes.filter(q => !q.passed).length,
    },
    exams: { passed: exams.filter(e => e.passed).length, failed: exams.filter(e => !e.passed).length },
    videos: unique(activity.filter(a => a.event_type === 'watched_video').map(a => a.entity_title ?? a.created_at)).length,
    games: activity.filter(a => a.event_type === 'vocab_game' || a.event_type === 'completed_challenge').length,
    conversations: {
      sent: rows.conversations.filter(c => inWeek(c.created_at)).length,
      corrected: rows.conversations.filter(c => inWeek(c.reviewed_at)).length,
    },
    classes: {
      attended: attendance.filter(a => a.status === 'present' || a.status === 'late').length,
      missed: attendance.filter(a => a.status === 'absent').map(a => a.title || 'حصة مباشرة'),
      excused: attendance.filter(a => a.status === 'excused').length,
    },
    next: rows.lessons.filter(l => !done.has(l.id)).slice(0, 3).map(l => l.title),
    progress: { done: rows.lessons.filter(l => done.has(l.id)).length, total: rows.lessons.length },
  }
}

/** One honest line about the week. */
export function verdict(r: WeeklyReport): string {
  if (r.daysActive === 0) return 'لم تدخل هذا الأسبوع. عشر دقائق اليوم تكفي لتعود إلى الطريق.'
  if (r.daysActive >= 5) return 'أسبوع قوي. الاستمرار هو ما يصنع الفرق، واصل.'
  if (r.daysActive >= 3) return 'أسبوع جيد. أضف يومين وستلاحظ الفرق في كلامك.'
  return 'بداية قليلة هذا الأسبوع. حدّد وقتا ثابتا كل يوم، ولو ربع ساعة.'
}

/** The three short values the WhatsApp template's body takes. */
export function templateParams(r: WeeklyReport): string[] {
  return [r.name.trim().split(/\s+/)[0] || r.name, String(r.daysActive), String(r.lessonsDone.length)]
}

/* ── The page the PDF is printed from ─────────────────────────────── */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const dayName = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('ar-MA', { weekday: 'long', timeZone: 'UTC' })
const dayMonth = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('ar-MA', { day: 'numeric', month: 'long', timeZone: 'UTC' })

const list = (items: string[], empty: string) =>
  items.length ? `<ul>${items.map(i => `<li><bdi>${esc(i)}</bdi></li>`).join('')}</ul>` : `<p class="none">${empty}</p>`

export function reportHtml(r: WeeklyReport): string {
  const figure = (value: string | number, label: string) => `<div class="fig"><b>${value}</b><span>${label}</span></div>`
  const missed = [
    ...r.days.filter(d => !d.active).length ? [`أيام لم تدخل فيها: ${r.days.filter(d => !d.active).map(d => dayName(d.date)).join('، ')}`] : [],
    ...r.classes.missed.map(c => `حصة مباشرة غبت عنها: ${c}`),
    ...r.lessonsUnfinished.map(l => `درس فتحته ولم تُكمله: ${l}`),
    ...r.quizzes.failed ? [`اختبارات تحتاج إعادة: ${r.quizzes.failed}`] : [],
    ...r.exams.failed ? [`امتحانات وحدة لم تنجح فيها بعد: ${r.exams.failed}`] : [],
  ]
  const percent = r.progress.total ? Math.round((r.progress.done / r.progress.total) * 100) : 0
  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 0 }
  * { box-sizing: border-box; margin: 0; padding: 0 }
  body { font-family: 'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif; color: #0F1240; font-size: 12.5px; line-height: 1.7; -webkit-print-color-adjust: exact; print-color-adjust: exact }
  header { background: #0F1240; color: #fff; padding: 20px 34px; border-bottom: 6px solid #A3262A; display: flex; justify-content: space-between; align-items: flex-end }
  header small { color: #F2B705; font-weight: 700; display: block }
  header h1 { font-size: 22px }
  main { padding: 20px 34px }
  h2 { font-size: 14px; border-bottom: 2px solid #0F1240; padding-bottom: 3px; margin: 16px 0 8px }
  .verdict { background: #F5EFE3; border-right: 5px solid #F2B705; padding: 10px 14px; font-weight: 600; font-size: 13.5px }
  .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px }
  .week div { text-align: center; padding: 8px 2px; border: 1px solid #E2DACB }
  .week div.on { background: #0E6B4E; border-color: #0E6B4E; color: #fff }
  .week b { display: block; font-size: 12px } .week span { font-size: 10px; opacity: .85 }
  .figs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 10px }
  .fig { border: 1px solid #E2DACB; padding: 8px; text-align: center }
  .fig b { display: block; font-size: 20px } .fig span { font-size: 10.5px; color: #55587A }
  ul { padding-right: 16px } li { margin-bottom: 2px; break-inside: avoid }
  .none { color: #55587A }
  .bar { height: 10px; background: #EFE8DA } .bar i { display: block; height: 10px; background: #F2B705 }
  section { break-inside: avoid }
  footer { padding: 14px 34px; color: #55587A; font-size: 10.5px; border-top: 1px solid #E2DACB }
</style></head><body>
<header>
  <div><small>إنجليزي.كوم · التقرير الأسبوعي</small><h1><bdi>${esc(r.name)}</bdi></h1></div>
  <div>${dayMonth(r.from)} – ${dayMonth(r.to)}</div>
</header>
<main>
  <p class="verdict">${verdict(r)}</p>
  <section><h2>أيامك هذا الأسبوع</h2>
    <div class="week">${r.days.map(d => `<div class="${d.active ? 'on' : ''}"><b>${dayName(d.date)}</b><span>${d.active ? 'دخلت' : 'لم تدخل'}</span></div>`).join('')}</div>
    <div class="figs">
      ${figure(`${r.daysActive} من ${REPORT_DAYS}`, 'أيام دخلت فيها')}
      ${figure(r.daysMissed, 'أيام لم تدخل فيها')}
      ${figure(r.lessonsDone.length, 'دروس أكملتها')}
      ${figure(r.quizzes.average == null ? '—' : `${r.quizzes.average}%`, `معدل الاختبارات (${r.quizzes.taken})`)}
      ${figure(r.videos, 'فيديوهات شاهدتها')}
      ${figure(r.games, 'تمارين وألعاب')}
      ${figure(r.conversations.sent, `محادثات أرسلتها · صُحّح ${r.conversations.corrected}`)}
      ${figure(r.classes.attended, 'حصص مباشرة حضرتها')}
    </div>
  </section>
  <section><h2>ما تعلّمته</h2>${list(r.lessonsDone, 'لم تُكمل درسا هذا الأسبوع.')}
    ${r.exams.passed ? `<p>امتحانات وحدة نجحت فيها: <b>${r.exams.passed}</b></p>` : ''}
  </section>
  <section><h2>ما فاتك</h2>${list(missed, 'لم يفتك شيء. ممتاز.')}</section>
  <section><h2>خطتك للأسبوع القادم</h2>${list(r.next, r.progress.total ? 'أكملت كل دروس دورتك.' : 'افتح منصتك وتابع من حيث توقفت.')}</section>
  ${r.progress.total ? `<section><h2>تقدمك في الدورة: ${r.progress.done} من ${r.progress.total} درسا (${percent}%)</h2><div class="bar"><i style="width:${percent}%"></i></div></section>` : ''}
</main>
<footer>student.inglizi.com · هذا التقرير يُحسب آليا من نشاطك على المنصة وحضورك في الحصص.</footer>
</body></html>`
}
