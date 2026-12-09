'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Award, BookOpen, Check, KeyRound, Lock, LogOut, Maximize, Minimize, Play, Sparkles } from 'lucide-react'
import type { LakartUnit as BaseUnit } from '@/data/lakart-app'
import { Ar, EN, V, useFonts, useFullscreen, useProgress, useStageZoom } from '../../viiza/_app/kit'
import { SignIn } from '../../viiza/_app/Home'
import { L } from './theme'

/**
 * LA KAART interactive, the home: sign in with the student's token, then the
 * Starter and the 25 lessons as grids of cards, a review check after every
 * five lessons (a gold seal at 7/10), and the sticker album, a sticker for
 * every unit finished. Without access the free sample lesson stays open.
 */

const WHATSAPP = 'https://wa.me/212707902091?text=' + encodeURIComponent('السلام عليكم، أريد الوصول إلى LA KAART ENGLISH التفاعلي (الإنجليزية من الصفر).')

type LakartUnit = BaseUnit & { pic?: string }

export function LakartHome({ units, parts, access, free, locked }: { units: LakartUnit[]; parts: [number, number][]; access: { name: string; until: string } | null; free: number[]; locked?: number }) {
  useFonts()
  const router = useRouter()
  const { progress, reset } = useProgress('lakart')
  const fs = useFullscreen()
  const zoom = useStageZoom(fs.on)
  const open = (n: number) => !!access || free.includes(n)
  const done = progress.done
  // Start where the student can: the first open unit not finished yet.
  const next = useMemo(() => units.find(u => open(u.n) && !done.includes(u.n)) ?? units.find(u => open(u.n)) ?? units[0], [units, done, access]) // eslint-disable-line react-hooks/exhaustive-deps
  const pct = Math.round((done.length / units.length) * 100)
  const starter = units.filter(u => u.n > 100)

  async function signOut() {
    await fetch('/api/viiza/session', { method: 'DELETE' })
    router.refresh()
  }

  const card = (u: LakartUnit) => {
    const can = open(u.n), isDone = done.includes(u.n)
    const inner = (
      <div className={`relative flex h-full flex-col p-3 transition ${can ? 'hover:-translate-y-0.5 hover:shadow-lg' : 'opacity-60'}`}
        style={{ background: '#fff', boxShadow: '0 2px 14px rgba(14,18,64,0.07)', border: `2px solid ${isDone ? V.saff : L.blue}`, borderRadius: 2 }}>
        {u.pic ? <img src={u.pic} alt="" loading="lazy" className="mb-2 aspect-[3/2] w-full object-cover" style={{ background: '#F5EFE3', filter: can ? undefined : 'grayscale(1)' }} /> : <span className="mb-2 text-[34px] leading-none">{u.icon}</span>}
        <div className="flex items-start justify-between gap-1">
          <span className="rounded-md px-1.5 py-[2px] text-[10px] font-extrabold" style={isDone ? { background: L.blue, color: '#fff' } : can ? { background: L.blueS, color: L.blue } : { background: '#EEE', color: '#888' }}>
            {isDone ? <span className="flex items-center gap-0.5"><Check size={10} strokeWidth={3} /> DONE</span> : can ? (free.includes(u.n) && !access ? 'FREE' : u.label.toUpperCase()) : <span className="flex items-center gap-0.5"><Lock size={10} /> LOCKED</span>}
          </span>
        </div>
        <div className="mt-2 text-[11px] font-extrabold tracking-[0.08em]" style={{ color: V.red }}>{u.label.toUpperCase()}</div>
        <div className="text-[15px] font-extrabold leading-tight">{u.titleEn}</div>
        <Ar className="mt-0.5 text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{u.titleAr}</Ar>
      </div>
    )
    return can ? <Link key={u.n} href={`/lakart/${u.slug}`}>{inner}</Link> : <a key={u.n} href="#signin">{inner}</a>
  }

  return (
    <div className="min-h-screen" style={{ background: L.paper, fontFamily: EN, color: V.ink, zoom }}>
      <header className="sticky top-0 z-30" style={{ background: L.blue }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6" dir="ltr">
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-[19px] sm:text-[22px] font-extrabold tracking-[-0.02em]" style={{ color: V.saff }}>LA KAART</span>
            <span className="text-[10px] font-extrabold tracking-[0.2em] text-white sm:text-[11px] sm:tracking-[0.3em]">ENGLISH</span>
            <Ar as="span" className="hidden text-[12px] font-bold text-white/75 sm:inline">· الإنجليزية من الصفر</Ar>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => { if (window.confirm('Reset all watching and exercise history and start from scratch?')) reset() }} title="Reset my progress"
              className="flex items-center gap-1.5 rounded-full border border-white/30 px-2.5 py-1.5 text-[12px] font-bold text-white hover:bg-white/10">Reset</button>
            {fs.can && (
              <button onClick={fs.toggle} title={fs.on ? 'Exit full screen' : 'Full screen'} className="flex items-center gap-1.5 rounded-full border border-white/30 px-2.5 py-1.5 text-[12px] font-bold text-white hover:bg-white/10">
                {fs.on ? <Minimize size={14} /> : <Maximize size={14} />}<span className="hidden md:inline">{fs.on ? 'Exit' : 'Full screen'}</span>
              </button>
            )}
            {access
              ? <button onClick={signOut} className="flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-white/10"><LogOut size={14} /> <span className="sr-only sm:not-sr-only">Sign out</span></button>
              : <a href="#signin" className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-extrabold" style={{ background: V.saff, color: V.navy }}><KeyRound size={14} /> Enter your code</a>}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden text-white" style={{ borderBottom: `6px solid ${V.red}`, background: `linear-gradient(150deg, ${L.blue} 0%, ${L.blueD} 60%, ${V.navy} 140%)` }}>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:pt-12">
          <div dir="ltr">
            <div className="text-[11px] font-extrabold tracking-[0.25em]" style={{ color: V.saff }}>LEVEL 1 · A0 → A1 · STARTER + 25 LESSONS</div>
            <h1 className="mt-2 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[46px]" style={{ color: '#fff', fontFamily: EN }}>English<br />from zero.</h1>
            <Ar className="mt-3 text-[16px] font-bold leading-[1.8] text-white/85 sm:text-[18px]">من الحروف والأصوات إلى المحادثة: اضغط أي جملة لتسمعها، تدرّب على الأجوبة، حلّ التمارين وصحّحها في الحين.</Ar>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={open(next.n) ? `/lakart/${next.slug}` : '#signin'} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-[15px] font-extrabold shadow-lg transition active:scale-[0.97]" style={{ background: V.saff, color: V.navy }}>
                <Play size={18} /> {done.length ? 'Continue' : 'Start'} · {next.label}
              </Link>
              {open(next.n) && <Link href={`/lakart/${next.slug}#book`} className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 px-4 py-2.5 text-[14px] font-extrabold text-white transition hover:bg-white/10"><BookOpen size={17} /> Read it as a book</Link>}
            </div>
            <div className="mt-6 grid max-w-md grid-cols-6 gap-1.5" aria-hidden>
              {units.filter(u => u.pic).filter((_, i) => i % 4 === 1).slice(0, 6).map(u => <img key={u.n} src={u.pic} alt="" className="aspect-square w-full object-cover" style={{ border: `2px solid ${V.saff}`, background: '#F5EFE3' }} />)}
            </div>
          </div>
          <div className="self-center rounded-3xl p-5 text-[#0E1240] shadow-2xl" style={{ background: '#fff' }} dir="ltr">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: L.blue }}>MY PROGRESS</span>
              <Sparkles size={18} color={V.saff} />
            </div>
            <div className="mt-3 flex items-end gap-3">
              <span className="text-[56px] font-extrabold leading-none" style={{ color: L.blue }}>{done.length}</span>
              <span className="pb-2 text-[15px] font-bold text-[#5B6474]">of {units.length} units done</span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full" style={{ background: L.blueS }}><div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: L.blue }} /></div>
            <div className="mt-3 text-[11px] font-bold text-[#5B6474]">{access ? <>STUDENT · <span className="text-[#0E1240]">{access.name}</span> · UNTIL {access.until}</> : 'GUEST · Lesson 1 is free to try'}</div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {!access && (
          <SignIn locked={locked && locked <= 100 ? locked : undefined} onDone={() => router.refresh()} product="lakart" unitWord="الدرس" whatsapp={WHATSAPP}
            title="افتح كتاب LA KAART كاملًا"
            blurb="اكتب رمز الطالب الذي وصلك مع الكتاب (يبدأ بـ ING-). البداية و25 درسًا، المحادثات، تمارين تصحّح نفسها، وألعاب." />
        )}

        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between" dir="ltr">
            <h2 className="text-[19px] font-extrabold" style={{ color: L.blue, fontFamily: EN }}>Starter</h2>
            <Ar as="span" className="text-[14px] font-bold" style={{ color: V.grey }}>البداية: القراءة والكلمات الأولى</Ar>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" dir="ltr">{starter.map(card)}</div>
        </section>

        {/* Lessons, a review check after every five */}
        {parts.map(([from, to], r) => {
          const best = progress.best[`part:${r + 1}`], passed = (best ?? 0) >= 7
          const check = (
            <div className="flex h-full flex-col justify-between rounded-2xl p-4" style={passed ? { background: V.saffS, border: `2px solid ${V.saff}` } : { background: L.blue, color: '#fff' }}>
              <Award size={30} color={passed ? V.saffD : V.saff} />
              <div>
                <div className="mt-2 text-[15px] font-extrabold">Review {r + 1} check</div>
                <div className="text-[12px] font-bold opacity-80">{!access ? <span className="flex items-center gap-1"><Lock size={11} /> Locked</span> : best === undefined ? '10 questions' : `Best ${best}/10`}</div>
              </div>
            </div>
          )
          return (
            <section key={r} className="mt-8">
              <div className="mb-3 flex items-center justify-between" dir="ltr">
                <h2 className="text-[19px] font-extrabold" style={{ color: L.blue, fontFamily: EN }}>Lessons {from}–{to}</h2>
                <Ar as="span" className="text-[14px] font-bold" style={{ color: V.grey }}>{`الدروس ${from}–${to}`}</Ar>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" dir="ltr">
                {units.filter(u => u.n >= from && u.n <= to).map(card)}
                {access ? <Link href={`/lakart/check/${r + 1}`}>{check}</Link> : <a href="#signin">{check}</a>}
              </div>
            </section>
          )
        })}

        {/* Sticker album */}
        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between" dir="ltr">
            <h2 className="flex items-center gap-2 text-[20px] font-extrabold" style={{ color: V.navy, fontFamily: EN }}><Sparkles size={20} color={L.blue} /> My sticker album</h2>
            <Ar as="span" className="text-[16px] font-extrabold" style={{ color: L.blue }}>ألبوم ملصقاتي</Ar>
          </div>
          <div className="rounded-3xl p-4 sm:p-6" style={{ background: '#fff', border: `2px solid ${L.blueS}` }}>
            <Ar className="mb-4 text-[13.5px] font-semibold" style={{ color: V.grey }}>أنهِ وحدة (اضغط «ألصق الملصق» في آخر التمارين) لتحصل على ملصقها، ونجح في المراجعات لتحصل على الأختام الذهبية.</Ar>
            <div className="mb-5 grid grid-cols-5 gap-3" dir="ltr">
              {parts.map((_, r) => {
                const on = (progress.best[`part:${r + 1}`] ?? 0) >= 7
                return (
                  <div key={r} className="flex flex-col items-center gap-1 rounded-2xl p-2 text-center" style={on ? { background: V.saffS, border: `2px solid ${V.saff}` } : { border: `2px dashed ${V.line}` }}>
                    <Award size={24} color={on ? V.saffD : '#C9C2B5'} />
                    <span className="text-[10.5px] font-extrabold tracking-[0.06em]" style={{ color: on ? V.saffD : '#B8B0A2' }}>REVIEW {r + 1}</span>
                  </div>
                )
              })}
            </div>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 lg:grid-cols-11" dir="ltr">
              {units.map((u, i) => {
                const on = done.includes(u.n)
                return (
                  <div key={u.n} className="flex aspect-square items-center justify-center">
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl text-center transition"
                      style={on ? { background: L.blueS, border: `2px solid ${L.blue}`, transform: `rotate(${(i % 5) * 4 - 8}deg)` } : { border: `2px dashed ${V.line}` }}>
                      {u.pic ? <img src={u.pic} alt="" loading="lazy" className="h-[62%] w-[78%] object-cover" style={on ? undefined : { filter: 'grayscale(1)', opacity: 0.35 }} />
                        : <span className="text-[26px] leading-none" style={on ? undefined : { filter: 'grayscale(1)', opacity: 0.35 }}>{u.icon}</span>}
                      <span className="mt-0.5 text-[10px] font-extrabold" style={{ color: on ? L.blue : '#C9C2B5' }}>{u.slug.toUpperCase()}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
