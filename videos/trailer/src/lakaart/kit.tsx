// Shared pieces of the LA KAART funnel's explaining films (PainStory, KnowStory): moving colour behind, a caption
// whose words drop in (Arabic by WORD, never by letter, so the letters stay joined), and the beat that fades in and out.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { T, kufi, ramp } from "../home/steps";

export const W = 1280;
export const H = 720;
export const FPS = 30;

export const Mesh: React.FC<{ tones: [string, string, string]; base: string }> = ({ tones, base }) => {
  const f = useCurrentFrame();
  const a = f / 80;
  const blob = (x: number, y: number, r: number, c: string) => `radial-gradient(circle at ${x}% ${y}%, ${c} 0, transparent ${r}%)`;
  return (
    <AbsoluteFill style={{ background: [
      blob(15 + Math.sin(a) * 9, 75 + Math.cos(a) * 7, 55, tones[0]),
      blob(85 + Math.cos(a * 1.1) * 8, 25 + Math.sin(a) * 9, 50, tones[1]),
      blob(55, 50 + Math.sin(a * 0.8) * 12, 60, tones[2]),
      base,
    ].join(", ") }} />
  );
};

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => (
  <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
  </AbsoluteFill>
);

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.4 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(0,0,0,${strength}) 100%)`, pointerEvents: "none" }} />
);

/** A beat of the film: fades and settles in, and leaves faster than it came. Put it inside a <Sequence>. */
export const Beat: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const o = interpolate(f, [0, 8, d - 8, d], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(f, [0, 14], [0.97, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: T.in });
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

/** The line under a beat: words drop in one by one. */
export const Caption: React.FC<{ text: string; color?: string; accent?: string; accentFrom?: number; at?: number; size?: number }> = ({ text, color = T.white, accent = T.saff, accentFrom, at = 6, size = 62 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 46, textAlign: "center", direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: size, lineHeight: 1.35, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px" }}>
      {words.map((w, i) => {
        const s = spring({ frame: f - at - i * 5, fps, config: { damping: 13, stiffness: 160, mass: 0.7 } });
        return <span key={i} style={{ display: "inline-block", color: accentFrom !== undefined && i >= accentFrom ? accent : color, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -46}px) scale(${0.85 + 0.15 * s})` }}>{w}</span>;
      })}
    </div>
  );
};

/** Springs from 0 to 1 at frame `at`. */
export const useSpringAt = (at: number, config = { damping: 13, stiffness: 150, mass: 0.7 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config });
};

export { Easing, ramp };
