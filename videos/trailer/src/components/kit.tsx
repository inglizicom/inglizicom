// kit.tsx — the trailer's building blocks. Cards are "stamped" onto the paper:
// thick ink border and a hard offset shadow that lands a few frames after the
// card (follow-through). Text arrives word by word; a *starred* word gets the
// yellow highlighter swept behind it once it has landed.
import React from "react";
import { interpolate } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";

type Cfg = { damping: number; stiffness: number; mass: number };

/** Entrance (opacity + move + scale + optional rotation), with an optional exit. */
export const Enter: React.FC<{
  at: number; delay?: number; x?: number; y?: number; s?: number; r?: number;
  cfg?: Cfg; exitAt?: number; style?: React.CSSProperties; children: React.ReactNode;
}> = ({ at, delay = 0, x = 0, y = 60, s = 0.9, r = 0, cfg = theme.spring.snappy, exitAt, style, children }) => {
  const { sp, exit } = useAnim();
  const p = sp(at, cfg, delay);
  const e = exitAt == null ? 0 : exit(exitAt);
  return (
    <div style={{
      ...style,
      opacity: Math.min(1, p * 1.5) * (1 - e),
      transform: `translate(${lerp(x, 0, p)}px, ${lerp(y, 0, p) - 50 * e}px) scale(${lerp(s, 1, p) * (1 - 0.06 * e)}) rotate(${lerp(r, 0, p)}deg) ${(style?.transform as string) ?? ""}`,
      filter: e > 0.02 ? `blur(${e * 8}px)` : undefined,
    }}>{children}</div>
  );
};

/** Paper card with ink border; the hard shadow lands after the card. */
export const Card: React.FC<{
  at: number; fill?: string; color?: string; radius?: number; pad?: string | number;
  style?: React.CSSProperties; children: React.ReactNode;
}> = ({ at, fill = theme.colors.card, color = theme.colors.ink, radius = theme.card.radius, pad = "34px 44px", style, children }) => {
  const { sp } = useAnim();
  const sh = sp(at, theme.spring.smooth, 4) * theme.card.shadow;
  return (
    <div style={{
      background: fill, color, borderRadius: radius, padding: pad,
      border: `${theme.card.border}px solid ${theme.colors.ink}`,
      boxShadow: `${sh}px ${sh}px 0 ${theme.colors.ink}`, ...style,
    }}>{children}</div>
  );
};

/** Word-by-word reveal. `*word*` gets the highlighter; RTL for Arabic. */
export const Words: React.FC<{
  text: string; at: number; size: number; per?: number; weight?: number; color?: string;
  lang?: "ar" | "en"; mark?: string; style?: React.CSSProperties;
}> = ({ text, at, size, per = 3, weight = 900, color = theme.colors.ink, lang = "ar", mark = theme.colors.hero, style }) => {
  const { sp } = useAnim();
  const rtl = lang === "ar";
  return (
    <div style={{
      display: "flex", direction: rtl ? "rtl" : "ltr", justifyContent: "center", alignItems: "baseline",
      gap: Math.round(size * 0.26), whiteSpace: "nowrap", fontFamily: rtl ? theme.fonts.ar : theme.fonts.en,
      fontSize: size, fontWeight: weight, color, lineHeight: 1.4, ...style,
    }}>
      {text.split(" ").map((tok, i) => {
        const m = tok.match(/^\*(.+?)\*(.*)$/);
        const p = sp(at, theme.spring.snappy, i * per);
        const k = m ? sp(at, theme.spring.smooth, i * per + 6) : 0;
        return (
          <span key={i} style={{
            display: "inline-block", position: "relative", zIndex: 0,
            opacity: Math.min(1, p * 1.5),
            transform: `translateY(${interpolate(p, [0, 1], [size * 0.5, 0])}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`,
          }}>
            {m && (
              <span style={{
                position: "absolute", left: -size * 0.1, right: -size * 0.1, bottom: size * 0.2, height: size * 0.42,
                background: mark, borderRadius: size * 0.08, zIndex: -1,
                transform: `scaleX(${k}) rotate(-1.5deg)`, transformOrigin: rtl ? "100% 50%" : "0% 50%",
              }} />
            )}
            {m ? m[1] : tok}{m ? m[2] : ""}
          </span>
        );
      })}
    </div>
  );
};

/** Absolute positioning helper, centred horizontally unless `left` is given. */
export const At: React.FC<{ top: number; left?: number; width?: number; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ top, left, width, style, children }) => (
    <div style={{
      position: "absolute", top, ...(left == null ? { left: 0, right: 0, display: "flex", justifyContent: "center" } : { left, width }),
      ...style,
    }}>{children}</div>
  );
