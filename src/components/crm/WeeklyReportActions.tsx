'use client'

/* The two weekly-report actions in a student's file: download last week's PDF, or send it on WhatsApp. */

import { useState } from 'react'
import { FileText, Loader2, Send } from 'lucide-react'
import { downloadWeeklyReport, sendWeeklyReport } from '@/lib/weekly-report-client'

export default function WeeklyReportActions({ studentId, name, className }: { studentId: string; name: string; className: string }) {
  const [busy, setBusy] = useState<'get' | 'send' | null>(null)

  async function run(kind: 'get' | 'send') {
    if (kind === 'send' && !window.confirm(`إرسال تقرير الأسبوع إلى ${name} على واتساب؟`)) return
    setBusy(kind)
    try {
      if (kind === 'get') await downloadWeeklyReport(studentId)
      else { await sendWeeklyReport(studentId); window.alert('أُرسل التقرير.') }
    } catch (e) { window.alert(e instanceof Error ? e.message : 'تعذّر تنفيذ الطلب.') }
    finally { setBusy(null) }
  }

  const style = `${className} border-zinc-200 text-zinc-700 hover:bg-zinc-50 disabled:opacity-50`
  return (
    <>
      <button onClick={() => run('get')} disabled={!!busy} className={style}>
        {busy === 'get' ? <Loader2 size={14} className="animate-spin" /> : <FileText size={14} />} تقرير الأسبوع
      </button>
      <button onClick={() => run('send')} disabled={!!busy} className={style} aria-label="إرسال تقرير الأسبوع على واتساب" title="إرسال تقرير الأسبوع على واتساب">
        {busy === 'send' ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
      </button>
    </>
  )
}
