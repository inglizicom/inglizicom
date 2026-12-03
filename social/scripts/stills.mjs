/**
 * Render a few frames of a composition as PNGs, from one bundle, to review
 * layout without rendering the whole video.
 *
 *   node scripts/stills.mjs AcademyIntro 90 200 300
 */
import path from 'node:path'
import { bundle } from '@remotion/bundler'
import { renderStill, selectComposition } from '@remotion/renderer'

const [id, ...frames] = process.argv.slice(2)
if (!id || frames.length === 0) {
  console.error('usage: node scripts/stills.mjs <CompositionId> <frame> [frame...]')
  process.exit(1)
}

const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') })
const composition = await selectComposition({ serveUrl, id })
for (const f of frames.map(Number)) {
  const output = path.resolve('out', 'stills', `${id}-${String(f).padStart(4, '0')}.png`)
  await renderStill({ serveUrl, composition, frame: f, output, scale: 0.5 })
  console.log(output)
}
