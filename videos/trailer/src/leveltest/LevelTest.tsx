// LevelTest.tsx — the second video: "learning at random is the worst
// mistake → take the free level test on inglizi.com". Founder's voice note,
// Light motion system (symbols, cards, lines), same canvas and logo as
// BooksMotion so the two read as one series.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSwitch } from "../components/camera";
import { SoundBed, type Sfx } from "../components/sound";
import { Canvas, Logo } from "../motion/parts";
import { LT_SCENES } from "./scenes";
import { T, TS } from "./timing";

const SFX: Sfx[] = [
  ...Object.values(TS).slice(1).map(([a]): Sfx => [a - 0.05, "whoosh-low", 0.16]),
  [T.level, "pop", 0.2], [T.should, "pop", 0.2], [T.shouldNot, "pop", 0.2],
  [T.easy, "pop", 0.18], [T.veryEasy, "pop-high", 0.18], [T.button, "pop-high", 0.22],
  [T.press, "click", 0.45], [T.press + 0.9, "ding", 0.22], [T.minutes, "tick", 0.25],
  [T.levelShown, "ding", 0.25], [T.course + 0.1, "pop", 0.22],
  [T.word, "tick", 0.2], [T.dm + 0.15, "message", 0.32],
];

export const LevelTest: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Canvas />
    <SceneSwitch scenes={LT_SCENES} />
    <Logo />
    <SoundBed voice="voice-test.wav" music="music-test.wav" musicLevel={0.1} sfx={SFX} />
  </AbsoluteFill>
);
