'use client'

/* The switches for the new student space (migration 071):
   StudentSpaceSwitch, on a student's profile, gives it to one student;
   SpaceRolloutCard, in the founder's settings, lists the chosen students and
   gives it to everyone. */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Sparkles, X } from 'lucide-react'
import {
  fetchStudentNewSpace, setStudentNewSpace, fetchSpaceRollout, setNewSpaceForAll, type SpaceRollout,
} from '@/lib/student-space-rollout'
import { useCrmBasePath } from '@/lib/use-crm-path'

export function StudentSpaceSwitch({ studentId }: { studentId: string }) {
  const [on, setOn] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => { fetchStudentNewSpace(studentId).then(setOn) }, [studentId])

  async function toggle() {
    if (on === null) return
    setBusy(true)
    if (await setStudentNewSpace(studentId, !on)) setOn(!on)
    setBusy(false)
  }

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-700"><Sparkles size={14} className="text-[#A3262A]" /> فضاء الطالب الجديد</div>
        <button type="button" role="switch" aria-checked={!!on} aria-label="فضاء الطالب الجديد" onClick={toggle} disabled={busy || on === null}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 ${on ? 'bg-emerald-600' : 'bg-zinc-300'}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-0.5' : 'left-[22px]'}`} />
        </button>
      </div>
      <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
        {on === null ? 'غير متاح الآن.' : on ? 'هذا الطالب يرى الواجهة الجديدة عند فتحه فضاءه.' : 'هذا الطالب يرى الواجهة الحالية.'}
      </p>
    </div>
  )
}

export function SpaceRolloutCard() {
  const base = useCrmBasePath()
  const [data, setData] = useState<SpaceRollout | null | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const load = () => fetchSpaceRollout().then(setData)
  useEffect(() => { load() }, [])

  async function toggleAll() {
    if (!data) return
    const next = !data.forAll
    if (!confirm(next ? 'تفعيل الواجهة الجديدة لجميع الطلاب؟' : 'إرجاع الجميع إلى الواجهة الحالية، ما عدا الطلاب المختارين؟')) return
    setBusy(true)
    if (await setNewSpaceForAll(next)) await load()
    setBusy(false)
  }
  async function remove(id: string) {
    setBusy(true)
    if (await setStudentNewSpace(id, false)) await load()
    setBusy(false)
  }

  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-5 mt-6" aria-label="فضاء الطالب الجديد">
      <h2 className="flex items-center gap-2 text-[15px] font-bold text-gray-900"><Sparkles size={17} className="text-[#A3262A]" /> فضاء الطالب الجديد</h2>
      {data === undefined ? <p className="mt-3 text-[13px] text-gray-400">…</p>
        : data === null ? <p className="mt-3 text-[13px] text-gray-500">غير متاح الآن (يحتاج تحديث قاعدة البيانات 071).</p>
        : (
          <>
            <p className="mt-1 text-[12.5px] text-gray-500 leading-relaxed">فعّله أولا لطلاب تختارهم من صفحة كل طالب، ثم للجميع من هنا حين تقتنع.</p>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-3">
              <span className="text-[13px] font-bold text-gray-800">{data.forAll ? 'مفعّل لجميع الطلاب' : 'مفعّل للطلاب المختارين فقط'}</span>
              <button type="button" onClick={toggleAll} disabled={busy}
                className={`rounded-lg px-4 py-2 text-[12px] font-bold disabled:opacity-50 ${data.forAll ? 'bg-gray-100 text-gray-700' : 'bg-[#0F1240] text-white'}`}>
                {data.forAll ? 'إيقاف للجميع' : 'تفعيل للجميع'}
              </button>
            </div>
            <div className="mt-4 text-[12px] font-bold text-gray-500">الطلاب المختارون ({data.chosen.length})</div>
            {data.chosen.length === 0 ? <p className="mt-1 text-[13px] text-gray-400">لا أحد بعد. افتح صفحة طالب وفعّل «فضاء الطالب الجديد».</p> : (
              <ul className="mt-1 divide-y divide-gray-100">
                {data.chosen.map(s => (
                  <li key={s.id} className="flex items-center gap-2 py-2">
                    <Link href={`${base}/students/${s.id}`} className="flex-1 truncate text-[13px] font-semibold text-gray-800 hover:underline">{s.full_name}</Link>
                    <button type="button" onClick={() => remove(s.id)} disabled={busy} aria-label={`إلغاء ${s.full_name}`} className="p-1 text-gray-400 hover:text-red-600"><X size={15} /></button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
    </section>
  )
}
