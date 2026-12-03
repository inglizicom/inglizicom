// brand.tsx — pieces cut from the real logo (public/logo.png, 2048² with the
// paper keyed out) so the wordmark, Big Ben, the Arabic band and ".كوم" can
// each animate on their own; plus the alarm clock and the ink wipe.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

/** Regions in the logo's 512-unit space (measured from its ink). */
export const LOGO = {
  bbox: [26, 180, 489, 336] as const,
  word: [20, 176, 447, 288] as const,
  tower: [447, 176, 492, 291] as const,
  band: [150, 291, 492, 336] as const,
  kom: [60, 291, 150, 336] as const,
};
type Region = readonly [number, number, number, number];

/** One region of the logo, placed where it sits inside the logo's bbox. */
export const LogoPart: React.FC<{ region: Region; scale: number; style?: React.CSSProperties; inner?: React.CSSProperties }> =
  ({ region, scale, style, inner }) => {
    const [x0, y0, x1, y1] = region;
    return (
      <div style={{
        position: "absolute", left: (x0 - LOGO.bbox[0]) * scale, top: (y0 - LOGO.bbox[1]) * scale,
        width: (x1 - x0) * scale, height: (y1 - y0) * scale, ...style,
      }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...inner }}>
          <Img src={staticFile("logo.png")} style={{
            position: "absolute", width: 512 * scale, height: 512 * scale, maxWidth: "none",
            left: -x0 * scale, top: -y0 * scale,
          }} />
        </div>
      </div>
    );
  };

export const logoSize = (width: number) => {
  const scale = width / (LOGO.bbox[2] - LOGO.bbox[0]);
  return { scale, height: (LOGO.bbox[3] - LOGO.bbox[1]) * scale };
};

/** Cartoon alarm clock in the logo's line style. Angles in degrees. */
export const AlarmClock: React.FC<{ size: number; hour: number; minute: number; second: number; ring?: number }> =
  ({ size, hour, minute, second, ring = 0 }) => {
    const ink = theme.colors.ink;
    const hand = (deg: number, len: number, w: number, color: string = ink) => (
      <line x1="100" y1="112" x2={100 + len * Math.sin((deg * Math.PI) / 180)} y2={112 - len * Math.cos((deg * Math.PI) / 180)}
        stroke={color} strokeWidth={w} strokeLinecap="round" />
    );
    return (
      <svg width={size} height={size * 1.1} viewBox="0 0 200 220" fill="none" style={{ overflow: "visible" }}>
        <g transform={`rotate(${ring * -14} 52 40)`}>
          <path d="M22 58 A36 36 0 0 1 74 18 Z" fill={ink} />
        </g>
        <g transform={`rotate(${ring * 14} 148 40)`}>
          <path d="M178 58 A36 36 0 0 0 126 18 Z" fill={ink} />
        </g>
        <path d="M58 190 L44 210 M142 190 L156 210" stroke={ink} strokeWidth={10} strokeLinecap="round" />
        <rect x="92" y="20" width="16" height="16" rx="4" fill={ink} />
        <circle cx="100" cy="112" r="82" fill={theme.colors.card} stroke={ink} strokeWidth={10} />
        <circle cx="100" cy="112" r="68" stroke={ink} strokeWidth={2} opacity={0.35} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180, major = i % 3 === 0;
          const r1 = major ? 54 : 60, r2 = 68;
          return <line key={i} x1={100 + r1 * Math.sin(a)} y1={112 - r1 * Math.cos(a)} x2={100 + r2 * Math.sin(a)} y2={112 - r2 * Math.cos(a)}
            stroke={ink} strokeWidth={major ? 6 : 3} strokeLinecap="round" />;
        })}
        {hand(hour, 34, 9)}
        {hand(minute, 52, 6)}
        {hand(second, 58, 3, theme.colors.wrong)}
        <circle cx="100" cy="112" r="7" fill={ink} />
      </svg>
    );
  };

/**
 * Page-turn wipe across a cut: a yellow sliver leads a skewed ink slab.
 * The slab fully covers the frame exactly on the cut frame.
 */
export const InkWipe: React.FC<{ at: number; dir?: 1 | -1 }> = ({ at, dir = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = Math.round(at * fps), half = 9;
  if (frame < c - half - 3 || frame > c + half + 3) return null;
  const pos = (lead: number) => interpolate(frame + lead, [c - half, c + half], [1750 * dir, -1750 * dir], {
    easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const slab = (x: number, color: string) => (
    <div style={{
      position: "absolute", top: -400, left: 540 - 1150 + x, width: 2300, height: 2700, background: color,
      transform: "skewX(-14deg)",
    }} />
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {slab(pos(3), theme.colors.hero)}
      {slab(pos(0), theme.colors.ink)}
    </AbsoluteFill>
  );
};
