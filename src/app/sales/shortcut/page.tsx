'use client'

/* English Shortcut in the CRM (migration 075): the event's own space, to test the water. Who asked and who
   bought (with their own token, sent on WhatsApp), where they came from, and what they do in the app: how many
   start, how far they get day by day, who has stopped. The numbers are defined (and tested) in
   lib/shortcut-metrics.ts; the app sends its progress through /api/shortcut/progress. */

import { useEffect, useMemo, useState } from 'react'
import { Activity, AlertTriangle, Check, Copy, Flag, KeyRound, Loader2, MessageCircle, Plus, Search, Trash2, TrendingUp, Users, Wallet } from 'lucide-react'
import KpiCard from '../_components/KpiCard'
import { VideoQueue, VideosFolder, WritingReview } from './_Videos'
import { AreaTrend, BarStatus, ChartCard } from '../_components/Charts'
import { Badge, ErrorNote, Field, INP, Modal } from '@/components/crm/kit'
import { useStaff } from '@/lib/staff-context'
import {
  addShortcutBuyer, deleteShortcutBuyer, fetchShortcutBuyers, fetchShortcutEvents, fetchShortcutTrials, fetchShortcutWriting, fetchNextLevelIds, markShortcutWriting, METHOD_AR, SOURCE_AR, STATUS_AR, tokenMessage, updateShortcutBuyer, waLink,
  type BuyerInput, type ShortcutBuyer, type ShortcutEvent, type ShortcutTrial, type ShortcutWriting, type ShortcutMethod, type ShortcutSource, type ShortcutStatus,
} from '@/lib/shortcut-db'
import { hasAccess, idleDays, isStuck, REMINDER_AR, reminderMessage, reminderStage, salesByDay, shortcutStats, trialStats } from '@/lib/shortcut-metrics'
import { SHORTCUT_PRICE_MAD } from '@/data/shortcut/price'

const STATUS_TONE: Record<ShortcutStatus, string> = { paid: 'active', lead: 'waitlisted', free: 'group', refunded: 'cancelled' }
const FILTERS = [['all', 'الكل'], ['paid', 'دفعوا'], ['lead', 'مهتمون'], ['stuck', 'توقفوا +3 أيام'], ['never', 'لم يفتحوا التطبيق'], ['finished', 'أنهوا 30 يومًا'], ['remind', 'للتذكير اليوم'], ['next', 'يريدون المستوى 2']] as const
type Filter = (typeof FILTERS)[number][0]
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString('ar-MA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Casablanca' }) : '—')
const ago = (b: ShortcutBuyer) => { const d = idleDays(b); return d === null ? 'لم يفتح بعد' : d === 0 ? 'اليوم' : d === 1 ? 'أمس' : `منذ ${d} أيام` }
const btn = 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[12.5px] font-bold text-zinc-700 hover:bg-zinc-50'

/** The ten steps of a day, in the app's order (store.ts PHASES), for the free day's funnel. */
const STEP_AR = ['كلمات', 'اختبار', 'عبارات', 'ألعاب', 'استماع', 'إكمال', 'حوار', 'خطاب: استماع', 'خطاب', 'كتابة']

/** The WhatsApp reminder that fits where the buyer is (shortcut-metrics `reminderStage`), or nothing. */
function Remind({ b }: { b: ShortcutBuyer }) {
  const stage = reminderStage(b)
  if (!stage) return null
  return <a href={waLink(b.phone, reminderMessage(b, stage, SHORTCUT_PRICE_MAD))} target="_blank" rel="noopener noreferrer" title={REMINDER_AR[stage]} className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[11.5px] font-bold text-amber-800">ذكّره · {REMINDER_AR[stage]}</a>
}

