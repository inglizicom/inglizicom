'use client'

import type { CSSProperties, ReactNode } from 'react'
import { BareSheet, THEMES } from '../games/_shared'
import { bizMatterPic, bizPageBase, bizPic, bizTotalPages, type BizVersion } from '@/data/business-book/units'
import { useBizVersion } from './_version'
import { CREAM, FOREST, INK, LINE, MUTED, SAGE, SOFT } from './_unit'

/**
 * MODIIR English: the pages around the units. Cover and back cover (forest green with a zellij star pattern, the
 * teacher on the cover), title page, copyright, the thank-you page (an arch with the team), the contents, the how-to-use
 * strip and the A–Z word index. The cover and the thank-you picture are in public/books/business/matter (drawn from the
 * teacher's reference, character/business/cover). No ISBN is printed until the numbers exist.
 */

const COVER_BG = '#083420', GOLD = '#C8973F', GOLD_SOFT = '#E2C07A'
const EN = "'Bricolage Grotesque', 'Kaart Arabic', sans-serif"
const AR = "'Kaart Arabic', 'Alexandria', sans-serif"
const DISPLAY_AR = "'Lalezar', 'Alexandria', sans-serif"
const THEME = THEMES[1]
const arT = (size: number, extra?: CSSProperties): CSSProperties => ({ fontFamily: AR, fontSize: Math.round(size * 1.2 * 10) / 10, fontWeight: 500, color: MUTED, lineHeight: 1.5, ...extra })

/** A zellij eight-point star, tiled: the quiet pattern behind the covers and the thank-you page's strips. */
const STAR = (stroke: string, opacity: number) => `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='${stroke}' stroke-opacity='${opacity}' stroke-width='1.2'><rect x='14' y='14' width='36' height='36'/><rect x='14' y='14' width='36' height='36' transform='rotate(45 32 32)'/><circle cx='32' cy='32' r='7'/></g></svg>`)}")`

const wordCount = (v: BizVersion) => v.units.reduce((n, u) => n + u.vocab.length, 0)
export const bizEdition = (v: BizVersion) => v.edition.en

function Sheet({ label, filename, children }: { label: string; filename: string; children: ReactNode }) {
  return <BareSheet theme={THEME} label={label} filename={filename}>{children}</BareSheet>
}

/** The front cover. */
export function CoverPage() {
  const v = useBizVersion()
  return (
    <Sheet label="Cover" filename="modiir-cover">
      <div dir="ltr" className="absolute inset-0 overflow-hidden" style={{ background: COVER_BG, color: CREAM, fontFamily: EN }}>
        <div className="absolute inset-0" style={{ backgroundImage: STAR(CREAM, .1), backgroundSize: '64px 64px' }} />
        {/* the teacher and the city, faded into the green at the top and the bottom */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bizMatterPic(v, 'cover.jpg')} alt="" style={{ position: 'absolute', left: 0, top: 214, width: 794, height: 1191, maskImage: 'linear-gradient(to bottom, transparent 0, #000 12%, #000 72%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 12%, #000 72%, transparent 100%)' }} />
        <div className="absolute inset-x-0 bottom-0" style={{ height: 380, background: `linear-gradient(to bottom, transparent, ${COVER_BG} 62%)` }} />

        <div className="absolute inset-x-12 top-9 flex items-center justify-between" style={{ fontSize: 14, letterSpacing: 3, color: GOLD_SOFT }}>
          <span style={{ fontWeight: 700 }}>INGLIZI.COM</span>
          <span style={{ width: 150, height: 1, background: GOLD, opacity: .7 }} />
          <span dir="rtl" style={{ fontFamily: AR, fontSize: 17, fontWeight: 700, letterSpacing: 0 }}>إنجليزي.كوم</span>
        </div>

        <div className="absolute inset-x-0 text-center" style={{ top: 66 }}>
          <div dir="rtl" style={{ fontFamily: DISPLAY_AR, fontSize: 74, lineHeight: 1, color: GOLD_SOFT }}>مدير</div>
          <div style={{ fontSize: 178, fontWeight: 800, lineHeight: .86, letterSpacing: 8, marginTop: 2 }}>MODIIR</div>
          <div className="flex items-center justify-center gap-5" style={{ marginTop: 14 }}>
            <span style={{ width: 120, height: 3, background: GOLD }} />
            <span style={{ fontSize: 46, fontWeight: 700, letterSpacing: 22, color: GOLD_SOFT, marginRight: -22 }}>ENGLISH</span>
            <span style={{ width: 120, height: 3, background: GOLD }} />
          </div>
        </div>

        <div className="absolute inset-x-0 text-center" style={{ bottom: 62 }}>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 25, fontWeight: 700, color: CREAM }}>{v.tagline.ar}</div>
          <div style={{ fontSize: 15, letterSpacing: 5, marginTop: 6, color: GOLD_SOFT }}>{v.tagline.en}</div>
          <div className="flex items-center justify-center gap-3" style={{ marginTop: 20 }}>
            {[`${v.units.length} UNITS`, `${wordCount(v)} WORDS`, v.levels].map(t => (
              <span key={t} style={{ border: `1.5px solid ${GOLD}`, padding: '5px 16px', fontSize: 14, fontWeight: 800, letterSpacing: 3, color: CREAM }}>{t}</span>
            ))}
          </div>
          <div style={{ marginTop: 22, fontSize: 21, fontWeight: 700, letterSpacing: 4 }}>HAMZA EL QASRAOUI</div>
        </div>
      </div>
    </Sheet>
  )
}

