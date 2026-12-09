// Renders the two marketing reels (1080×1920) to out/promo.   node scripts/render-promo.mjs [KaartPromo|PiirmiPromo] [frame]
// With a frame number it only writes a still to the temp folder, for a look.
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const ids = process.argv[2] ? [process.argv[2]] : ["KaartPromo", "PiirmiPromo"];
const frame = process.argv[3];
for (const id of ids) {
  const composition = await selectComposition({ serveUrl, id });
  if (frame !== undefined) {
    const output = path.join(os.tmpdir(), `${id}-${frame}.png`);
    await renderStill({ serveUrl, composition, frame: Number(frame), output, overwrite: true });
    console.log(output);
  } else {
    const dir = path.resolve("out/promo"); fs.mkdirSync(dir, { recursive: true });
    await renderMedia({ serveUrl, composition, codec: "h264", crf: 18, overwrite: true, outputLocation: path.join(dir, `${id}.mp4`) });
    console.log("ok", id);
  }
}
