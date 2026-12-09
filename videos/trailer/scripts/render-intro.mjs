// Renders the lesson-video intro (Inglizi.com → LA KAART → the teacher) to tools/lesson-editor/assets/intro-brand.mp4.   node scripts/render-intro.mjs [frame]
// With a frame number it only writes a still to the temp folder, for a look.
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import os from "node:os";

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "BrandIntro" });
const frame = process.argv[2];
if (frame !== undefined) {
  const output = path.join(os.tmpdir(), `intro-${frame}.png`);
  await renderStill({ serveUrl, composition, frame: Number(frame), output, overwrite: true });
  console.log(output);
} else {
  await renderMedia({ serveUrl, composition, codec: "h264", crf: 17, muted: true, overwrite: true, outputLocation: path.resolve("../../tools/lesson-editor/assets/intro-brand.mp4") });
  console.log("ok");
}