/** The back cover: what is inside, a strip of the book's own pictures, and an empty white box for the printer's barcode. */
export function BackCoverPage() {
  const v = useBizVersion()
  const strip = v.strip
  const FULL = v.units.length, WORDS = wordCount(v)
  return (
    <Sheet label="Back cover" filename="modiir-back-cover">
      <div dir="ltr" className="absolute inset-0 overflow-hidden" style={{ background: COVER_BG, color: CREAM, fontFamily: EN }}>
        <div className="absolute inset-0" style={{ backgroundImage: STAR(CREAM, .09), backgroundSize: '64px 64px' }} />
        <div className="absolute inset-x-14" style={{ top: 70 }}>
          <div className="flex items-end justify-between" style={{ borderBottom: `2px solid ${GOLD}`, paddingBottom: 10 }}>
            <div>
              <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: 5, lineHeight: 1 }}>MODIIR</div>
              <div style={{ fontSize: 17, letterSpacing: 13, color: GOLD_SOFT, fontWeight: 700 }}>ENGLISH</div>
            </div>
            <div dir="rtl" style={{ fontFamily: DISPLAY_AR, fontSize: 52, color: GOLD_SOFT, lineHeight: 1 }}>مدير</div>
          </div>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 24, fontWeight: 700, lineHeight: 1.7, marginTop: 26 }}>
            {v.blurbAr[0]}
          </div>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 18, fontWeight: 500, lineHeight: 1.9, marginTop: 14, color: '#DCE7DC' }}>
            {v.blurbAr[1]}
          </div>
          <div className="mt-8 grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {strip.map(([u, k], i) => (
              <div key={i} style={{ aspectRatio: '3 / 2', border: `2px solid ${GOLD}`, background: CREAM, position: 'relative' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={bizPic(v, u, k)} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
          <div className="mt-8 grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '10px 30px', fontSize: 16, lineHeight: 1.45 }}>
            {[
              [`${FULL} units, ${v.levels}`, `${FULL} وحدة، ${v.levels}`],
              [`${WORDS} words, every one drawn`, `${WORDS} كلمة، كل كلمة برسم`],
              ...v.features,
            ].map(([en, a]) => (
              <div key={en} style={{ borderInlineStart: `3px solid ${GOLD}`, paddingInlineStart: 12 }}>
                <div style={{ fontWeight: 700 }}>{en}</div>
                <div dir="rtl" style={{ fontFamily: AR, fontSize: 15, color: '#DCE7DC' }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute left-14 right-14 flex items-end justify-between" style={{ bottom: 58 }}>
          <div>
            <div style={{ fontSize: 15, letterSpacing: 4, color: GOLD_SOFT, fontWeight: 700 }}>HAMZA EL QASRAOUI</div>
            <div style={{ fontSize: 15, marginTop: 4 }}>inglizi.com</div>
          </div>
          <div style={{ width: 200, height: 112, background: '#fff' }} />
        </div>
      </div>
    </Sheet>
  )
}

/** A left blank leaf (the inside of the cover, the page behind the title). */
export function BlankPage({ label, filename }: { label: string; filename: string }) {
  return <Sheet label={label} filename={filename}><div className="absolute inset-0" style={{ background: CREAM }} /></Sheet>
}

/** The title page: quiet, cream, the name in forest green and the teacher below. */
export function TitlePage() {
  const v = useBizVersion()
  return (
    <Sheet label="Title page" filename="modiir-title">
      <div dir="ltr" className="absolute inset-0" style={{ background: CREAM, color: FOREST, fontFamily: EN }}>
        <div className="absolute inset-x-0 top-0" style={{ height: 22, background: FOREST, backgroundImage: STAR(CREAM, .35), backgroundSize: '64px 64px' }} />
        <div className="absolute inset-x-0 text-center" style={{ top: 300 }}>
          <div dir="rtl" style={{ fontFamily: DISPLAY_AR, fontSize: 70, color: GOLD, lineHeight: 1 }}>مدير</div>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: 8, lineHeight: .9 }}>MODIIR</div>
          <div className="flex items-center justify-center gap-5" style={{ marginTop: 14 }}>
            <span style={{ width: 110, height: 3, background: GOLD }} />
            <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: 20, marginRight: -20, color: SAGE }}>ENGLISH</span>
            <span style={{ width: 110, height: 3, background: GOLD }} />
          </div>
          <div style={{ fontSize: 17, letterSpacing: 5, marginTop: 34, color: MUTED }}>{v.edition.en.toUpperCase()} · {v.levels}</div>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 22, fontWeight: 600, marginTop: 8, color: MUTED }}>{v.tagline.ar}</div>
        </div>
        <div className="absolute inset-x-0 text-center" style={{ bottom: 130 }}>
          <div style={{ width: 70, height: 3, background: GOLD, margin: '0 auto 16px' }} />
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>HAMZA EL QASRAOUI</div>
          <div style={{ fontSize: 14, letterSpacing: 4, marginTop: 6, color: MUTED }}>INGLIZI.COM</div>
        </div>
        <div className="absolute inset-x-0 bottom-0" style={{ height: 22, background: FOREST, backgroundImage: STAR(CREAM, .35), backgroundSize: '64px 64px' }} />
      </div>
    </Sheet>
  )
}

