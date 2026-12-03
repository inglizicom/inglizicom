// icons.tsx — ink-line glyphs drawn in SVG (never emoji: they ignore the palette).
// Strokes that "draw on" take a 0→1 `draw` value.
import React from "react";
import { theme } from "../theme";

const dash = (draw: number) => ({ strokeDasharray: 1, strokeDashoffset: 1 - draw });

export const Check: React.FC<{ size: number; draw?: number; color?: string; width?: number }> =
  ({ size, draw = 1, color = "#fff", width = 3.2 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12.5 L10 17.5 L19.5 7" pathLength={1} stroke={color} strokeWidth={width}
        strokeLinecap="round" strokeLinejoin="round" style={dash(draw)} />
    </svg>
  );

export const Play: React.FC<{ size: number; color?: string }> = ({ size, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M8 5.5 L19 12 L8 18.5 Z" fill={color} /></svg>
);

export const Mic: React.FC<{ size: number; color?: string }> = ({ size, color = theme.colors.ink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round">
    <rect x="9" y="3" width="6" height="11" rx="3" fill={color} />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </svg>
);

export const Calendar: React.FC<{ size: number; color?: string }> = ({ size, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <path d="M8.5 15l2.2 2.2 4.6-4.6" />
  </svg>
);

export const Flag: React.FC<{ size: number; color?: string }> = ({ size, color = theme.colors.ink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 21V4" />
    <path d="M5 4h11l-2.5 4L16 12H5" fill={theme.colors.hero} />
  </svg>
);

export const ArrowLeft: React.FC<{ size: number; color?: string }> = ({ size, color = theme.colors.ink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

/** Stopwatch with a hand that sweeps with `angle`. */
export const Stopwatch: React.FC<{ size: number; angle: number }> = ({ size, angle }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={theme.colors.ink} strokeWidth={2.2} strokeLinecap="round">
    <circle cx="12" cy="13.5" r="8" fill={theme.colors.card} />
    <path d="M10 2.5h4M12 2.5v3" />
    <path d={`M12 13.5 L${12 + 5.5 * Math.sin((angle * Math.PI) / 180)} ${13.5 - 5.5 * Math.cos((angle * Math.PI) / 180)}`} strokeWidth={2.6} />
    <circle cx="12" cy="13.5" r="1.2" fill={theme.colors.ink} />
  </svg>
);

/** Hand-drawn scribble that crosses something out. */
export const Scribble: React.FC<{ width: number; height: number; draw: number; color?: string }> =
  ({ width, height, draw, color = theme.colors.wrong }) => (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none"
      style={{ position: "absolute", inset: 0, overflow: "visible", opacity: draw > 0 ? 1 : 0 }}>
      <path pathLength={1} stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={dash(draw)}
        d={[[2, 30], [20, 8], [30, 34], [48, 6], [58, 32], [76, 7], [84, 33], [98, 10]]
          .map(([x, y], i) => `${i ? "L" : "M"}${(x / 100) * width} ${(y / 40) * height}`).join(" ")} />
    </svg>
  );

/** Radial ink rays for a burst. `p` 0→1 grows them, `fade` 0→1 removes them. */
export const Burst: React.FC<{ size: number; p: number; fade?: number; color?: string; rays?: number }> =
  ({ size, p, fade = 0, color = theme.colors.ink, rays = 14 }) => (
    <div style={{ position: "absolute", left: -size / 2, top: -size / 2, width: size, height: size, opacity: 1 - fade }}>
      {Array.from({ length: rays }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: "50%", top: "50%", width: size * 0.035, height: size * 0.2 * p,
          background: color, borderRadius: size,
          transform: `translateX(-50%) rotate(${(360 / rays) * i}deg) translateY(${size * 0.24 + p * size * 0.08}px)`,
          transformOrigin: "50% 0%",
        }} />
      ))}
    </div>
  );
