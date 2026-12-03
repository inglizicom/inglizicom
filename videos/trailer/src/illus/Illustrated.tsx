// Illustrated.tsx — "Books · illustrated": the founder's own voice (cleaned,
// click-free) over flat-vector illustrations of one young Moroccan learner,
// with the real covers as 3D books. Sections open through a Moroccan arch;
// each scene stays on screen under the next one's reveal, so there is never
// an empty frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain } from "../components/layers";
import { SoundBed, type Sfx } from "../components/sound";
import { LogoBug, Reveal } from "./parts";
import {
  SAirport, SAudio, SBakery, SBooks, SCafe, SCta, SDoctor, SLaKaart, SLevels, SPack, SPhone, SSouk, STalk,
} from "./scenes";
import { I, ISCENES } from "./timing";

const LIST: [keyof typeof ISCENES, React.FC][] = [
  ["phone", SPhone], ["cafe", SCafe], ["books", SBooks], ["levels", SLevels], ["lakaart", SLaKaart],
  ["souk", SSouk], ["doctor", SDoctor], ["bakery", SBakery], ["airport", SAirport], ["talk", STalk],
  ["pack", SPack], ["audio", SAudio], ["cta", SCta],
];
const OVERLAP = 0.65; // a scene stays mounted this long into the next one's reveal

const Scenes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {LIST.map(([key, Scene]) => {
        const [a, b, kind] = ISCENES[key];
        if (frame < Math.round(a * fps) || frame >= Math.round((b + OVERLAP) * fps)) return null;
        return <Reveal key={key} at={a} kind={kind}><Scene /></Reveal>;
      })}
    </>
  );
};

/** Few, soft cues. */
const SFX: Sfx[] = [
  ...(["books", "levels", "lakaart", "souk", "airport", "pack", "audio", "cta"] as const)
    .map((k): Sfx => [ISCENES[k][0] - 0.05, "whoosh-low", 0.2]),
  [I.brand, "ding-low", 0.16], [I.lk19, "pop", 0.22],
  [I.pathLk, "pop", 0.18], [I.pathPr, "pop", 0.18], [I.pathVz, "pop-high", 0.18],
  [I.student, "swipe", 0.2], [I.workbook, "swipe", 0.2], [I.vocab, "swipe", 0.2],
  [I.scan, "tick", 0.28], [I.whatsapp, "pop", 0.25], [I.tap, "click", 0.45], [I.tap + 0.1, "message", 0.32],
];

export const Illustrated: React.FC = () => (
  <AbsoluteFill style={{ background: "#F6EBD7", overflow: "hidden" }}>
    <Scenes />
    <LogoBug />
    <Grain />
    <SoundBed voice="voice-real-v2.wav" music="music-real.wav" musicLevel={0.1} sfx={SFX} />
  </AbsoluteFill>
);
