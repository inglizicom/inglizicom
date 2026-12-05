// The 30-day challenge video (16:9, for the player inside /challenge): four
// rounds the viewer answers out loud against a countdown. Sharp corners, big
// type, one idea per screen. Two looks to choose from: "navy" and "paper".
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadKufi } from "@remotion/google-fonts/NotoKufiArabic";
import { Check, Ear, Mic, Star, Volume2 } from "lucide-react";
import { Beat, DAY, POINTS, ROLE, beats } from "./timeline";

const en = loadBricolage("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily;
const ar = loadKufi("normal", { weights: ["500", "700", "800"], subsets: ["arabic"] }).fontFamily;

export type Look = "navy" | "paper";
const LOOKS = {
  navy: { bg: "#0E1240", panel: "#1A205C", line: "#323A80", ink: "#FFFFFF", dim: "#AEB3DA", accent: "#F2B300", onAccent: "#0E1240", red: "#E0505A", green: "#2FBF71" },
  paper: { bg: "#F5EFE3", panel: "#FFFFFF", line: "#DDD3BE", ink: "#0E1240", dim: "#5B6474", accent: "#F2B300", onAccent: "#0E1240", red: "#A3262A", green: "#1E8E5A" },
};
type C = (typeof LOOKS)["navy"];
const LookCtx = React.createContext<C>(LOOKS.navy);
const useC = () => React.useContext(LookCtx);

/** 0 → 1 with a firm spring, starting at `at`. */
const useIn = (at = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping: 16, stiffness: 140, mass: 0.7 } });
};

