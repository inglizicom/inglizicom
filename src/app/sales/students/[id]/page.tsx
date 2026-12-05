'use client'

/* CRM student profile. One header (who, how to reach them, access code, note,
   money at a glance) and three tabs: Learning, Payments and Access; a Bac tab
   appears for students with Bac pack results. */

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  ArrowRight, Phone, MessageCircle, Loader2, Plus, Edit3, Save, CalendarDays, Trash2, Archive,
} from 'lucide-react'

import { useStaff } from '@/lib/staff-context'
import { type CrmStudent, type CrmPayment, LEAD_COURSES } from '@/lib/crm-types'
import {
  fetchStudentById, fetchCrmPayments, approveCrmPayment, declineCrmPayment, createCrmPayment,
  patchStudent, recordMonthlyPayment, archiveStudent, unarchiveStudent, softDeleteStudent,
} from '@/lib/crm-db'
import {
  fetchReceiptsForStudent, printReceipt, buildReceiptWhatsAppMessage, ensurePaymentReceipt,
  type CrmReceipt,
} from '@/lib/crm-receipts'
import { whatsappLink } from '@/lib/leads-db'
import { fetchStudentActivity, fetchBacActivity } from '@/lib/student-portal'
import { createSplitPayment, dueWhatsAppLink, markReminded, type DueRow } from '@/lib/dues'
import { countryFlag } from '@/lib/geo-currency'
import Avatar from '@/app/sales/_components/Avatar'
import { StudentSpaceSwitch } from '@/components/crm/SpaceRollout'
import WeeklyReportActions from '@/components/crm/WeeklyReportActions'
import {
  MAD, fmtDate, TABS, BAC_TAB, SINP, SField, Figure, AccessCode, MonthlyCard,
  DevicesSection, BooksAccess, CertificatesSection, CoinsSection, type Tab,
} from './_parts'
import EnrollmentsPanel from './EnrollmentsPanel'
import PaymentsTab from './tabs/PaymentsTab'
import LearningTab from './tabs/LearningTab'

// Bac pack results: the pack's data loads only when the tab opens.
const BacResults = dynamic(() => import('@/components/bac/BacResults'), { ssr: false })

