// Renders the LA KAART funnel's loop into public/lakaart: method.mp4 and its poster.   node scripts/render-lakaart.mjs
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const out = path.resolve("../../public/lakaart");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
// [composition, file name, scale, poster frame]; `node scripts/render-lakaart.mjs pain know` renders only those
const JOBS = [["KaartMethod", "method", 0.8, 440], ["PainStory", "pain", 0.85, 60], ["KnowStory", "know", 0.85, 400]];
const only = process.argv.slice(2);
for (const [id, name, scale, poster] of JOBS) {
  if (only.length && !only.includes(name)) continue;
  const composition = await selectComposition({ serveUrl, id });
  await renderMedia({ serveUrl, composition, codec: "h264", crf: 26, scale, muted: true, overwrite: true, outputLocation: path.join(out, `${name}.mp4`) });
  await renderStill({ serveUrl, composition, frame: poster, scale, imageFormat: "jpeg", jpegQuality: 82, output: path.join(out, `${name}.jpg`), overwrite: true });
  console.log("ok", name);
}
