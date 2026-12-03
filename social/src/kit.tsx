/**
 * Building blocks shared by every reel: the animated navy ground, entrances
 * (Pop, Words), the gold underline, step tiles and pills.
 *
 * Everything is driven by the frame number, never by CSS animations or
 * timers, so a render is deterministic: frame 300 looks the same in the
 * studio, in a still and in the final MP4.
 */
import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { C, SAFE, fontFamily, goldFill } from './brand'

/** A 0 → 1 spring that starts `delay` frames into the current sequence. */
export function useEnter(delay = 0, config: { damping?: number; stiffness?: number; mass?: number } = {}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 140, mass: 0.7, ...config } })
}

/** A linear 0 → 1 over [start, start + length], clamped, eased out. */
export function useProgress(start: number, length: number, easing = Easing.out(Easing.cubic)) {
  const frame = useCurrentFrame()
  return interpolate(frame, [start, start + length], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing,
  })
}

/** Root of a reel: right-to-left, Tajawal, the navy ground behind. */
export function ReelRoot({ children }: { children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ direction: 'rtl', fontFamily, color: C.white, background: C.navy }}>
      <NavyGround />
      {children}
    </AbsoluteFill>
  )
}

/** The site's NavyGround, alive: two glows drift slowly over a faint grid. */
export function NavyGround() {
  const f = useCurrentFrame()
  const sx = (p: number, a: number) => Math.sin(f / p) * a
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.55), transparent 62%)' }} />
      <div style={{
        position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', background: 'rgba(59,130,246,0.30)',
        filter: 'blur(140px)', top: -320 + sx(70, 60), right: -360 + sx(95, 80),
      }} />
      {/* amber over navy turns grey when diffuse, so the warm glow stays small and the bottom stays blue */}
      <div style={{
        position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', background: 'rgba(29,78,216,0.35)',
        filter: 'blur(160px)', bottom: -420 + sx(85, 70), left: -380 + sx(60, 50),
      }} />
      <div style={{
        position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'rgba(251,191,36,0.14)',
        filter: 'blur(110px)', bottom: 140 + sx(75, 40), left: -160 + sx(55, 30),
      }} />
      <AbsoluteFill style={{
        opacity: 0.07,
        backgroundImage: 'linear-gradient(rgba(255,255,255,1) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,1) 2px, transparent 2px)',
        backgroundSize: '88px 88px',
        backgroundPosition: `0 ${(f * 0.6) % 88}px`,
        WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 75%)',
        maskImage: 'radial-gradient(ellipse at center, black, transparent 75%)',
      }} />
    </AbsoluteFill>
  )
}

/** A centred column inside the safe area. */
export function Stage({ children, gap = 0, style }: { children: React.ReactNode; gap?: number; style?: React.CSSProperties }) {
  return (
    <AbsoluteFill style={{
      padding: `${SAFE.top}px ${SAFE.x}px ${SAFE.bottom}px`,
      alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap, ...style,
    }}>
      {children}
    </AbsoluteFill>
  )
}

/** Rises, scales and fades in on a spring. */
export function Pop({ delay = 0, from = 50, scaleFrom = 0.9, children, style }: {
  delay?: number; from?: number; scaleFrom?: number; children: React.ReactNode; style?: React.CSSProperties
}) {
  const s = useEnter(delay)
  return (
    <div style={{
      opacity: Math.min(1, s),
      transform: `translateY(${(1 - s) * from}px) scale(${scaleFrom + (1 - scaleFrom) * s})`,
      ...style,
    }}>
      {children}
    </div>
  )
}

/** A sentence that lands word by word, right to left. */
export function Words({ text, delay = 0, stagger = 4, style, wordStyle }: {
  text: string; delay?: number; stagger?: number; style?: React.CSSProperties; wordStyle?: React.CSSProperties
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.26em', ...style }}>
      {text.split(' ').map((w, i) => (
        <Pop key={i} delay={delay + i * stagger} from={36} scaleFrom={0.8}><span style={wordStyle}>{w}</span></Pop>
      ))}
    </div>
  )
}

/** Latin inside Arabic: isolate it so the bidi algorithm leaves it alone. */
export function Ltr({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <bdi dir="ltr" style={{ unicodeBidi: 'isolate', ...style }}>{children}</bdi>
}

/** The hand-drawn gold underline from the site's hero, drawn right to left. */
export function Swoosh({ delay = 0, style }: { delay?: number; style?: React.CSSProperties }) {
  const p = useProgress(delay, 16)
  return (
    <svg viewBox="0 0 300 14" preserveAspectRatio="none"
      style={{ position: 'absolute', left: 0, right: 0, bottom: -14, width: '100%', height: 26, ...style }}>
      <path d="M298 8 C 200 2, 80 2, 2 10" fill="none" stroke={C.gold} strokeOpacity={0.9} strokeWidth={5}
        strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  )
}

/** The numbered gold tile that heads each "how it works" scene. */
export function StepTile({ n, delay = 0 }: { n: number; delay?: number }) {
  const s = useEnter(delay, { damping: 11 })
  return (
    <div style={{
      width: 120, height: 120, borderRadius: 34, background: goldFill, color: C.navy,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 68, fontWeight: 900,
      boxShadow: '0 22px 44px -14px rgba(245,158,11,0.85), inset 0 2px 0 rgba(255,255,255,0.6)',
      transform: `scale(${s}) rotate(${(1 - s) * -25}deg)`, opacity: Math.min(1, s),
    }}>{n}</div>
  )
}

/** A glassy pill on the navy ground. */
export function Pill({ children, icon, style }: { children: React.ReactNode; icon?: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 14, borderRadius: 999, padding: '16px 30px',
      background: 'rgba(255,255,255,0.10)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.18)',
      fontSize: 34, fontWeight: 700, color: '#EFF6FF', ...style,
    }}>
      {icon}{children}
    </div>
  )
}

/** The gold "إن" app icon. */
export function Logo({ size, style }: { size: number; style?: React.CSSProperties }) {
  return (
    <Img src={staticFile('brand/logo.png')} style={{
      width: size, height: size, borderRadius: size * 0.2,
      boxShadow: '0 30px 70px -20px rgba(0,0,0,0.7), 0 0 80px rgba(251,191,36,0.25)', ...style,
    }} />
  )
}