/** Copyright. No ISBN line until the numbers exist (they are added at the printer's file stage). */
export function ImprintPage() {
  const v = useBizVersion()
  const year = new Date().getFullYear()
  return (
    <Sheet label="Copyright" filename="modiir-imprint">
      <div dir="ltr" className="absolute inset-0" style={{ background: CREAM, color: FOREST, fontFamily: EN }}>
        <div className="absolute left-16 right-16 bottom-16" style={{ fontSize: 13, lineHeight: 1.7 }}>
          <div style={{ height: 3, background: FOREST }} />
          <p style={{ fontSize: 17, fontWeight: 800, marginTop: 12 }}>MODIIR English · {v.edition.en}</p>
          <p>© {year} Hamza El Qasraoui · Inglizi.com. All rights reserved.</p>
          <p>No part of this book may be copied, photographed, shared or sold, in whole or in part, without the author&apos;s written permission.</p>
          <p style={{ marginTop: 8 }}>First edition, {year}. Characters, companies, figures and names in the dialogues are fictional.</p>
          <p dir="rtl" style={{ fontFamily: AR, fontSize: 14, marginTop: 8 }}>جميع الحقوق محفوظة. لا يجوز نسخ هذا الكتاب أو تصويره أو مشاركته أو بيعه كليًا أو جزئيًا دون إذن كتابي من المؤلف.</p>
        </div>
      </div>
    </Sheet>
  )
}

