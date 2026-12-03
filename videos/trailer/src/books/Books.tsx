// Books.tsx — "the books we have": the three levels (LA KAART, PIIRMI, VIIZA
// ENGLISH) and their three books each, using the real print covers and inside
// pages. Same Ink & Paper world, camera, wipes and sound kit as the trailer.
import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { Doodles, Grade, Grain, PaperBg, Vignette } from "../components/layers";
import { InkWipe } from "../components/brand";
import { Camera, SceneSwitch } from "../components/camera";
import { SoundBed, type Sfx } from "../components/sound";
import { BCUE, BSCENES, BSHAKES, BWIPES, PACK_FLIPS } from "./timing";
import { B1Hook, HEAP, dropAt } from "./B1Hook";
import { B2Levels } from "./B2Levels";
import { LevelSpot } from "./LevelSpot";
import { B6Pack } from "./B6Pack";
import { B7Audio } from "./B7Audio";
import { B8Cta } from "./B8Cta";

const LaKaart: React.FC = () => (
  <LevelSpot id="lakaart" start={BCUE.cut2} end={BCUE.cut3} pages={["lakaart-p10", "lakaart-p12"]}
    chips={[["من الصفر", BCUE.lkA], ["19 درس", BCUE.lkB]]} />
);
const Piirmi: React.FC = () => (
  <LevelSpot id="piirmi" start={BCUE.cut3} end={BCUE.cut4} pages={["piirmi-p12", "piirmi-p13"]}
    chips={[["السوق", BCUE.prA], ["الطبيب", BCUE.prB], ["السفر", BCUE.prC]]} />
);
const Viiza: React.FC = () => (
  <LevelSpot id="viiza" start={BCUE.cut4} end={BCUE.cut5} pages={["viiza-p08", "viiza-p13"]}
    chips={[["تهضر", BCUE.vzA], ["تكتب بدقة", BCUE.vzB]]} />
);

const SCENE_LIST: [readonly [number, number], React.FC][] = [
  [BSCENES.hook, B1Hook], [BSCENES.levels, B2Levels], [BSCENES.lakaart, LaKaart], [BSCENES.piirmi, Piirmi],
  [BSCENES.viiza, Viiza], [BSCENES.pack, B6Pack], [BSCENES.audio, B7Audio], [BSCENES.cta, B8Cta],
];

const spot = (start: number, chips: number[]): Sfx[] => [
  [start - 0.12, "whoosh", 0.5], [start + 0.1, "pop", 0.45], [start + 0.55, "sparkle", 0.3],
  ...chips.map((t, i): Sfx => [t, i % 2 ? "pop-high" : "pop", 0.55]),
];

const SFX: Sfx[] = [
  ...HEAP.map((_, i): Sfx => [dropAt(i) + 0.08, "stamp", i >= 6 ? 0.55 : 0.32]),
  [BCUE.here, "swipe", 0.4], [BCUE.here + 0.5, "stamp", 0.8], [BCUE.here + 0.5, "impact", 0.5],
  [BCUE.cut1 - 0.2, "whoosh", 0.5],
  [BCUE.three, "pop", 0.55], ...[0, 1, 2].map((i): Sfx => [BCUE.three + 0.35 + i * 0.15 + 0.08, "stamp", 0.45]),
  [BCUE.range + 0.1, "riser", 0.25], [BCUE.range + 0.95, "ding", 0.35],
  [BCUE.cut2 - 0.2, "whoosh-low", 0.5],
  ...spot(BCUE.cut2, [BCUE.lkA, BCUE.lkB]),
  ...spot(BCUE.cut3, [BCUE.prA, BCUE.prB, BCUE.prC]),
  ...spot(BCUE.cut4, [BCUE.vzA, BCUE.vzB]),
  [BCUE.cut5 - 0.2, "whoosh-low", 0.5],
  [BCUE.student - 0.1, "swipe", 0.5], [BCUE.workbook - 0.1, "swipe", 0.5], [BCUE.vocab - 0.1, "swipe", 0.5],
  [PACK_FLIPS[0], "swipe", 0.35], [PACK_FLIPS[0], "stamp", 0.75], [PACK_FLIPS[1], "swipe", 0.35],
  [BCUE.cut6 - 0.2, "whoosh", 0.5],
  [BCUE.arabic + 0.2, "whoosh-low", 0.3], [BCUE.sound, "whoosh-low", 0.3], [BCUE.scan - 0.3, "tick", 0.5],
  [BCUE.scan + 0.15, "ding", 0.5], [BCUE.scan + 0.2, "send", 0.5], [BCUE.scan + 0.5, "sparkle", 0.3],
  [BCUE.cut7 - 0.2, "whoosh-low", 0.5],
  [BCUE.browse + 0.1, "swipe", 0.45], [BCUE.browse + 0.35, "pop", 0.35],
  [BCUE.whatsapp, "stamp", 0.7], [BCUE.whatsapp, "impact", 0.55], [BCUE.tap, "click", 0.8], [BCUE.tap + 0.1, "message", 0.55],
];

export const Books: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper, overflow: "hidden" }}>
    <PaperBg />
    <Doodles />
    <Camera windows={SCENE_LIST.map(([w]) => w)} shakes={BSHAKES}>
      <SceneSwitch scenes={SCENE_LIST} />
    </Camera>
    {BWIPES.map((c, i) => <InkWipe key={c} at={c} dir={i % 2 ? -1 : 1} />)}
    <Grade />
    <Grain />
    <Vignette />
    <SoundBed voice="voice-books.wav" sfx={SFX} musicPeak={[BCUE.whatsapp, 0.24]} />
  </AbsoluteFill>
);
