'use client'

/* LearningTab — CRM student profile: the message the student sees on their
   home page, and what they actually did on the platform, newest first. */

import { useState } from 'react'
import { Loader2, Save } from 'lucide-react'
import { ACTIVITY_LABEL, SINP, fmtDate } from '../_parts'

export default function LearningTab({ activity, message, setMessage, saveMessage, msgBusy }: {
  activity: { event_type: string; entity_title: string | null; created_at: string }[]
  message: string
  setMessage: (v: string) => void
  saveMessage: () => void
  msgBusy: boolean
}) {
  const [all, setAll] = useState(false)
  return (
    <>
      <div className="border border-zinc-200 rounded-2xl p-4">
        <label htmlFor="student-message" className="block text-[13px] font-black text-zinc-800 mb-2">رسالة تظهر للطالب في فضائه</label>
        <div className="flex flex-wrap gap-2">
          <input id="student-message" value={message} onChange={e => setMessage(e.target.value)} placeholder="مثال: أحسنت! ركّز هذا الأسبوع على المحادثة" className={`${SINP} flex-1 min-w-[14rem]`} />
          <button onClick={saveMessage} disabled={msgBusy} className="px-4 py-2 rounded-lg bg-black text-white font-bold text-[13px] flex items-center gap-2 disabled:opacity-50">
            {msgBusy ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} حفظ
          </button>
        </div>
      </div>

      <div className="border border-zinc-200 rounded-2xl">
        <div className="px-4 py-3 border-b border-zinc-200 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[13px] font-black text-zinc-800">النشاط داخل المنصة</span>
          {activity[0] && <span className="text-[12px] text-zinc-500">آخر نشاط: {fmtDate(activity[0].created_at)}</span>}
        </div>
        {activity.length === 0 ? <p className="px-4 py-5 text-[13px] text-zinc-400">لا يوجد نشاط بعد.</p> : (
          <ul className="divide-y divide-zinc-100">
            {(all ? activity : activity.slice(0, 8)).map((a, i) => (
              <li key={i} className="px-4 py-2 flex flex-wrap justify-between gap-x-3 text-[13px]">
                <span className="text-zinc-800">{ACTIVITY_LABEL[a.event_type] ?? a.event_type}{a.entity_title ? `: ${a.entity_title}` : ''}</span>
                <span className="text-[11.5px] text-zinc-400">{new Date(a.created_at).toLocaleString('ar-MA', { dateStyle: 'medium', timeStyle: 'short' })}</span>
              </li>
            ))}
          </ul>
        )}
        {activity.length > 8 && (
          <button onClick={() => setAll(v => !v)} className="w-full py-2 border-t border-zinc-100 text-[12.5px] font-bold text-zinc-600">{all ? 'عرض أقل' : `عرض آخر ${activity.length}`}</button>
        )}
      </div>
    </>
  )
}