/** The thank-you page: the team in an arch, a big thank-you in both languages, a short promise and the signature. */
export function ThankYouPage() {
  const v = useBizVersion()
  return (
    <Sheet label="Thank you" filename="modiir-thank-you">
      <div dir="ltr" className="absolute inset-0 overflow-hidden" style={{ background: CREAM, color: FOREST, fontFamily: EN }}>
        <div className="absolute inset-x-0 top-0" style={{ height: 26, background: FOREST, backgroundImage: STAR(CREAM, .35), backgroundSize: '64px 64px' }} />
        <div className="absolute inset-x-0 bottom-0" style={{ height: 26, background: FOREST, backgroundImage: STAR(CREAM, .35), backgroundSize: '64px 64px' }} />
        {/* soft leaves of colour behind the arch */}
        <div className="absolute" style={{ left: -120, top: 120, width: 360, height: 360, borderRadius: '50%', background: SOFT, opacity: .8 }} />
        <div className="absolute" style={{ right: -140, top: 330, width: 400, height: 400, borderRadius: '50%', background: SOFT, opacity: .7 }} />
        <div className="absolute left-1/2" style={{ top: 62, width: 690, height: 484, transform: 'translateX(-50%)', borderRadius: '345px 345px 0 0', border: `3px solid ${GOLD}`, padding: 9, background: CREAM }}>
          <div className="relative h-full w-full overflow-hidden" style={{ borderRadius: '336px 336px 0 0' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bizMatterPic(v, 'thanks.jpg')} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center bottom' }} />
          </div>
        </div>

        <div className="absolute inset-x-0 text-center" style={{ top: 566 }}>
          <div className="flex items-baseline justify-center gap-8">
            <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: 1, lineHeight: 1 }}>Thank you</span>
            <span dir="rtl" style={{ fontFamily: DISPLAY_AR, fontSize: 60, color: GOLD, lineHeight: 1 }}>شكرًا لك</span>
          </div>
        </div>

        <div className="absolute inset-x-16" style={{ top: 656 }}>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 20.5, fontWeight: 600, lineHeight: 1.95, textAlign: 'center', color: INK }}>
            شكرًا لأنك اخترت «مدير». كتبتُ هذا الكتاب لمن يعمل ويدير ويبيع ويقود: لمن يريد أن يقول في الاجتماع وعلى الهاتف وفي البريد ما يفكّر فيه بوضوح وثقة.
            <br />لن تتكلم الإنجليزية بالقراءة وحدها. قل كل كلمة وكل جملة بصوت عالٍ، واحفظ كلمة الدقيقة عن ظهر قلب، وأخطئ كثيرًا: الأخطاء هي الطريق لا العيب.
            <br />ربع ساعة كل يوم تكفي لتسمع الفرق في أسابيع قليلة.
          </div>
          <div style={{ width: 90, height: 4, background: GOLD, margin: '18px auto 14px' }} />
          <div style={{ fontSize: 16.5, lineHeight: 1.6, textAlign: 'center', color: MUTED, fontWeight: 500 }}>
            Thank you for choosing MODIIR. Say every word aloud, learn each one-minute speech by heart,
            and make mistakes without fear. Fifteen minutes a day is enough.
          </div>
          <div className="flex items-center justify-center gap-4" style={{ marginTop: 20 }}>
            <span style={{ width: 70, height: 1.5, background: FOREST, opacity: .5 }} />
            <div className="text-center">
              <div style={{ fontSize: 25, fontWeight: 800, fontStyle: 'italic', letterSpacing: 1 }}>Hamza El Qasraoui</div>
              <div dir="rtl" style={{ fontFamily: AR, fontSize: 15, color: MUTED }}>حمزة القصراوي · inglizi.com</div>
            </div>
            <span style={{ width: 70, height: 1.5, background: FOREST, opacity: .5 }} />
          </div>
        </div>
      </div>
    </Sheet>
  )
}

/** The frame of the contents and the index: a green band with the title in both languages, a green footer. */
function Frame({ title, titleAr, no, label, filename, children }: { title: string; titleAr: string; no?: number; label: string; filename: string; children: ReactNode }) {
  const v = useBizVersion()
  return (
    <Sheet label={label} filename={filename}>
      <div dir="ltr" className="absolute inset-0" style={{ background: CREAM, color: INK, fontFamily: EN }}>
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-9" style={{ height: 70, background: FOREST, color: CREAM }}>
          <div className="leading-tight">
            <div style={{ fontSize: 11, letterSpacing: 2.5, opacity: .8 }}>MODIIR ENGLISH</div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>{title}</div>
          </div>
          <div dir="rtl" style={{ fontFamily: AR, fontSize: 24, fontWeight: 700 }}>{titleAr}</div>
        </div>
        <div className="absolute inset-x-0 px-9 flex flex-col" style={{ top: 86, bottom: 46 }}>{children}</div>
        <div className="absolute bottom-0 inset-x-0 flex items-center justify-between px-9" style={{ height: 32, background: FOREST, color: CREAM, fontSize: 12 }}>
          <span style={{ fontWeight: 800 }}>inglizi.com</span>
          <span style={{ letterSpacing: 2 }}>MODIIR ENGLISH · {v.levels}</span>
          <span style={{ fontWeight: 800 }}>{no ? String(no).padStart(2, '0') : ''}</span>
        </div>
      </div>
    </Sheet>
  )
}

