'use client'

/* ProgressTab — the student space's "progress" tab, split out of page.tsx.
   Weekly activity grid, streak and the overall progress bars.
   The page owns all state and data; this file only draws the tab from
   the values it is handed (props generated from what the JSX uses). */

import { CheckCircle2, TrendingUp, Award, Flame } from 'lucide-react'

import { pct, Card, MiniBar, MiniStat, SectionTitle, Empty, ExamRow } from '../_shared'
import type { StudentExam } from '@/lib/student-portal'
import type { LucideIcon } from 'lucide-react'

export interface ProgressTabProps {
  achievements: { id: string; label: string; sub: string; icon: LucideIcon; on: boolean }[]
  streak: number
  week: { day: string; active: boolean }[]
  exams: StudentExam[]
  stats: { lessons_total: number; lessons_done: number; ex_total: number; ex_done: number; exam_total: number; exam_done: number; files_total: number; files_opened: number; overall: number; streak: number; last_activity: string | null; }
}

export default function ProgressTab({ achievements, exams, stats, streak, week }: ProgressTabProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Card title="تقدّمي" icon={TrendingUp} iconColor="text-emerald-500">
        <div className="space-y-3 mt-1">
          <MiniBar label="دروس الدورة" pct={pct(stats.lessons_done, stats.lessons_total)} color="bg-emerald-500" big />
          <MiniBar label="التمارين" pct={pct(stats.ex_done, stats.ex_total)} color="bg-blue-500" big />
          <MiniBar label="الامتحانات" pct={pct(stats.exam_done, stats.exam_total)} color="bg-amber-500" big />
          <MiniBar label="الملفات" pct={pct(stats.files_opened, stats.files_total)} color="bg-rose-500" big />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <MiniStat icon={Flame} value={`${streak}`} label="يوم متتالٍ" />
          <MiniStat icon={CheckCircle2} value={`${stats.lessons_done}`} label="درس منجز" />
          <MiniStat icon={Award} value={`${stats.overall}%`} label="إجمالي" />
        </div>
      </Card>
      <Card title="هذا الأسبوع" icon={Flame} iconColor="text-[#A3262A]">
        <div className="flex items-center justify-between mt-1">
          {week.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className={`w-8 h-8 flex items-center justify-center ${d.active ? 'bg-[#0E6B4E] text-white' : 'bg-[#F5EEE3] text-transparent'}`}><CheckCircle2 size={15} /></span>
              <span className="text-[10px] text-[#4F5373]">{d.day}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          {achievements.map(a => (
            <div key={a.id} className={`border border-[#E2DACB] p-2.5 ${a.on ? '' : 'opacity-40'}`}>
              <a.icon size={20} className="mx-auto text-[#A3262A]" />
              <div className="mt-1 text-[12px] font-bold text-[#0F1240]">{a.label}</div>
              <div className="text-[10.5px] text-[#4F5373]">{a.sub}</div>
            </div>
          ))}
        </div>
      </Card>
      <SectionTitle icon={Award} color="text-amber-500">الامتحانات والنتائج</SectionTitle>
      {exams.length === 0 && <Empty emoji="📝" text="لا توجد امتحانات بعد" />}
      {exams.map(e => <div key={e.id} className="bg-white rounded-2xl border border-zinc-100 p-4"><ExamRow e={e} /></div>)}
    </div>
  )
}
