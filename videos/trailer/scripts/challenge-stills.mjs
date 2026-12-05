// One still frame per kind of screen, in both looks, for approval before a full render.
//   node scripts/challenge-stills.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { build } from "esbuild";
import { rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const tmp = path.resolve("out/timeline.mjs");
await build({ entryPoints: ["src/challenge/timeline.ts"], bundle: true, format: "esm", platform: "node", outfile: tmp, logLevel: "error" });
const { beats, duration } = await import(pathToFileURL(tmp).href);
rmSync(tmp);

// For each kind, a moment that shows it well (share of the beat).
const want = { hook: 0.9, quiz: 0.45, echo: 0.6, yourTurn: 0.4, gap: 0.4, roleSay: 0.25, ears: 0.5, finale: 0.9 };
const frames = {};
let from = 0;
for (const b of beats()) {
  if (b.kind in want && !(b.kind in frames) && !(b.kind === "echo" && b.line < 3) && !(b.kind === "yourTurn" && b.line < 3)) frames[b.kind] = from + Math.floor(b.frames * want[b.kind]);
  from += b.frames;
}

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const look of ["navy", "paper"]) {
  const composition = await selectComposition({ serveUrl, id: "Challenge", inputProps: { look } });
  for (const [kind, frame] of Object.entries(frames)) {
    await renderStill({ serveUrl, composition, frame, inputProps: { look }, output: `out/challenge/${look}-${kind}.png`, scale: 0.5 });
  }
  console.log(look, Object.keys(frames).join(" "));
}
console.log("video length", (duration() / 30).toFixed(0), "s");
