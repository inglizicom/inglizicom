// BooksMotion.tsx — "Books · motion": the founder's cleaned voice over the
// Light motion-graphics system (symbols, cards, lines; no illustrations, no
// footage). One continuous canvas; each scene leaves before the next arrives.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSwitch } from "../components/camera";
import { SoundBed, type Sfx } from "../components/sound";
import { I } from "../illus/timing";
import { Canvas, Logo } from "./parts";
import { SCENE_ORDER, W } from "./scenes";

/** Light, soft cues: a tick per card, a whoosh per scene. */
const SFX: Sfx[] = [
  ...Object.values(W).slice(1).map(([a]): Sfx => [a - 0.05, "whoosh-low", 0.16]),
  ...[I.lkZero, I.lk19, I.souk, I.doctor, I.bakery, I.speak, 38.0, 39.9, I.student, I.workbook, I.vocab, I.arabic + 0.25, I.sound + 0.15, I.scan + 0.05]
    .map((t): Sfx => [t, "pop", 0.18]),
  [I.pathLk, "tick", 0.25], [I.pathPr, "tick", 0.25], [I.pathVz, "tick", 0.25],
  [I.brand, "ding-low", 0.15], [I.whatsapp, "pop-high", 0.22], [I.tap, "click", 0.45], [I.tap + 0.1, "message", 0.3],
];

export const BooksMotion: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Canvas />
    <SceneSwitch scenes={SCENE_ORDER} />
    <Logo />
    <SoundBed voice="voice-real-v2.wav" music="music-real.wav" musicLevel={0.1} sfx={SFX} />
  </AbsoluteFill>
);
