'use client'

/* The lock screen of English Shortcut. Whoever has the link sees only this: the app opens with the phone number the
   buyer gave the academy and their own token from the CRM (shortcut_buyers, 075), or an older code made from the
   number (lib/shortcut-access.ts). Same identity as the app:
   navy ground, a paper sheet with a saffron header band, the teacher at the door. */

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, KeyRound, Loader2, Lock, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { LAKAART_WHATSAPP } from '@/data/lakaart-offer'
import { DAYS } from '@/data/shortcut/days'
import { BRICO, C, KUFI } from './ui'
import { knownVisitor } from './trial'

const ask = `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent('السلام عليكم، أريد English Shortcut (تحدّي 30 يومًا) وأحتاج التوكن الخاص بي.')}`
const WHY: [string, string][] = [['30', 'يومًا'], [String(DAYS.reduce((n, d) => n + d.sentences.length, 0)), 'جملة حقيقية'], ['60', 'ثانية تتكلّمها في النهاية']]

export function LockScreen() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const digits = phone.replace(/\D/g, '')
  const ready = digits.length >= 9 && code.replace(/[^A-Za-z0-9]/g, '').length === 8

  const fmtCode = (v: string) => { const s = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); return s.length > 4 ? s.slice(0, 4) + '-' + s.slice(4) : s }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!ready || busy) return
    setBusy(true); setErr('')
    try {
      const r = await fetch('/api/shortcut/unlock', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ phone, code, visitor: knownVisitor() || undefined }) })
      const j = await r.json().catch(() => ({}))
      if (j.ok) { router.refresh(); return }
      setErr(j.reason === 'slow' ? 'محاولات كثيرة. انتظر عشر دقائق ثم أعد المحاولة.' : j.reason === 'closed' ? 'هذا الحساب غير مفعّل بعد. تواصل مع الأكاديمية عبر واتساب.' : 'الرقم أو التوكن غير صحيح. تأكد أن الرقم هو الذي أعطيتنا إياه.')
    } catch { setErr('تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.') }
    setBusy(false)
  }

  const field = 'w-full bg-transparent px-1 py-3 text-[20px] font-extrabold outline-none placeholder:text-[#0E1240]/30'
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10" style={{ background: C.navy, ...KUFI }} dir="rtl">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1.2px, transparent 1.6px)', backgroundSize: '30px 30px' }} />
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="relative w-full max-w-[420px]">
        <div className="mb-5 flex items-baseline justify-center gap-2" dir="ltr" style={BRICO}>
          <span className="text-[26px] font-extrabold tracking-[-0.02em]" style={{ color: C.saff }}>SHORTCUT</span>
          <span className="text-[12px] font-extrabold tracking-[0.35em] text-white">ENGLISH</span>
        </div>

        <div style={{ background: C.paper, borderRadius: 3, boxShadow: `0 0 0 2px ${C.saff}, 0 30px 60px rgba(0,0,0,.45)` }}>
          <div className="flex items-center gap-4 overflow-hidden px-5 pt-5" style={{ background: C.saff, borderRadius: '3px 3px 0 0' }}>
            <div className="flex-1 pb-4">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em]" style={{ color: C.navy, ...BRICO }}><Lock size={13} strokeWidth={3} /> Private access</p>
              <h1 className="mt-1.5 text-[24px] font-extrabold leading-tight" style={{ color: C.navy }}>تحدّي الـ 30 يومًا للتحدّث</h1>
              <p className="mt-1 text-[13px] font-bold" style={{ color: C.navy, opacity: 0.75 }}>هذا الرابط خاص بالمشتركين فقط</p>
            </div>
            <img src="/shortcut/listen.png" alt="" className="-mb-1 h-[128px] w-auto shrink-0 object-contain" />
          </div>

          <form onSubmit={submit} className="space-y-4 px-5 pb-5 pt-5">
            <div>
              <label className="flex items-center gap-1.5 text-[12px] font-extrabold" style={{ color: C.red }}><Phone size={13} /> رقم هاتفك (الذي أعطيتنا إياه)</label>
              <div className="mt-1.5 flex items-center gap-2 border-b-2 px-1" style={{ borderColor: C.navy }} dir="ltr">
                <span className="text-[16px] font-extrabold" style={{ ...BRICO, color: C.grey }}>+</span>
                <input value={phone} onChange={e => setPhone(e.target.value.replace(/[^\d+\s]/g, ''))} inputMode="tel" autoComplete="tel" placeholder="212 6 12 34 56 78" className={field} style={BRICO} />
              </div>
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-[12px] font-extrabold" style={{ color: C.red }}><KeyRound size={13} /> التوكن الخاص بك (من الأكاديمية)</label>
              <div className="mt-1.5 border-b-2 px-1" style={{ borderColor: C.navy }} dir="ltr">
                <input value={code} onChange={e => setCode(fmtCode(e.target.value))} autoCapitalize="characters" autoComplete="off" spellCheck={false} placeholder="XXXX-XXXX" className={field + ' tracking-[0.3em]'} style={BRICO} />
              </div>
            </div>

            {err && <p className="px-3 py-2 text-[13px] font-bold" style={{ background: C.redSoft, color: C.red, borderRadius: 3 }}>{err}</p>}

            <button type="submit" disabled={!ready || busy} className="flex w-full items-center justify-center gap-2 py-3.5 text-[17px] font-extrabold transition active:translate-y-[1px] disabled:opacity-40" style={{ background: C.navy, color: C.saff, borderRadius: 3 }}>
              {busy ? <Loader2 size={19} className="animate-spin" /> : <>افتح التحدّي <ArrowLeft size={19} /></>}
            </button>

            <div className="flex items-center gap-3 pt-1" style={{ borderTop: `1px solid ${C.line}` }}>
              <div className="grid flex-1 grid-cols-3 gap-2 pt-3 text-center">
                {WHY.map(([a, b]) => <div key={a}><p className="text-[22px] font-extrabold leading-none" style={BRICO}>{a}</p><p className="mt-1 text-[10.5px] font-bold leading-tight" style={{ color: C.grey }}>{b}</p></div>)}
              </div>
            </div>
          </form>
        </div>

        <a href={ask} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 py-3 text-[14px] font-extrabold text-white no-underline" style={{ border: '2px solid rgba(255,255,255,.35)', borderRadius: 3 }}>
          <MessageCircle size={17} /> ليس لديك توكن؟ اطلبه عبر واتساب
        </a>
        <a href="/shortcut/1" className="mt-3 flex items-center justify-center gap-2 py-3 text-[15px] font-extrabold no-underline" style={{ background: C.saff, color: C.navy, borderRadius: 3 }}>
          جرّب اليوم الأول مجانًا <ArrowLeft size={17} />
        </a>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-bold text-white/55"><ShieldCheck size={13} /> تسجيلاتك تبقى على جهازك، ولا تصل إلى أستاذك إلا إذا أرسلتها أنت ليصحّحها</p>
      </motion.div>
    </div>
  )
}
