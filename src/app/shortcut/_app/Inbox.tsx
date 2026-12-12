'use client'

/* The student's side of the teacher's corrections (migration 079): a bell in the top bar with the number of
   corrections not yet read, a panel with every recording sent and what the teacher wrote about it, and a strip on the
   dashboard that opens the same panel. Opening a correction marks it read. Guests and anyone without a token get
   nothing (the inbox is empty for them). */

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Bell, MessageSquareText, X } from 'lucide-react'
import { BRICO, C } from './ui'
import { fetchInbox, markSeen, type InboxItem } from './send'

const OPEN = 'shortcut:inbox'
const KIND = { talk: 'فيديو الحوار', speech: 'فيديو الخطاب', write: 'كتابتك بخط اليد' } as const
const when = (iso: string) => new Date(iso).toLocaleDateString('ar-MA', { day: 'numeric', month: 'long' })

function useInbox() {
  const [data, setData] = useState<{ items: InboxItem[]; unseen: number }>({ items: [], unseen: 0 })
  const load = useCallback(() => { fetchInbox().then(setData) }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => { const f = () => load(); window.addEventListener('focus', f); return () => window.removeEventListener('focus', f) }, [load])
  return { ...data, load }
}

function Panel({ items, onClose, onRead }: { items: InboxItem[]; onClose: () => void; onRead: (id: string) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-3 pt-14" onClick={onClose}>
      <div className="max-h-[80vh] w-full max-w-md overflow-y-auto" dir="rtl" onClick={e => e.stopPropagation()} style={{ background: C.paper, border: `2px solid ${C.navy}`, borderTop: `6px solid ${C.saff}`, borderRadius: 3, color: C.navy }}>
        <div className="flex items-center justify-between px-4 py-3" style={{ background: C.navy, color: '#fff' }}>
          <p className="text-[16px] font-extrabold">ملاحظات أستاذك</p>
          <button type="button" onClick={onClose} aria-label="إغلاق"><X size={20} /></button>
        </div>
        {items.length === 0 && <p className="p-5 text-center text-[14px] font-bold" style={{ color: C.grey }}>لا شيء بعد. أرسل لأستاذك فيديو الحوار أو الخطاب أو صورة كتابتك ليصحّحها، وستجد ملاحظاته هنا.</p>}
        <div className="space-y-3 p-3">
          {items.map(i => (
            <div key={i.id} className="p-3" style={{ background: '#fff', border: `2px solid ${C.navy}`, borderInlineStart: `6px solid ${i.correction ? (i.seen_at ? C.navy : C.red) : C.line}`, borderRadius: 3 }}>
              <div className="flex items-center justify-between gap-2 text-[12.5px] font-extrabold">
                <Link href={`/shortcut/${i.day}`} className="no-underline" style={{ color: C.navy }}>اليوم {i.day} · {KIND[i.kind]}</Link>
                <span style={{ color: C.grey }}>{when(i.at)}</span>
              </div>
              {i.correction
                ? <p className="mt-2 whitespace-pre-wrap text-[15px] font-bold leading-relaxed" onClick={() => !i.seen_at && onRead(i.id)}>{i.correction}</p>
                : <p className="mt-2 text-[13px] font-bold" style={{ color: C.grey }}>وصل إلى أستاذك، وينتظر مراجعته.</p>}
              {i.correction && !i.seen_at && <p className="mt-1 text-[11.5px] font-extrabold" style={{ color: C.red }}>جديد</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The bell for a top bar. */
export function InboxBell() {
  const { items, unseen, load } = useInbox()
  const [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setOpen(true); window.addEventListener(OPEN, f); return () => window.removeEventListener(OPEN, f) }, [])
  const show = () => { setOpen(true); load() }
  const close = () => { setOpen(false); if (unseen) markSeen({ all: true }).then(load) }
  return (
    <>
      <button type="button" onClick={show} aria-label="ملاحظات أستاذك" className="relative flex h-8 w-8 items-center justify-center" style={{ border: '1px solid rgba(255,255,255,.35)', borderRadius: 3 }}>
        <Bell size={16} />
        {unseen > 0 && <span className="absolute -left-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-extrabold" style={{ background: C.red, color: '#fff', ...BRICO }}>{unseen}</span>}
      </button>
      {open && <Panel items={items} onClose={close} onRead={id => markSeen({ id }).then(load)} />}
    </>
  )
}

/** A strip on the dashboard, always there: the teacher's answer when there is one, otherwise where it will appear. */
export function InboxBanner() {
  const { items, unseen } = useInbox()
  const last = items.find(i => i.correction && !i.seen_at)
  const sent = items.length
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className="mb-4 flex w-full items-center gap-3 px-4 py-3 text-right" style={{ background: unseen ? C.saffSoft : '#fff', border: `2px solid ${C.navy}`, borderInlineStart: `6px solid ${unseen ? C.red : C.navy}`, borderRadius: 3, color: C.navy }}>
      <MessageSquareText size={22} className="shrink-0" />
      <span className="text-[14px] font-extrabold">
        {unseen && last
          ? `وصلتك ملاحظات من أستاذك على ${KIND[last.kind]} اليوم ${last.day}${unseen > 1 ? ` (و${unseen - 1} أخرى)` : ''}. اضغط لتقرأها.`
          : sent ? `أرسلت ${sent} ${sent === 1 ? 'ملفًا' : 'ملفات'} (فيديو أو كتابة) لأستاذك. ستظهر ملاحظاته هنا. اضغط لعرضها.` : 'ملاحظات أستاذك: أرسل له فيديو الحوار أو الخطاب وصورة كتابتك، وستصلك ملاحظاته هنا.'}
      </span>
    </button>
  )
}
