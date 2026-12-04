'use client'

import { useEffect, useMemo, useState } from 'react'
import { buildLevel1Pages } from '@/data/level1-book-pages'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { ContentsPage, DEFAULT_INFO, DividerPage, LessonPage, PALETTE, partTone, ThanksPage, type BookInfo } from './_blocks'
import { SeriesCover } from '../level2-book/_cover'
import { PLAY } from '@/components/QrLink'

/**
 * /admin/level1-book — «الإنجليزية من الصفر (الدارجة)», Level 1 (A0 → A1):
 * cover, thank-you page, contents, then the lessons. Two editions of the same
 * path: the first (the Canva book's nineteen lessons) and the second (all new
 * words, readings and conversations, with the slips fixed), which runs on past
 * Lesson 19 to Lesson 24 (data/level1-book-more.ts).
 *
 * The second edition also opens with the Starter (S1–S8: reading, days,
 * months, seasons, colours, the senses, the body — data/level1-book-extra.ts),
 * lets a lesson run over several pages (a `pageBreak` block), adds a review
 * after every three lessons from Lesson 7 on, and ends with an answer key
 * built from every exercise. Exercises sit on pages of their own, or ask for
 * something the page does not print, so no answer is there to copy. After every
 * five lessons come three speaking pages (data/level1-book-talks.ts), numbered
 * on their own (C1, C2…) so the lessons' page numbers stay put; so are the
 * one-page tests after Lessons 1–19 (T1…, data/level1-book-tests.ts), which
 * stay off the contents page. Every Starter unit and lesson opens on a title
 * page of its own, which takes no number either. The Starter's pages are numbered i, ii, iii…, so the
 * main pages still start at 1 and Lessons 1–6 keep the pages they were
 * recorded on. Conversations and exercises are numbered across the book.
 *
 * The book is sold one copy at a time, so a copy can carry its buyer's name:
 * on the thank-you page, and (optional) in every page's footer.
 */

const INFO_KEY = 'level1-book-info-v1'

/** The page list, grouped as the book is (the Starter, the lessons, the reviews). */
const groupOf = (p: { sign: string; key: string }) => p.key.startsWith('s-') ? 'البداية (Starter)' : p.sign.startsWith('Speaking') ? 'المحادثات' : p.sign.startsWith('Test') ? 'الاختبارات' : /^Review|^Answer/.test(p.sign) ? 'المراجعات والأجوبة' : 'الدروس'

type View = 'book' | 'front' | string

const slug = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9؀-ۿ]+/gi, '-').replace(/^-|-$/g, '')

