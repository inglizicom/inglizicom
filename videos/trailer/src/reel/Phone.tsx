// reel/Phone.tsx — a polished phone mockup that plays real screenshots of the
// live /level-test (scripts/capture-test-ui.mjs → public/ui, 390×844 @3x).
// Screens cross-fade on cue, can scroll, and taps show a fingertip press +
// ripple at the button's real position (fractions of the screen).
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { lerp } from "../anim";
import { theme } from "../theme";

/** zoom: [from s, to s, scale, focus y as a fraction of the screen] — pushes in on a part of a screenshot. */
export type Screen = { src: string; at: number; zoom?: [number, number, number, number] };
export type Tap = { at: number; x: number; y: number };

export const SCREEN_W = 500;
export const SCREEN_H = Math.round((SCREEN_W * 2532) / 1170);
const BEZEL = 16;

export const Phone: React.FC<{ screens: Screen[]; taps?: Tap[]; style?: React.CSSProperties }> = ({ screens, taps = [], style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the newest screen whose cue has passed is on top; the one under it stays until the fade completes
  const idx = Math.max(0, screens.reduce((acc, s, i) => (t >= s.at ? i : acc), 0));
  const fading = frame < screens[idx].at * fps + 5;
  const visible = (fading ? [idx - 1, idx] : [idx]).filter((i) => i >= 0);
  return (
    <div style={{
      position: "absolute", width: SCREEN_W + BEZEL * 2, height: SCREEN_H + BEZEL * 2, borderRadius: 74, background: "#0E1220",
      boxShadow: "0 60px 120px -40px rgba(14,24,56,0.55), 0 0 0 2px #2A3045 inset", ...style,
    }}>
      <div style={{ position: "absolute", left: BEZEL, top: BEZEL, width: SCREEN_W, height: SCREEN_H, borderRadius: 58, overflow: "hidden", background: "#F8FAFC" }}>
        {visible.map((i) => {
          const s = screens[i];
          const o = i === idx ? interpolate(frame, [s.at * fps, s.at * fps + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
          const z = s.zoom
            ? interpolate(t, [s.zoom[0], s.zoom[1]], [1, s.zoom[2]], { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            : 1;
          return (
            <Img key={`${s.src}-${i}`} src={staticFile(`ui/${s.src}.png`)} style={{
              position: "absolute", left: 0, top: 0, width: SCREEN_W, height: SCREEN_H, opacity: o,
              transform: `scale(${z})`, transformOrigin: `50% ${(s.zoom?.[3] ?? 0.5) * 100}%`,
            }} />
          );
        })}
        {taps.map((tp, i) => {
          const k = interpolate(t, [tp.at - 0.25, tp.at, tp.at + 0.45], [0, 1, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          if (k <= 0 || k >= 2) return null;
          const press = k < 1 ? k : 1;
          const ripple = Math.max(0, k - 1);
          return (
            <React.Fragment key={i}>
              <div style={{
                position: "absolute", left: tp.x * SCREEN_W - 34, top: tp.y * SCREEN_H - 34, width: 68, height: 68, borderRadius: "50%",
                background: "rgba(14,24,56,0.28)", border: "3px solid rgba(255,255,255,0.9)",
                opacity: k < 1 ? press : 1 - ripple, transform: `scale(${lerp(1.4, 0.85, press)})`,
              }} />
              {ripple > 0 && (
                <div style={{
                  position: "absolute", left: tp.x * SCREEN_W - 60, top: tp.y * SCREEN_H - 60, width: 120, height: 120, borderRadius: "50%",
                  border: "4px solid rgba(43,54,201,0.7)", opacity: 1 - ripple, transform: `scale(${lerp(0.4, 1.6, ripple)})`,
                }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
      {/* dynamic island */}
      <div style={{ position: "absolute", left: "50%", top: BEZEL + 14, width: 120, height: 34, marginLeft: -60, borderRadius: 20, background: "#0E1220" }} />
    </div>
  );
};
