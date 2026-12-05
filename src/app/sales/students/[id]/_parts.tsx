'use client'

/* CRM student profile — formatting helpers, labels and the self-contained sections (access code, monthly subscription, books, devices, certificates, coins). */


import { useEffect, useState } from 'react'
import { Loader2, CheckCircle, XCircle, Trash2 } from 'lucide-react'

import { type CrmStudent } from '@/lib/crm-types'
import {
  fetchStudentDevices, deleteStudentDevice, resetStudentDevices, setDeviceLimit,
  setBookAccess, fetchBookProgress, type InteractiveBook, type StudentDevice,
} from '@/lib/student-portal'
import {
  fetchStudentCertificates, deleteCertificate, certUrl, CERT_KIND_AR,
  type CertRow,
} from '@/lib/certificates'
import { Smartphone, Coins, Gift, Award, Plus } from 'lucide-react'
import {
  fetchStudentCoinsCRM, fetchStudentClaims, type CoinTx, type RewardClaimRow,
} from '@/lib/gamification'


export const MAD = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n))
export const fmtDate = (s?: string | null) =>
  s ? new Date(s).toLocaleDateString('ar-MA', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'

export const PAY_STATUS_AR: Record<string, { text: string; cls: string }> = {
  pending:  { text: 'معلق',   cls: 'bg-amber-50 text-amber-700 border border-amber-200' },
  paid:     { text: 'مدفوع',  cls: 'bg-green-50 text-green-700 border border-green-200' },
  declined: { text: 'مرفوض', cls: 'bg-red-50 text-red-700 border border-red-200' },
}
export const ACTIVITY_LABEL: Record<string, string> = {
  login: 'سجّل الدخول للفضاء', opened_lesson: 'فتح درسًا', opened_exercise: 'فتح تمرينًا',
  completed_exercise: 'أنجز تمرينًا', downloaded_file: 'حمّل ملفًا',
  completed_exam: 'أكمل امتحانًا', viewed_result: 'اطّلع على نتيجة', opened_today_task: 'بدأ مهمة اليوم',
  bac_exercise: 'حقيبة الباك: تمرين', bac_mock: 'حقيبة الباك: امتحان تجريبي', bac_read: 'حقيبة الباك: قرأ درسًا',
}
export const PAYMENT_TYPE_AR: Record<string, string> = {
  course_one_time: 'دورة (مرة واحدة)', private_monthly: 'شهري (خاص)',
}

export type Tab = 'learning' | 'payments' | 'access' | 'bac'
/** Shown only for a student with Bac pack results. */
export const BAC_TAB: { id: Tab; label: string } = { id: 'bac', label: 'حقيبة الباك' }
export const TABS: { id: Tab; label: string }[] = [
  { id: 'learning', label: 'التعلّم' },
  { id: 'payments', label: 'المدفوعات والفواتير' },
  { id: 'access',   label: 'الدخول والكتب' },
]

/* ── Sub-components ─────────────────────────────────────── */
export const SINP = 'w-full border border-zinc-200 rounded-lg px-3 py-2 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400'
export function SField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-zinc-500 mb-1">{label}</label>
      {children}
    </div>
  )
}

export function Figure({ label, value, tone = 'text-zinc-900' }: { label: string; value: string; tone?: string }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl px-4 py-3">
      <div className="text-[11px] text-zinc-500 mb-0.5">{label}</div>
      <div className={`text-[16px] font-black ${tone}`}>{value}</div>
    </div>
  )
}

