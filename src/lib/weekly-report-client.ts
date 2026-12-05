/** Browser side of the weekly report: asks the staff API for one student's PDF, or to send it. */
import { supabase } from './supabase'

async function call(studentId: string, method: 'GET' | 'POST'): Promise<Response> {
  const { data: { session } } = await supabase.auth.getSession()
  const res = await fetch(`/api/reports/weekly/${studentId}`, {
    method, headers: { Authorization: `Bearer ${session?.access_token ?? ''}` },
  })
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: '' }))
    throw new Error(error === 'whatsapp_not_configured' ? 'واتساب غير مربوط بعد. حمّل الملف وأرسله يدويًا.'
      : error === 'no_phone' ? 'لا يوجد رقم هاتف لهذا الطالب.'
      : method === 'POST' ? 'لم يقبل واتساب الرسالة. تأكد من الموافقة على القالب.' : 'تعذّر إنشاء التقرير.')
  }
  return res
}

export async function downloadWeeklyReport(studentId: string): Promise<void> {
  const res = await call(studentId, 'GET')
  const url = URL.createObjectURL(await res.blob())
  const a = document.createElement('a')
  a.href = url
  a.download = res.headers.get('Content-Disposition')?.match(/filename="([^"]+)"/)?.[1] ?? 'weekly-report.pdf'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

export async function sendWeeklyReport(studentId: string): Promise<void> {
  await call(studentId, 'POST')
}
