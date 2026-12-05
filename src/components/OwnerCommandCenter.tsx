'use client'

/* The founder's part of the dashboard: what needs a decision today. Money
   alerts, four numbers (each opens the page that explains it), and the
   students who need someone to reach out. Trends, conversion, enrollment types
   and team results live once, in "الإيرادات والتقارير" (/admin/analytics). */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ChevronLeft, Radio, Sparkles, TrendingDown, UserPlus, Wallet } from 'lucide-react'
import PersonAvatar from '@/components/PersonAvatar'
import {
  fetchOwnerOverview, fetchOwnerStudents, fetchOwnerAlerts, fetchOwnerLivePulse, fetchOwnerLearningIntel,
  type OwnerOverview, type StudentIntel, type OwnerAlert, type OwnerLivePulse, type OwnerLearningIntel,
} from '@/lib/owner'
import { fetchDues, type DuesData } from '@/lib/dues'
import { useCrmBasePath } from '@/lib/use-crm-path'

const fmt = (n: number) => Math.round(n).toLocaleString('en-US')

export default function OwnerCommandCenter() {
  const base = useCrmBasePath()
  const [ov, setOv] = useState<OwnerOverview | null>(null)
  const [intel, setIntel] = useState<StudentIntel | null>(null)
  const [alerts, setAlerts] = useState<OwnerAlert[]>([])
  const [pulse, setPulse] = useState<OwnerLivePulse | null>(null)
  const [learn, setLearn] = useState<OwnerLearningIntel | null>(null)
  const [dues, setDues] = useState<DuesData | null>(null)

  useEffect(() => {
    Promise.all([
      fetchOwnerOverview(), fetchOwnerStudents(), fetchOwnerAlerts(),
      fetchOwnerLivePulse(), fetchOwnerLearningIntel(), fetchDues(),
    ]).then(([o, si, a, lp, li, du]) => { setOv(o); setIntel(si); setAlerts(a); setPulse(lp); setLearn(li); setDues(du) })
    // who is online refreshes itself every 60s (presence window is 5 min)
    const iv = setInterval(() => { fetchOwnerLivePulse().then(p => { if (p) setPulse(p) }) }, 60_000)
    return () => clearInterval(iv)
  }, [])

  const t = dues?.totals
  const all: OwnerAlert[] = [
    ...(t && t.overdue > 0 ? [{ level: 'danger' as const, text: `${fmt(t.overdue)} د.م مستحقات متأخرة — تحتاج تحصيلًا الآن` }] : []),
    ...(t && t.due_7d > 0 ? [{ level: 'warn' as const, text: `${fmt(t.due_7d)} د.م أقساط تُستحق خلال 7 أيام` }] : []),
    ...(t && t.monthly_overdue_n > 0 ? [{ level: 'warn' as const, text: `${t.monthly_overdue_n} اشتراك شهري متأخر عن موعده` }] : []),
    ...alerts,
  ]

  // One list: students struggling in their lessons, then students who stopped coming.
  const struggling = learn?.struggling ?? []
  const needHelp = [
    ...struggling.map(s => ({ id: s.id, name: s.name, why: s.reason })),
    ...(intel?.at_risk_list ?? []).filter(r => !struggling.some(s => s.id === r.id))
      .map(r => ({ id: r.id, name: r.name, why: `لم يدخل منذ ${r.days} يوم` })),
  ].slice(0, 8)

  return (
    <div className="space-y-3">
      {all.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-2.5">
          {all.map((a, i) => (
            <div key={i} className={[
              'flex items-center gap-2.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold border',
              a.level === 'danger' ? 'bg-red-50 text-red-700 border-red-200'
                : a.level === 'warn' ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-blue-50 text-blue-700 border-blue-200',
            ].join(' ')}>
              <AlertTriangle size={16} className="shrink-0" /><span className="leading-snug">{a.text}</span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <BigKpi href="/admin/analytics" label="إيراد هذا الشهر" value={ov?.rev_month} money plainIcon={Wallet} />
        <BigKpi href={`${base}/workspace`} label="عملاء جدد اليوم" value={ov?.new_leads_today} plainIcon={UserPlus} />
        <BigKpi href={`${base}/workspace?tab=students`} label="طلاب جدد اليوم" value={ov?.new_students_today} plainIcon={Sparkles} />
        <BigKpi label="متصلون الآن" value={pulse?.online_count} plainIcon={Radio} />
      </div>

      <Panel>
        <PanelHead icon={TrendingDown} title="طلاب يحتاجون تواصلًا" />
        {needHelp.length === 0 ? <Empty>لا أحد الآن.</Empty> : (
          <div className="grid md:grid-cols-2 gap-x-5 mt-1">
            {needHelp.map(s => (
              <Link key={s.id} href={`${base}/students/${s.id}`} className="flex items-center gap-2.5 py-1.5 border-b border-zinc-50 hover:bg-zinc-50">
                <PersonAvatar name={s.name} size={30} />
                <span className="flex-1 min-w-0">
                  <span className="block text-[13px] font-semibold text-zinc-700 truncate">{s.name}</span>
                  <span className="block text-[11px] text-red-500 font-semibold truncate">{s.why}</span>
                </span>
                <ChevronLeft size={14} className="text-zinc-300" />
              </Link>
            ))}
          </div>
        )}
      </Panel>
    </div>
  )
}

/* ════════ presentational ════════ */
function BigKpi({ label, value, money, plainIcon: Icon, href }: {
  label: string; value?: number; money?: boolean; plainIcon: React.ElementType; href?: string
}) {
  const inner = (
    <>
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-400">
        <Icon size={13} /> {label}
        {href && <ChevronLeft size={13} className="mr-auto text-zinc-300" />}
      </div>
      <div className="font-black mt-1.5 text-[24px] leading-none text-zinc-900 tabular-nums">
        {value == null ? '—' : money ? `${fmt(value)} د.م` : fmt(value)}
      </div>
    </>
  )
  const cls = 'block rounded-[20px] border border-zinc-200 bg-white p-4 shadow-sm'
  return href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>
}

function Panel({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <div className={`min-w-0 bg-white rounded-[22px] border border-zinc-200 p-4 lg:p-5 shadow-sm ${className ?? ''}`} style={style}>{children}</div>
}
function PanelHead({ icon: Icon, title, hint, href }: { icon: any; title: string; hint?: string; href?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-2">
      <Icon size={15} className="text-zinc-400 shrink-0" />
      <span className="text-[13.5px] font-black text-zinc-800 whitespace-nowrap">{title}</span>
      {hint && <span className="order-last basis-full sm:order-none sm:basis-auto text-[11px] text-zinc-400 font-semibold">{hint}</span>}
      {href && <Link href={href} className="mr-auto inline-flex items-center gap-0.5 text-[11px] font-bold text-blue-700 hover:text-blue-900">التفاصيل <ChevronLeft size={13} /></Link>}
    </div>
  )
}
function Empty({ children }: { children: React.ReactNode }) {
  return <div className="text-[13px] text-zinc-400 py-6 text-center font-semibold">{children}</div>
}
