// HomeLoop — the silent loop in the hero of inglizi.com. It shows one day of
// the challenge happening (listen and answer, repeat, record): the teacher does
// each step beside the app's screen, with a line of explanation under them; then
// "30 days", the three books and the teacher celebrating.
//
//   node scripts/render-home.mjs
import React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brico, CARD_SIZE, kufi, ListenStep, ramp, RepeatStep, SpeakStep, STEP_FRAMES, T } from "./steps";
import { poseAt, Step, Teacher } from "./Teacher";

export const HOME_FPS = 30;
const PAYOFF_FRAMES = 135;
export const HOME_FRAMES = STEP_FRAMES * 3 + PAYOFF_FRAMES;
const CUTS = [0, STEP_FRAMES, STEP_FRAMES * 2, STEP_FRAMES * 3];

/** Paper with a faint ruled grid that drifts. */
const Ground: React.FC<{ color: string; line: string }> = ({ color, line }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      background: color,
      backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`,
      backgroundSize: "90px 90px", backgroundPosition: `${f * 0.4}px ${f * 0.25}px`,
    }} />
  );
};

const Scene: React.FC<{ n: number; step: Step; ar: string; caption: string; children: React.ReactNode }> = ({ n, step, ar, caption, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame: f - 3, fps, config: T.pop });
  const card = spring({ frame: f - 6, fps, config: T.pop });
  const words = caption.split(" ");
  return (
    <AbsoluteFill>
      <Ground color={T.paper} line="rgba(14,18,64,0.05)" />
      <div style={{ position: "absolute", top: 26, right: 50, display: "flex", alignItems: "center", gap: 24, direction: "rtl", opacity: Math.min(1, title * 1.5), transform: `translateX(${(1 - title) * 110}px)` }}>
        <div style={{ width: 106, height: 106, background: T.navy, color: T.saff, fontFamily: brico, fontWeight: 800, fontSize: 68, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
        <div style={{ background: T.saff, color: T.navy, fontFamily: kufi, fontWeight: 800, fontSize: 76, lineHeight: 1.45, padding: "0 34px", boxShadow: `10px 10px 0 ${T.navy}` }}>{ar}</div>
      </div>
      {/* the three steps of the way, this one lit */}
      <div style={{ position: "absolute", top: 72, left: 56, display: "flex", gap: 12 }}>
        {[1, 2, 3].map((k) => <div key={k} style={{ width: 62, height: 14, background: k <= n ? T.red : "rgba(14,18,64,0.15)" }} />)}
      </div>
      <Teacher {...poseAt(step, f)} size={600} style={{ left: -40, bottom: 168 }} />
      <div style={{ position: "absolute", top: 262, right: 30, width: CARD_SIZE, height: CARD_SIZE, boxShadow: `18px 18px 0 ${T.red}`, opacity: Math.min(1, card * 1.5), transformOrigin: "100% 0", transform: `translateY(${(1 - card) * 120}px) scale(${0.79 + ramp(f, 20, 150, T.move) * 0.015})` }}>
        {children}
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 24, height: 146, display: "flex", alignItems: "center", gap: 26, background: T.navy, padding: "0 22px", direction: "rtl", transform: `translateY(${(1 - ramp(f, 10, 18)) * 190}px)` }}>
        <div style={{ flex: 1, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 13px", fontFamily: kufi, fontWeight: 700, fontSize: 39, lineHeight: 1.6, color: T.white }}>
          {words.map((w, i) => <span key={i} style={{ opacity: 0.15 + 0.85 * ramp(f, 18 + i * 5, 8) }}>{w}</span>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const COVERS = [
  { src: "cover-piirmi", x: -232, r: -9, delay: 20 },
  { src: "cover-viiza", x: 232, r: 9, delay: 26 },
  { src: "cover-lakaart", x: 0, r: 0, delay: 32 },
];

const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const day = Math.max(1, Math.round(ramp(f, 4, 46, T.move) * 30));
  return (
    <AbsoluteFill>
      <Ground color={T.navy} line="rgba(255,255,255,0.05)" />
      <div style={{ position: "absolute", top: 40, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 34, direction: "rtl" }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 280, lineHeight: 1, color: T.saff, fontVariantNumeric: "tabular-nums", minWidth: 340, textAlign: "center", transform: `scale(${0.8 + spring({ frame: f, fps, config: T.pop }) * 0.2})` }}>{day}</div>
        <div style={{ fontFamily: kufi, fontWeight: 800, fontSize: 100, color: T.white, lineHeight: 1.4, opacity: ramp(f, 12, 14), transform: `translateX(${(1 - ramp(f, 12, 18)) * -50}px)` }}>يومًا</div>
      </div>
      <div style={{ position: "absolute", left: 90, top: 350, width: 900, display: "grid", gridTemplateColumns: "repeat(15, 1fr)", gap: 8 }}>
        {Array.from({ length: 30 }, (_, i) => {
          const on = ramp(f, 4 + i * 1.5, 8);
          return <div key={i} style={{ height: 34, background: (i + 1) % 6 === 0 ? T.red : T.saff, opacity: 0.14 + on * 0.86, transform: `scaleY(${0.5 + on * 0.5})` }} />;
        })}
      </div>
      {COVERS.map((c) => {
        const s = spring({ frame: f - c.delay, fps, config: T.pop });
        return (
          <Img key={c.src} src={staticFile(`home/${c.src}.jpg`)} style={{
            position: "absolute", left: 718 - 135 + c.x * 0.7 * s, top: 520 + Math.abs(c.r) * 4, width: 270, boxShadow: "0 30px 60px rgba(0,0,0,0.55)",
            opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 420 + Math.sin((f + c.delay * 3) / 20) * 5}px) rotate(${c.r * s}deg)`,
          }} />
        );
      })}
      <Teacher pose="cheer" since={8} size={520} style={{ left: -24, bottom: 0 }} />
      <div style={{ position: "absolute", bottom: 26, left: 430, right: 0, textAlign: "center", fontFamily: brico, fontWeight: 800, fontSize: 52, color: T.white, letterSpacing: 2, opacity: ramp(f, 48, 14), transform: `translateY(${(1 - ramp(f, 48, 18)) * 30}px)` }}>
        Inglizi<span style={{ color: T.saff }}>.com</span>
      </div>
    </AbsoluteFill>
  );
};

