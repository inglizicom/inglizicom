// Writes one English Shortcut day for the video template: the app's own plan and
// conversation (src/data/challenge) to src/challenge/day.json, and the book's
// recorded sentence clips to public/challenge/. Read-only: public audio files.
//   node scripts/export-day.mjs 1
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const trailer = path.join(here, "..");
const app = path.join(trailer, "..", "..", "src");
const day = Number(process.argv[2] ?? 1);
const AUDIO = "https://ooimprqugddgikizilfm.supabase.co/storage/v1/object/public/audio";

const out = path.join(trailer, "out", "export-day.mjs");
await build({
  stdin: { contents: "export { dayPlan } from '@/data/challenge/days'; export { dayContent } from '@/data/challenge/content'", resolveDir: app, loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: out, alias: { "@": app }, logLevel: "error",
});
const { dayPlan, dayContent } = await import(pathToFileURL(out).href);
rmSync(out);

const plan = dayPlan(day);
const content = dayContent(plan);
const dir = path.join(trailer, "public", "challenge", `day${day}`);
mkdirSync(dir, { recursive: true });
mkdirSync(path.join(trailer, "src", "challenge"), { recursive: true });

async function clip(text, name) {
  const base = content.clips[text];
  if (!base) return null;
  const res = await fetch(`${AUDIO}/${base}-normal.mp3`);
  if (!res.ok) return null;
  const file = path.join(dir, `${name}.mp3`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  const seconds = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());
  return { src: `challenge/day${day}/${name}.mp3`, seconds };
}

const lines = [];
for (const [i, l] of content.shadow.lines.entries()) lines.push({ ...l, audio: await clip(l.text, `line-${i}`) });

writeFileSync(path.join(trailer, "src", "challenge", "day.json"), JSON.stringify({
  day, title: plan.title, talk: content.shadow.title, lines, questions: plan.questions, prompts: plan.prompts,
}, null, 2));
console.log(`day ${day}: ${lines.length} lines, ${lines.filter(l => !l.audio).length} without audio, ${lines.reduce((s, l) => s + (l.audio?.seconds ?? 0), 0).toFixed(1)}s of speech`);
