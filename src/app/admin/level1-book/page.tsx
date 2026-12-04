'use client'

import { useEffect, useMemo, useState } from 'react'
import { LEVEL1_LESSONS, type Block, type Lesson } from '@/data/level1-book'
import { LEVEL1_V2_LESSONS } from '@/data/level1-book-v2'
import { LEVEL1_REVIEWS, LEVEL1_STARTER, STARTER_REVIEW } from '@/data/level1-book-extra'
import { LEVEL1_MORE_LESSONS, LEVEL1_MORE_REVIEWS } from '@/data/level1-book-more'
import { LEVEL1_TALKS } from '@/data/level1-book-talks'
import { LEVEL1_TESTS } from '@/data/level1-book-tests'
import { Field, GamesHeader, INP, PrintAllButton } from '../games/_shared'
import { ContentsPage, DEFAULT_INFO, DividerPage, LessonPage, PALETTE, ThanksPage, type BookInfo, type ContentsEntry } from './_blocks'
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

/**
 * The five parts of a guide lesson (Lessons 20 on, data/level1-book-more.ts)
 * keep one colour each through the book, so a student finds "Common Answers"
 * by its colour; the lessons without tones keep a new colour per section.
 */
const PART_COLOUR: Record<string, { m: string; s: string }> = {
  vocab: PALETTE[0], expressions: PALETTE[2], answers: PALETTE[3], conversation: PALETTE[1], reading: PALETTE[5],
}
const toneOf = (first: Block) => (first.t === 'bar' && first.tone ? PART_COLOUR[first.tone] : undefined)

/** The page list, grouped as the book is (the Starter, the lessons, the reviews). */
const groupOf = (p: { sign: string; key: string }) => p.key.startsWith('s-') ? 'البداية (Starter)' : p.sign.startsWith('Speaking') ? 'المحادثات' : p.sign.startsWith('Test') ? 'الاختبارات' : /^Review|^Answer/.test(p.sign) ? 'المراجعات والأجوبة' : 'الدروس'

type View = 'book' | 'front' | string

/** One printed page. */
interface Page { key: string; lesson: Lesson; pageNo: number; label: string; filename: string; qr?: string; first: boolean; sign: string
  /** A unit's title page: not numbered, so the pages after it keep their numbers. */
  divider?: { word: string; number: number; parts: string[]; colour: { m: string; s: string } } }

/** What a unit holds, from its headings. */
const partsInside = (l: Lesson) => [...new Set(l.blocks.flatMap(b => (b.t === 'bar' ? [b.title] : [])))].slice(0, 6)

/** A lesson's printed pages: it splits at each `pageBreak` block. */
function partsOf(l: Lesson): Lesson[] {
  const parts: Block[][] = [[]]
  for (const b of l.blocks) {
    if (b.t === 'pageBreak') parts.push([])
    else parts[parts.length - 1].push(b)
  }
  return parts.filter(p => p.length).map(blocks => ({ ...l, blocks }))
}

/** Every block of a page, rows included, in reading order. */
function* walk(blocks: Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b
    if (b.t === 'row') for (const col of b.blocks) yield* walk(col)
  }
}

/** The answer key cut into pages, by the lines each exercise's answers will take. */
function keyPages<T extends { answers: string[] }>(items: T[]): T[][] {
  const out: T[][] = []
  let used = Infinity
  for (const it of items) {
    const rows = Math.ceil(it.answers.reduce((sum, a) => sum + a.length + 5, 0) / 85)
    if (used + rows > 46) { out.push([]); used = 0 }
    out[out.length - 1].push(it)
    used += rows
  }
  return out
}