export default function StudentProfilePage() {
  const params  = useParams()
  const router  = useRouter()
  const staff   = useStaff()
  const id      = String(params?.id ?? '')

  const [student,  setStudent]  = useState<CrmStudent | null>(null)
  const [payments, setPayments] = useState<CrmPayment[]>([])
  const [receipts, setReceipts] = useState<CrmReceipt[]>([])
  const [loading,  setLoading]  = useState(true)
  const [tab,      setTab]      = useState<Tab>('learning')
  const [payBusy,  setPayBusy]  = useState<string | null>(null)
  // editable student core info
  const [editStudent, setEditStudent] = useState(false)
  const [savingStudent, setSavingStudent] = useState(false)
  const [sName, setSName]   = useState('')
  const [sPhone, setSPhone] = useState('')
  const [sCourse, setSCourse] = useState('')
  const [sType, setSType]   = useState<'course_student' | 'private_student'>('course_student')
  const [sFee, setSFee]     = useState('')
  const [sTotal, setSTotal] = useState('')
  const [sEnroll, setSEnroll] = useState('')
  const [sEnd, setSEnd]     = useState('')
  const [sActive, setSActive] = useState(true)

  const [activity, setActivity] = useState<{ event_type: string; entity_title: string | null; created_at: string }[]>([])
  const [bacRows,  setBacRows]  = useState<Awaited<ReturnType<typeof fetchBacActivity>>>([])
  const [message,  setMessage]  = useState('')
  const [msgBusy,  setMsgBusy]  = useState(false)

  // notes
  const [editNote, setEditNote] = useState(false)
  const [noteText, setNoteText] = useState('')
  const [savingNote, setSavingNote] = useState(false)

  // add payment
  const [showPayForm, setShowPayForm] = useState(false)
  const [payAmt,    setPayAmt]    = useState('')
  const [payType,   setPayType]   = useState<'course_one_time' | 'private_monthly'>('private_monthly')
  const [payNotes,  setPayNotes]  = useState('')
  const [savingPay, setSavingPay] = useState(false)
  // split (installments): part 1 now, part 2 scheduled
  const [splitOn,    setSplitOn]    = useState(false)
  const [splitFirst, setSplitFirst] = useState('')
  const [splitDate,  setSplitDate]  = useState(() => { const d = new Date(); d.setMonth(d.getMonth() + 1); return d.toISOString().slice(0, 10) })

  useEffect(() => { if (id) load() }, [id])

  async function load() {
    setLoading(true)
    const s = await fetchStudentById(id)
    if (!s) { setLoading(false); return }
    const [p, r, act, bac] = await Promise.all([
      fetchCrmPayments({ studentId: id }),
      fetchReceiptsForStudent(id),
      fetchStudentActivity(id),
      fetchBacActivity(id),
    ])
    setStudent(s); setPayments(p); setReceipts(r); setNoteText(s.notes ?? '')
    setActivity(act); setBacRows(bac); setMessage(s.admin_message ?? '')
    // init editable fields
    setSName(s.full_name); setSPhone(s.phone_number ?? ''); setSCourse(s.course ?? '')
    setSType(s.student_type); setSFee(s.monthly_fee_mad ? String(s.monthly_fee_mad) : '')
    setSTotal(s.total_paid_mad ? String(s.total_paid_mad) : '')
    setSEnroll(s.enrollment_date?.slice(0, 10) ?? ''); setSEnd(s.course_end_date?.slice(0, 10) ?? '')
    setSActive(s.is_active)
    setLoading(false)
  }

  async function saveMessage() {
    if (!student) return
    setMsgBusy(true)
    await patchStudent(student.id, { admin_message: message.trim() || null } as any)
    const s = await fetchStudentById(id); if (s) setStudent(s)
    setMsgBusy(false)
  }

  const [monthBusy, setMonthBusy] = useState(false)
  async function recordMonth() {
    if (!student) return
    const amt = student.monthly_fee_mad ?? 0
    if (!amt) { alert('حدّد الرسوم الشهرية أولًا من تعديل البيانات'); return }
    if (!confirm(`تسجيل دفعة شهرية بقيمة ${amt} د.م لـ ${student.full_name}؟`)) return
    setMonthBusy(true)
    await recordMonthlyPayment({ studentId: student.id, amountMad: amt, approverId: staff.id })
    await load()
    setMonthBusy(false)
  }
  async function doArchive() {
    if (!student) return
    if (student.is_active) {
      if (!confirm('أرشفة الطالب؟ يبقى مسجّلًا لكن تُستبعد إيراداته من اللوحة.')) return
      await archiveStudent(student.id)
    } else { await unarchiveStudent(student.id) }
    const s = await fetchStudentById(id); if (s) setStudent(s)
  }
  async function doRemove() {
    if (!student) return
    if (!confirm('نقل الطالب إلى سلة المحذوفين؟ يمكن استرجاعه بسجلّه كاملًا.')) return
    await softDeleteStudent(student.id, staff.id)
    router.push('/sales/workspace?tab=students')
  }

  async function saveStudent() {
    if (!student) return
    setSavingStudent(true)
    await patchStudent(student.id, {
      full_name: sName.trim() || student.full_name,
      phone_number: sPhone.trim() || null,
      course: sCourse || null,
      student_type: sType,
      monthly_fee_mad: sFee ? Number(sFee) : null,
      total_paid_mad: sTotal ? Number(sTotal) : null,
      enrollment_date: sEnroll || null,
      course_end_date: sEnd || null,
      is_active: sActive,
    } as any)
    const s = await fetchStudentById(id)
    if (s) setStudent(s)
    setSavingStudent(false); setEditStudent(false)
  }

  async function reloadPay() {
    const [p, r] = await Promise.all([fetchCrmPayments({ studentId: id }), fetchReceiptsForStudent(id)])
    setPayments(p); setReceipts(r)
  }

  async function saveNote() {
    if (!student) return
    setSavingNote(true)
    await patchStudent(student.id, { notes: noteText } as any)
    setSavingNote(false); setEditNote(false)
    setStudent({ ...student, notes: noteText })
  }

  async function addPayment() {
    if (!student || !payAmt) return
    setSavingPay(true)
    if (splitOn) {
      const total = parseFloat(payAmt), first = parseFloat(splitFirst)
      if (!total || !first || first <= 0 || first >= total || !splitDate) {
        alert('تحقق من المبالغ: الدفعة الأولى يجب أن تكون أقل من الإجمالي، مع تحديد تاريخ الدفعة الثانية.')
        setSavingPay(false); return
      }
      await createSplitPayment({
        studentId: student.id, courseOrService: student.course ?? undefined,
        totalMad: total, firstMad: first, secondDueDate: splitDate,
        staffId: staff.id, notes: payNotes || undefined,
      })
      const s = await fetchStudentById(id); if (s) setStudent(s)
    } else {
      await createCrmPayment({
        studentId: student.id, type: payType,
        courseOrService: student.course ?? undefined,
        amountMad: parseFloat(payAmt), notes: payNotes || undefined,
      })
    }
    setPayAmt(''); setPayNotes(''); setSplitOn(false); setSplitFirst(''); setShowPayForm(false)
    await reloadPay(); setSavingPay(false)
  }
  async function approve(pid: string) { setPayBusy(pid); await approveCrmPayment(pid, staff.id); await reloadPay(); setPayBusy(null) }
  async function decline(pid: string) { setPayBusy(pid); await declineCrmPayment(pid); await reloadPay(); setPayBusy(null) }
  /** WhatsApp + in-app reminder for a scheduled (pending) installment. */
  async function remindPayment(p: CrmPayment) {
    if (!student || !p.due_date) return
    setPayBusy(p.id)
    const due: DueRow = {
      payment_id: p.id, student_id: student.id, name: student.full_name,
      phone: student.phone_number, avatar_url: student.avatar_url ?? null, course: student.course,
      amount: Number(p.amount_mad), due_date: p.due_date,
      days: Math.ceil((new Date(p.due_date).getTime() - Date.now()) / 86400000),
      installment_no: p.installment_no, installment_count: p.installment_count,
      reminded_at: p.reminder_sent_at ?? null,
    }
    const wa = dueWhatsAppLink(due)
    if (wa) window.open(wa, '_blank')
    await markReminded(due)
    await reloadPay(); setPayBusy(null)
  }

  /** Ensure a receipt exists for this paid payment, then return it. */
  async function getReceipt(p: CrmPayment): Promise<CrmReceipt | null> {
    const found = receipts.find(r => r.payment_id === p.id)
    if (found) return found
    if (!student) return null
    const r = await ensurePaymentReceipt({
      paymentId: p.id, studentId: student.id, leadId: student.lead_id,
      fullName: student.full_name, phoneNumber: student.phone_number, courseName: student.course,
      paymentType: p.payment_type, amountMad: Number(p.amount_mad),
      paymentDate: p.payment_date, notes: p.notes, issuedById: staff.id,
      verificationToken: student.verification_token,
    })
    if (r) setReceipts(prev => [r, ...prev])
    return r
  }
  function receiptOpts() {
    return {
      token:            student?.verification_token,
      teacherName:      student?.teacher_name,
      subscriptionDate: student?.enrollment_date,
      endDate:          student?.course_end_date,
      issuerName:       staff.email?.split('@')[0],
    }
  }
  async function downloadReceipt(p: CrmPayment) { const r = await getReceipt(p); if (r) printReceipt(r, receiptOpts()) }
  async function sendReceipt(p: CrmPayment) {
    const r = await getReceipt(p)
    if (r && phone) window.open(`https://wa.me/${phone.replace(/\D/g,'')}?text=${buildReceiptWhatsAppMessage(r)}`, '_blank')
  }

  if (loading) {
    return <div className="py-32 flex items-center justify-center text-zinc-300"><Loader2 size={28} className="animate-spin" /></div>
  }
  if (!student) {
    return (
      <div className="p-6 text-center">
        <p className="text-zinc-500 mb-3">لم يُعثر على الطالب</p>
        <Link href="/sales/workspace?tab=students" className="text-blue-600 font-semibold text-sm">← العودة إلى الطلاب</Link>
      </div>
    )
  }

  const phone   = student.phone_number ?? ''
  const paid    = payments.filter(p => p.payment_status === 'paid')
  const pending = payments.filter(p => p.payment_status === 'pending')
  const totalPaid    = paid.reduce((s, p) => s + Number(p.amount_mad), 0) || (student.total_paid_mad ?? 0)
  const outstanding  = pending.reduce((s, p) => s + Number(p.amount_mad), 0)
  const lastPaid     = paid[0]

  const statusBadge = student.payment_status === 'paid'
    ? 'bg-green-50 text-green-700 border-green-200'
    : student.payment_status === 'overdue' ? 'bg-red-50 text-red-600 border-red-200'
    : 'bg-amber-50 text-amber-700 border-amber-200'
  const statusText = student.payment_status === 'paid' ? 'مدفوع بالكامل' : student.payment_status === 'overdue' ? 'متأخر' : 'معلق'

  const tabs = bacRows.length ? [...TABS, BAC_TAB] : TABS
  const monthly = student.billing_type === 'monthly' || student.student_type === 'private_student'
  const wa = phone ? whatsappLink(phone, `مرحبًا ${student.full_name}،`) : null
  const act = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-bold border'

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 max-w-5xl mx-auto overflow-x-clip">
      <Link href="/sales/workspace?tab=students" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-zinc-500 hover:text-zinc-800">
        <ArrowRight size={15} /> العودة إلى قائمة الطلاب
      </Link>

      {/* Who */}
      <section className="bg-white border border-zinc-200 rounded-2xl">
        <div className="p-4 sm:p-5 flex flex-wrap items-start gap-4">
          <Avatar name={student.full_name} size={56} square src={student.avatar_url} />
          <div className="flex-1 min-w-[12rem]">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[20px] font-black text-zinc-900">{student.full_name}</h2>
              {student.country && <span title={student.country} className="text-lg leading-none">{countryFlag(student.country)}</span>}
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${student.is_active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-zinc-100 text-zinc-500 border-zinc-200'}`}>
                {student.is_active ? 'نشط' : 'غير نشط'}
              </span>
            </div>
            <p className="text-[13px] text-zinc-500 mt-1">
              {student.student_type === 'private_student' ? 'دروس خاصة' : `دورة ${student.course?.toUpperCase() ?? ''}`} · سُجّل في {fmtDate(student.enrollment_date)}
            </p>
            {phone && <p className="inline-flex items-center gap-1 mt-1 text-[13px] text-zinc-700 font-semibold" dir="ltr"><Phone size={13} /> {phone}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            {phone && <a href={`tel:${phone}`} className={`${act} border-zinc-200 text-zinc-700 hover:bg-zinc-50`}><Phone size={14} /> اتصال</a>}
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={`${act} border-green-200 bg-green-50 text-green-700`}><MessageCircle size={14} /> واتساب</a>}
            <button onClick={() => { setTab('payments'); setShowPayForm(true) }} className={`${act} border-yellow-400 bg-yellow-400 text-black`}><Plus size={14} /> دفعة جديدة</button>
            <WeeklyReportActions studentId={student.id} name={student.full_name} className={act} />
            <button onClick={() => setEditStudent(v => !v)} className={`${act} border-zinc-200 text-zinc-700 hover:bg-zinc-50`}><Edit3 size={14} /> {editStudent ? 'إلغاء' : 'تعديل'}</button>
            <button onClick={doArchive} title={student.is_active ? 'أرشفة الطالب' : 'تفعيل الطالب'} aria-label={student.is_active ? 'أرشفة الطالب' : 'تفعيل الطالب'} className={`${act} border-zinc-200 text-zinc-500 hover:bg-zinc-50`}><Archive size={14} /></button>
            <button onClick={doRemove} title="نقل إلى سلة المحذوفين" aria-label="نقل إلى سلة المحذوفين" className={`${act} border-zinc-200 text-red-600 hover:bg-red-50`}><Trash2 size={14} /></button>
          </div>
        </div>

        {editStudent && (
              <div className="p-4 sm:p-5 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <SField label="الاسم الكامل"><input value={sName} onChange={e => setSName(e.target.value)} className={SINP} /></SField>
                <SField label="الهاتف"><input value={sPhone} onChange={e => setSPhone(e.target.value)} dir="ltr" className={`${SINP} text-right`} /></SField>
                <SField label="الدورة">
                  <select value={sCourse} onChange={e => setSCourse(e.target.value)} className={SINP}>
                    <option value="">—</option>
                    {LEAD_COURSES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </SField>
                <SField label="نوع الطالب">
                  <select value={sType} onChange={e => setSType(e.target.value as any)} className={SINP}>
                    <option value="course_student">دورة جماعية</option>
                    <option value="private_student">دروس خاصة</option>
                  </select>
                </SField>
                <SField label="إجمالي المدفوع (د.م)"><input type="number" value={sTotal} onChange={e => setSTotal(e.target.value)} dir="ltr" className={`${SINP} text-right`} /></SField>
                <SField label="الرسوم الشهرية (د.م)"><input type="number" value={sFee} onChange={e => setSFee(e.target.value)} dir="ltr" className={`${SINP} text-right`} /></SField>
                <SField label="تاريخ التسجيل"><input type="date" value={sEnroll} onChange={e => setSEnroll(e.target.value)} dir="ltr" className={SINP} /></SField>
                <SField label="تاريخ انتهاء الدورة"><input type="date" value={sEnd} onChange={e => setSEnd(e.target.value)} dir="ltr" className={SINP} /></SField>
                <label className="flex items-center gap-2 text-[13px] text-zinc-600 sm:col-span-2">
                  <input type="checkbox" checked={sActive} onChange={e => setSActive(e.target.checked)} className="accent-yellow-400" /> طالب نشط
                </label>
                <button onClick={saveStudent} disabled={savingStudent}
                  className="sm:col-span-2 py-2.5 bg-black text-white rounded-lg font-bold text-[13px] flex items-center justify-center gap-2 disabled:opacity-50">
                  {savingStudent ? <Loader2 size={14} className="animate-spin" /> : <><Save size={14} /> حفظ بيانات الطالب</>}
                </button>
              </div>
        )}

        {student.verification_token && <AccessCode token={student.verification_token} phone={phone} />}

        {/* Staff note */}
        <div className="px-4 sm:px-5 py-3 border-t border-zinc-100">
          {editNote ? (
            <div className="space-y-2">
              <textarea value={noteText} onChange={e => setNoteText(e.target.value)} rows={4} placeholder="أضف ملاحظتك..." aria-label="ملاحظة الفريق" className={SINP} />
              <div className="flex gap-2">
                <button onClick={saveNote} disabled={savingNote} className={`${act} border-black bg-black text-white disabled:opacity-50`}>
                  {savingNote ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} حفظ
                </button>
                <button onClick={() => { setEditNote(false); setNoteText(student.notes ?? '') }} className={`${act} border-zinc-200 text-zinc-500`}>إلغاء</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setEditNote(true)} className="w-full flex items-start gap-2 text-right text-[13px]">
              <span className="font-bold text-zinc-500 shrink-0">ملاحظة الفريق:</span>
              <span className={`flex-1 whitespace-pre-wrap ${student.notes ? 'text-zinc-700' : 'text-zinc-400'}`}>{student.notes || 'أضف ملاحظة'}</span>
              <Edit3 size={13} className="text-zinc-400 shrink-0 mt-1" />
            </button>
          )}
        </div>
      </section>

      {/* Money at a glance */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <Figure label="إجمالي المدفوع" value={`${MAD(totalPaid)} د.م`} />
        <Figure label="المتبقي" value={`${MAD(outstanding)} د.م`} tone={outstanding > 0 ? 'text-red-600' : 'text-zinc-900'} />
        <Figure label={student.next_payment_date ? 'الدفع القادم' : 'آخر دفعة'} value={student.next_payment_date ? fmtDate(student.next_payment_date) : lastPaid ? fmtDate(lastPaid.payment_date) : '—'} />
        <Figure label="حالة الدفع" value={statusText} tone={student.payment_status === 'paid' ? 'text-emerald-700' : student.payment_status === 'overdue' ? 'text-red-600' : 'text-amber-700'} />
      </div>

      <section className="bg-white border border-zinc-200 rounded-2xl">
        <div className="flex overflow-x-auto border-b border-zinc-200">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-3.5 text-[13.5px] font-bold whitespace-nowrap border-b-[3px] flex-shrink-0 ${tab === t.id ? 'border-yellow-400 text-zinc-900' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-5">
          {tab === 'learning' && (
            <div className="space-y-5">
              {/* Course enrollment · online-class seats · teacher assignment — kept separate */}
              <EnrollmentsPanel studentId={student.id} studentName={student.full_name} />
              <LearningTab activity={activity} message={message} setMessage={setMessage} saveMessage={saveMessage} msgBusy={msgBusy} />
            </div>
          )}

          {tab === 'payments' && (
            <div className="space-y-4">
              {monthly && <MonthlyCard student={student} busy={monthBusy} onRecord={recordMonth} />}
              <PaymentsTab studentId={id} {...{ addPayment, approve, decline, downloadReceipt, payAmt, payBusy, payments, payNotes, payType, phone, receipts, remindPayment, savingPay, sendReceipt, setPayAmt, setPayNotes, setPayType, setShowPayForm, setSplitDate, setSplitFirst, setSplitOn, showPayForm, splitDate, splitFirst, splitOn }} />
            </div>
          )}

          {tab === 'access' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <div className="md:col-span-2"><BooksAccess student={student} /></div>
              <DevicesSection studentId={student.id} limit={(student as any).device_limit ?? 1} />
              <div className="space-y-4">
                {/* Which student space this student opens (071) */}
                <StudentSpaceSwitch studentId={student.id} />
                <CertificatesSection studentId={student.id} isFounder={staff.role === 'founder' || staff.isAdmin} />
                <CoinsSection studentId={student.id} />
              </div>
            </div>
          )}

          {tab === 'bac' && <BacResults rows={bacRows} />}
        </div>
      </section>
    </div>
  )
}