export default function Level1BookPage() {
  const [view, setView] = useState<View>('book')
  const [info, setInfo] = useState<BookInfo>(DEFAULT_INFO)
  const [loaded, setLoaded] = useState(false)
  const [edition, setEdition] = useState<1 | 2>(2)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(INFO_KEY)
      if (saved) setInfo({ ...DEFAULT_INFO, ...JSON.parse(saved) })
    } catch { /* no storage: defaults */ }
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(INFO_KEY, JSON.stringify(info)) } catch { /* no storage */ }
  }, [info, loaded])

  const prefix = `level1${info.buyer.trim() ? `-${slug(info.buyer)}` : ''}`

  // The whole book as printed pages, in order (the same pages /lakart shows).
  const { pages, contents, talkNo, exNo } = useMemo(() => buildLevel1Pages(edition, prefix, PLAY.book), [edition, prefix])

  const showFront = view === 'book' || view === 'front'
  const shown = pages.filter(p => view === 'book' || view === p.key)
  const count = (showFront ? 3 : 0) + shown.length + (view === 'book' ? 1 : 0)

  const set = <K extends keyof BookInfo>(k: K) => (v: BookInfo[K]) => setInfo(s => ({ ...s, [k]: v }))
  const text = (label: string, k: 'title' | 'level' | 'teacher' | 'teacherAr' | 'phone' | 'website' | 'buyer', ltr?: boolean, placeholder?: string) => (
    <label className="block">
      <span className="block text-[11.5px] font-bold text-zinc-400 mb-0.5">{label}</span>
      <input value={info[k]} onChange={e => set(k)(e.target.value)} dir={ltr ? 'ltr' : 'rtl'} placeholder={placeholder} className={INP} />
    </label>
  )

  return (
    <div className="px-6 lg:px-10 py-8 max-w-[1300px] mx-auto">
      <GamesHeader title="كتاب المستوى الأول — الإنجليزية من الصفر (الدارجة)" back="/admin" />
      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        <aside className="space-y-4 print:hidden lg:sticky lg:top-24 self-start">
          <Field label="عرض" hint={`${pages.length} صفحة + الغلاف وصفحة الشكر والفهرس.`}>
            <select value={view} onChange={e => setView(e.target.value)} className={INP}>
              <option value="book">الكتاب كاملًا ({pages.length + 3} صفحة)</option>
              <option value="front">البداية (الغلاف، الشكر، الفهرس)</option>
              {['البداية (Starter)', 'الدروس', 'الاختبارات', 'المحادثات', 'المراجعات والأجوبة'].map(g => {
                const inGroup = pages.filter(p => groupOf(p) === g)
                return inGroup.length ? (
                  <optgroup key={g} label={g}>
                    {inGroup.map(p => <option key={p.key} value={p.key}>{p.label} — {p.sign} — {p.lesson.titleAr}</option>)}
                  </optgroup>
                ) : null
              })}
            </select>
          </Field>

          <Field label="النسخة" hint="النسخة الجديدة: البداية (S1–S8)، 25 درسًا، مراجعة كل 3 دروس، اختبار بعد كل درس من 1 إلى 19، محادثات بعد كل 5 دروس، والأجوبة.">
            <div className="grid grid-cols-2 gap-1.5">
              {([2, 1] as const).map(e => (
                <button key={e} type="button" onClick={() => { setEdition(e); setView('book') }} aria-pressed={edition === e}
                  className={`rounded-lg border py-1.5 text-[12.5px] font-bold ${edition === e ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white border-zinc-200 text-zinc-600'}`}>
                  {e === 2 ? 'النسخة الجديدة' : 'النسخة الأولى'}
                </button>
              ))}
            </div>
          </Field>

          <Field label="الكود (QR / Barcode)" hint="صورة واحدة تظهر في كل الصفحات. إلى أن تضيفها يبقى مكانها محجوزًا.">
            <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
              <label className="flex items-center gap-2 text-[12.5px] font-bold text-zinc-700">
                <input type="checkbox" checked={info.showCode} onChange={e => set('showCode')(e.target.checked)} className="w-4 h-4 accent-zinc-900" />
                إظهار مكان الكود في كل صفحة
              </label>
              <div className="flex items-center gap-2">
                <label className="flex-1 inline-flex items-center justify-center rounded-lg border border-dashed border-zinc-300 py-2 text-[12.5px] font-bold text-zinc-600 cursor-pointer hover:bg-zinc-50">
                  {info.code ? 'تغيير صورة الكود' : 'رفع صورة الكود'}
                  <input type="file" accept="image/*" className="hidden" onChange={e => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const r = new FileReader()
                    r.onload = () => set('code')(String(r.result))
                    r.readAsDataURL(file)
                    e.target.value = ''
                  }} />
                </label>
                {info.code && <button type="button" onClick={() => set('code')(null)} className="rounded-lg border border-zinc-200 px-2.5 py-2 text-[12px] font-bold text-zinc-500 hover:bg-zinc-50">إزالة</button>}
              </div>
            </div>
          </Field>

          <Field label="الطباعة" hint="الألوان: لون لكل درس ورموز ملوّنة. أبيض وأسود: للطباعة الاقتصادية.">
            <div className="grid grid-cols-2 gap-1.5">
              {[false, true].map(m => (
                <button key={String(m)} type="button" onClick={() => set('mono')(m)} aria-pressed={info.mono === m}
                  className={`rounded-lg border py-1.5 text-[12.5px] font-bold ${info.mono === m ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white border-zinc-200 text-zinc-600'}`}>
                  {m ? 'أبيض وأسود' : 'بالألوان 🎨'}
                </button>
              ))}
            </div>
          </Field>

          <Field label="نسخة لمشترٍ" hint="اسمه يظهر في صفحة الشكر، وفي تذييل كل صفحة إن شئت — ويُضاف إلى أسماء الملفات.">
            <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
              {text('اسم المشتري', 'buyer', false, 'مثلًا: أنور')}
              <div className="flex gap-1.5">
                {[false, true].map(f => (
                  <button key={String(f)} type="button" onClick={() => set('buyerFemale')(f)}
                    className={`flex-1 rounded-lg border py-1.5 text-[12.5px] font-bold ${info.buyerFemale === f ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white border-zinc-200 text-zinc-600'}`}>
                    {f ? 'مؤنث' : 'مذكر'}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-[12.5px] font-bold text-zinc-700">
                <input type="checkbox" checked={info.stamp} onChange={e => set('stamp')(e.target.checked)} className="w-4 h-4 accent-zinc-900" />
                الاسم في تذييل كل صفحة
              </label>
            </div>
          </Field>

          <Field label="بيانات الكتاب" hint="تُحفظ في متصفحك.">
            <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
              {text('عنوان الكتاب', 'title')}
              {text('Level', 'level', true)}
              {text('Teacher (English)', 'teacher', true)}
              {text('اسم الأستاذ', 'teacherAr')}
              {text('الهاتف / واتساب', 'phone', true)}
              {text('الموقع', 'website', true)}
              <button type="button" onClick={() => setInfo(s => ({ ...DEFAULT_INFO, buyer: s.buyer, buyerFemale: s.buyerFemale, stamp: s.stamp, mono: s.mono, code: s.code, showCode: s.showCode }))}
                className="w-full text-[12px] font-bold text-zinc-400 hover:text-zinc-700">استرجاع البيانات الأصلية</button>
            </div>
          </Field>

          <PrintAllButton count={count} />
        </aside>

        {/* --ar-up: this book prints its Arabic glosses a size up (see Gloss in _blocks.tsx). */}
        <div className="space-y-8 min-w-0" style={{ ['--ar-up' as string]: '1px' }}>
          {showFront && <>
            <SeriesCover series="lakaart" book="book" side="front" filename={`${prefix}-00-cover`} />
            <ThanksPage info={info} filename={`${prefix}-00-thanks`} />
            <ContentsPage info={info} entries={contents} filename={`${prefix}-00-contents`} />
          </>}
          {shown.map(p => p.divider ? (
            <DividerPage key={p.key} info={info} {...p.divider} colour={PALETTE[p.divider.colourAt % PALETTE.length]} titleAr={p.lesson.titleAr} filename={p.filename} />
          ) : (
            <LessonPage key={p.key} info={info} lesson={p.lesson} pageNo={p.pageNo} pageLabel={p.label} talkNo={talkNo} exNo={exNo}
              filename={p.filename} qr={p.qr} toneOf={partTone} stackCards spread={edition === 2} workbook={edition === 2} />
          ))}
          {view === 'book' && <SeriesCover series="lakaart" book="book" side="back" filename={`${prefix}-99-back-cover`} />}
        </div>
      </div>
    </div>
  )
}