const slug = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9؀-ۿ]+/gi, '-').replace(/^-|-$/g, '')
const two = (n: number) => String(n).padStart(2, '0')
/** Front-matter numbering for the Starter (i, ii, iii…): "S07" read as "507" in the footer font. */
const roman = (n: number) => [['x', 10], ['ix', 9], ['v', 5], ['iv', 4], ['i', 1]].reduce((s, [r, v]) => {
  let out = s
  while (n >= (v as number)) { out += r; n -= v as number }
  return out
}, '')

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

  // The whole book as printed pages, in order.
  const { pages, contents, talkNo, exNo } = useMemo(() => {
    const out: Page[] = []
    const sign = (l: Lesson) => l.tag ?? `الدرس ${l.n}`
    let dividers = 0
    const divide = (l: Lesson, word: string, number: number, key: string, colourAt: number) => {
      dividers += 1
      out.push({ key, lesson: { ...l, blocks: [] }, pageNo: 0, label: '—', filename: `${prefix}-${word.toLowerCase()}-${two(number)}-title`, first: false, sign: sign(l),
        divider: { word, number, parts: partsInside(l), colour: PALETTE[colourAt % PALETTE.length] } })
    }
    if (edition === 2) {
      ;[...LEVEL1_STARTER, STARTER_REVIEW].forEach((l, i) => {
        if (i < LEVEL1_STARTER.length) divide(l, 'Starter', i + 1, `s-title-${l.n}`, out.length - dividers)
        partsOf(l).forEach((p, k) => {
          const s = out.length - dividers + 1
          out.push({ key: `s-${l.n}-${k}`, lesson: p, pageNo: s, label: roman(s), filename: `${prefix}-starter-${two(s)}`, first: k === 0, sign: sign(l) })
        })
      })
    }
    const startMain = out.length
    const starterDividers = dividers
    // Tests and speaking pages sit among the lessons but are not counted in their numbering.
    let talkPages = 0, testPages = 0
    const nextMain = () => out.length - startMain - talkPages - testPages - (dividers - starterDividers) + 1
    // The new edition runs on past the recorded nineteen with Lessons 20–24 and Reviews 5–6.
    const book = edition === 2 ? [...LEVEL1_V2_LESSONS, ...LEVEL1_MORE_LESSONS] : LEVEL1_LESSONS
    const reviews = [...LEVEL1_REVIEWS, ...LEVEL1_MORE_REVIEWS]
    const addMain = (l: Lesson, qr: string | undefined, file: string) => partsOf(l).forEach((p, k) => {
      const n = nextMain()
      out.push({ key: `${file}-${k}`, lesson: p, pageNo: n, label: two(n), filename: `${prefix}-${file}${k ? `-${k + 1}` : ''}`, qr, first: k === 0, sign: sign(l) })
    })
    for (const l of book) {
      if (edition === 2) divide(l, 'Lesson', l.n, `title-${l.n}`, nextMain() - 1)
      // Audio is recorded for Lessons 1–19 only: no QR code (a dead link) on the later ones yet.
      addMain(l, edition === 2 && l.n <= 19 ? PLAY.book(l.n) : undefined, `lesson-${two(l.n)}`)
      if (edition === 2) for (const t of LEVEL1_TESTS.filter(x => x.after === l.n)) {
        testPages += 1
        out.push({ key: `test-${t.after}`, lesson: t.lesson, pageNo: testPages, label: `T${testPages}`, filename: `${prefix}-test-${two(testPages)}`, first: false, sign: sign(t.lesson) })
      }
      if (edition === 2) for (const r of reviews.filter(x => x.after === l.n)) addMain(r.lesson, undefined, `review-${r.lesson.n - 200}`)
      if (edition === 2) for (const t of LEVEL1_TALKS.filter(x => x.after === l.n)) partsOf(t.lesson).forEach((p, k) => {
        talkPages += 1
        out.push({ key: `speaking-${t.after}-${k}`, lesson: p, pageNo: talkPages, label: `C${talkPages}`, filename: `${prefix}-speaking-${two(talkPages)}`, first: k === 0, sign: sign(t.lesson) })
      })
    }

    // Conversations and exercises are numbered across the book, in reading order.
    const talkNo = new Map<Block, number>()
    const exNo = new Map<Block, number>()
    const keyItems: { label: string; answers: string[] }[] = []
    for (const p of out) for (const b of walk(p.lesson.blocks)) {
      if (b.t === 'talk' && !b.full) talkNo.set(b, talkNo.size + 1)
      if (b.t === 'exercise') {
        exNo.set(b, exNo.size + 1)
        keyItems.push({ label: `Ex. ${exNo.size} · p. ${p.label}`, answers: b.items.map(i => i.a) })
      }
    }
    // The key runs over as many pages as its answers need.
    const keys: Page[] = keyPages(keyItems).map((items, k) => {
      const n = nextMain() + k
      return {
        key: `answer-key-${k}`, pageNo: n, label: two(n), filename: `${prefix}-answer-key-${k + 1}`, first: k === 0, sign: 'Answer Key',
        lesson: { n: 300 + k, tag: 'Answer Key', titleAr: 'الأجوبة', blocks: [
          { t: 'banner', title: 'Answer Key - الأجوبة', icons: ['🔑', '✅'] },
          ...(k === 0 ? [{ t: 'callout', text: 'حاول أولًا، ثم صحّح. في الأسئلة المفتوحة الجواب المكتوب هنا مثال، وقد يصحّ غيره.' } as Block] : []),
          { t: 'key', items },
        ] },
      }
    })

    const all = [...out, ...keys]
    const contents: ContentsEntry[] = all.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
    return { pages: all, contents, talkNo, exNo }
  }, [edition, prefix])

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
            <DividerPage key={p.key} info={info} {...p.divider} titleAr={p.lesson.titleAr} filename={p.filename} />
          ) : (
            <LessonPage key={p.key} info={info} lesson={p.lesson} pageNo={p.pageNo} pageLabel={p.label} talkNo={talkNo} exNo={exNo}
              filename={p.filename} qr={p.qr} toneOf={toneOf} stackCards spread={edition === 2} workbook={edition === 2} />
          ))}
          {view === 'book' && <SeriesCover series="lakaart" book="book" side="back" filename={`${prefix}-99-back-cover`} />}
        </div>
      </div>
    </div>
  )
}
