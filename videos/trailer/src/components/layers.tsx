// layers.tsx — the five-layer stack around every scene: paper, ambient
// doodles (bottom), then grade, grain and vignette (top). The paper is never a
// flat fill: warm blobs drift and a fibre texture sits in it like real stock.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

const FIBRES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.06' numOctaves='4' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='640' height='640' filter='url(%23p)'/%3E%3C/svg%3E")`;
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

export const PaperBg: React.FC = () => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 55) * 60, d2 = Math.cos(frame / 70) * 50;
  return (
    <AbsoluteFill style={{ background: theme.colors.paper }}>
      <div style={{
        position: "absolute", width: 1300, height: 1300, borderRadius: "50%", top: -520, left: -380 + d1,
        background: `radial-gradient(circle, ${theme.colors.hero}2E, transparent 62%)`, filter: "blur(40px)",
      }} />
      <div style={{
        position: "absolute", width: 1200, height: 1200, borderRadius: "50%", bottom: -520, right: -360 - d2,
        background: `radial-gradient(circle, ${theme.colors.paperDeep}, transparent 65%)`, filter: "blur(60px)",
      }} />
      <AbsoluteFill style={{ backgroundImage: FIBRES, backgroundSize: 640, opacity: 0.08, mixBlendMode: "multiply" }} />
    </AbsoluteFill>
  );
};

/** Ambient life: faint outlined letters from both alphabets drifting upward. */
const DOODLES = [
  { t: "A", x: 70, y: 260, s: 190, r: -12, d: 0.6 },
  { t: "ض", x: 860, y: 420, s: 170, r: 10, d: 0.9 },
  { t: "?", x: 120, y: 1120, s: 230, r: 8, d: 0.4 },
  { t: "Hi!", x: 760, y: 1400, s: 150, r: -8, d: 0.7 },
  { t: "ع", x: 420, y: 1700, s: 180, r: -4, d: 0.5 },
  { t: "b", x: 900, y: 900, s: 160, r: 14, d: 0.8 },
  { t: "abc", x: 60, y: 1620, s: 120, r: 6, d: 1.0 },
  { t: "!", x: 560, y: 120, s: 170, r: 12, d: 0.6 },
];

export const Doodles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {DOODLES.map((d, i) => {
        const y = ((((d.y - frame * d.d * 0.6) % 2300) + 2300) % 2300) - 250;
        return (
          <div key={i} style={{
            position: "absolute", left: d.x, top: y, fontSize: d.s, fontWeight: 900,
            fontFamily: /[a-z?!]/i.test(d.t) ? theme.fonts.en : theme.fonts.ar,
            color: "transparent", WebkitTextStroke: `4px ${theme.colors.ink}`, opacity: 0.07,
            transform: `rotate(${d.r + Math.sin((frame + i * 40) / 40) * 6}deg)`,
          }}>{d.t}</div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.hero, mixBlendMode: "soft-light", opacity: 0.1 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(60,40,10,0.08), transparent 26%, transparent 74%, rgba(60,40,10,0.14))" }} />
  </AbsoluteFill>
);

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      pointerEvents: "none", backgroundImage: NOISE, backgroundSize: "220px",
      backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
      opacity: 0.07, mixBlendMode: "multiply",
    }} />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 55%, rgba(50,35,10,0.26) 100%)" }} />
);
