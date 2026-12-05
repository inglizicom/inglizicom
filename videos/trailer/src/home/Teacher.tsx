// The teacher himself, doing the day: he listens, answers back, records and
// celebrates. The drawings are character/poses (public/home/pose here); he moves
// by breathing and swaying, his mouth opens while he speaks, and rings or bars
// show what he hears and says.
import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CARD_SIZE, ListenStep, RepeatStep, SpeakStep, T } from "./steps";

export type Step = "listen" | "repeat" | "speak";
type Pose = "listen" | "talk" | "record" | "cheer";
interface State { pose: Pose; since: number; talking?: boolean; hearing?: boolean }

/** What he is doing at each frame of a step; the times follow the card's. */
export const poseAt = (step: Step, f: number): State => {
  if (step === "listen") return f < 130 ? { pose: "listen", since: 0, hearing: f >= 24 && f < 88 } : { pose: "cheer", since: 130 };
  if (step === "repeat") {
    if (f >= 170) return { pose: "cheer", since: 170 };
    const i = Math.min(2, Math.floor(Math.max(0, f - 14) / 52));
    const start = 14 + i * 52;
    return f >= start + 24 ? { pose: "talk", since: start + 24, talking: true } : { pose: "listen", since: i === 0 ? 0 : start, hearing: f >= 14 };
  }
  if (f >= 138) return { pose: "cheer", since: 138 };
  return { pose: "record", since: 0, talking: f >= 46 && f < 122 };
};

const POSES: Pose[] = ["listen", "talk", "record", "cheer"];
/** Uneven on purpose, so the mouth does not tick like a clock. */
const MOUTH = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0];

export const Teacher: React.FC<State & { size: number; style?: React.CSSProperties }> = ({ pose, since, talking, hearing, size, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = since === 0 ? 1 : spring({ frame: f - since, fps, config: { damping: 11, stiffness: 190, mass: 0.6 } });
  const open = !!talking && MOUTH[Math.floor(f / 3) % MOUTH.length] === 1;
  const breath = Math.sin(f / 11);
  const nod = talking ? Math.sin(f / 5) * 1.1 : 0;
  const wanted = `${pose}${open ? "-open" : ""}`;
  return (
    <div style={{ position: "absolute", width: size, height: size, ...style }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 100%", transform: `translateY(${breath * 3}px) rotate(${Math.sin(f / 27) * 1.4 + nod}deg) scale(${0.94 + pop * 0.06}, ${(0.9 + pop * 0.1) * (1 + breath * 0.006)})` }}>
        {/* all frames stay mounted so a change never flickers */}
        {[...POSES, "talk-open", "record-open"].map((name) => (
          <Img key={name} src={staticFile(`home/pose/${name}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: name === wanted ? 1 : 0 }} />
        ))}
      </div>
      {(hearing || talking) && [0, 1, 2].map((k) => {
        const t = ((f + k * 9) % 27) / 27;
        const x = hearing ? 0.2 : 0.53, y = hearing ? 0.2 : 0.27;
        const r = size * (0.06 + t * 0.13);
        return (
          <div key={k} style={{ position: "absolute", left: size * x - r, top: size * y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${size * 0.011}px solid transparent`, opacity: 1 - t, ...(hearing ? { borderLeftColor: T.red } : { borderRightColor: T.red, borderLeftColor: "transparent" }) }} />
        );
      })}
    </div>
  );
};

const CARDS = { listen: ListenStep, repeat: RepeatStep, speak: SpeakStep };

/** One step: the teacher on the left doing it, the app's screen on the right. */
export const StepScene: React.FC<{ step: Step }> = ({ step }) => {
  const f = useCurrentFrame();
  const Card = CARDS[step];
  const scale = 0.64;
  return (
    <AbsoluteFill style={{ background: "#F3E7CF" }}>
      <Teacher {...poseAt(step, f)} size={390} style={{ left: -32, bottom: 0 }} />
      <div style={{ position: "absolute", top: (CARD_SIZE - CARD_SIZE * scale) / 2, right: 22, width: CARD_SIZE, height: CARD_SIZE, transform: `scale(${scale})`, transformOrigin: "100% 0", boxShadow: `16px 16px 0 ${T.red}` }}>
        <Card />
      </div>
    </AbsoluteFill>
  );
};