export default function ShortcutCrmPage() {
  const founder = useStaff()?.role === 'founder'
  const [rows, setRows] = useState<ShortcutBuyer[] | null | undefined>(undefined)
  const [events, setEvents] = useState<ShortcutEvent[]>([])
  const [trials, setTrials] = useState<ShortcutTrial[] | null>(null)
  const [nextIds, setNextIds] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [adding, setAdding] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [videosVer, setVideosVer] = useState(0)

  useEffect(() => {
    fetchShortcutBuyers().then(setRows).catch(e => { setRows([]); setError(e.message) })
    fetchShortcutEvents(30).then(setEvents).catch(() => {})
    fetchShortcutTrials(90).then(setTrials).catch(() => setTrials(null))
    fetchNextLevelIds().then(ids => setNextIds(new Set(ids))).catch(() => {})
  }, [])

  const stats = useMemo(() => shortcutStats(rows ?? []), [rows])
  const funnel = useMemo(() => (trials ? trialStats(trials, rows ?? [], 30) : null), [trials, rows])
  const toRemind = useMemo(() => (rows ?? []).filter(b => reminderStage(b)).length, [rows])
  const sales = useMemo(() => salesByDay(rows ?? [], 14), [rows])
  const opensByDay = useMemo(() => {
    const key = (t: string) => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Africa/Casablanca' })
    return sales.map(d => ({ label: d.date.slice(5), value: events.filter(e => e.kind === 'open' && key(e.at) === d.date).length }))
  }, [events, sales])

  const shown = useMemo(() => {
    const s = search.trim().toLowerCase().replace(/\s/g, '')
    return (rows ?? []).filter(b =>
      (filter === 'all' || (filter === 'paid' && b.status === 'paid') || (filter === 'lead' && b.status === 'lead') || (filter === 'stuck' && isStuck(b))
        || (filter === 'never' && hasAccess(b) && !b.first_seen_at) || (filter === 'finished' && b.days_done >= 30) || (filter === 'remind' && !!reminderStage(b)) || (filter === 'next' && nextIds.has(b.id)))
      && (!s || b.full_name.toLowerCase().replace(/\s/g, '').includes(s) || b.phone.replace(/\D/g, '').includes(s.replace(/\D/g, '') || '#') || b.token.replace('-', '').toLowerCase().includes(s.replace('-', ''))))
  }, [rows, filter, search, nextIds])

  const patch = (id: string, p: Partial<ShortcutBuyer>) => setRows(r => r?.map(b => (b.id === id ? { ...b, ...p } : b)))
  const open = rows?.find(b => b.id === openId) ?? null

  if (rows === undefined) return <div className="py-20"><Loader2 className="mx-auto animate-spin text-zinc-400" size={22} /></div>
  if (rows === null) return (
    <div className="mx-auto max-w-[640px] px-4 py-16">
      <ErrorNote>قسم تحدي Shortcut يحتاج إلى تطبيق الترحيل 075 (supabase/migrations/075_shortcut_buyers.sql) على قاعدة البيانات.</ErrorNote>
    </div>
  )

  return (
    <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-black text-zinc-900">تحدي English Shortcut</h1>
          <p className="text-[13px] text-zinc-500">كل مشترك له توكن خاص بهذا الحدث. نتابع المبيعات والسلوك داخل التطبيق لنختبر السوق.</p>
        </div>
        <button onClick={() => setAdding(true)} className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-[13.5px] font-bold text-white"><Plus size={16} /> مشترك جديد + توكن</button>
      </div>
      <ErrorNote>{error}</ErrorNote>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="المداخيل" value={stats.revenue} unit="درهم" icon={Wallet} tone="green" spark={sales.map(d => d.revenue)} />
        <KpiCard label="دفعوا" value={stats.paid} unit={`من ${stats.paid + stats.leads + stats.refunded}`} icon={Users} tone="yellow" deltaNote={`تحويل ${stats.conversion}%`} />
        <KpiCard label="بدؤوا التحدي" value={`${stats.startRate}%`} unit={`${stats.started} / ${stats.withAccess}`} icon={Flag} tone="blue" />
        <KpiCard label="نشطون آخر 7 أيام" value={stats.active7} unit={`متوسط ${stats.avgDays} يوم`} icon={Activity} tone="purple" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="معدل التحويل" value={`${stats.conversion}%`} icon={TrendingUp} tone="orange" />
        <KpiCard label="توقفوا +3 أيام" value={stats.stuck} icon={AlertTriangle} tone="red" onClick={() => setFilter('stuck')} />
        <KpiCard label="أنهوا 30 يومًا" value={stats.finished} unit={`${nextIds.size} يريدون المستوى 2`} icon={Check} tone="green" onClick={() => setFilter(nextIds.size ? 'next' : 'finished')} />
        <KpiCard label="للتذكير اليوم" value={toRemind} unit={`${stats.leads} مهتم لم يدفع`} icon={MessageCircle} tone="zinc" onClick={() => setFilter('remind')} />
      </div>

      <VideoQueue buyers={rows ?? []} onOpen={setOpenId} version={videosVer} onChanged={() => setVideosVer(v => v + 1)} />

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="المبيعات — آخر 14 يومًا (درهم)"><AreaTrend data={sales.map(d => ({ label: d.date.slice(5), value: d.revenue }))} height={220} valueLabel="درهم" /></ChartCard>
        <ChartCard title="من فتح التطبيق كل يوم"><AreaTrend data={opensByDay} color="#3D4585" height={220} /></ChartCard>
      </div>

      <ChartCard title="إلى أين يصلون؟ عدد من أنهى كل يوم من الأيام الثلاثين">
        <BarStatus height={230} data={stats.reached.map((n, i) => ({ label: String(i + 1), value: n, color: (i + 1) % 6 === 0 ? '#F2B705' : '#0F1240' }))} />
        <p className="mt-2 text-[12px] text-zinc-500">الأعمدة الصفراء أيام المراجعة (6، 12، 18، 24، 30). انخفاض حادّ بين يومين = نقطة يتوقف عندها الطلاب.</p>
      </ChartCard>

      {funnel && (
        <ChartCard title="اليوم المجاني — آخر 30 يومًا (زوار بلا توكن)">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: funnel.visitors, l: 'بدؤوا اليوم 1' },
              { v: funnel.finished, l: `أنهوه (${funnel.finishRate}%)` },
              { v: funnel.leads, l: `تركوا رقمهم (${funnel.leadRate}% ممن أنهوه)` },
              { v: funnel.paid, l: `دفعوا (${funnel.payRate}% من الزوار)` },
            ].map(x => (
              <div key={x.l} className="rounded-xl border border-zinc-100 p-3"><p className="text-[24px] font-black text-zinc-900">{x.v}</p><p className="text-[12px] font-bold text-zinc-500">{x.l}</p></div>
            ))}
          </div>
          <div className="mt-4"><BarStatus height={200} data={funnel.reachedStep.map((n, i) => ({ label: STEP_AR[i], value: n, color: i === 9 ? '#F2B705' : '#0F1240' }))} /></div>
          <p className="mt-2 text-[12px] text-zinc-500">كم زائرًا أنهى كل خطوة من الخطوات العشر. انخفاض حادّ = خطوة يتوقف عندها الناس قبل الشراء. أضف ‎?src=اسم‎ إلى رابط الإعلان (مثلًا ‎/challenge?src=ig‎) لتراه هنا.</p>
          {funnel.sources.length > 1 && (
            <table className="mt-3 w-full text-[13px]">
              <thead><tr className="border-b border-zinc-100 text-right text-[12px] text-zinc-500"><th className="py-2 font-bold">الرابط (src)</th><th className="font-bold">زوار</th><th className="font-bold">أنهوا</th><th className="font-bold">أرقام</th><th className="font-bold">دفعوا</th></tr></thead>
              <tbody>{funnel.sources.map(x => <tr key={x.src} className="border-b border-zinc-50"><td dir="ltr" className="py-2 text-right font-bold">{x.src}</td><td>{x.visitors}</td><td>{x.finished}</td><td>{x.leads}</td><td>{x.paid}</td></tr>)}</tbody>
            </table>
          )}
        </ChartCard>
      )}

      <ChartCard title="من أين يأتون؟">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead><tr className="border-b border-zinc-100 text-right text-[12px] text-zinc-500"><th className="py-2 font-bold">المصدر</th><th className="font-bold">تواصلوا</th><th className="font-bold">دفعوا</th><th className="font-bold">التحويل</th><th className="font-bold">المداخيل</th></tr></thead>
            <tbody>
              {stats.sources.map(s => (
                <tr key={s.source} className="border-b border-zinc-50">
                  <td className="py-2 font-bold">{SOURCE_AR[s.source as ShortcutSource] ?? s.source}</td>
                  <td>{s.leads}</td><td>{s.paid}</td><td>{s.leads ? Math.round((s.paid / s.leads) * 100) : 0}%</td><td className="font-bold">{s.revenue.toLocaleString('en-US')} درهم</td>
                </tr>
              ))}
              {!stats.sources.length && <tr><td colSpan={5} className="py-6 text-center text-zinc-400">لا توجد بيانات بعد.</td></tr>}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <div className="rounded-[22px] border border-zinc-200/80 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {FILTERS.map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k}
              className={`rounded-full border px-3 py-1.5 text-[12.5px] font-bold ${filter === k ? 'border-black bg-black text-white' : 'border-zinc-200 bg-white text-zinc-600'}`}>{label}</button>
          ))}
          <div className="relative ms-auto w-full sm:w-64">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="اسم، رقم أو توكن" className={INP + ' pr-9'} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-[13px]">
            <thead><tr className="border-b border-zinc-100 text-right text-[12px] text-zinc-500">
              <th className="py-2 font-bold">المشترك</th><th className="font-bold">التوكن</th><th className="font-bold">الحالة</th><th className="font-bold">المصدر</th><th className="font-bold">التقدم</th><th className="font-bold">آخر دخول</th><th />
            </tr></thead>
            <tbody>
              {shown.map(b => (
                <tr key={b.id} onClick={() => setOpenId(b.id)} className="cursor-pointer border-b border-zinc-50 hover:bg-zinc-50">
                  <td className="py-2.5"><p className="font-bold text-zinc-900">{b.full_name}</p><p dir="ltr" className="text-right text-[11.5px] text-zinc-500">{b.phone}</p></td>
                  <td dir="ltr" className="text-right font-mono text-[12.5px] font-bold tracking-wider">{b.token}</td>
                  <td><Badge tone={STATUS_TONE[b.status]}>{STATUS_AR[b.status]}</Badge></td>
                  <td className="text-zinc-600">{SOURCE_AR[b.source]}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-zinc-100"><div className="h-full bg-emerald-500" style={{ width: `${(b.days_done / 30) * 100}%` }} /></div>
                      <span className="text-[12px] font-bold">{b.days_done}/30</span>
                    </div>
                  </td>
                  <td className={isStuck(b) ? 'font-bold text-rose-600' : 'text-zinc-600'}>{ago(b)}</td>
                  <td onClick={e => e.stopPropagation()}>
                    <div className="flex flex-col items-start gap-1">
                      {hasAccess(b) && <a href={waLink(b.phone, tokenMessage(b))} target="_blank" rel="noopener noreferrer" className="text-[12px] font-bold text-green-700">أرسل التوكن</a>}
                      <Remind b={b} />
                    </div>
                  </td>
                </tr>
              ))}
              {!shown.length && <tr><td colSpan={7} className="py-8 text-center text-zinc-400">لا يوجد مشتركون هنا.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {adding && <AddBuyer onClose={() => setAdding(false)} onAdded={b => { setRows(r => [b, ...(r ?? [])]); setAdding(false); setOpenId(b.id) }} />}
      {open && <BuyerFile b={open} founder={founder} onClose={() => setOpenId(null)} onPatch={p => patch(open.id, p)} onDeleted={() => { setRows(r => r?.filter(x => x.id !== open.id)); setOpenId(null) }} onVideos={() => setVideosVer(v => v + 1)} />}
    </div>
  )
}