/** Two hard-edged bands that cross the frame and hide each cut, the loop's too. */
const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  const cuts = [...CUTS, HOME_FRAMES];
  const cut = cuts.find((c) => Math.abs(f - c) <= 12);
  if (cut === undefined) return null;
  const band = (lag: number) => interpolate(f - cut - lag, [-11, 0, 11], [-110, 0, 110], { easing: T.move, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: T.red, transform: `translateX(${band(-1.5)}%)` }} />
      <AbsoluteFill style={{ background: T.saff, transform: `translateX(${band(0.5)}%)` }} />
    </AbsoluteFill>
  );
};

export const HomeLoop: React.FC = () => {
  const step = (i: number) => ({ from: CUTS[i], durationInFrames: STEP_FRAMES });
  return (
    <AbsoluteFill style={{ background: T.paper }}>
      <Sequence {...step(0)}><Scene n={1} step="listen" ar="اسمع" caption="تسمع المحادثة دون نص، ثم تجيب بأذنك."><ListenStep /></Scene></Sequence>
      <Sequence {...step(1)}><Scene n={2} step="repeat" ar="ردّد" caption="تردّد كل جملة خلف الصوت حتى تخرج بسهولة."><RepeatStep /></Scene></Sequence>
      <Sequence {...step(2)}><Scene n={3} step="speak" ar="تكلّم" caption="تصوّر تحدي اليوم، بوجهك أو بدونه."><SpeakStep /></Scene></Sequence>
      <Sequence from={CUTS[3]} durationInFrames={PAYOFF_FRAMES}><Payoff /></Sequence>
      <Wipe />
    </AbsoluteFill>
  );
};