const Rise: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at = 0, children, style }) => {
  const p = useIn(at);
  return <div style={{ opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 40}px)`, ...style }}>{children}</div>;
};

const Ar: React.FC<{ children: React.ReactNode; size?: number; color?: string; weight?: number }> = ({ children, size = 40, color, weight = 700 }) => {
  const c = useC();
  return <div dir="rtl" style={{ fontFamily: ar, fontSize: size, fontWeight: weight, color: color ?? c.dim, lineHeight: 1.7 }}>{children}</div>;
};

const Centre: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 34 }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap, padding: "130px 140px 90px", textAlign: "center" }}>{children}</AbsoluteFill>
);

/* ── Chrome: day tag, round name, where we are in the video ─────────── */

const Frame: React.FC<{ round: number; name: string; at: number; total: number }> = ({ round, name, at, total }) => {
  const c = useC();
  return (
    <>
      <div style={{ position: "absolute", top: 44, left: 64, right: 64, display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ background: c.accent, color: c.onAccent, fontWeight: 800, fontSize: 30, padding: "8px 22px" }}>DAY {DAY.day}</div>
        <div style={{ fontWeight: 700, fontSize: 30 }}>{name}</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
          {[1, 2, 3, 4].map(n => <div key={n} style={{ width: 74, height: 10, background: n <= round ? c.accent : c.line }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 10, width: `${(at / total) * 100}%`, background: c.accent }} />
    </>
  );
};

/** A countdown ring: the seconds left to answer. */
const Timer: React.FC<{ from: number; to: number; size?: number }> = ({ from, to, size = 150 }) => {
  const c = useC();
  const f = useCurrentFrame();
  if (f < from || f >= to) return <div style={{ height: size }} />;
  const left = (to - f) / (to - from);
  const r = size / 2 - 10;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.line} strokeWidth={14} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={left < 0.35 ? c.red : c.accent} strokeWidth={14} strokeDasharray={2 * Math.PI * r} strokeDashoffset={2 * Math.PI * r * (1 - left)} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: size * 0.4, fontWeight: 800 }}>{Math.ceil((to - f) / 30)}</div>
    </div>
  );
};

/** Moving bars while a voice is speaking. */
const Wave: React.FC<{ bars?: number; height?: number; color?: string }> = ({ bars = 36, height = 130, color }) => {
  const c = useC();
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, height }}>
      {Array.from({ length: bars }, (_, i) => (
        <div key={i} style={{ width: 12, background: color ?? c.accent, height: 14 + (height - 14) * Math.abs(Math.sin(f / 4.2 + i * 0.83) * Math.sin(f / 9 + i * 0.31)) }} />
      ))}
    </div>
  );
};

const Plate: React.FC<{ who: string; active: boolean; you?: boolean }> = ({ who, active, you }) => {
  const c = useC();
  return (
    <div style={{ width: 360, padding: "26px 0", background: active ? c.accent : c.panel, color: active ? c.onAccent : c.dim, border: `3px solid ${active ? c.accent : c.line}`, fontSize: 52, fontWeight: 800, transform: `scale(${active ? 1.06 : 1})` }}>
      {who}{you ? " = YOU" : ""}
    </div>
  );
};

/** The line with each word lighting as it is said (timed by letters). */
const Karaoke: React.FC<{ text: string; seconds: number; size?: number }> = ({ text, seconds, size = 92 }) => {
  const c = useC();
  const f = useCurrentFrame();
  const words = text.split(" ");
  const total = text.length;
  let seen = 0;
  return (
    <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.25, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 24 }}>
      {words.map((w, i) => {
        const start = (seen / total) * seconds * 0.92 * 30;
        seen += w.length + 1;
        const on = f >= start;
        return <span key={i} style={{ color: on ? c.ink : c.dim, opacity: on ? 1 : 0.45, borderBottom: `8px solid ${on && f < (seen / total) * seconds * 0.92 * 30 ? c.accent : "transparent"}` }}>{w}</span>;
      })}
    </div>
  );
};

/** "H__ a__ y__?" — the first letter of every word. */
const hint = (text: string) => text.replace(/[A-Za-z’']+/g, w => w[0] + " " + "_ ".repeat(Math.min(w.length - 1, 5)).trim());

/* ── The beats ──────────────────────────────────────────────────────── */

const Hook: React.FC = () => {
  const c = useC();
  return (
    <Centre gap={26}>
      <Rise><div style={{ fontSize: 40, fontWeight: 700, color: c.accent, letterSpacing: 6 }}>ENGLISH SHORTCUT · DAY {DAY.day}</div></Rise>
      <Rise at={8}><div style={{ fontSize: 118, fontWeight: 800, lineHeight: 1.08 }}>Can you speak<br />without the text?</div></Rise>
      <Rise at={30}><Ar size={54} color={c.ink}>4 تحديات. أجب بصوتك قبل أن ينتهي العدّ.</Ar></Rise>
      <Rise at={55} style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {Array.from({ length: POINTS() }, (_, i) => <Star key={i} size={56} color={c.accent} strokeWidth={2.4} />)}
      </Rise>
      <Rise at={70}><Ar size={34}>نقطة لكل جواب صحيح. كم ستجمع؟</Ar></Rise>
    </Centre>
  );
};

const RoundCard: React.FC<{ b: Extract<Beat, { kind: "card" }> }> = ({ b }) => {
  const c = useC();
  return (
    <Centre gap={20}>
      <Rise><div style={{ width: 150, height: 150, background: c.accent, color: c.onAccent, display: "grid", placeItems: "center", fontSize: 96, fontWeight: 800 }}>{b.no}</div></Rise>
      <Rise at={5}><div style={{ fontSize: 124, fontWeight: 800 }}>{b.en}</div></Rise>
      <Rise at={10}><Ar size={56} color={c.accent === "#F2B300" && c.bg === "#F5EFE3" ? c.red : c.accent}>{b.ar}</Ar></Rise>
      <Rise at={18}><Ar size={40}>{b.how}</Ar></Rise>
    </Centre>
  );
};

const Preview: React.FC = () => {
  const c = useC();
  return (
    <Centre gap={26}>
      <Ar size={46} color={c.ink}>اقرأ الأسئلة الثلاثة. ستسمع المحادثة مرة واحدة.</Ar>
      {DAY.questions.map((q, i) => (
        <Rise key={q.q} at={8 + i * 12} style={{ width: 1400 }}>
          <div style={{ background: c.panel, border: `3px solid ${c.line}`, padding: "28px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 50, fontWeight: 700 }}>
            <span>{i + 1}. {q.q}</span><Ar size={34}>{q.ar}</Ar>
          </div>
        </Rise>
      ))}
    </Centre>
  );
};

const Ears: React.FC<{ who: string }> = ({ who }) => {
  const c = useC();
  return (
    <Centre gap={60}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}><Ear size={62} color={c.accent} /><span style={{ fontSize: 56, fontWeight: 800 }}>Listen. No text.</span></div>
      <div style={{ display: "flex", gap: 60 }}>{[DAY.lines[0].who, ROLE].map(n => <Plate key={n} who={n} active={n === who} />)}</div>
      <Wave />
    </Centre>
  );
};

const Quiz: React.FC<{ b: Extract<Beat, { kind: "quiz" }> }> = ({ b }) => {
  const c = useC();
  const f = useCurrentFrame();
  const q = DAY.questions[b.q];
  const shown = f >= b.reveal;
  return (
    <Centre gap={40}>
      <Rise><div style={{ fontSize: 78, fontWeight: 800 }}>{q.q}</div><Ar>{q.ar}</Ar></Rise>
      <div style={{ display: "flex", gap: 30 }}>
        {q.choices.map((choice, i) => {
          const right = shown && i === q.answer;
          return (
            <Rise key={choice} at={6 + i * 4}>
              <div style={{ width: 500, minHeight: 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, background: right ? c.green : c.panel, color: right ? "#fff" : c.ink, border: `4px solid ${right ? c.green : c.line}`, opacity: shown && !right ? 0.35 : 1, transform: `scale(${right ? 1.07 : 1})` }}>
                <span style={{ fontSize: 34, fontWeight: 800, color: right ? "#fff" : c.accent }}>{"ABC"[i]}</span>
                <span style={{ fontSize: 46, fontWeight: 700, padding: "0 20px" }}>{choice}</span>
                {right && <Check size={44} strokeWidth={3.5} />}
              </div>
            </Rise>
          );
        })}
      </div>
      {shown ? <div style={{ height: 150, display: "flex", alignItems: "center", gap: 18, fontSize: 56, fontWeight: 800 }}><Star size={70} color={c.accent} fill={c.accent} /> +1</div> : <Timer from={0} to={b.reveal} />}
    </Centre>
  );
};

const Echo: React.FC<{ line: number }> = ({ line }) => {
  const c = useC();
  const l = DAY.lines[line];
  return (
    <Centre gap={50}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, color: c.dim, fontSize: 42, fontWeight: 700 }}><Volume2 size={48} />{l.who}</div>
      <Karaoke text={l.text} seconds={l.audio.seconds} />
      <Wave bars={22} height={80} />
    </Centre>
  );
};

const YourTurn: React.FC<{ line: number; frames: number }> = ({ line, frames }) => {
  const c = useC();
  const f = useCurrentFrame();
  const p = useIn();
  return (
    <Centre gap={50}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, background: c.red, color: "#fff", padding: "18px 44px", fontSize: 54, fontWeight: 800, transform: `scale(${p})` }}><Mic size={58} /> YOUR TURN</div>
      <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.25 }}>{DAY.lines[line].text}</div>
      <div style={{ width: 1000, height: 22, background: c.line }}><div style={{ height: 22, background: c.red, width: `${interpolate(f, [0, frames], [100, 0], { extrapolateRight: "clamp" })}%` }} /></div>
      <Ar size={36}>قلها الآن بصوت عال</Ar>
    </Centre>
  );
};

const Gap: React.FC<{ b: Extract<Beat, { kind: "gap" }> }> = ({ b }) => {
  const c = useC();
  const f = useCurrentFrame();
  const l = DAY.lines[b.line];
  const shown = f >= b.reveal;
  const [before, ...rest] = l.text.split(new RegExp(`\\b${b.word}\\b`));
  return (
    <Centre gap={56}>
      <Ar size={42} color={c.ink}>ما الكلمة المخفية؟</Ar>
      <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.45 }}>
        {before}
        <span style={{ display: "inline-block", minWidth: 340, margin: "0 6px", padding: "0 22px", background: shown ? c.green : c.accent, color: shown ? "#fff" : c.onAccent }}>{shown ? b.word : "?"}</span>
        {rest.join(b.word)}
      </div>
      {shown ? <div style={{ height: 150, display: "flex", alignItems: "center", gap: 18, fontSize: 56, fontWeight: 800 }}><Star size={70} color={c.accent} fill={c.accent} /> +1</div> : <Timer from={0} to={b.reveal} />}
    </Centre>
  );
};

const RoleHear: React.FC<{ line: number }> = ({ line }) => {
  const l = DAY.lines[line];
  return (
    <Centre gap={60}>
      <div style={{ display: "flex", gap: 60 }}><Plate who={l.who} active /><Plate who={ROLE} active={false} you /></div>
      <Karaoke text={l.text} seconds={l.audio.seconds} size={84} />
      <Wave bars={22} height={80} />
    </Centre>
  );
};

const RoleSay: React.FC<{ b: Extract<Beat, { kind: "roleSay" }> }> = ({ b }) => {
  const c = useC();
  const f = useCurrentFrame();
  const l = DAY.lines[b.line];
  const shown = f >= b.reveal;
  return (
    <Centre gap={50}>
      <div style={{ display: "flex", gap: 60 }}><Plate who={DAY.lines[0].who} active={false} /><Plate who={ROLE} active you /></div>
      <div style={{ fontSize: shown ? 84 : 70, fontWeight: 800, lineHeight: 1.4, color: shown ? c.ink : c.dim }}>{shown ? l.text : hint(l.text)}</div>
      {shown
        ? <><Wave bars={22} height={80} color={c.green} /><Sequence from={b.reveal} layout="none"><Audio src={staticFile(l.audio.src)} /></Sequence></>
        : <><Timer from={0} to={b.reveal} size={130} /><Ar size={36}>تكلّم الآن، قبل أن تسمع الجواب</Ar></>}
    </Centre>
  );
};

const Finale: React.FC = () => {
  const c = useC();
  const total = POINTS();
  return (
    <Centre gap={30}>
      <Rise><div style={{ fontSize: 96, fontWeight: 800 }}>How many stars?</div></Rise>
      <Rise at={10} style={{ display: "flex", gap: 14 }}>{Array.from({ length: total }, (_, i) => <Star key={i} size={70} color={c.accent} />)}</Rise>
      <Rise at={25} style={{ display: "flex", gap: 24 }}>
        {[[`${total - 1}–${total}`, "ممتاز. انتقل لليوم التالي"], [`${total - 3}–${total - 2}`, "جيد. أعد التحدي 4"], [`0–${total - 4}`, "أعد الفيديو غدا صباحا"]].map(([score, text]) => (
          <div key={score} style={{ width: 460, background: c.panel, border: `3px solid ${c.line}`, padding: "22px 10px" }}>
            <div style={{ fontSize: 56, fontWeight: 800, color: c.accent === "#F2B300" && c.bg === "#F5EFE3" ? c.red : c.accent }}>{score}</div>
            <Ar size={30} color={c.ink}>{text}</Ar>
          </div>
        ))}
      </Rise>
      <Rise at={50}><Ar size={46} color={c.ink}>آخر تحدٍّ: سجّل نفسك وأنت تقدّم نفسك في 30 ثانية.</Ar></Rise>
      <Rise at={65}><div style={{ background: c.accent, color: c.onAccent, fontSize: 46, fontWeight: 800, padding: "14px 40px" }}>inglizi.com/challenge</div></Rise>
    </Centre>
  );
};

const View: React.FC<{ b: Beat }> = ({ b }) => {
  switch (b.kind) {
    case "hook": return <Hook />;
    case "card": return <RoundCard b={b} />;
    case "preview": return <Preview />;
    case "ears": return <Ears who={b.who} />;
    case "quiz": return <Quiz b={b} />;
    case "echo": return <Echo line={b.line} />;
    case "yourTurn": return <YourTurn line={b.line} frames={b.frames} />;
    case "gap": return <Gap b={b} />;
    case "roleHear": return <RoleHear line={b.line} />;
    case "roleSay": return <RoleSay b={b} />;
    case "finale": return <Finale />;
  }
};

const NAMES = ["", "Ears only", "Echo", "Catch the word", `You are ${ROLE}`];

export const Challenge: React.FC<{ look: Look }> = ({ look }) => {
  const c = LOOKS[look];
  const { durationInFrames } = useVideoConfig();
  const f = useCurrentFrame();
  let from = 0, round = 0;
  const placed = beats().map(b => {
    if (b.kind === "card") round = b.no;
    const item = { b, from, round };
    from += b.frames;
    return item;
  });
  const now = [...placed].reverse().find(p => f >= p.from) ?? placed[0];

  return (
    <LookCtx.Provider value={c}>
      <AbsoluteFill style={{ background: c.bg, color: c.ink, fontFamily: en }}>
        {placed.map(({ b, from }, i) => (
          <Sequence key={i} from={from} durationInFrames={b.frames}>
            <View b={b} />
            {b.audio && <Audio src={staticFile(b.audio)} />}
            {b.sfx?.map((s, k) => (
              <Sequence key={k} from={s.at} layout="none"><Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.name === "tick" ? 0.35 : 0.5} /></Sequence>
            ))}
          </Sequence>
        ))}
        {now.b.kind !== "hook" && now.b.kind !== "finale" && <Frame round={now.round} name={NAMES[now.round]} at={f} total={durationInFrames} />}
      </AbsoluteFill>
    </LookCtx.Provider>
  );
};
