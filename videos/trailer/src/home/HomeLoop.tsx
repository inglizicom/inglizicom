// HomeLoop — the 15-second silent loop in the hero of inglizi.com: listen,
// repeat, speak, then "30 days" and the three books. The books' look (navy,
// saffron, red on paper, hard edges); the pictures are our illustrations, our
// covers and real screens of the challenge app (public/home).
//
//   npx remotion render src/index.ts HomeLoop ../../public/home/hero.mp4 \
//     --codec h264 --crf 27 --scale 0.75 --muted --overwrite
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadKufi } from "@remotion/google-fonts/NotoKufiArabic";

const kufi = loadKufi("normal", { weights: ["700", "800"], subsets: ["arabic", "latin"] }).fontFamily;
const brico = loadBricolage("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;

const T = {
  navy: "#0E1240", saff: "#F2B300", red: "#A3262A", paper: "#FBF6EC", white: "#FFFFFF",
  in: Easing.bezier(0.16, 1, 0.3, 1),
  out: Easing.bezier(0.7, 0, 0.84, 0),
  move: Easing.bezier(0.65, 0, 0.35, 1),
  pop: { damping: 14, stiffness: 140, mass: 0.7 },
};

export const HOME_FPS = 30;
/** Scene starts, in seconds: listen, repeat, speak, the payoff. */
const CUTS = [0, 3.6, 7.2, 10.8];
export const HOME_FRAMES = 15 * HOME_FPS;

const ramp = (f: number, from: number, len: number, easing = T.in) =>
  interpolate(f, [from, from + len], [0, 1], { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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

const Phone: React.FC<{ screen: string }> = ({ screen }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 8, fps, config: T.pop });
  const scroll = ramp(f, 40, 60, T.move) * -46;
  return (
    <div style={{
      position: "absolute", right: 62, top: 292, width: 436, height: 862, background: T.navy, borderRadius: 58, padding: 14,
      boxShadow: `22px 22px 0 ${T.red}`, opacity: Math.min(1, s * 1.4),
      transform: `translateY(${(1 - s) * 260 + Math.sin(f / 18) * 5}px) rotate(${(1 - s) * 7 - 2}deg)`,
    }}>
      <div style={{ width: "100%", height: "100%", overflow: "hidden", borderRadius: 44, background: T.paper }}>
        <Img src={staticFile(`home/${screen}.png`)} style={{ width: "100%", transform: `translateY(${scroll}px)` }} />
      </div>
    </div>
  );
};

const Word: React.FC<{ n: number; ar: string; en: string }> = ({ n, ar, en }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const box = spring({ frame: f - 3, fps, config: T.pop });
  return (
    <div style={{ position: "absolute", right: 62, top: 56, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
      <div style={{
        background: T.saff, color: T.navy, fontFamily: kufi, fontWeight: 800, fontSize: 112, lineHeight: 1.5, padding: "0 40px",
        boxShadow: `14px 14px 0 ${T.navy}`, direction: "rtl",
        opacity: Math.min(1, box * 1.5), transform: `translateX(${(1 - box) * 120}px) scale(${0.9 + box * 0.1})`,
      }}>{ar}</div>
      <div style={{
        marginTop: 26, display: "flex", gap: 14, alignItems: "center", background: T.navy, color: T.white, padding: "8px 22px",
        fontFamily: brico, fontWeight: 800, fontSize: 36, letterSpacing: 4,
        opacity: ramp(f, 10, 12), transform: `translateY(${(1 - ramp(f, 10, 14)) * 24}px)`,
      }}>
        <span style={{ color: T.saff }}>{n}</span>{en}
      </div>
    </div>
  );
};

/** Sound coming in (listen) or going out (repeat). */
const Wave: React.FC<{ top: number; color: string }> = ({ top, color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 56, top, display: "flex", alignItems: "center", gap: 9, height: 130, background: T.white, padding: "0 28px", boxShadow: `10px 10px 0 ${T.navy}`, opacity: ramp(f, 18, 10), transform: `scale(${0.85 + ramp(f, 18, 14) * 0.15})` }}>
      {Array.from({ length: 17 }, (_, i) => (
        <div key={i} style={{ width: 11, height: 18 + Math.abs(Math.sin(f / 4.5 + i * 0.9) * Math.cos(f / 11 + i)) * 82, background: color }} />
      ))}
    </div>
  );
};

/** The camera is on: a blinking dot and the thirty seconds counting down. */
const Rec: React.FC = () => {
  const f = useCurrentFrame();
  const left = Math.max(0, 30 - Math.floor(ramp(f, 20, 80, T.move) * 12));
  return (
    <div style={{ position: "absolute", left: 56, top: 840, display: "flex", alignItems: "center", gap: 20, background: T.navy, color: T.white, padding: "22px 34px", fontFamily: brico, fontWeight: 800, fontSize: 56, boxShadow: `10px 10px 0 ${T.saff}`, opacity: ramp(f, 16, 10), transform: `translateY(${(1 - ramp(f, 16, 16)) * 40}px)` }}>
      <div style={{ width: 34, height: 34, borderRadius: 34, background: "#E5484D", opacity: 0.45 + 0.55 * Math.abs(Math.sin(f / 7)) }} />
      REC 0:{String(left).padStart(2, "0")}
    </div>
  );
};

const Scene: React.FC<{ n: number; ar: string; en: string; art: string; screen: string; focus: string; children?: React.ReactNode }> = ({ n, ar, en, art, screen, focus, children }) => {
  const f = useCurrentFrame();
  const zoom = 1.04 + ramp(f, 0, 118, T.move) * 0.09;
  return (
    <AbsoluteFill>
      <Ground color={T.paper} line="rgba(14,18,64,0.05)" />
      <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 1080, overflow: "hidden", clipPath: `inset(0 ${(1 - ramp(f, 0, 16)) * 100}% 0 0)` }}>
        <Img src={staticFile(`home/${art}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, transform: `scale(${zoom}) translateX(${ramp(f, 0, 118, T.move) * -14}px)` }} />
      </div>
      <Phone screen={screen} />
      <Word n={n} ar={ar} en={en} />
      {children}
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
            position: "absolute", left: 540 - 172 + c.x * s, top: 450 + Math.abs(c.r) * 4, width: 344, boxShadow: "0 30px 60px rgba(0,0,0,0.55)",
            opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 420 + Math.sin((f + c.delay * 3) / 20) * 5}px) rotate(${c.r * s}deg)`,
          }} />
        );
      })}
      <div style={{ position: "absolute", bottom: 26, width: "100%", textAlign: "center", fontFamily: brico, fontWeight: 800, fontSize: 52, color: T.white, letterSpacing: 2, opacity: ramp(f, 48, 14), transform: `translateY(${(1 - ramp(f, 48, 18)) * 30}px)` }}>
        Inglizi<span style={{ color: T.saff }}>.com</span>
      </div>
    </AbsoluteFill>
  );
};

