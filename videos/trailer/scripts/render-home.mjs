// Renders the home page's loops into public/home: the hero, its poster and the
// three single steps.   node scripts/render-home.mjs
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const out = path.resolve("../../public/home");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const [id, name, scale, poster] of [["HomeLoop", "hero", 0.75, 140], ["Step-listen", "step-listen", 0.9, 110], ["Step-repeat", "step-repeat", 0.9, 100], ["Step-speak", "step-speak", 0.9, 95]]) {
  const composition = await selectComposition({ serveUrl, id });
  await renderMedia({ serveUrl, composition, codec: "h264", crf: 27, scale, muted: true, overwrite: true, outputLocation: path.join(out, `${name}.mp4`) });
  await renderStill({ serveUrl, composition, frame: poster, scale, imageFormat: "jpeg", jpegQuality: 82, output: path.join(out, `${name}.jpg`), overwrite: true });
  console.log("ok", name);
}
