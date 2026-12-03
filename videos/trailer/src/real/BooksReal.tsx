// BooksReal.tsx — the books video, rebuilt around real people: the founder's
// own Darija voice, Mixkit stock footage (free licence) of people studying,
// shopping and travelling, and 3D mockups of the real covers (the books are
// not printed yet). Dark, calm and uncluttered: one idea on screen at a time.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../components/layers";
import { SceneSwitch } from "../components/camera";
import { SoundBed, type Sfx } from "../components/sound";
import { Dissolve, LogoBug, RC } from "./parts";
import { H1, H2, H3, H4, H5, H6, H7, H8, H9 } from "./scenes";
import { R, RSCENES } from "./timing";

const wrap = (Scene: React.FC, [a, b]: readonly [number, number]): React.FC => () => (
  <Dissolve from={a} to={b}><Scene /></Dissolve>
);

const SCENES: [readonly [number, number], React.FC][] = [
  [RSCENES.hook, wrap(H1, RSCENES.hook)], [RSCENES.books, wrap(H2, RSCENES.books)],
  [RSCENES.levels, wrap(H3, RSCENES.levels)], [RSCENES.lakaart, wrap(H4, RSCENES.lakaart)],
  [RSCENES.piirmi, wrap(H5, RSCENES.piirmi)], [RSCENES.viiza, wrap(H6, RSCENES.viiza)],
  [RSCENES.pack, wrap(H7, RSCENES.pack)], [RSCENES.audio, wrap(H8, RSCENES.audio)],
  [RSCENES.cta, wrap(H9, RSCENES.cta)],
];

/** Few, soft cues: this edit should feel calm, not busy. */
const SFX: Sfx[] = [
  ...[R.cut1, R.cut2, R.cut3, R.cut4, R.cut5, R.cut6, R.cut7, R.cut8].map((t): Sfx => [t - 0.15, "whoosh-low", 0.18]),
  [R.brand, "ding-low", 0.18], [R.b1, "pop", 0.2],
  [R.pathLk, "pop", 0.18], [R.pathPr, "pop", 0.18], [R.pathVz, "pop-high", 0.18],
  [R.student, "swipe", 0.2], [R.workbook, "swipe", 0.2], [R.vocab, "swipe", 0.2],
  [R.scan, "tick", 0.3], [R.whatsapp, "pop", 0.25], [R.tap, "click", 0.5], [R.tap + 0.1, "message", 0.35],
];

export const BooksReal: React.FC = () => (
  <AbsoluteFill style={{ background: RC.bg, overflow: "hidden" }}>
    <SceneSwitch scenes={SCENES} />
    <LogoBug />
    <Grain />
    <Vignette />
    <SoundBed voice="voice-real.wav" music="music-real.wav" musicLevel={0.11} sfx={SFX} />
  </AbsoluteFill>
);
