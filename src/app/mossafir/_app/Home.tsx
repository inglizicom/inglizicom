'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Award, BookOpen, Check, KeyRound, Lock, LogOut, Maximize, Minimize, Play } from 'lucide-react'
import type { MossafirPart, MossafirUnit } from '@/data/mossafir-app'
import { Ar, EN, V, useFonts, useFullscreen, useProgress, useStageZoom } from '../../viiza/_app/kit'
import { SignIn } from '../../viiza/_app/Home'

/**
 * MOSSAFIR interactive, the home: sign in with the student's token, then the
 * six parts, each with its four units and a review check (passed at 7/10).
 * Without access the free sample unit stays open.
 */

const WHATSAPP = 'https://wa.me/212707902091?text=' + encodeURIComponent('السلام عليكم، أريد الوصول إلى MOSSAFIR ENGLISH التفاعلي (المحادثة).')

const pad = (n: number) => String(n).padStart(2, '0')

export function MossafirHome({ units, parts, access, free, locked }: { units: MossafirUnit[]; parts: MossafirPart[]; access: { name: string; until: string } | null; free: number[]; locked?: number }) {
  useFonts()
  const router = useRouter()
  const { progress } = useProgress('mossafir')
  const fs = useFullscreen()
  const zoom = useStageZoom(fs.on)
  const open = (n: number) => !!access || free.includes(n)
  const done = progress.done
  // Start where the student can: the first open unit not finished yet.
  const next = units.find(u => open(u.n) && !done.includes(u.n)) ?? units.find(u => open(u.n)) ?? units[0]

  async function signOut() {
    await fetch('/api/viiza/session', { method: 'DELETE' })
    router.refresh()
  }

  const card = (u: MossafirUnit) => {
    const can = open(u.n), isDone = done.includes(u.n)
    const inner = (
      <div className={`flex h-full flex-col bg-white transition ${can ? 'hover:-translate-y-0.5 hover:shadow-lg' : 'opacity-60'}`} style={{ border: `1px solid ${isDone ? V.red : V.line}` }}>
        {u.photo && <div className="relative aspect-video w-full"><Image src={u.photo} alt="" fill sizes="(max-width: 640px) 50vw, 260px" className="object-cover" /></div>}
        <div className="flex flex-1 flex-col p-3.5">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[30px] font-extrabold leading-none" style={{ color: V.red }}>{pad(u.n)}</span>
            <span className="px-1.5 py-[2px] text-[10px] font-extrabold tracking-[0.08em]" style={isDone ? { background: V.red, color: '#fff' } : { background: V.navyS, color: V.navy }}>
              {isDone ? <span className="flex items-center gap-0.5"><Check size={10} strokeWidth={3} /> DONE</span> : can ? (!access ? 'FREE' : 'OPEN') : <span className="flex items-center gap-0.5"><Lock size={10} /> LOCKED</span>}
            </span>
          </div>
          <div className="mt-2 text-[15px] font-extrabold leading-tight">{u.titleEn}</div>
          <Ar className="mt-1 text-left text-[12.5px] font-semibold" style={{ color: V.grey }}>{u.titleAr}</Ar>
        </div>
      </div>
    )
    return can ? <Link key={u.n} href={`/mossafir/${u.n}`}>{inner}</Link> : <a key={u.n} href="#signin">{inner}</a>
  }

  return (
    <div className="min-h-screen" style={{ background: V.paper, fontFamily: EN, color: V.ink, zoom }}>
      <header className="sticky top-0 z-30" style={{ background: V.navy }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6" dir="ltr">
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-[19px] sm:text-[22px] font-extrabold tracking-[-0.02em]" style={{ color: V.saff }}>MOSSAFIR</span>
            <span className="text-[10px] font-extrabold tracking-[0.2em] text-white sm:text-[11px] sm:tracking-[0.3em]">ENGLISH</span>
          </div>
          <div className="flex items-center gap-2">
            {fs.can && (
              <button onClick={fs.toggle} title={fs.on ? 'Exit full screen' : 'Full screen'} className="flex items-center gap-1.5 border border-white/30 px-2.5 py-1.5 text-[12px] font-bold text-white hover:bg-white/10">
                {fs.on ? <Minimize size={14} /> : <Maximize size={14} />}<span className="hidden md:inline">{fs.on ? 'Exit' : 'Full screen'}</span>
              </button>
            )}
            {access
              ? <button onClick={signOut} className="flex items-center gap-1.5 border border-white/30 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-white/10"><LogOut size={14} /> <span className="sr-only sm:not-sr-only">Sign out</span></button>
              : <a href="#signin" className="flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-extrabold" style={{ background: V.saff, color: V.navy }}><KeyRound size={14} /> Enter your code</a>}
          </div>
        </div>
      </header>

      <section className="text-white" style={{ background: V.navy, borderBottom: `6px solid ${V.red}` }}>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:pt-12" dir="ltr">
          <div dir="ltr">
            <div className="text-[11px] font-extrabold tracking-[0.25em]" style={{ color: V.saff }}>SPEAKING · B1 · {units.length} UNITS</div>
            <h1 className="mt-2 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[46px]" style={{ color: '#fff', fontFamily: EN }}>Speak the way<br />people talk.</h1>
            <Ar className="mt-3 text-[16px] font-bold leading-[1.8] text-white/85 sm:text-[18px]">المحادثة والإنجليزية الوظيفية: اسمع كل جملة، خذ دورا في المحادثة، ناقش، وقل رأيك.</Ar>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={open(next.n) ? `/mossafir/${next.n}` : '#signin'} className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-extrabold" style={{ background: V.saff, color: V.navy }}>
                <Play size={18} /> {done.length ? 'Continue' : 'Start'} · Unit {next.n}
              </Link>
              {open(next.n) && <Link href={`/mossafir/${next.n}#book`} className="inline-flex items-center gap-2 border-2 border-white/30 px-4 py-2.5 text-[14px] font-extrabold text-white hover:bg-white/10"><BookOpen size={17} /> Read it as a book</Link>}
            </div>
          </div>
          <div className="self-center bg-white p-5" style={{ color: V.navy }} dir="ltr">
            <span className="text-[11px] font-extrabold tracking-[0.2em]" style={{ color: V.red }}>MY PROGRESS</span>
            <div className="mt-3 flex items-end gap-3">
              <span className="text-[56px] font-extrabold leading-none">{done.length}</span>
              <span className="pb-2 text-[15px] font-bold" style={{ color: V.grey }}>of {units.length} units done</span>
            </div>
            <div className="mt-3 h-2.5" style={{ background: V.navyS }}><div className="h-full transition-all" style={{ width: `${(done.length / units.length) * 100}%`, background: V.red }} /></div>
            <div className="mt-3 text-[11px] font-bold" style={{ color: V.grey }}>{access ? <>STUDENT · <span style={{ color: V.navy }}>{access.name}</span> · UNTIL {access.until}</> : `GUEST · Unit ${free[0]} is free to try`}</div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {!access && (
          <SignIn locked={locked} onDone={() => router.refresh()} product="mossafir" unitWord="الوحدة" whatsapp={WHATSAPP}
            title="افتح كتاب MOSSAFIR كاملًا"
            blurb="اكتب رمز الطالب الذي وصلك مع الكتاب (يبدأ بـ ING-). 24 وحدة، 96 محادثة، مناقشات وتمارين تحدث." />
        )}

        {parts.map(p => {
          const best = progress.best[`part:${p.n}`], passed = (best ?? 0) >= 7
          const check = (
            <div className="flex h-full flex-col justify-between p-3.5" style={passed ? { background: V.saffS, border: `1px solid ${V.saff}` } : { background: V.navy, color: '#fff' }}>
              <Award size={28} color={passed ? V.saffD : V.saff} />
              <div>
                <div className="mt-2 text-[15px] font-extrabold">Review {p.n} check</div>
                <div className="text-[12px] font-bold opacity-80">{!access ? <span className="flex items-center gap-1"><Lock size={11} /> Locked</span> : best === undefined ? '10 questions' : `Best ${best}/10`}</div>
              </div>
            </div>
          )
          return (
            <section key={p.n} className="mt-9">
              <div className="mb-3 flex items-center justify-between gap-3 pb-2" dir="ltr" style={{ borderBottom: `1.5px solid ${V.navy}` }}>
                <h2 className="text-[18px] font-extrabold" style={{ color: V.navy, fontFamily: EN }}><span style={{ color: V.red }}>Part {p.n}</span> · {p.title}</h2>
                <Ar as="span" className="text-[14px] font-bold" style={{ color: V.grey }}>{p.titleAr}</Ar>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" dir="ltr">
                {units.filter(u => p.units.includes(u.n)).map(card)}
                {access ? <Link href={`/mossafir/check/${p.n}`}>{check}</Link> : <a href="#signin">{check}</a>}
              </div>
            </section>
          )
        })}
      </main>
    </div>
  )
}
