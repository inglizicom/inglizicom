'use client'

/* Remotion scenes played inside the app with @remotion/player: the day's opening (its drawing slowly moving, the
   title dropping in word by word, the teacher popping up, three words of the day floating) and the celebration
   (rays, stars springing in one after another, confetti). They are real compositions: the same code can be
   rendered to mp4 with the Remotion CLI for the sales page. All timing derives from fps. */

import { Player } from '@remotion/player'
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

// Remotion's own AbsoluteFill/Img pass refs in a way React 18 warns about, so the scenes use plain elements.
const AbsoluteFill: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', ...style }}>{children}</div>
const Img = ({ src, style }: { src: string; style?: React.CSSProperties }) => <img src={src} alt="" style={style} />

const NAVY = '#0E1240', SAFF = '#F2B300', RED = '#A3262A'
const KUFI = "'Noto Kufi Arabic', system-ui, sans-serif", BRICO = "'Bricolage Grotesque', system-ui, sans-serif"
const ease = Easing.bezier(0.16, 1, 0.3, 1)

export type IntroProps = { title: string; ar: string; scene: string; chips: string[]; pose: string }

export const DayIntro: React.FC<IntroProps> = ({ title, ar, scene, chips, pose }) => {
  const f = useCurrentFrame(); const { fps, width } = useVideoConfig()
  const zoom = interpolate(f, [0, 240], [1.04, 1.16], { extrapolateRight: 'clamp' })
  const pan = interpolate(f, [0, 240], [0, -40], { extrapolateRight: 'clamp' })
  const mascot = spring({ frame: f - 6, fps, config: { damping: 12, stiffness: 110, mass: 0.9 } })
  const bob = Math.sin(f / 14) * 6
  const sweep = interpolate(f, [0, 16], [-30, 130], { extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1) })
  const words = ar.split(' ')
  return (
    <AbsoluteFill style={{ background: NAVY, overflow: 'hidden' }}>
      <Img src={scene} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom}) translateX(${pan}px)`, opacity: 0.9 }} />
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(14,18,64,.1) 0%, rgba(14,18,64,.55) 45%, rgba(14,18,64,.95) 100%)' }} />
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 2px)', backgroundSize: '34px 34px' }} />
      <Img src={pose} style={{ position: 'absolute', left: 30, bottom: -50, height: '112%', opacity: Math.min(1, mascot * 1.5), transform: `translateY(${(1 - mascot) * 420 + bob}px) scale(${0.9 + 0.1 * mascot})`, transformOrigin: 'bottom center', filter: 'drop-shadow(0 18px 24px rgba(0,0,0,.5))' }} />
      <div style={{ position: 'absolute', right: 46, top: 44, width: width * 0.52, direction: 'rtl', textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-start', gap: '0 16px', fontFamily: KUFI, fontWeight: 800, fontSize: 62, lineHeight: 1.3, color: '#fff' }}>
          {words.map((w, i) => { const s = spring({ frame: f - 14 - i * 5, fps, config: { damping: 13, stiffness: 150, mass: 0.7 } }); return <span key={i} style={{ display: 'inline-block', opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -46}px) scale(${0.85 + 0.15 * s})` }}>{w}</span> })}
        </div>
        <div dir="ltr" style={{ marginTop: 10, textAlign: 'right', fontFamily: BRICO, fontWeight: 800, fontSize: 38, color: SAFF, opacity: interpolate(f, [30, 46], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>{title}</div>
        <div style={{ marginTop: 26, display: 'flex', gap: 14, justifyContent: 'flex-start', flexWrap: 'wrap' }}>
          {chips.map((c, i) => {
            const s = spring({ frame: f - 50 - i * 8, fps, config: { damping: 11, stiffness: 140, mass: 0.7 } })
            return <span key={c} dir="ltr" style={{ fontFamily: BRICO, fontWeight: 800, fontSize: 30, background: i === 1 ? SAFF : '#fff', color: NAVY, padding: '8px 22px', borderRadius: 999, boxShadow: `5px 5px 0 ${RED}`, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 60 + Math.sin(f / 16 + i * 2) * 5}px) rotate(${(i - 1) * 3}deg)` }}>{c}</span>
          })}
        </div>
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, width: 120, left: `${sweep}%`, background: SAFF, transform: 'skewX(-12deg)' }} />
    </AbsoluteFill>
  )
}

export type WinProps = { headline: string; sub: string; stars: number }

export const Win: React.FC<WinProps> = ({ headline, sub, stars }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig()
  const burst = interpolate(f, [0, 50], [0, 1], { extrapolateRight: 'clamp', easing: ease })
  const head = spring({ frame: f - 10, fps, config: { damping: 11, stiffness: 150, mass: 0.7 } })
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 55%, #2B3FB5 0, ${NAVY} 70%)`, overflow: 'hidden' }}>
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: '50%', top: '55%', width: 10, height: 360 * burst, background: i % 2 ? SAFF : 'rgba(255,255,255,.5)', opacity: 0.35 * (1 - burst * 0.4), transformOrigin: 'top center', transform: `rotate(${i * 22.5}deg)` }} />
      ))}
      {Array.from({ length: 34 }, (_, i) => {
        const r = (n: number) => { const x = Math.sin(i * 91.7 + n * 13.1) * 43758.5453; return x - Math.floor(x) }
        const t = Math.max(0, f - 8 - r(1) * 14), x = 50 + (r(2) - 0.5) * 120 * Math.min(1, t / 30)
        const y = 55 - 70 * Math.sin(Math.min(1, t / 40) * Math.PI * 0.6) + t * t * 0.018 * (r(3) + 0.4)
        return <div key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: 14, height: 22, background: [SAFF, '#fff', RED, '#6FC3FF'][i % 4], opacity: t > 0 ? Math.max(0, 1 - t / 90) : 0, transform: `rotate(${t * (r(4) * 14 - 7)}deg)` }} />
      })}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, direction: 'rtl' }}>
        {stars > 0 && <div style={{ display: 'flex', gap: 14 }}>{[0, 1, 2].map(i => { const s = spring({ frame: f - 6 - i * 8, fps, config: { damping: 8, stiffness: 160, mass: 0.6 } }); return <span key={i} style={{ fontSize: 84, filter: i < stars ? 'none' : 'grayscale(1) opacity(.35)', transform: `scale(${s}) rotate(${(1 - s) * -40}deg)` }}>⭐</span> })}</div>}
        <div style={{ fontFamily: KUFI, fontWeight: 800, fontSize: 68, color: '#fff', opacity: Math.min(1, head * 1.5), transform: `scale(${0.7 + 0.3 * head})` }}>{headline}</div>
        <div style={{ fontFamily: KUFI, fontWeight: 700, fontSize: 32, color: SAFF, opacity: interpolate(f, [26, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>{sub}</div>
      </div>
    </AbsoluteFill>
  )
}

const frame: React.CSSProperties = { width: '100%', display: 'block' }
export function IntroScene(props: IntroProps) {
  return <div dir="ltr"><Player component={DayIntro as any} inputProps={props} durationInFrames={240} fps={30} compositionWidth={960} compositionHeight={400} initialFrame={70} loop autoPlay style={frame} acknowledgeRemotionLicense /></div>
}
export function WinScene(props: WinProps & { height?: number }) {
  return <div dir="ltr"><Player component={Win as any} inputProps={props} durationInFrames={110} fps={30} compositionWidth={960} compositionHeight={props.height ?? 400} initialFrame={40} autoPlay style={frame} acknowledgeRemotionLicense /></div>
}