const unitPage = (v: BizVersion, n: number) => bizPageBase(v, n) + 1

/** Contents: the six parts and their units with page numbers. `half` 0 shows parts 1–3, 1 shows parts 4–6 and the how-to-use strip. */
export function ContentsPage({ half }: { half: 0 | 1 }) {
  const v = useBizVersion()
  const cut = Math.ceil(v.parts.length / 2)
  const parts = half === 0 ? v.parts.slice(0, cut) : v.parts.slice(cut)
  return (
    <Frame title="Contents" titleAr="المحتويات" label={`Contents ${half + 1}`} filename={`modiir-contents-${half + 1}`}>
      <div className="flex flex-col flex-1 min-h-0" style={{ gap: 10 }}>
        {parts.map(pt => (
          <div key={pt.n} className="flex flex-col" style={{ flex: pt.to - pt.from + 2 }}>
            <div className="flex items-center justify-between px-3" style={{ background: FOREST, color: CREAM, height: 36 }}>
              <div className="flex items-center gap-3">
                <span style={{ background: GOLD, color: FOREST, fontWeight: 800, fontSize: 13, padding: '1px 9px', letterSpacing: 1 }}>PART {pt.n}</span>
                <b style={{ fontSize: 16.5 }}>{pt.en}</b>
                <span style={{ fontSize: 12, opacity: .85, letterSpacing: 1.5 }}>{pt.level}</span>
              </div>
              <span dir="rtl" style={{ fontFamily: AR, fontSize: 17, fontWeight: 700 }}>{pt.ar}</span>
            </div>
            {v.units.filter(u => u.n >= pt.from && u.n <= pt.to).map(u => (
              <div key={u.n} className="flex items-center flex-1" style={{ minHeight: 33, maxHeight: 46, borderBottom: `1px solid ${LINE}`, gap: 10 }}>
                <span className="shrink-0 text-center" style={{ width: 34, fontWeight: 800, color: SAGE, fontSize: 15 }}>{String(u.n).padStart(2, '0')}</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: FOREST, whiteSpace: 'nowrap' }}>{u.titleEn}</span>
                <span className="flex-1" style={{ borderBottom: `2px dotted ${LINE}`, height: 1, marginTop: 8 }} />
                <span dir="rtl" style={arT(12.5, { whiteSpace: 'nowrap', color: INK })}>{u.titleAr}</span>
                <span className="shrink-0 text-right" style={{ width: 40, fontWeight: 800, fontSize: 15, color: FOREST }}>{String(unitPage(v, u.n)).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        ))}
        {half === 1 && (
          <div className="mt-auto" style={{ border: `1.5px solid ${FOREST}`, background: '#fff', padding: '12px 16px' }}>
            <div className="flex items-baseline justify-between" style={{ marginBottom: 6 }}>
              <b style={{ fontSize: 16, color: FOREST }}>How a unit works</b>
              <span dir="rtl" style={arT(14, { color: FOREST, fontWeight: 700 })}>كيف تعمل الوحدة</span>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px 16px', fontSize: 13, lineHeight: 1.35 }}>
              {[
                ['1', 'Vocabulary', 'المفردات'], ['2', 'Vocabulary in use', 'المفردات في جمل'], ['3', 'Questions and answers', 'أسئلة وأجوبة'],
                ['4', 'Conversation', 'المحادثة'], ['5', 'One-minute speech', 'كلمة من دقيقة'], ['6', 'Language focus (from unit 24)', 'تركيز لغوي'],
              ].map(([n, en, a]) => (
                <div key={n} className="flex items-start gap-2">
                  <span className="shrink-0 flex items-center justify-center" style={{ width: 20, height: 20, background: FOREST, color: CREAM, fontSize: 12, fontWeight: 800 }}>{n}</span>
                  <div><div style={{ fontWeight: 700 }}>{en}</div><div dir="rtl" style={arT(11)}>{a}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Frame>
  )
}

interface Entry { word: string; ar: string; pages: number[] }
/** Every taught word once, A to Z, with the pages of the vocabulary pages that teach it. */
function wordIndex(v: BizVersion): Entry[] {
  const m = new Map<string, Entry>()
  for (const u of v.units) for (const w of u.vocab) {
    const k = w.en.toLowerCase()
    const e = m.get(k)
    if (e) { if (!e.pages.includes(unitPage(v, u.n))) e.pages.push(unitPage(v, u.n)) } else m.set(k, { word: w.en, ar: w.ar, pages: [unitPage(v, u.n)] })
  }
  return [...m.values()].sort((a, b) => key(a.word).localeCompare(key(b.word)))
}
/** The sorting word: "a quarter" sits under Q and "the largest" under L, as in a dictionary. */
const key = (w: string) => w.toLowerCase().replace(/^(a|an|the|to) /, '')

type Row = { kind: 'letter'; letter: string } | { kind: 'word'; e: Entry }
const ROWS_PER_COLUMN = 50
/** The index cut into pages of two columns, each starting a letter's header again when a letter runs over. */
export function indexPages(v: BizVersion): Row[][][] {
  const rows: Row[] = []
  let last = ''
  for (const e of wordIndex(v)) {
    const l = key(e.word)[0].toUpperCase()
    if (l !== last) { rows.push({ kind: 'letter', letter: l }); last = l }
    rows.push({ kind: 'word', e })
  }
  const cols: Row[][] = []
  let cur: Row[] = []
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    // a letter header never sits alone at the foot of a column
    if (cur.length >= ROWS_PER_COLUMN - 1 && r.kind === 'letter') { cols.push(cur); cur = [] }
    cur.push(r)
    if (cur.length >= ROWS_PER_COLUMN) { cols.push(cur); cur = [] }
  }
  if (cur.length) cols.push(cur)
  const pages: Row[][][] = []
  for (let i = 0; i < cols.length; i += 2) pages.push(cols.slice(i, i + 2))
  return pages
}

export function IndexPage({ page, of, no }: { page: Row[][]; of: number; no: number }) {
  const first = page[0]?.find(r => r.kind === 'word') as { kind: 'word'; e: Entry } | undefined
  const lastRow = [...(page[page.length - 1] ?? [])].reverse().find(r => r.kind === 'word') as { kind: 'word'; e: Entry } | undefined
  return (
    <Frame title="Word index" titleAr="فهرس الكلمات" no={no} label={`Index ${first?.e.word ?? ''} – ${lastRow?.e.word ?? ''}`} filename={`modiir-index-${no}`}>
      <div className="flex items-end justify-between shrink-0 mb-2" style={{ borderBottom: `2px solid ${FOREST}`, paddingBottom: 5 }}>
        <div style={{ fontSize: 13, color: MUTED }}>Every word of the book, with the page where it is taught.</div>
        <span style={{ fontSize: 12.5, fontWeight: 800, color: FOREST, letterSpacing: 1 }}>{first && key(first.e.word)[0].toUpperCase()} – {lastRow && key(lastRow.e.word)[0].toUpperCase()}  ·  {of}</span>
      </div>
      <div className="grid flex-1 min-h-0" style={{ gridTemplateColumns: '1fr 1fr', columnGap: 26 }}>
        {page.map((col, ci) => (
          <div key={ci} className="flex flex-col">
            {col.map((r, i) => r.kind === 'letter'
              ? <div key={i} className="flex items-center" style={{ height: 19, marginTop: i ? 5 : 0 }}>
                  <span style={{ background: FOREST, color: CREAM, fontWeight: 800, fontSize: 13, width: 24, height: 19, textAlign: 'center', lineHeight: '19px' }}>{r.letter}</span>
                  <span style={{ flex: 1, height: 2, background: SAGE, marginLeft: 6 }} />
                </div>
              : <div key={i} className="flex items-center" style={{ height: 17.4, gap: 6, fontSize: 12.2 }}>
                  <b style={{ color: FOREST, whiteSpace: 'nowrap' }}>{r.e.word}</b>
                  <span className="flex-1" style={{ borderBottom: `1px dotted ${LINE}`, height: 1, marginTop: 6 }} />
                  <span dir="rtl" style={arT(10.4, { whiteSpace: 'nowrap', color: INK })}>{r.e.ar}</span>
                  <span className="shrink-0 text-right" style={{ width: 52, fontWeight: 700, color: SAGE, whiteSpace: 'nowrap' }}>{r.e.pages.map(p => String(p).padStart(2, '0')).join(', ')}</span>
                </div>)}
          </div>
        ))}
      </div>
    </Frame>
  )
}
