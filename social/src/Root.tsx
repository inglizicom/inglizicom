/**
 * Every video the studio can render. Add a reel by writing a component under
 * src/reels and registering it here; its id is the name passed to
 * `remotion render`.
 */
import React from 'react'
import { Composition } from 'remotion'
import { REEL } from './brand'
import { ACADEMY_INTRO_FRAMES, AcademyIntro } from './reels/AcademyIntro'

export function Root() {
  return (
    <>
      <Composition id="AcademyIntro" component={AcademyIntro} durationInFrames={ACADEMY_INTRO_FRAMES} {...REEL} />
    </>
  )
}
