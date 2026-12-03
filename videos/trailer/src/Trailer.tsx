// Trailer.tsx — composes the seven scenes over the paper, under a moving
// camera, with ink wipes on the cuts and the full sound bed: Darija voice,
// synthesized music (ducked under the voice) and an SFX cue for every hit,
// placed 2 frames before its visual so it feels synced.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CUE, CUTS, SCENES, SHAKES } from "./timing";
import { theme } from "./theme";
import { Doodles, Grade, Grain, PaperBg, Vignette } from "./components/layers";
import { InkWipe } from "./components/brand";
import { Camera, SceneSwitch } from "./components/camera";
import { SoundBed, type Sfx } from "./components/sound";
import { S1Hook } from "./scenes/S1Hook";
import { S2Brand } from "./scenes/S2Brand";
import { S3Test } from "./scenes/S3Test";
import { S4Lessons } from "./scenes/S4Lessons";
import { S5Voice } from "./scenes/S5Voice";
import { NODE_AT, S6Path } from "./scenes/S6Path";
import { S7Cta } from "./scenes/S7Cta";

const SCENE_LIST: [readonly [number, number], React.FC][] = [
  [SCENES.hook, S1Hook], [SCENES.brand, S2Brand], [SCENES.test, S3Test], [SCENES.lessons, S4Lessons],
  [SCENES.voice, S5Voice], [SCENES.path, S6Path], [SCENES.cta, S7Cta],
];

/** [second, file, volume] */
const SFX: Sfx[] = [
  ...[0, 0.5, 1.0, 1.5, 2.0, 2.5].map((t): Sfx => [t + 0.02, "tick", 0.45]),
  [CUE.bubble1, "pop", 0.55], [CUE.bubble2, "pop-high", 0.5], [CUE.bubble3, "pop", 0.55],
  [CUE.fear + 0.05, "scribble", 0.5], [CUE.fear, "ding-low", 0.25],
  [CUE.cut1 - 0.2, "whoosh", 0.55],
  [CUE.logo, "stamp", 0.9], [CUE.logo, "impact", 0.7],
  [CUE.easy, "swipe", 0.5], [CUE.arabic, "swipe", 0.5], [CUE.arabic + 0.35, "pop-high", 0.45],
  [CUE.cut2 - 0.2, "whoosh-low", 0.55],
  [CUE.test, "pop", 0.45], [CUE.test + 0.1, "swipe", 0.4], [CUE.answer, "click", 0.7], [CUE.answer + 0.08, "ding", 0.45],
  [CUE.free, "stamp", 0.85], [CUE.path + 1.0, "pop-high", 0.4],
  [CUE.cut3 - 0.2, "whoosh", 0.55],
  [CUE.lessons, "swipe", 0.5], [CUE.minutes, "pop", 0.6], [CUE.minutes + 0.1, "tick", 0.4],
  [CUE.exercises, "pop", 0.5], [CUE.exercises + 0.22, "pop", 0.5], [CUE.exercises + 0.44, "pop-high", 0.5],
  [CUE.exercises + 0.6, "ding", 0.3],
  [CUE.cut4 - 0.2, "whoosh-low", 0.55],
  [CUE.voiceNote, "send", 0.6], [CUE.reply, "message", 0.6], [CUE.reply + 0.3, "sparkle", 0.35],
  [CUE.followUp, "pop", 0.55], [CUE.followUp + 0.05, "ding-low", 0.35],
  [CUE.cut5 - 1.25, "riser", 0.45], [CUE.cut5 - 0.2, "whoosh", 0.5],
  [CUE.zero + 0.15, "pop", 0.45], [CUE.b2, "impact", 0.55], [CUE.b2, "sparkle", 0.5],
  [CUE.cut6 - 0.2, "whoosh-low", 0.5],
  [CUE.brand, "whoosh", 0.45], [CUE.brand + 0.42, "pop", 0.55], [CUE.academy, "swipe", 0.5], [CUE.academy + 0.45, "pop-high", 0.5],
  [CUE.cta, "stamp", 0.7], [CUE.cta, "impact", 0.6], [CUE.tap, "click", 0.8], [CUE.tap + 0.1, "ding", 0.5],
];

/** Pops along the level path, rising in pitch, timed in S6 by the runner. */
const PATH_POPS = NODE_AT.map((k, i): Sfx => {
  const a = CUE.zero + 0.1, b = CUE.b2;
  // invert the eased run (same curve as S6) to find when the runner reaches each node
  let t = b;
  for (let f = 0; f <= 60; f++) {
    const u = f / 60;
    if (theme.ease.inOut(u) >= k - 1e-3) { t = a + u * (b - a); break; }
  }
  return [t, i % 2 ? "pop-high" : "pop", 0.45];
});

export const Trailer: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper, overflow: "hidden" }}>
    <PaperBg />
    <Doodles />
    <Camera windows={SCENE_LIST.map(([w]) => w)} shakes={SHAKES}>
      <SceneSwitch scenes={SCENE_LIST} />
    </Camera>
    {CUTS.map((c, i) => <InkWipe key={c} at={c} dir={i % 2 ? -1 : 1} />)}
    <Grade />
    <Grain />
    <Vignette />
    <SoundBed voice="voice.wav" sfx={[...SFX, ...PATH_POPS]} musicPeak={[27.4, 0.24]} />
  </AbsoluteFill>
);
