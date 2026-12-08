'use client'

import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Motion for the LA KAART funnel (/lakaart). Everything here respects "reduce motion" (it then simply shows the
 * final state) and runs once as the visitor reaches it: a section does not replay when they scroll back.
 * One easing curve and three durations for the whole page, so the movement reads as one voice.
 */

const EASE = [0.16, 1, 0.3, 1] as const

/** Rises into place as it enters the screen; `delay` staggers siblings. */
export function Reveal({ children, delay = 0, y = 36, x = 0, className = '' }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.div className={className} initial={calm ? false : { opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/** A headline whose words drop in one after the other. Arabic stays joined: the unit is the word, never the letter. */
export function Words({ text, className = '', delay = 0, accentFrom }: { text: string; className?: string; delay?: number; accentFrom?: number }) {
  const calm = useReducedMotion()
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span key={i} className={`inline-block ${accentFrom !== undefined && i >= accentFrom ? 'text-[#F2B300]' : ''}`}
          initial={calm ? false : { opacity: 0, y: -34, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: delay + i * 0.09, ease: EASE }}>
          {w}{i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  )
}

/** A strip of words that slides across without end: the greetings the book teaches. */
export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const calm = useReducedMotion()
  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden border-y-4 ${dark ? 'bg-[#0E1240] border-[#F2B300] text-white' : 'bg-[#F2B300] border-[#0E1240] text-[#0E1240]'}`} dir="ltr" aria-hidden>
      <motion.div className="flex w-max gap-10 py-3 pr-10" animate={calm ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 34, ease: 'linear', repeat: Infinity }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[22px] font-extrabold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            {t}<span className="text-[#A3262A]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** A number that counts up to its value when it appears. */
export function CountUp({ to, suffix = '', className = '', duration = 1.8 }: { to: number; suffix?: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '-10% 0px' })
  const calm = useReducedMotion()
  const [n, setN] = useState(calm ? to : 0)
  useEffect(() => {
    if (!seen || calm) return
    const c = animate(0, to, { duration, ease: EASE, onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [seen, to, duration, calm])
  return <span ref={ref} className={className}>{n.toLocaleString('en-US')}{suffix}</span>
}

/** Bobs gently up and down: the books and the phone are alive, not pasted. */
export function Float({ children, amp = 10, period = 5, className = '' }: { children: ReactNode; amp?: number; period?: number; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.div className={className} animate={calm ? undefined : { y: [0, -amp, 0] }} transition={{ duration: period, ease: 'easeInOut', repeat: Infinity }}>
      {children}
    </motion.div>
  )
}

/** The reading progress along the top of the page. */
export function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div className="fixed inset-x-0 top-0 z-50 h-1.5 origin-right bg-[#F2B300]" style={{ scaleX: x }} />
}

/** Light blobs that drift at their own speed as the page scrolls (parallax). */
export function Drift({ children, from = 0, to = -120, className = '' }: { children?: ReactNode; from?: number; to?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [from, to])
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>
}

/** The sound-wave bars that dance behind the hero. */
export function Equalizer({ count = 28, className = '' }: { count?: number; className?: string }) {
  const calm = useReducedMotion()
  return (
    <div className={`flex items-end justify-center gap-[5px] ${className}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <motion.span key={i} className="block w-[6px] rounded-sm bg-[#F2B300]/70" style={{ height: 14 + ((i * 37) % 46) }}
          animate={calm ? undefined : { scaleY: [0.35, 1, 0.5, 0.9, 0.35] }} transition={{ duration: 1.4 + (i % 5) * 0.18, repeat: Infinity, ease: 'easeInOut', delay: i * 0.05 }} />
      ))}
    </div>
  )
}

/** The main button: it breathes, and a shine crosses it now and then. */
export function ShineButton({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" whileHover={{ y: -3 }} whileTap={{ y: 2 }}
      animate={calm ? undefined : { scale: [1, 1.035, 1] }} transition={{ scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-[#F2B300] font-extrabold text-[#0E1240] no-underline shadow-[0_5px_0_0_#8A6400] ${className}`}>
      {children}
      {!calm && <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-white/55" initial={{ left: '-20%' }} animate={{ left: ['-20%', '120%'] }} transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.6, ease: 'easeInOut' }} />}
    </motion.a>
  )
}

/** A muted loop that plays only while it is on screen (it saves the phone's battery and starts from the first beat). */
export function LoopVideo({ src, poster, className = '' }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const seen = useInView(ref, { margin: '-15% 0px' })
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (seen) void v.play().catch(() => undefined)
    else v.pause()
  }, [seen])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className={className} />
}

/** A line struck through as it appears: the false belief being crossed out. */
export function Strike({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '-20% 0px' })
  const calm = useReducedMotion()
  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {children}
      <motion.span aria-hidden className="absolute inset-x-0 top-1/2 h-[5px] origin-right bg-[#A3262A]" initial={{ scaleX: calm ? 1 : 0 }} animate={{ scaleX: seen ? 1 : calm ? 1 : 0 }} transition={{ duration: 0.7, delay: 0.5, ease: EASE }} />
    </span>
  )
}

/** An icon that pulses and tilts slowly, so a card is never still. */
export function Alive({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.span className={`inline-flex ${className}`} animate={calm ? undefined : { scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay }}>
      {children}
    </motion.span>
  )
}

/** A card that lifts and tilts toward the pointer's side on hover. */
export function Lift({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} whileHover={{ y: -8, rotate: -0.6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>{children}</motion.div>
}
