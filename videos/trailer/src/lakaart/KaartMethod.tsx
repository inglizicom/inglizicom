// KaartMethod: the LA KAART funnel's explaining loop. One word, "Good morning", is READ, HEARD and SAID, one step after
// the other, and then all three at once (the point of the books). The teacher does it with the learner: he points,
// listens with a hand to his ear, speaks into the phone and cheers (poses from home/Teacher.tsx).
// Layers, bottom to top: moving colour mesh, the teacher, the page card, rings and bars, grade, grain, vignette.
// Rendered by scripts/render-lakaart.mjs into public/lakaart/method.mp4 (muted; it plays as a loop on the page).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Ear, Eye, Mic } from "lucide-react";
import { T, brico, kufi, ramp } from "../home/steps";
import { Teacher } from "../home/Teacher";

export const KM_FPS = 30;
export const KM_FRAMES = 480;
const PHASES = [
  { at: 0, end: 120, ar: "اقرأ", en: "READ", hue: T.saff },
  { at: 120, end: 240, ar: "اسمع", en: "LISTEN", hue: "#6FC3FF" },
  { at: 240, end: 360, ar: "تكلّم", en: "SPEAK", hue: "#FF7A7A" },
  { at: 360, end: 480, ar: "كلّها معًا", en: "ALL AT ONCE", hue: T.saff },
] as const;
const WORD = "Good morning";

const phaseOf = (f: number) => PHASES.findIndex((p) => f >= p.at && f < p.end);

/** Slowly moving colour behind everything: never a flat ground. */
const Mesh: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 70;
  const blob = (x: number, y: number, r: number, c: string, o: string) => `radial-gradient(circle at ${x}% ${y}%, ${c}${o} 0, transparent ${r}%)`;
  return (
    <AbsoluteFill style={{ background: [
      blob(20 + Math.sin(a) * 8, 80 + Math.cos(a) * 6, 55, "#2B3FB5", "88"),
      blob(80 + Math.cos(a * 1.2) * 8, 20 + Math.sin(a) * 8, 50, "#A3262A", "66"),
      blob(55, 55 + Math.sin(a * 0.8) * 10, 60, "#1A2275", "99"),
      T.navy,
    ].join(", ") }} />
  );
};