/** Two hard-edged bands that cross the frame and hide each cut, the loop's too. */
const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  const cuts = [...CUTS.map((s) => Math.round(s * HOME_FPS)), HOME_FRAMES];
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
  const { fps } = useVideoConfig();
  const at = (i: number) => ({ from: Math.round(CUTS[i] * fps), durationInFrames: Math.round(((CUTS[i + 1] ?? HOME_FRAMES / fps) - CUTS[i]) * fps) });
  return (
    <AbsoluteFill style={{ background: T.paper }}>
      <Sequence {...at(0)}>
        <Scene n={1} ar="اسمع" en="LISTEN" art="scan" screen="app-listen" focus="30% 50%"><Wave top={850} color={T.navy} /></Scene>
      </Sequence>
      <Sequence {...at(1)}>
        <Scene n={2} ar="ردّد" en="REPEAT" art="talk" screen="app-shadow" focus="28% 50%"><Wave top={850} color={T.red} /></Scene>
      </Sequence>
      <Sequence {...at(2)}>
        <Scene n={3} ar="تكلّم" en="SPEAK" art="happy" screen="app-video" focus="20% 50%"><Rec /></Scene>
      </Sequence>
      <Sequence {...at(3)}><Payoff /></Sequence>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 62%, rgba(14,18,64,0.16) 100%)" }} />
      <Wipe />
    </AbsoluteFill>
  );
};
