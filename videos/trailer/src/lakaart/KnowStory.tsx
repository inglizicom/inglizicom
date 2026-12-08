// KnowStory: "why the old way failed", in three beats and a finale. The eye alone reads in silence; the ear comes
// before the tongue; speaking is learned only by speaking; so the books do all three at once. Light, paper and navy,
// to lift the mood of PainStory. Rendered by scripts/render-lakaart.mjs into public/lakaart/know.mp4 (muted loop).
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Ear, Eye, Mic, VolumeX } from "lucide-react";
import { T, brico, kufi, ramp } from "../home/steps";
import { Beat, Caption, FPS, Grain, H, Mesh, Vignette, W, useSpringAt } from "./kit";

export const KNOW_FPS = FPS;
const BEAT = 100;
const FINALE = 130;
export const KNOW_FRAMES = BEAT * 3 + FINALE;
const BLUE = "#6FC3FF", ROSE = "#FF7A7A";

const Title: React.FC<{ n: string; children: string }> = ({ n, children }) => {
  const s = useSpringAt(2);
  return (
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", opacity: s, transform: `translateY(${(1 - s) * -20}px)`, fontFamily: brico, fontWeight: 800, fontSize: 26, letterSpacing: 10, color: T.red }}>
      {n} · {children}
    </div>
  );
};

const Disc: React.FC<{ color: string; size: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ color, size, children, style }) => (
  <div style={{ position: "absolute", width: size, height: size, borderRadius: size, background: color, border: `6px solid ${T.navy}`, boxShadow: `10px 10px 0 0 ${T.navy}`, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>
);

/** Beat 1: the eye runs along the lines, and nothing is heard. */
const EyeOnly: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = ramp(f, 10, 64, Easing.inOut(Easing.ease));
  const LINES = ["Good morning, how are you?", "I would like a cup of coffee.", "My name is Samir."];
  const line = Math.min(2, Math.floor(sweep * 3));
  const within = sweep * 3 - line;
  const s = useSpringAt(4);
  return (
    <Beat>
      <Title n="1">THE EYE</Title>
      <div style={{ position: "absolute", left: 90, top: 120, width: 700, background: "#fff", border: `6px solid ${T.navy}`, boxShadow: `14px 14px 0 0 ${T.saff}`, padding: "30px 40px", opacity: s, transform: `translateY(${(1 - s) * 40}px)` }}>
        {LINES.map((l, i) => (
          <div key={i} style={{ position: "relative", fontFamily: brico, fontWeight: 800, fontSize: 40, color: T.navy, padding: "14px 0", borderBottom: i < 2 ? `3px solid ${T.line}` : "none" }}>
            <span style={{ position: "relative", zIndex: 1 }}>{l}</span>
            <div style={{ position: "absolute", left: 0, top: 10, bottom: 10, width: i < line ? "100%" : i === line ? `${within * 100}%` : 0, background: "rgba(242,179,0,0.55)" }} />
          </div>
        ))}
      </div>
      <Disc color={T.saff} size={130} style={{ left: 90 + 640 * (line / 3 + within / 3) * 0.1, top: 70 + line * 70 + within * 0, transform: `translateX(${sweep * 560}px)` }}><Eye size={70} color={T.navy} strokeWidth={2.6} /></Disc>
      <Disc color="#E7E0D2" size={170} style={{ right: 130, top: 180 }}>
        <VolumeX size={96} color={T.red} strokeWidth={2.6} />
      </Disc>
      <div style={{ position: "absolute", right: 90, top: 400, width: 260, display: "flex", gap: 6, alignItems: "center", justifyContent: "center", opacity: ramp(f, 24, 10) }}>
        {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ width: 12, height: 6, background: T.red }} />)}
      </div>
      <Caption text="العين وحدها لا تُعلّمك الكلام" color={T.navy} accent={T.red} accentFrom={2} />
    </Beat>
  );
};

/** Beat 2: sound goes into the ear and becomes the word. */
const EarFirst: React.FC = () => {
  const f = useCurrentFrame();
  const word = "Good morning";
  const heard = Math.min(word.length, Math.floor(Math.max(0, f - 30) / 2.4));
  return (
    <Beat>
      <Title n="2">THE EAR</Title>
      {[0, 1, 2, 3, 4].map((k) => {
        const t = ((f * 1.1 + k * 14) % 70) / 70;
        return <div key={k} style={{ position: "absolute", left: 130 + t * 560, top: 290 - 60 - t * 20, width: 120 + t * 50, height: 120 + t * 50, marginLeft: -60, borderRadius: "50%", border: `7px solid ${BLUE}`, borderLeftColor: "transparent", borderBottomColor: "transparent", transform: "rotate(45deg)", opacity: (1 - t) * 0.95 }} />;
      })}
      <Disc color={BLUE} size={190} style={{ right: 140, top: 190, transform: `scale(${1 + Math.sin(f / 5) * 0.03})` }}><Ear size={110} color={T.navy} strokeWidth={2.4} /></Disc>
      <div style={{ position: "absolute", left: 90, top: 400, width: 700, padding: "18px 34px", background: T.navy, boxShadow: `12px 12px 0 0 ${T.saff}`, fontFamily: brico, fontWeight: 800, fontSize: 72, color: "#fff", opacity: ramp(f, 22, 10), minHeight: 108 }}>
        {word.slice(0, heard)}<span style={{ color: T.saff }}>{heard < word.length ? "|" : ""}</span>
      </div>
      <Caption text="الأذن تسبق اللسان" color={T.navy} accent="#1B7FC4" accentFrom={1} />
    </Beat>
  );
};

