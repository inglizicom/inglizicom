'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Wallet, UserPlus, GraduationCap, CalendarCheck, CreditCard,
  MessageCircle, Plus, ChevronLeft,
} from 'lucide-react'

import KpiCard from '../_components/KpiCard'
import Avatar from '../_components/Avatar'
import OwnerCommandCenter from '@/components/OwnerCommandCenter'
import { SidesPanel, TeacherIntakePanel } from '@/components/crm/TeacherIntake'
import { ChartCard } from '../_components/Charts'
import { useStaff } from '@/lib/staff-context'
import {
  fetchDashboardKpis,
  fetchOverdueFollowUps, fetchTodaysFollowUps,
  type DashboardKpis, type OverdueLead,
} from '@/lib/crm-stats'
import { fetchAllLeads, whatsappLink } from '@/lib/leads-db'
import { fetchStudents } from '@/lib/crm-db'
import { countViews, studentMatcher } from '@/lib/lead-queue'
import { businessToday } from '@/lib/enrollment-metrics'

export default function DashboardPage() {
  const staff     = useStaff()
  const isFounder = staff.role === 'founder'

  const [kpis,    setKpis]    = useState<DashboardKpis | null>(null)
  const [overdue, setOverdue] = useState<OverdueLead[]>([])
  const [today,   setToday]   = useState<OverdueLead[]>([])
  const [waiting, setWaiting] = useState(0)     // leads nobody has answered
  const [sidesKey, setSidesKey] = useState(0)   // refresh the per-side money after a review

  useEffect(() => {
    if (isFounder) return
    (async () => {
      const [k, od, td, leads, students] = await Promise.all([
        fetchDashboardKpis(), fetchOverdueFollowUps(staff.id), fetchTodaysFollowUps(staff.id), fetchAllLeads(), fetchStudents(),
      ])
      const isStudent = studentMatcher(students)
      setKpis(k); setOverdue(od); setToday(td)
      setWaiting(countViews(leads.filter(l => !isStudent(l)), businessToday()).new)
    })()
  }, [staff.id, isFounder])

  return (
    <div className="p-4 lg:p-6 space-y-5">

      {/* ── Quick actions — first, one swipeable row on the phone ── */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-wrap [&>*]:shrink-0 [&>*]:whitespace-nowrap">
        <Link href="/sales/workspace?add=1"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-400 text-black font-bold text-[13px] hover:bg-yellow-300 transition-colors shadow-sm">
          <Plus size={15} /> إضافة عميل جديد
        </Link>
        <Link href="/sales/workspace?tab=followups"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-semibold text-[13px] hover:border-zinc-300 transition-colors">
          <CalendarCheck size={15} className="text-orange-500" /> إضافة متابعة
        </Link>
        <Link href="/sales/workspace?tab=payments"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-semibold text-[13px] hover:border-zinc-300 transition-colors">
          <CreditCard size={15} className="text-emerald-500" /> تسجيل دفعة
        </Link>
        <Link href="/sales/workspace?tab=students"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-semibold text-[13px] hover:border-zinc-300 transition-colors">
          <GraduationCap size={15} className="text-blue-500" /> الطلاب
        </Link>
        {isFounder && (
          <Link href="/admin/team"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-700 font-semibold text-[13px] hover:border-zinc-300 transition-colors">
            <Wallet size={15} className="text-amber-500" /> الفريق والرواتب
          </Link>
        )}
      </div>

      {/* ── Students teachers brought in, waiting for review (059) ── */}
      <TeacherIntakePanel onChanged={() => setSidesKey(k => k + 1)} />

      {isFounder && <OwnerCommandCenter />}

      {!isFounder && <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="ينتظرون الرد" value={waiting} icon={UserPlus} tone="purple" />
        <KpiCard label="متابعات اليوم" value={today.length} icon={CalendarCheck} tone="orange" />
        <KpiCard label="مدفوعات معلقة" value={kpis?.pendingPayments ?? 0} icon={CreditCard} tone="yellow" />
        <KpiCard label="إيرادات الشهر" value={kpis?.monthlyRevenueMad ?? 0} unit="د.م" icon={Wallet} tone="green" />
      </div>

      <ChartCard title="قائمة المتابعات"
        action={<Link href="/sales/workspace?tab=followups" className="text-[12px] text-blue-600 font-semibold flex items-center gap-0.5">عرض الكل <ChevronLeft size={13} /></Link>}>
        <FollowList
          items={[
            ...overdue.map(l => ({ ...l, tag: 'overdue' as const })),
            ...today.map(l => ({ ...l, tag: 'today' as const })),
          ].slice(0, 8)}
          empty="🎉 لا متابعات معلقة"
        />
      </ChartCard>
      </>}

      {/* ── Money per teacher side (059) ── */}
      <SidesPanel refreshKey={sidesKey} />
    </div>
  )
}

/* ── Prioritized follow-up list — overdue first, then today ── */
function FollowList({ items, empty }: { items: (OverdueLead & { tag?: 'overdue' | 'today' })[]; empty: string }) {
  if (items.length === 0) return <p className="text-[13px] text-zinc-400 py-6 text-center">{empty}</p>
  return (
    <div className="space-y-2">
      {items.map(l => (
        <div key={l.id} className="flex items-center gap-2.5">
          <Link href={`/sales/leads/${l.id}`} className="flex items-center gap-2.5 flex-1 min-w-0 group">
            <Avatar name={l.full_name} size={32} />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-zinc-800 truncate group-hover:text-blue-700 transition-colors">{l.full_name}</div>
              <div className="text-[11px] text-zinc-400" dir="ltr">{l.phone ?? '—'}</div>
            </div>
          </Link>
          {l.tag && (
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
              l.tag === 'overdue' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
            }`}>
              {l.tag === 'overdue' ? 'متأخرة' : 'اليوم'}
            </span>
          )}
          {l.phone && (
            <a href={whatsappLink(l.phone) ?? '#'} target="_blank" rel="noopener noreferrer"
              className="w-7 h-7 rounded-full bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100">
              <MessageCircle size={13} />
            </a>
          )}
        </div>
      ))}
    </div>
  )
}
