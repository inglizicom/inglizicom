// The opening of every lesson video: Inglizi.com first, then LA KAART, then the teacher saying hello.
// 1920×1080, 5 s. Rendered by scripts/render-intro.mjs and joined to the lesson by tools/lesson-editor/brand.mjs.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { T, brico, kufi, ramp } from "../home/steps";
import { Mesh, Grain, Vignette } from "./kit";

export const INTRO_FPS = 30;
export const INTRO_FRAMES = 150;

const out = (f: number, at: number, len = 9) => interpolate(f, [at, at + len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** 1 · Inglizi.com */
const SceneBrand: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 14, stiffness: 120, mass: 0.8 } });
  const line = ramp(f, 22, 22);
  const drift = Math.sin(f / 14) * 3;
  return (
    <AbsoluteFill style={{ background: T.paper, opacity: out(f, 46), transform: `translateX(${interpolate(f, [46, 55], [0, -120], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: T.move })}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 45%, #fff 0, transparent 60%)` }} />
      <Img src={staticFile("brand/inglizi-logo.png")} style={{ position: "absolute", left: "50%", top: "46%", width: 1180, transform: `translate(-50%, calc(-50% + ${(1 - s) * 40 + drift}px)) scale(${0.88 + 0.12 * s})`, opacity: Math.min(1, s * 1.6) }} />
      <div style={{ position: "absolute", left: "50%", top: 790, height: 12, width: 820 * line, background: T.saff, transform: "translateX(-50%)" }} />
    </AbsoluteFill>
  );
};

/** 2 · LA KAART */
const SceneKaart: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: f - 8, fps, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const b = spring({ frame: f - 16, fps, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const sweep = interpolate(f, [0, 14], [-110, 110], { extrapolateRight: "clamp", easing: T.move });
  const words = ["لاكارط", "إنگليش"];
  return (
    <AbsoluteFill style={{ opacity: out(f, 46) }}>
      <Mesh tones={["#2B3FB5", T.red, "#1B2470"]} base={T.navy} />
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 2px)", backgroundSize: "44px 44px" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 280, lineHeight: 0.9, letterSpacing: 4, color: T.white, opacity: a, transform: `translateY(${(1 - a) * 70}px)` }}>LA</div>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 300, lineHeight: 0.95, letterSpacing: 6, color: T.saff, opacity: b, transform: `translateY(${(1 - b) * 70}px)` }}>KAART</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 26, direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 92, color: T.saff, marginTop: 6 }}>
          {words.map((w, i) => { const sp = spring({ frame: f - 24 - i * 6, fps, config: { damping: 13, stiffness: 150, mass: 0.7 } }); return <span key={i} style={{ opacity: sp, transform: `translateY(${(1 - sp) * -40}px)` }}>{w}</span>; })}
        </div>
        <div style={{ fontFamily: brico, fontWeight: 700, fontSize: 34, letterSpacing: 14, color: "rgba(255,255,255,.7)", marginTop: 22, opacity: ramp(f, 34, 14) }}>ENGLISH · A0 → A1</div>
      </div>
      {/* the saffron bar that sweeps the scene in */}
      <div style={{ position: "absolute", top: 0, bottom: 0, width: 180, left: `${sweep}%`, background: T.saff, transform: "skewX(-12deg)" }} />
    </AbsoluteFill>
  );
};

/** 3 · the teacher */
const SceneTeacher: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: f - 2, fps, config: { damping: 13, stiffness: 120, mass: 0.9 } });
  const pop = spring({ frame: f - 16, fps, config: { damping: 11, stiffness: 170, mass: 0.7 } });
  const bob = Math.sin(f / 9) * 5;
  return (
    <AbsoluteFill>
      <Mesh tones={["#2B3FB5", T.red, "#1B2470"]} base={T.navy} />
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 2px)", backgroundSize: "44px 44px" }} />
      <div style={{ position: "absolute", left: 200, bottom: 0, width: 560, height: 880, background: T.paper, border: `14px solid ${T.saff}`, borderBottom: "none", borderRadius: "280px 280px 0 0", overflow: "hidden", transform: `translateY(${(1 - rise) * 900 + bob * 0}px)` }}>
        <Img src={staticFile("brand/teacher.jpg")} style={{ position: "absolute", left: -60, bottom: -40, width: 700, transform: `translateY(${bob}px)` }} />
      </div>
      <div style={{ position: "absolute", left: 860, top: 250, width: 820, opacity: Math.min(1, pop * 1.5), transform: `scale(${0.8 + 0.2 * pop}) translateY(${(1 - pop) * 40}px)`, transformOrigin: "left center" }}>
        <div style={{ background: T.white, borderRadius: 36, padding: "44px 56px", boxShadow: "12px 12px 0 #F2B300", position: "relative" }}>
          <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 112, lineHeight: 1.05, color: T.navy }}>Hello!</div>
          <div style={{ fontFamily: brico, fontWeight: 700, fontSize: 54, color: T.red, marginTop: 10 }}>Let's start.</div>
          <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 60, color: T.navy, marginTop: 18 }}>مرحبًا بك، هيّا نبدأ</div>
          <div style={{ position: "absolute", left: -34, top: 120, width: 0, height: 0, borderTop: "28px solid transparent", borderBottom: "28px solid transparent", borderRight: "40px solid #fff" }} />
        </div>
      </div>
      <Vignette strength={0.25} />
    </AbsoluteFill>
  );
};

export const BrandIntro: React.FC = () => {
  const f = useCurrentFrame();
  const fadeOut = interpolate(f, [INTRO_FRAMES - 8, INTRO_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: T.navy }}>
      <Sequence from={0} durationInFrames={58}><SceneBrand /></Sequence>
      <Sequence from={48} durationInFrames={58}><SceneKaart /></Sequence>
      <Sequence from={98} durationInFrames={INTRO_FRAMES - 98}><SceneTeacher /></Sequence>
      <Grain opacity={0.06} />
      <AbsoluteFill style={{ background: "#000", opacity: 1 - fadeOut }} />
    </AbsoluteFill>
  );
};