/* The student's access code: copy it, copy or send the one-tap link, or show the QR. */
export function AccessCode({ token, phone }: { token: string; phone: string }) {
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)
  const [qr, setQr] = useState(false)
  const link = `https://student.inglizi.com/?token=${token}`
  const wa = phone ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(`🔑 رابط دخولك إلى فضاء الطالب على Inglizi.com:\n${link}`)}` : null
  const copy = (what: 'code' | 'link') => { navigator.clipboard?.writeText(what === 'code' ? token : link); setCopied(what); setTimeout(() => setCopied(null), 1500) }
  const btn = 'px-3 py-1.5 rounded-lg text-[12px] font-bold bg-white/10 text-white hover:bg-white/20'
  return (
    <div className="bg-zinc-900 text-white px-4 sm:px-5 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[12px] text-zinc-300">رمز الدخول</span>
        <span className="text-[17px] font-black tracking-[3px] text-yellow-400 ml-auto" dir="ltr">{token}</span>
        <button onClick={() => copy('code')} className={btn}>{copied === 'code' ? '✓ نُسخ' : 'نسخ الرمز'}</button>
        <button onClick={() => copy('link')} className={btn}>{copied === 'link' ? '✓ نُسخ' : 'نسخ رابط الدخول'}</button>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={btn}>إرسال عبر واتساب</a>}
        <button onClick={() => setQr(v => !v)} aria-expanded={qr} className={btn}>QR</button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {qr && <img src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=0&data=${encodeURIComponent(link)}`} alt="QR" width={140} height={140} className="mt-3 bg-white p-1.5" />}
    </div>
  )
}