const Grain: React.FC = () => (
  <AbsoluteFill style={{ opacity: 0.09, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <svg width="100%" height="100%"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#n)" /></svg>
  </AbsoluteFill>
);

/** The kinetic title: each phase's word drops in letter by letter, and leaves quickly. */
const Title: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = Math.max(0, phaseOf(f));
  const p = PHASES[i];
  const local = f - p.at;
  const out = interpolate(local, [p.end - p.at - 9, p.end - p.at], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const chars = p.ar.split(" "); // words, never letters: Arabic letters must stay joined
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", opacity: out }}>
      <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 30, letterSpacing: 12, color: p.hue, opacity: ramp(local, 0, 10) }}>{i + 1 <= 3 ? `STEP ${i + 1}` : "THE POINT"} · {p.en}</div>
      <div style={{ marginTop: 22, direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 150, lineHeight: 1.25, color: T.white, display: "inline-flex", gap: 36 }}>
        {chars.map((c, k) => {
          const s = spring({ frame: local - k * 7, fps, config: { damping: 12, stiffness: 170, mass: 0.7 } });
          return <span key={k} style={{ display: "inline-block", opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -90}px) scale(${0.6 + 0.4 * s})`, textShadow: `0 0 40px ${p.hue}66` }}>{c}</span>;
        })}
      </div>
    </div>
  );
};

/** The page of the book: the drawing, the word and its meaning. */
const PageCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f - 6, fps, config: { damping: 15, stiffness: 120, mass: 0.9 } });
  const i = phaseOf(f);
  const glow = i === 3 ? 0.55 + 0.45 * Math.sin(f / 5) : 0;
  const reading = i === 0 ? ramp(f, 26, 70, Easing.inOut(Easing.ease)) : 1;
  const saying = i === 2 ? ramp(f, 262, 78, Easing.linear) : i > 2 ? 1 : 0;
  const zoom = 1.02 + (f / KM_FRAMES) * 0.08;
  const letters = Array.from(WORD);
  const lit = (k: number) => {
    if (i === 2 || i === 3) return k / letters.length <= (i === 3 ? 1 : saying) ? T.red : T.navy;
    return T.navy;
  };
  return (
    <div style={{ position: "absolute", left: 420, top: 330, width: 600, height: 520, opacity: Math.min(1, enter * 1.4), transform: `translateY(${(1 - enter) * 120}px) rotate(${(1 - enter) * 4 + Math.sin(f / 40) * 0.5}deg)`, filter: `drop-shadow(0 0 ${30 * glow}px ${T.saff})` }}>
      <div style={{ position: "absolute", inset: 0, background: T.paper, border: `8px solid ${T.white}`, boxShadow: `18px 18px 0 0 ${T.saff}`, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.navy, padding: "10px 22px", fontFamily: brico, fontWeight: 800, fontSize: 22, color: T.saff, letterSpacing: 3 }}>
          <span>LA KAART · LESSON 1</span><span style={{ background: T.red, color: T.white, padding: "2px 12px", letterSpacing: 1 }}>VOCABULARY</span>
        </div>
        <div style={{ position: "absolute", top: 54, left: 0, right: 0, height: 290, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <Img src={staticFile("lakaart/good-morning.webp")} style={{ height: 270, transform: `scale(${zoom})` }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 352, textAlign: "center" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 64, lineHeight: 1.1, display: "inline-flex" }}>
              {letters.map((c, k) => {
                const bounce = i === 1 ? Math.max(0, Math.sin((f - 120 - k * 3) / 4)) * -9 * (f > 124 ? 1 : 0) : 0;
                return <span key={k} style={{ color: lit(k), display: "inline-block", transform: `translateY(${bounce}px)`, whiteSpace: "pre" }}>{c}</span>;
              })}
            </div>
            {/* the reading eye underlines it as it goes */}
            {i === 0 && <div style={{ position: "absolute", left: 0, bottom: -6, height: 8, width: `${reading * 100}%`, background: T.saff }} />}
            {i === 0 && reading < 1 && <div style={{ position: "absolute", left: `${reading * 100}%`, top: -8, width: 6, height: 78, background: T.red }} />}
          </div>
          <div style={{ marginTop: 6, direction: "rtl", fontFamily: kufi, fontWeight: 700, fontSize: 40, color: T.grey, opacity: ramp(f, 40, 14) }}>صباح الخير</div>
        </div>
      </div>
    </div>
  );
};

/** Sound that leaves the card (listen), and sound that comes from the learner (speak). */
const Waves: React.FC = () => {
  const f = useCurrentFrame();
  const i = phaseOf(f);
  const listening = i === 1 || i === 3;
  const speaking = i === 2 || i === 3;
  return (
    <>
      {listening && [0, 1, 2, 3].map((k) => {
        const t = ((f + k * 14) % 56) / 56;
        const r = 130 + t * 300;
        return <div key={k} style={{ position: "absolute", left: 720 - r, top: 590 - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `5px solid #6FC3FF`, opacity: (1 - t) * 0.7 }} />;
      })}
      {speaking && (
        <div style={{ position: "absolute", left: 436, top: 884, width: 568, height: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          {Array.from({ length: 34 }, (_, k) => {
            const on = f > 250;
            const h = on ? 14 + 92 * Math.abs(Math.sin(f / 4.2 + k * 0.7) * Math.cos(f / 9 + k * 0.31)) : 8;
            return <div key={k} style={{ width: 10, height: h, background: i === 3 ? T.saff : "#FF7A7A", borderRadius: 5 }} />;
          })}
        </div>
      )}
    </>
  );
};

/** Three chips: the senses at work. In the finale all three are lit together. */
const Chips: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = phaseOf(f);
  const items = [
    { Icon: Eye, label: "عين", hue: T.saff },
    { Icon: Ear, label: "أذن", hue: "#6FC3FF" },
    { Icon: Mic, label: "فم", hue: "#FF7A7A" },
  ];
  return (
    <div style={{ position: "absolute", left: 420, top: 1002, width: 600, display: "flex", justifyContent: "space-between" }}>
      {items.map(({ Icon, label, hue }, k) => {
        const on = i === 3 || i === k;
        const s = spring({ frame: f - 20 - k * 6, fps, config: { damping: 13, stiffness: 150, mass: 0.7 } });
        const pulse = on ? 1 + Math.sin(f / 4 + k) * 0.05 : 1;
        return (
          <div key={k} style={{ width: 176, height: 62, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: on ? hue : "rgba(255,255,255,0.1)", color: on ? T.navy : "rgba(255,255,255,0.6)", opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 40}px) scale(${pulse})`, fontFamily: kufi, fontWeight: 800, fontSize: 30, borderBottom: on ? `5px solid ${T.navy}55` : "5px solid transparent" }}>
            <Icon size={30} strokeWidth={2.6} />{label}
          </div>
        );
      })}
    </div>
  );
};

export const KaartMethod: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.max(0, phaseOf(f));
  const pose = (["talk", "listen", "record", "cheer"] as const)[i];
  const since = PHASES[i].at;
  const loopFade = interpolate(f, [0, 8, KM_FRAMES - 10, KM_FRAMES], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: T.navy, opacity: loopFade }}>
      <Mesh />
      <Teacher pose={pose} since={since === 0 ? 0 : since} talking={i === 2 && f >= 262} hearing={i === 1 && f >= 128} size={640} style={{ left: -90, bottom: -10 }} />
      <Waves />
      <PageCard />
      <Chips />
      <Title />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)", pointerEvents: "none" }} />
      <Grain />
    </AbsoluteFill>
  );
};
