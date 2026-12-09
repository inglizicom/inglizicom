import React from "react";
import { Composition, Still } from "remotion";
import { StyleFrame } from "./style/StyleFrame";
import { BooksMotion } from "./motion/BooksMotion";
import { LevelTest } from "./leveltest/LevelTest";
import { DURATION_S as TEST_S } from "./leveltest/timing";
import { LevelTestReel } from "./reel/Reel";
import { DURATION_S as REEL_S } from "./reel/timing";
import { Trailer } from "./Trailer";
import { Books } from "./books/Books";
import { DURATION_S, FPS } from "./timing";
import { DURATION_S as BOOKS_S } from "./books/timing";
import { BooksReal } from "./real/BooksReal";
import { DURATION_S as REAL_S } from "./real/timing";
import { Illustrated } from "./illus/Illustrated";
import { Challenge } from "./challenge/Challenge";
import { FPS as CH_FPS, duration as challengeFrames } from "./challenge/timeline";
import { DURATION_S as ILLUS_S } from "./illus/timing";
import { HOME_FPS, HOME_FRAMES, HomeLoop } from "./home/HomeLoop";
import { CARD_SIZE, STEP_FRAMES } from "./home/steps";
import { StepScene } from "./home/Teacher";
import { KM_FPS, KM_FRAMES, KaartMethod } from "./lakaart/KaartMethod";
import { PAIN_FPS, PAIN_FRAMES, PainStory } from "./lakaart/PainStory";
import { KNOW_FPS, KNOW_FRAMES, KnowStory } from "./lakaart/KnowStory";
import { BrandIntro, INTRO_FPS, INTRO_FRAMES } from "./lakaart/BrandIntro";
import { KaartPromo, PiirmiPromo, PROMO_FPS, PROMO_FRAMES } from "./lakaart/Promo";
import { H as FH, W as FW } from "./lakaart/kit";

export const Root: React.FC = () => (
  <>
    <Composition id="Trailer" component={Trailer} durationInFrames={DURATION_S * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="Books" component={Books} durationInFrames={BOOKS_S * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="BooksReal" component={BooksReal} durationInFrames={REAL_S * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="BooksMotion" component={BooksMotion} durationInFrames={Math.round(ILLUS_S * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LevelTest" component={LevelTest} durationInFrames={Math.round(TEST_S * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LevelTestReel" component={LevelTestReel} durationInFrames={Math.round(REEL_S * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="StyleLight" component={StyleFrame} width={1080} height={1920} defaultProps={{ variant: "light" as const }} />
    <Still id="StyleDark" component={StyleFrame} width={1080} height={1920} defaultProps={{ variant: "dark" as const }} />
    <Still id="StyleBrand" component={StyleFrame} width={1080} height={1920} defaultProps={{ variant: "brand" as const }} />
    <Composition id="Challenge" component={Challenge} durationInFrames={challengeFrames()} fps={CH_FPS} width={1920} height={1080} defaultProps={{ look: "navy" as const }} />
    <Composition id="KaartMethod" component={KaartMethod} durationInFrames={KM_FRAMES} fps={KM_FPS} width={1080} height={1080} />
    <Composition id="PainStory" component={PainStory} durationInFrames={PAIN_FRAMES} fps={PAIN_FPS} width={FW} height={FH} />
    <Composition id="KaartPromo" component={KaartPromo} durationInFrames={PROMO_FRAMES} fps={PROMO_FPS} width={1080} height={1920} />
    <Composition id="PiirmiPromo" component={PiirmiPromo} durationInFrames={PROMO_FRAMES} fps={PROMO_FPS} width={1080} height={1920} />
    <Composition id="BrandIntro" component={BrandIntro} durationInFrames={INTRO_FRAMES} fps={INTRO_FPS} width={1920} height={1080} />
    <Composition id="KnowStory" component={KnowStory} durationInFrames={KNOW_FRAMES} fps={KNOW_FPS} width={FW} height={FH} />
    <Composition id="HomeLoop" component={HomeLoop} durationInFrames={HOME_FRAMES} fps={HOME_FPS} width={1080} height={1080} />
    {(["listen", "repeat", "speak"] as const).map((step) => (
      <Composition key={step} id={`Step-${step}`} component={StepScene} defaultProps={{ step }} durationInFrames={STEP_FRAMES} fps={HOME_FPS} width={CARD_SIZE} height={CARD_SIZE} />
    ))}
    <Composition id="BooksIllustrated" component={Illustrated} durationInFrames={Math.round(ILLUS_S * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