export function MonthlyCard({ student, busy, onRecord }: { student: CrmStudent; busy: boolean; onRecord: () => void }) {
  const overdue = student.next_payment_date && new Date(student.next_payment_date) < new Date()
  return (
    <div className="border border-zinc-200 rounded-2xl p-4 flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="text-[13px] font-black text-zinc-800">الاشتراك الشهري</div>
      <div className="text-[12.5px] text-zinc-600">الرسوم: <b>{student.monthly_fee_mad ? `${MAD(student.monthly_fee_mad)} د.م` : '—'}</b></div>
      <div className="text-[12.5px] text-zinc-600">الدفعة القادمة: <b>{fmtDate(student.next_payment_date)}</b></div>
      <span className={`text-[11px] font-bold px-2 py-1 rounded-lg ${overdue ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>{overdue ? 'مستحق' : 'ساري'}</span>
      <button onClick={onRecord} disabled={busy} className="mr-auto px-3 py-2 rounded-lg bg-black text-white font-bold text-[12.5px] flex items-center gap-1.5 disabled:opacity-50">
        {busy ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />} تسجيل دفعة الشهر
      </button>
    </div>
  )
}

/* Device-bound login management — see active devices, reset, set the limit. */
export function DevicesSection({ studentId, limit }: { studentId: string; limit: number }) {
  const [devices, setDevices] = useState<StudentDevice[]>([])
  const [loading, setLoading] = useState(true)
  const [lim, setLim] = useState(limit)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  async function load() { setLoading(true); setDevices(await fetchStudentDevices(studentId)); setLoading(false) }
  useEffect(() => { load() }, [studentId])

  async function allowNewDevice() {
    setBusy(true)
    await resetStudentDevices(studentId)
    await load(); setBusy(false)
    setDone(true); setTimeout(() => setDone(false), 2500)
  }
  async function rm(id: string) { await deleteStudentDevice(id); load() }
  async function changeLimit(n: number) { const v = Math.max(1, n); setLim(v); await setDeviceLimit(studentId, v) }

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-4">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-700 mb-3"><Smartphone size={14} className="text-indigo-600" /> أجهزة الدخول والأمان</div>

      {/* One-tap: free the account so the student can sign in on a new device */}
      <button onClick={allowNewDevice} disabled={busy}
        className="w-full py-3 rounded-xl bg-indigo-600 text-white font-black text-[13px] flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-60">
        {busy ? <Loader2 size={15} className="animate-spin" /> : done ? <><CheckCircle size={15} /> تم — يمكنه الدخول من جهازه الجديد</> : <><Smartphone size={15} /> السماح بدخول جهاز جديد</>}
      </button>
      <p className="text-[10px] text-zinc-400 mt-1.5 mb-3 leading-relaxed text-center">اضغط، ثم اطلب من الطالب تسجيل الدخول من جهازه الجديد — سيُسجَّل خروجه من الجهاز القديم تلقائيًا.</p>

      <div className="flex items-center justify-between mb-3 bg-zinc-50 rounded-lg px-3 py-2">
        <span className="text-[12px] text-zinc-600">عدد الأجهزة المسموح بها</span>
        <div className="flex items-center gap-1.5">
          <button onClick={() => changeLimit(lim - 1)} disabled={lim <= 1} className="w-6 h-6 rounded bg-white border border-zinc-200 text-zinc-600 disabled:opacity-40">−</button>
          <span className="w-7 text-center font-black text-[14px]">{lim}</span>
          <button onClick={() => changeLimit(lim + 1)} className="w-6 h-6 rounded bg-white border border-zinc-200 text-zinc-600">+</button>
        </div>
      </div>
      {loading ? <div className="py-3 flex justify-center"><Loader2 size={16} className="animate-spin text-zinc-300" /></div>
        : devices.length === 0 ? <div className="text-[11px] text-zinc-400 py-1">لم يسجّل الطالب الدخول من أي جهاز بعد.</div>
        : <div className="space-y-1.5">
            {devices.map(d => (
              <div key={d.id} className="flex items-center gap-2 border border-zinc-100 rounded-lg p-2">
                <Smartphone size={14} className="text-zinc-400 flex-shrink-0" />
                <div className="flex-1 min-w-0"><div className="text-[12px] font-semibold text-zinc-800 truncate">{d.label || 'جهاز'}</div><div className="text-[10px] text-zinc-400">آخر دخول: {fmtDate(d.last_seen)}</div></div>
                <button onClick={() => rm(d.id)} className="text-zinc-300 hover:text-red-500" title="إزالة الجهاز"><XCircle size={15} /></button>
              </div>
            ))}
          </div>}
      <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">يمنع هذا مشاركة الحساب: الرمز يعمل فقط على الأجهزة المسجّلة (الحد الأقصى أعلاه).</p>
    </div>
  )
}

/* Certificates (awarded automatically); verify and print through the public serial page. */
export function CertificatesSection({ studentId, isFounder }: { studentId: string; isFounder: boolean }) {
  const [certs, setCerts] = useState<CertRow[]>([])
  const [loading, setLoading] = useState(true)

  async function load() { setLoading(true); setCerts(await fetchStudentCertificates(studentId)); setLoading(false) }
  useEffect(() => { load() }, [studentId])

  async function remove(id: string) {
    if (!confirm('حذف هذه الشهادة نهائيًا؟')) return
    await deleteCertificate(id); load()
  }

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-4">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-700 mb-3"><Award size={14} className="text-amber-600" /> الشهادات</div>
      {loading ? <div className="py-3 flex justify-center"><Loader2 size={16} className="animate-spin text-zinc-300" /></div> : (
        <>
          {certs.length === 0 && <div className="text-[11px] text-zinc-400 pb-2">لا شهادات بعد — تُمنح تلقائيًا عند إتمام دورة أو جمع العملات.</div>}
          <div className="space-y-1.5 mb-3">
            {certs.map(c => {
              const k = CERT_KIND_AR[c.kind] ?? CERT_KIND_AR.custom
              return (
                <div key={c.id} className="flex items-center gap-2 border border-zinc-100 rounded-lg p-2">
                  <span className="text-[16px] flex-shrink-0">{k.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-zinc-800 truncate">{c.title}</div>
                    <div className="text-[10px] text-zinc-400" dir="ltr">{c.serial} · {fmtDate(c.created_at)}</div>
                  </div>
                  <a href={`/certificate/${c.serial}?print=1`} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] font-bold px-2 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 flex-shrink-0">🖨️ طباعة</a>
                  <button onClick={() => navigator.clipboard?.writeText(certUrl(c.serial))}
                    className="text-[10px] font-bold px-2 py-1 rounded-lg bg-zinc-50 text-zinc-500 hover:bg-zinc-100 flex-shrink-0" title="نسخ رابط التحقق">نسخ</button>
                  {isFounder && (
                    <button onClick={() => remove(c.id)} className="text-zinc-300 hover:text-red-500 flex-shrink-0" title="حذف"><Trash2 size={13} /></button>
                  )}
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export const COIN_ACTION_AR: Record<string, string> = {
  open_lesson: 'فتح درس', complete_lesson: 'إكمال درس', complete_quiz: 'اجتياز اختبار',
  complete_reading: 'إكمال قراءة', complete_unit: 'إكمال وحدة', challenge_sentence: 'تمرين بناء جمل',
  challenge_translation: 'تمرين ترجمة', streak_7: 'سلسلة 7 أيام', streak_30: 'سلسلة 30 يومًا',
  admin_add: 'إضافة يدوية', admin_remove: 'خصم يدوي',
}

/* Coins, their history and reward claims. */
export function CoinsSection({ studentId }: { studentId: string }) {
  const [data, setData] = useState<{ balance: number; recent: CoinTx[]; challenges: number } | null>(null)
  const [claims, setClaims] = useState<RewardClaimRow[]>([])
  const [loading, setLoading] = useState(true)

  async function load() { setLoading(true); const [c, cl] = await Promise.all([fetchStudentCoinsCRM(studentId), fetchStudentClaims(studentId)]); setData(c); setClaims(cl); setLoading(false) }
  useEffect(() => { load() }, [studentId])

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-4">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-700 mb-3"><Coins size={14} className="text-yellow-600" /> الكوينات والمكافآت</div>
      {loading ? <div className="py-3 flex justify-center"><Loader2 size={16} className="animate-spin text-zinc-300" /></div> : (
        <>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-yellow-50 rounded-xl p-3 text-center"><div className="font-black text-[20px] text-yellow-700">{data?.balance ?? 0}</div><div className="text-[10px] text-yellow-700/70">كوين</div></div>
            <div className="bg-zinc-50 rounded-xl p-3 text-center"><div className="font-black text-[20px] text-zinc-800">{data?.challenges ?? 0}</div><div className="text-[10px] text-zinc-400">تحدٍّ صحيح</div></div>
          </div>

          {claims.length > 0 && (
            <div className="mb-3">
              <div className="text-[11px] font-bold text-zinc-400 mb-1.5">طلبات المكافآت</div>
              {claims.map(c => (
                <div key={c.id} className="flex items-center gap-2 text-[12px] py-1">
                  <Gift size={13} className="text-zinc-400" />
                  <span className="flex-1 text-zinc-700">{c.reward_title}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${c.status === 'pending' ? 'bg-amber-50 text-amber-700' : c.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : c.status === 'used' ? 'bg-zinc-100 text-zinc-500' : 'bg-rose-50 text-rose-600'}`}>{c.status === 'pending' ? 'معلّق' : c.status === 'approved' ? 'موافَق' : c.status === 'used' ? 'مُستخدَم' : 'مرفوض'}</span>
                </div>
              ))}
            </div>
          )}

          {(data?.recent.length ?? 0) > 0 && (
            <div className="mb-3 max-h-40 overflow-y-auto">
              <div className="text-[11px] font-bold text-zinc-400 mb-1.5">سجل الكوينات</div>
              {data!.recent.slice(0, 15).map((t, i) => (
                <div key={i} className="flex items-center justify-between text-[12px] py-0.5">
                  <span className="text-zinc-600 truncate">{COIN_ACTION_AR[t.action] ?? t.action}{t.notes ? ` — ${t.notes}` : ''}</span>
                  <span className={`font-bold flex-shrink-0 ${t.amount >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{t.amount >= 0 ? '+' : ''}{t.amount}</span>
                </div>
              ))}
            </div>
          )}

        </>
      )}
    </div>
  )
}

/* The interactive books (/viiza, /piirmi, /lakart, /mossafir): staff unlock each one for this student until a day. */
const moroccoDay = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca' }).format(d)
function addMonths(day: string, months: number): string {
  const [y, m, d] = day.split('-').map(Number)
  const t = new Date(Date.UTC(y, m - 1 + months, d))
  return t.toISOString().slice(0, 10)
}

const BOOKS: Record<InteractiveBook, { title: string; name: string; units: number }> = {
  lakart: { title: 'LA KAART · المستوى الأول', name: 'LA KAART ENGLISH التفاعلي (الإنجليزية من الصفر)', units: 33 },
  piirmi: { title: 'PIIRMI · المواقف اليومية', name: 'PIIRMI ENGLISH التفاعلي (الإنجليزية للمواقف اليومية)', units: 19 },
  mossafir: { title: 'MOSSAFIR · المحادثة B1', name: 'MOSSAFIR ENGLISH التفاعلي (المحادثة والإنجليزية الوظيفية)', units: 24 },
  viiza: { title: 'VIIZA · دليل السفر', name: 'VIIZA ENGLISH التفاعلي (دليل السفر)', units: 34 },
}

/** The four interactive books, one row each. They open with the student's own code, on the same devices. */
export function BooksAccess({ student }: { student: CrmStudent }) {
  return (
    <div className="border border-zinc-200 rounded-2xl">
      <div className="px-4 py-3 border-b border-zinc-200 text-[13px] font-black text-zinc-800">الكتب التفاعلية</div>
      <div className="divide-y divide-zinc-100">
        {(Object.keys(BOOKS) as InteractiveBook[]).map(book => (
          <BookRow key={book} book={book} studentId={student.id} until={(student as any)[`${book}_access_until`] ?? null} token={student.verification_token ?? null} phone={student.phone_number ?? null} />
        ))}
      </div>
    </div>
  )
}

function BookRow({ book, studentId, until, token, phone }: { book: InteractiveBook; studentId: string; until: string | null; token: string | null; phone: string | null }) {
  const b = BOOKS[book]
  const [day, setDay] = useState<string | null>(until)
  const [busy, setBusy] = useState(false)
  const [prog, setProg] = useState<Awaited<ReturnType<typeof fetchBookProgress>>>(null)
  useEffect(() => { fetchBookProgress(studentId, book).then(setProg) }, [studentId, book])
  const today = moroccoDay()
  const active = !!day && day >= today

  async function save(v: string | null) {
    setBusy(true)
    if (await setBookAccess(studentId, book, v)) setDay(v)
    setBusy(false)
  }
  const extend = (months: number) => save(addMonths(active && day ? day : today, months))
  const msg = `مرحبًا! تم تفعيل ${b.name} لك.\nافتح: https://inglizi.com/${book}\nرمزك: ${token ?? ''}`
  const wa = phone ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : null
  const btn = 'px-2.5 py-1.5 rounded-lg text-[12px] font-bold border disabled:opacity-50'

  return (
    <div className="px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-2" role="group" aria-label={b.title}>
      <div className="min-w-[13rem] flex-1">
        <div className="text-[13px] font-bold text-zinc-800">{b.title}</div>
        <div className={`text-[11.5px] font-semibold ${active ? 'text-emerald-700' : day ? 'text-red-600' : 'text-zinc-400'}`}>
          {active ? `مفعّل حتى ${day}` : day ? `انتهى في ${day}` : 'غير مفعّل'}
          {prog && <span className="text-zinc-500 font-normal"> · أنهى {prog.done.length}/{b.units} · آخر نشاط {fmtDate(prog.updated_at)}</span>}
        </div>
      </div>
      <button onClick={() => extend(3)} disabled={busy} className={`${btn} bg-black text-white border-black`}>+ 3 أشهر</button>
      <button onClick={() => extend(12)} disabled={busy} className={`${btn} bg-yellow-400 text-black border-yellow-400`}>+ سنة</button>
      <input type="date" value={day ?? ''} onChange={e => e.target.value && save(e.target.value)} disabled={busy} aria-label={`نهاية الوصول إلى ${b.title}`}
        className="border border-zinc-200 rounded-lg px-2 py-1 text-[12px]" />
      {active && wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} border-green-200 bg-green-50 text-green-700`}>أرسل عبر واتساب</a>}
      {day && <button onClick={() => confirm(`إيقاف وصول الطالب إلى ${b.title}؟`) && save(null)} disabled={busy} className={`${btn} border-transparent text-red-600`}>إيقاف</button>}
    </div>
  )
}
