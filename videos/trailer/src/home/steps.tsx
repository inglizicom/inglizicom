// steps — the three things a day of the challenge asks for, shown happening:
// listen and answer, repeat line by line, record the video challenge. The
// words are Day 1's own (src/data/challenge). Used one by one on the home page
// (StepListen, StepRepeat, StepSpeak) and in sequence by the hero (HomeLoop).
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, Check, EyeOff, Mic, Play, Star, Volume2 } from "lucide-react";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadKufi } from "@remotion/google-fonts/NotoKufiArabic";

export const kufi = loadKufi("normal", { weights: ["600", "700", "800"], subsets: ["arabic", "latin"] }).fontFamily;
export const brico = loadBricolage("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;

export const T = {
  navy: "#0E1240", saff: "#F2B300", red: "#A3262A", paper: "#FBF6EC", white: "#FFFFFF",
  green: "#1E8E5A", greenS: "#E5F5EC", line: "#E6E1D7", grey: "#5B6474",
  in: Easing.bezier(0.16, 1, 0.3, 1),
  move: Easing.bezier(0.65, 0, 0.35, 1),
  pop: { damping: 14, stiffness: 140, mass: 0.7 },
};

export const STEP_FRAMES = 180;
export const CARD_SIZE = 700;

export const ramp = (f: number, from: number, len: number, easing = T.in) =>
  interpolate(f, [from, from + len], [0, 1], { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Rises in at `at`. */
const In: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: T.pop });
  return <div style={{ ...style, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 34}px)` }}>{children}</div>;
};

/** A finger on the screen: a dot that lands and a ring that spreads. */
const Tap: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  if (f < at - 10 || f > at + 22) return null;
  const land = ramp(f, at - 10, 10);
  const ring = ramp(f, at, 20);
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 9 }}>
      <div style={{ position: "absolute", left: -60, top: -60, width: 120, height: 120, borderRadius: 120, border: `6px solid ${T.saff}`, opacity: f >= at ? 1 - ring : 0, transform: `scale(${0.4 + ring})` }} />
      <div style={{ position: "absolute", left: -28, top: -28, width: 56, height: 56, borderRadius: 56, background: "rgba(14,18,64,0.45)", border: "4px solid #fff", opacity: land * (1 - ramp(f, at + 10, 10)), transform: `translate(${(1 - land) * 60}px, ${(1 - land) * 70}px) scale(${f >= at && f < at + 6 ? 0.82 : 1})` }} />
    </div>
  );
};

const Bars: React.FC<{ count: number; height: number; color: string; live: boolean; played?: number }> = ({ count, height, color, live, played = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, height }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{ width: 9, background: color, opacity: i / count <= played ? 1 : 0.25, height: height * (live ? 0.18 + 0.82 * Math.abs(Math.sin(f / 4.5 + i * 0.9) * Math.cos(f / 11 + i)) : 0.18 + 0.5 * Math.abs(Math.sin(i * 1.7))) }} />
      ))}
    </div>
  );
};

const Card: React.FC<{ n: number; label: string; ar: string; children: React.ReactNode }> = ({ n, label, ar, children }) => (
  <div style={{ position: "relative", width: CARD_SIZE, height: CARD_SIZE, background: T.paper, overflow: "hidden" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.navy, padding: "18px 26px", fontFamily: brico, fontWeight: 800, fontSize: 27 }}>
      <span style={{ color: T.saff, letterSpacing: 3 }}>ENGLISH SHORTCUT</span>
      <span style={{ background: T.red, color: T.white, padding: "3px 14px", fontSize: 23 }}>DAY 1 / 30</span>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", margin: "0 26px", padding: "16px 0 12px", borderBottom: `4px solid ${T.navy}`, fontWeight: 800, fontSize: 31, color: T.navy }}>
      <span style={{ fontFamily: brico }}>{n} · {label}</span>
      <span style={{ direction: "rtl", fontFamily: kufi, color: T.red }}>{ar}</span>
    </div>
    <div style={{ position: "absolute", left: 26, right: 26, top: 158, bottom: 20 }}>{children}</div>
  </div>
);

const Button: React.FC<{ bg: string; color: string; border?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ bg, color, border, children, style }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, height: 92, background: bg, color, border: border ?? "none", fontFamily: brico, fontWeight: 800, fontSize: 31, ...style }}>{children}</div>
);

/** Play the conversation, then answer from what was heard. */
export const ListenStep: React.FC = () => {
  const f = useCurrentFrame();
  const played = ramp(f, 24, 62, Easing.inOut(Easing.ease));
  const chosen = f >= 128;
  return (
    <Card n={2} label="Listen" ar="استمع دون قراءة">
      <In at={4}>
        <Button bg={T.navy} color={T.white}><Play size={34} fill={T.saff} color={T.saff} />{f >= 22 && f < 88 ? "Playing…" : "Play the conversation"}</Button>
      </In>
      <In at={10} style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <Bars count={36} height={88} color={T.navy} live={f >= 24 && f < 86} played={f < 24 ? 0 : played} />
      </In>
      <In at={90} style={{ marginTop: 26, background: T.white, padding: "22px 24px", border: `3px solid ${T.line}` }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 34, color: T.navy }}>What is the woman’s name?</div>
        <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
          {["Salma", "Hind", "Sara"].map((c) => {
            const right = chosen && c === "Hind";
            return (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 30px", fontFamily: brico, fontWeight: 800, fontSize: 32, border: `4px solid ${right ? T.green : T.line}`, background: right ? T.greenS : T.white, color: right ? T.green : T.navy, transform: `scale(${right ? 1 + 0.08 * Math.sin(Math.PI * ramp(f, 128, 14)) : 1})` }}>
                {c}{right && <Check size={30} strokeWidth={4} />}
              </div>
            );
          })}
        </div>
      </In>
      <In at={140} style={{ marginTop: 22, textAlign: "center", direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 34, color: T.green }}>سمعتها وفهمتها ✓</In>
      <Tap at={22} x={324} y={46} />
      <Tap at={126} x={235} y={354} />
    </Card>
  );
};

const LINES = [
  { who: "Samir", text: "Hi! Good morning." },
  { who: "Hind", text: "Good morning! How are you?" },
  { who: "Samir", text: "I’m fine, thanks. And you?" },
];

/** Each line is heard, then said back. */
export const RepeatStep: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(2, Math.floor(Math.max(0, f - 14) / 52));
  const t = (f - 14) - i * 52;
  const mine = t >= 24 && f < 170;
  return (
    <Card n={3} label="Shadow" ar="ردّد المحادثة">
      {LINES.map((l, k) => {
        const on = k === i && f >= 14;
        const done = k < i || (k === 2 && f >= 164);
        return (
          <In key={l.text} at={4 + k * 5} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 22px", background: on ? (mine ? T.saff : T.navy) : T.white, color: on && !mine ? T.white : T.navy, borderRight: `10px solid ${done ? T.green : on ? T.red : T.line}` }}>
              {on && mine ? <Mic size={38} /> : <Volume2 size={38} />}
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 22, opacity: 0.7 }}>{l.who}</div>
                <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 33 }}>{l.text}</div>
              </div>
              {done && <Check size={38} color={T.green} strokeWidth={4} />}
            </div>
          </In>
        );
      })}
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Bars count={30} height={74} color={mine ? T.red : T.navy} live={f >= 14 && f < 170} />
        <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 34, color: mine ? T.red : T.navy }}>{mine ? "دورك: ردّدها" : "استمع"}</div>
      </div>
    </Card>
  );
};

/** The day's challenge is recorded and sent: here the faceless way. */
export const SpeakStep: React.FC = () => {
  const f = useCurrentFrame();
  const recording = f >= 46 && f < 122;
  const sent = f >= 138;
  const seconds = Math.round(ramp(f, 46, 76, Easing.linear) * 30);
  return (
    <Card n={5} label="Video challenge" ar="تحدي اليوم">
      <In at={4} style={{ background: T.navy, color: T.white, padding: "18px 22px", borderBottom: `9px solid ${T.saff}` }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 30, lineHeight: 1.25 }}>Say hello, say your name, spell it, and say “Nice to meet you”.</div>
      </In>
      {!recording && !sent && (
        <>
          <In at={14} style={{ display: "flex", gap: 14, marginTop: 24 }}>
            <Button bg={T.navy} color={T.white} style={{ flex: 1 }}><Camera size={32} />With my face</Button>
            <Button bg={T.white} color={T.navy} border={`4px solid ${T.navy}`} style={{ flex: 1 }}><EyeOff size={32} />Faceless</Button>
          </In>
          {f >= 122 && <Button bg={T.saff} color={T.navy} style={{ marginTop: 24 }}>Send my video</Button>}
        </>
      )}
      {recording && (
        <div style={{ marginTop: 22, height: 322, background: T.navy, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, color: T.white }}>
          <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 36 }}>“Hello! My name is Sara…”</div>
          <Bars count={32} height={110} color={T.saff} live />
          <div style={{ position: "absolute", top: 16, left: 18, display: "flex", alignItems: "center", gap: 10, fontFamily: brico, fontWeight: 800, fontSize: 30 }}>
            <div style={{ width: 20, height: 20, borderRadius: 20, background: "#E5484D", opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 7)) }} />
            REC 0:{String(seconds).padStart(2, "0")}
          </div>
        </div>
      )}
      {sent && (
        <In at={138} style={{ marginTop: 30, background: T.greenS, border: `5px solid ${T.green}`, padding: "30px 20px", textAlign: "center" }}>
          <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 44, color: T.green }}>وصل الفيديو. أحسنت.</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 14 }}>
            {[0, 1, 2, 3, 4].map((k) => <Star key={k} size={48} color={T.saff} fill={T.saff} style={{ transform: `scale(${ramp(f, 146 + k * 4, 10)})` }} />)}
          </div>
        </In>
      )}
      <Tap at={42} x={485} y={196} />
      <Tap at={134} x={324} y={292} />
    </Card>
  );
};

/** One step on its own, for the home page's three loops. */
export const StepAlone: React.FC<{ step: "listen" | "repeat" | "speak" }> = ({ step }) => (
  <div style={{ width: CARD_SIZE, height: CARD_SIZE }}>
    {step === "listen" ? <ListenStep /> : step === "repeat" ? <RepeatStep /> : <SpeakStep />}
  </div>
);