/* ── Add a buyer: the database makes their token ── */
function AddBuyer({ onClose, onAdded }: { onClose: () => void; onAdded: (b: ShortcutBuyer) => void }) {
  const [f, setF] = useState<BuyerInput>({ full_name: '', phone: '', city: '', source: 'instagram', status: 'paid', price_mad: SHORTCUT_PRICE_MAD, method: 'transfer', notes: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = <K extends keyof BuyerInput>(k: K, v: BuyerInput[K]) => setF(x => ({ ...x, [k]: v }))
  const ok = f.full_name.trim().length >= 2 && f.phone.replace(/\D/g, '').length >= 9

  async function save() {
    setBusy(true); setErr('')
    try { onAdded(await addShortcutBuyer({ ...f, full_name: f.full_name.trim(), city: f.city?.trim() || null, notes: f.notes?.trim() || null, method: f.status === 'paid' ? f.method : null, price_mad: f.status === 'free' ? 0 : Number(f.price_mad) || 0 })) }
    catch (e: any) { setErr(e.message); setBusy(false) }
  }

  return (
    <Modal title="مشترك جديد في التحدي" onClose={onClose}>
      <div className="space-y-3">
        <Field label="الاسم الكامل"><input className={INP} value={f.full_name} onChange={e => set('full_name', e.target.value)} /></Field>
        <Field label="رقم الهاتف (واتساب)" hint="هو الرقم الذي سيكتبه مع التوكن لفتح التطبيق."><input dir="ltr" inputMode="tel" className={INP} value={f.phone} onChange={e => set('phone', e.target.value)} placeholder="06 12 34 56 78" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="المدينة"><input className={INP} value={f.city ?? ''} onChange={e => set('city', e.target.value)} /></Field>
          <Field label="من أين عرفنا؟"><select className={INP} value={f.source} onChange={e => set('source', e.target.value as ShortcutSource)}>{Object.entries(SOURCE_AR).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="الحالة" hint={f.status === 'lead' ? 'التوكن لا يفتح التطبيق حتى يدفع.' : undefined}>
            <select className={INP} value={f.status} onChange={e => set('status', e.target.value as ShortcutStatus)}>{(['paid', 'lead', 'free'] as ShortcutStatus[]).map(k => <option key={k} value={k}>{STATUS_AR[k]}</option>)}</select>
          </Field>
          {f.status !== 'free' && <Field label="الثمن (درهم)"><input type="number" min={0} className={INP} value={f.price_mad} onChange={e => set('price_mad', Number(e.target.value))} /></Field>}
        </div>
        {f.status === 'paid' && <Field label="طريقة الدفع"><select className={INP} value={f.method ?? 'transfer'} onChange={e => set('method', e.target.value as ShortcutMethod)}>{Object.entries(METHOD_AR).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>}
        <Field label="ملاحظات"><textarea rows={2} className={INP} value={f.notes ?? ''} onChange={e => set('notes', e.target.value)} /></Field>
        <ErrorNote>{err}</ErrorNote>
        <button disabled={!ok || busy} onClick={save} className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 text-[14px] font-bold text-white disabled:opacity-40">
          {busy ? <Loader2 size={17} className="animate-spin" /> : <><KeyRound size={16} /> حفظ وإنشاء التوكن</>}
        </button>
      </div>
    </Modal>
  )
}

/* ── One buyer: token, sale, the 30 days, timeline ── */
function BuyerFile({ b, founder, onClose, onPatch, onDeleted, onVideos }: { b: ShortcutBuyer; founder: boolean; onClose: () => void; onPatch: (p: Partial<ShortcutBuyer>) => void; onDeleted: () => void; onVideos?: () => void }) {
  const [events, setEvents] = useState<ShortcutEvent[] | null>(null)
  const [copied, setCopied] = useState(false)
  const [notes, setNotes] = useState(b.notes ?? '')
  const [err, setErr] = useState('')
  useEffect(() => { fetchShortcutEvents(400, b.id).then(setEvents).catch(() => setEvents([])) }, [b.id])

  const save = (p: Partial<BuyerInput>) => updateShortcutBuyer(b.id, p).then(() => { onPatch(p as Partial<ShortcutBuyer>); setErr('') }).catch(e => setErr(e.message))
  const setStatus = (status: ShortcutStatus) => save({ status, ...(status === 'free' ? { price_mad: 0 } : {}) }).then(() => { if (status === 'paid' && !b.paid_at) onPatch({ paid_at: new Date().toISOString() }) })
  const copy = () => navigator.clipboard?.writeText(b.token).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })
  const remove = () => { if (window.confirm(`حذف ${b.full_name} وكل سجله من التحدي نهائيًا؟ التوكن لن يفتح التطبيق بعدها.`)) deleteShortcutBuyer(b.id).then(onDeleted).catch(e => setErr(e.message)) }
  const s = b.progress?.summary ?? {}
  const days = b.progress?.days ?? {}
  const KIND: Record<ShortcutEvent['kind'], string> = { unlock: 'دخل بالتوكن', open: 'فتح التطبيق', day_done: 'أنهى اليوم', lead: 'ترك رقمه بعد اليوم المجاني', next_level: 'طلب المستوى التالي' }

  return (
    <Modal title={b.full_name} onClose={onClose} wide>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-zinc-950 p-4 text-white">
          <div>
            <p className="text-[11px] font-bold text-zinc-400">التوكن الخاص بالتحدي</p>
            <p dir="ltr" className="font-mono text-[26px] font-black tracking-[0.18em] text-amber-400">{b.token}</p>
          </div>
          <div className="ms-auto flex flex-wrap gap-2">
            <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-[12.5px] font-bold">{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'نُسخ' : 'نسخ'}</button>
            {hasAccess(b)
              ? <a href={waLink(b.phone, tokenMessage(b))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-[12.5px] font-bold text-white"><MessageCircle size={14} /> أرسله على واتساب</a>
              : <span className="rounded-lg bg-white/10 px-3 py-2 text-[12px] font-bold text-zinc-300">لا يفتح التطبيق ({STATUS_AR[b.status]})</span>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[13px] sm:grid-cols-4">
          <Info k="الهاتف" v={<a dir="ltr" href={waLink(b.phone)} target="_blank" rel="noopener noreferrer" className="font-bold text-green-700">{b.phone}</a>} />
          <Info k="المدينة" v={b.city || '—'} />
          <Info k="المصدر" v={SOURCE_AR[b.source]} />
          <Info k="الثمن" v={`${b.price_mad} درهم${b.method ? ` · ${METHOD_AR[b.method]}` : ''}`} />
          <Info k="تاريخ الدفع" v={when(b.paid_at)} />
          <Info k="أول دخول" v={when(b.first_seen_at)} />
          <Info k="آخر دخول" v={ago(b)} />
          <Info k="مرات الفتح" v={b.opens} />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['paid', 'lead', 'free', 'refunded'] as ShortcutStatus[]).map(k => (
            <button key={k} onClick={() => k !== b.status && setStatus(k)} className={`${btn} ${k === b.status ? '!border-black !bg-black !text-white' : ''}`}>{STATUS_AR[k]}</button>
          ))}
        </div>

        <div>
          <h3 className="mb-2 text-[13.5px] font-black text-zinc-900">الأيام الثلاثون — {b.days_done} منتهية، اليوم الحالي {b.current_day}</h3>
          <div className="grid grid-cols-10 gap-1.5" dir="ltr">
            {Array.from({ length: 30 }, (_, i) => {
              const d = days[i + 1]
              const bg = d?.done ? 'bg-emerald-500 text-white' : d?.phases ? 'bg-amber-200 text-amber-900' : 'bg-zinc-100 text-zinc-400'
              return (
                <div key={i} title={d ? `مراحل ${d.phases ?? 0}/10 · كلمات ${d.vtest ?? '—'} · حوار ${d.cloze ?? '—'} · نطق ${d.speak ?? '—'}${d.talk ? ' · فيديو حوار' : ''}${d.speech ? ' · فيديو خطاب' : ''}${d.write ? ' · كتابة' : ''}` : 'لم يبدأ'}
                  className={`flex h-10 flex-col items-center justify-center rounded-md text-[11px] font-black ${bg}`}>
                  {i + 1}{d?.done && <span className="text-[9px]">{'★'.repeat(d.stars ?? 0)}</span>}
                </div>
              )
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-zinc-500">أخضر: منتهٍ · أصفر: بدأه ولم ينهه · مرّر الفأرة على يوم لترى نتائجه.</p>
        </div>

        <VideosFolder buyer={b} onChanged={onVideos} />
        <WritingFolder buyer={b} onChanged={onVideos} />

        <div className="grid grid-cols-2 gap-3 text-[13px] sm:grid-cols-4">
          <Info k="النطق" v={s.speakScore != null ? `${s.speakScore}%` : '—'} />
          <Info k="الاستماع" v={s.listenScore != null ? `${s.listenScore}%` : '—'} />
          <Info k="الكلمات" v={s.vocabScore != null ? `${s.vocabScore}%` : '—'} />
          <Info k="سلسلة الأيام" v={s.streak ?? 0} />
          <Info k="الفيديوهات" v={s.videos ?? 0} />
          <Info k="ثوانٍ تكلّمها" v={s.secsSpoken ?? 0} />
          <Info k="كلمات تعلّمها" v={s.wordsLearned ?? 0} />
          <Info k="المستوى / XP" v={`${s.level ?? 1} · ${s.xp ?? 0}`} />
        </div>

        <Field label="ملاحظات">
          <textarea rows={2} className={INP} value={notes} onChange={e => setNotes(e.target.value)} onBlur={() => notes !== (b.notes ?? '') && save({ notes: notes.trim() || null })} />
        </Field>

        <div>
          <h3 className="mb-2 text-[13.5px] font-black text-zinc-900">السجل</h3>
          {events === null ? <Loader2 className="animate-spin text-zinc-400" size={18} /> : !events.length ? <p className="text-[12.5px] text-zinc-400">لا شيء بعد.</p> : (
            <ul className="max-h-56 space-y-1 overflow-y-auto text-[12.5px]">
              {events.map(e => (
                <li key={e.id} className="flex items-center gap-2 border-b border-zinc-50 py-1">
                  <span className="w-32 shrink-0 text-zinc-400">{when(e.at)}</span>
                  <span className="font-bold text-zinc-800">{KIND[e.kind]}{e.day ? ` ${e.day}` : ''}</span>
                  {e.kind === 'day_done' && !!e.meta?.stars && <span className="text-amber-500">{'★'.repeat(e.meta.stars)}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ErrorNote>{err}</ErrorNote>
        {founder && <button onClick={remove} className={`${btn} text-red-600`}><Trash2 size={14} /> حذف المشترك</button>}
      </div>
    </Modal>
  )
}

const Info = ({ k, v }: { k: string; v: React.ReactNode }) => (
  <div className="rounded-lg bg-zinc-50 px-3 py-2"><p className="text-[11px] font-bold text-zinc-500">{k}</p><p className="mt-0.5 font-bold text-zinc-900">{v}</p></div>
)

/** The buyer's folder: the pictures of the conversation and speech they wrote by hand at the end of each day
    (migration 077), grouped by day. Staff open a page full size and mark it as looked at. Private to staff. */
function WritingFolder({ buyer, onChanged }: { buyer: ShortcutBuyer; onChanged?: () => void }) {
  const buyerId = buyer.id
  const [rows, setRows] = useState<ShortcutWriting[] | null | undefined>(undefined)
  const [open, setOpen] = useState<ShortcutWriting | null>(null)
  useEffect(() => { fetchShortcutWriting(buyerId).then(setRows).catch(() => setRows([])) }, [buyerId])
  if (rows === null) return null
  const days = rows ? [...new Set(rows.map(r => r.day))] : []
  const toggle = async (w: ShortcutWriting) => {
    const reviewed = !w.reviewed_at
    await markShortcutWriting(w.id, reviewed).catch(() => {})
    setRows(rs => rs?.map(r => (r.id === w.id ? { ...r, reviewed_at: reviewed ? new Date().toISOString() : null } : r)))
  }
  return (
    <div>
      <h3 className="mb-2 text-[13.5px] font-black text-zinc-900">ملف الكتابة — {rows?.length ?? 0} صفحة{rows?.length ? ` · ${rows.filter(r => !r.reviewed_at).length} لم تُراجع` : ''}</h3>
      {rows === undefined && <Loader2 className="animate-spin text-zinc-400" size={18} />}
      {rows && !rows.length && <p className="text-[12.5px] text-zinc-500">لم يرسل صورة كتابة بعد.</p>}
      <div className="space-y-3">
        {days.map(day => (
          <div key={day}>
            <p className="mb-1 text-[12px] font-bold text-zinc-600">اليوم {day}</p>
            <div className="flex flex-wrap gap-2">
              {rows!.filter(r => r.day === day).map(w => (
                <div key={w.id} className="w-28">
                  <button type="button" onClick={() => setOpen(w)} className="block h-28 w-28 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50">
                    {w.url ? <img src={w.url} alt={`كتابة اليوم ${day}`} className="h-full w-full object-cover" /> : <span className="text-[11px] text-zinc-400">—</span>}
                  </button>
                  <button type="button" onClick={() => toggle(w)} className={`mt-1 w-full rounded-md px-1 py-0.5 text-[11px] font-bold ${w.reviewed_at ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>{w.reviewed_at ? '✓ رُوجعت' : 'علّمها مراجَعة'}</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {open && <WritingReview w={open} buyer={buyer} onClose={() => setOpen(null)} onSaved={n => { setRows(rs => rs?.map(r => (r.id === n.id ? { ...r, ...n } : r))); setOpen(n); onChanged?.() }} />}
    </div>
  )
}
