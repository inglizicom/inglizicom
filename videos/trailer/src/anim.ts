// anim.ts — the motion vocabulary every scene speaks. Timing is always given
// in seconds (from timing.ts) and converted with the composition's fps.
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

type SpringCfg = { damping: number; stiffness: number; mass: number };
type Ease = (t: number) => number;

export function useAnim() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => Math.round(s * fps);
  /** Spring that starts at second `s` (+ `delay` frames). */
  const sp = (s: number, cfg: SpringCfg = theme.spring.snappy, delay = 0) =>
    spring({ frame: frame - at(s) - delay, fps, config: cfg });
  /** Clamped, eased 0→1 over `dur` seconds starting at `s`. */
  const ramp = (s: number, dur: number, ease: Ease = theme.ease.out) =>
    interpolate(frame, [at(s), at(s + dur)], [0, 1], {
      easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
  /** Exit 0→1 over ~10 frames ending at second `s` — faster than entrances. */
  const exit = (s: number, frames = 10) =>
    interpolate(frame, [at(s) - frames, at(s)], [0, 1], {
      easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
  /** Idle breathing for anything on screen longer than ~2 s. */
  const breathe = (phase = 0, amount = 0.012) => 1 + Math.sin((frame + phase) / 22) * amount;
  const float = (phase = 0, px = 6) => Math.sin((frame + phase) / 30) * px;
  return { frame, fps, at, sp, ramp, exit, breathe, float };
}

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Damped shake offset for a hit at frame `hit`. */
export function shake(frame: number, hit: number, strength: number) {
  const dt = frame - hit;
  if (dt < 0 || dt > 22) return { x: 0, y: 0, r: 0 };
  const decay = Math.exp(-dt / 5);
  return {
    x: Math.sin(dt * 2.1) * strength * decay,
    y: Math.cos(dt * 2.7) * strength * 0.6 * decay,
    r: Math.sin(dt * 1.7) * strength * 0.03 * decay,
  };
}
