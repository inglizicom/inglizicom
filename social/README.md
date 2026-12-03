# Inglizi social videos

Reels, Shorts and Stories for Inglizi.com, built as React code with [Remotion](https://www.remotion.dev).
This folder has its own `package.json` and is not part of the Next.js build.

```bash
cd social
npm install
npm run studio            # live preview + timeline in the browser (localhost:3000)
npm run render:academy    # → out/academy-intro.mp4 (1080×1920, 30 fps)
npm run cover:academy     # → out/academy-intro-cover.png
node scripts/stills.mjs AcademyIntro 90 300 600   # quick PNG stills for review
```

| Path | What |
|---|---|
| `src/brand.ts` | Colours, Tajawal font, reel size, safe zones |
| `src/kit.tsx` | Shared pieces: navy ground, Pop/Words entrances, StepTile, Pill, Logo |
| `src/reels/*.tsx` | One file per video; register it in `src/Root.tsx` |
| `public/` | Logo and sound effects (`staticFile('brand/logo.png')`) |

Keep text inside the safe area (`SAFE` in `brand.ts`): the apps cover the top bar,
the caption at the bottom and the button column on the side. Take copy and
numbers from the site (`src/data/*`) so a reel never promises more than the
landing page.

## Reels

| # | Id | Length | About |
|---|---|---|---|
| 01 | `AcademyIntro` | 38.6 s | What Inglizi Academy is: hook → method → 3 steps → A0–B2 → proof → free level test |