/** Beat 3: every repetition makes the tongue lighter. */
const SayItToLearnIt: React.FC = () => {
  const f = useCurrentFrame();
  const reps = Math.min(30, Math.floor(Math.max(0, f - 8) / 2.6));
  return (
    <Beat>
      <Title n="3">THE VOICE</Title>
      <Disc color={ROSE} size={190} style={{ left: 150, top: 160, transform: `scale(${1 + Math.sin(f / 4) * 0.045})` }}><Mic size={110} color={T.navy} strokeWidth={2.4} /></Disc>
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 12) % 36) / 36;
        return <div key={k} style={{ position: "absolute", left: 245 - (110 + t * 90), top: 255 - (110 + t * 90), width: (110 + t * 90) * 2, height: (110 + t * 90) * 2, borderRadius: "50%", border: `5px solid ${ROSE}`, opacity: (1 - t) * 0.8 }} />;
      })}
      <div style={{ position: "absolute", left: 470, top: 110, width: 700, display: "flex", alignItems: "flex-end", gap: 14, height: 340 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const grow = ramp(f, 8 + i * 6, 22, Easing.out(Easing.cubic));
          return <div key={i} style={{ flex: 1, height: 34 + grow * (40 + i * 26), background: i > 6 ? T.green : i > 3 ? T.saff : "#CFC7B6", border: `4px solid ${T.navy}` }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 470, top: 468, width: 700, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 36, color: T.navy }}>مرّات التكرار</span>
        <span style={{ fontFamily: brico, fontWeight: 800, fontSize: 70, color: T.red }}>{reps}</span>
      </div>
      <Caption text="والنطق لا يأتي إلا بالنطق" color={T.navy} accent={T.red} accentFrom={2} />
    </Beat>
  );
};

/** Finale: the three come together, and the sum is speaking. */
const Together: React.FC = () => {
  const f = useCurrentFrame();
  const merge = ramp(f, 8, 40, Easing.inOut(Easing.cubic));
  const bloom = ramp(f, 48, 22, Easing.out(Easing.back(2)));
  const items = [
    { Icon: Eye, c: T.saff, x0: 150, label: "اقرأ" },
    { Icon: Ear, c: BLUE, x0: 640, label: "اسمع" },
    { Icon: Mic, c: ROSE, x0: 1130, label: "تكلّم" },
  ];
  return (
    <Beat>
      <Title n="4">ALL AT ONCE</Title>
      {items.map(({ Icon, c, x0, label }, i) => {
        const cx = x0 + (W / 2 - x0) * merge;
        const cy = 250 - (i === 1 ? 0 : 0) + Math.sin(f / 8 + i * 2) * (1 - merge) * 10;
        const a = (f / 40 + (i * Math.PI * 2) / 3);
        const ox = Math.cos(a) * 110 * merge, oy = Math.sin(a) * 110 * merge;
        return (
          <React.Fragment key={i}>
            <Disc color={c} size={150} style={{ left: cx - 75 + ox, top: cy - 75 + oy }}><Icon size={80} color={T.navy} strokeWidth={2.6} /></Disc>
            <div style={{ position: "absolute", left: cx - 100 + ox, width: 200, top: cy + 88 + oy, textAlign: "center", direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 34, color: T.navy, opacity: 1 - merge }}>{label}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: W / 2 - 215, top: 250 - 215, width: 430, height: 430, borderRadius: 430, border: `10px solid ${T.saff}`, opacity: bloom * 0.9, transform: `scale(${0.6 + bloom * 0.5 + Math.sin(f / 6) * 0.02})` }} />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2, r = 200 + bloom * 230 * (0.7 + (i % 3) * 0.15);
        return <div key={i} style={{ position: "absolute", left: W / 2 + Math.cos(a) * r - 9, top: 250 + Math.sin(a) * r * 0.78 - 9, width: 18, height: 18, background: i % 2 ? T.saff : T.red, transform: `rotate(${f * 4 + i * 20}deg) scale(${bloom})`, opacity: Math.max(0, 1 - Math.max(0, f - 70) / 36) * bloom }} />;
      })}
      <Caption text="الحل: أن تقرأ وتسمع وتنطق معًا" color={T.navy} accent={T.red} accentFrom={1} at={42} />
    </Beat>
  );
};

export const KnowStory: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [KNOW_FRAMES - 10, KNOW_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#FBF6EC", opacity: out }}>
      <Mesh base="#FBF6EC" tones={["rgba(242,179,0,0.35)", "rgba(111,195,255,0.35)", "rgba(255,122,122,0.22)"]} />
      <Sequence from={0} durationInFrames={BEAT}><EyeOnly /></Sequence>
      <Sequence from={BEAT} durationInFrames={BEAT}><EarFirst /></Sequence>
      <Sequence from={BEAT * 2} durationInFrames={BEAT}><SayItToLearnIt /></Sequence>
      <Sequence from={BEAT * 3} durationInFrames={FINALE}><Together /></Sequence>
      <Vignette strength={0.12} />
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
