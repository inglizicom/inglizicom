// camera.tsx — the shared virtual camera: a slow push-in over the whole video,
// an alternating drift per scene (so no shot is static), and damped shakes on
// the big hits.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { shake } from "../anim";
import { theme } from "../theme";

export const Camera: React.FC<{
  windows: readonly (readonly [number, number])[]; shakes: [number, number][]; children: React.ReactNode;
}> = ({ windows, shakes, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const push = interpolate(frame, [0, durationInFrames], [1, 1.05], { easing: theme.ease.inOut });
  const sh = shakes.reduce((acc, [s, k]) => {
    const o = shake(frame, Math.round(s * fps), k);
    return { x: acc.x + o.x, y: acc.y + o.y, r: acc.r + o.r };
  }, { x: 0, y: 0, r: 0 });
  const idx = Math.max(0, windows.findIndex(([a, b]) => frame >= a * fps && frame < b * fps));
  const [a, b] = windows[idx];
  const local = interpolate(frame, [a * fps, b * fps], idx % 2 ? [1.03, 1] : [1, 1.03], {
    easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{
      transform: `translate(${sh.x}px, ${sh.y + Math.sin(frame / 40) * 6}px) scale(${push * local}) rotate(${sh.r + Math.sin(frame / 60) * 0.3}deg)`,
    }}>{children}</AbsoluteFill>
  );
};

/** Renders only the scene whose [start, end) window (seconds) holds the frame. */
export const SceneSwitch: React.FC<{ scenes: [readonly [number, number], React.FC][] }> = ({ scenes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {scenes.map(([[a, b], Scene], i) =>
        frame >= Math.round(a * fps) && frame < Math.round(b * fps) ? <Scene key={i} /> : null)}
    </>
  );
};
