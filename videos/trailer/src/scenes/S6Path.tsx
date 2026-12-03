// S6 · From zero to fluency — the payoff. A dotted route climbs through the
// five levels; a yellow marker runs it, each level stamps solid as it passes,
// and B2 bursts. Built on a sampled Catmull-Rom spline so the marker and the
// drawn line share one geometry.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Words } from "../components/kit";
import { Burst } from "../components/icons";

const NODES = [
  { l: "A0", x: 820, y: 1460 }, { l: "A1", x: 300, y: 1270 }, { l: "A2", x: 760, y: 1060 },
  { l: "B1", x: 300, y: 850 }, { l: "B2", x: 680, y: 630 },
];

function sampleSpline(pts: { x: number; y: number }[], per = 40) {
  const out: { x: number; y: number }[] = [];
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  for (let i = 1; i < P.length - 2; i++) {
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ x: f(P[i - 1].x, P[i].x, P[i + 1].x, P[i + 2].x), y: f(P[i - 1].y, P[i].y, P[i + 1].y, P[i + 2].y) });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const PTS = sampleSpline(NODES);
const LEN = PTS.reduce<number[]>((acc, p, i) => {
  acc.push(i ? acc[i - 1] + Math.hypot(p.x - PTS[i - 1].x, p.y - PTS[i - 1].y) : 0);
  return acc;
}, []);
const TOTAL = LEN[LEN.length - 1];
/** Route fraction at which each level sits (Trailer times its pops from this). */
export const NODE_AT = NODES.map((_, i) => LEN[i * 40] / TOTAL);

function pointAt(k: number) {
  const d = k * TOTAL;
  let i = LEN.findIndex((v) => v >= d);
  if (i <= 0) return PTS[0];
  const a = PTS[i - 1], b = PTS[i], u = (d - LEN[i - 1]) / (LEN[i] - LEN[i - 1] || 1);
  return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) };
}

export const S6Path: React.FC = () => {
  const { frame, fps, at, sp, ramp } = useAnim();
  const startS = CUE.zero + 0.1;
  const run = ramp(startS, CUE.b2 - startS, theme.ease.inOut);
  const marker = pointAt(run);
  const drawn = PTS.filter((_, i) => LEN[i] / TOTAL <= run);
  const ghost = ramp(CUE.cut5, 0.4);
  // Frame at which the marker reaches route fraction k (inverse of the eased run).
  const reachFrame = (k: number) => {
    const a = at(startS), b = at(CUE.b2);
    for (let f = a; f <= b; f++) if (theme.ease.inOut((f - a) / (b - a)) >= k - 1e-3) return f;
    return b;
  };
  const burst = ramp(CUE.b2, 0.45);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points={PTS.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={theme.colors.ink}
          strokeWidth={10} strokeLinecap="round" strokeDasharray="2 30" opacity={0.2 * ghost} />
        {drawn.length > 1 && (
          <polyline points={[...drawn, marker].map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={theme.colors.ink}
            strokeWidth={14} strokeLinecap="round" strokeDasharray="2 28" />
        )}
      </svg>

      {NODES.map((n, i) => {
        const rf = reachFrame(NODE_AT[i]);
        const appear = sp(CUE.cut5 + 0.1, theme.spring.bouncy, i * 3);
        const hit = sp(rf / fps, theme.spring.stamp);
        const big = i === NODES.length - 1;
        const size = big ? 170 : 120;
        return (
          <div key={n.l} style={{ position: "absolute", left: n.x, top: n.y }}>
            {big && <Burst size={420} p={burst} fade={ramp(CUE.b2 + 0.35, 0.4, theme.ease.in)} />}
            <div style={{
              position: "absolute", left: -size / 2, top: -size / 2, width: size, height: size, borderRadius: "50%",
              display: "grid", placeItems: "center", boxSizing: "border-box",
              border: `8px solid ${theme.colors.ink}`,
              background: hit > 0.5 ? theme.colors.ink : theme.colors.card,
              color: hit > 0.5 ? theme.colors.card : theme.colors.ink,
              boxShadow: `${8 * appear}px ${8 * appear}px 0 ${theme.colors.ink}`,
              transform: `scale(${appear * (1 + Math.sin(Math.min(1, hit) * Math.PI) * 0.25)})`,
              fontFamily: theme.fonts.en, fontWeight: 900, fontSize: big ? 66 : 46,
            }}>{n.l}</div>
          </div>
        );
      })}

      {/* the runner */}
      <div style={{
        position: "absolute", left: marker.x - 34, top: marker.y - 34, width: 68, height: 68, borderRadius: "50%",
        background: theme.colors.hero, border: `7px solid ${theme.colors.ink}`, boxSizing: "border-box",
        opacity: frame >= at(startS) - 2 && frame < at(CUE.b2) + 2 ? 1 : 0,
        transform: `scale(${1 + Math.sin(frame / 2) * 0.08})`,
      }} />

      <At top={1390} left={40} width={560}>
        <Words text="من الصفر…" at={CUE.zero} size={96} />
      </At>
      <At top={210}>
        <Words text="حتى الطلاقة" at={CUE.fluent} size={124} per={4} />
      </At>
    </AbsoluteFill>
  );
};
