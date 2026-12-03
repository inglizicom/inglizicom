// motion/parts.tsx — the "Light" motion-graphics system (picked from the
// style frames in style-samples/motion-*.png): an off-white canvas with a dot
// grid, white cards with line icons, connector lines that draw themselves, and
// a level timeline. Each level brings its own accent colour.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import type { LucideIcon } from "lucide-react";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { LOGO, logoSize } from "../components/brand";

export const M = {
  bg: "#F6F7FB", dot: "#D9DEEA", card: "#FFFFFF", border: "#E4E8F1",
  shadow: "0 18px 40px -18px rgba(20,30,80,0.22)", text: "#0E1838", muted: "#6B7591", line: "#C9D0E2",
  blue: "#2B36C9", green: "#0E6B4E", red: "#A3262A", whatsapp: "#1FAF5A",
};
export const tint = (hex: string, a: number) => `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

export const Canvas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: M.bg }}>
      <AbsoluteFill style={{
        backgroundImage: `radial-gradient(circle, ${M.dot} 1.6px, transparent 1.6px)`, backgroundSize: "36px 36px",
        backgroundPosition: `0 ${-(frame * 0.4) % 36}px`,
      }} />
    </AbsoluteFill>
  );
};

export const Logo: React.FC = () => {
  const { sp } = useAnim();
  const { scale, height } = logoSize(280);
  return (
    <div style={{ position: "absolute", left: 400, top: 110, width: 280, height, overflow: "hidden", opacity: sp(0.1, theme.spring.smooth) }}>
      <Img src={staticFile("logo.png")} style={{ position: "absolute", width: 512 * scale, height: 512 * scale, maxWidth: "none", left: -LOGO.bbox[0] * scale, top: -LOGO.bbox[1] * scale }} />
    </div>
  );
};

/** Scene wrapper: content leaves (fade + lift) in the last frames before `end`. */
export const Scene: React.FC<{ end: number; children: React.ReactNode }> = ({ end, children }) => {
  const { exit } = useAnim();
  const e = exit(end, 8);
  return <AbsoluteFill style={{ opacity: 1 - e, transform: `translateY(${-40 * e}px)` }}>{children}</AbsoluteFill>;
};

/** Generic entrance: fade + rise + slight scale. */
export const In: React.FC<{ at: number; delay?: number; y?: number; x?: number; s?: number; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ at, delay = 0, y = 40, x = 0, s = 0.96, style, children }) => {
    const { sp } = useAnim();
    const p = sp(at, theme.spring.smooth, delay);
    return <div style={{ ...style, opacity: Math.min(1, p * 1.6), transform: `translate(${lerp(x, 0, p)}px, ${lerp(y, 0, p)}px) scale(${lerp(s, 1, p)})` }}>{children}</div>;
  };

/** Caption: navy words, the `*key*` word in the accent with an underline that draws. */
export const Caption: React.FC<{ text: string; at: number; until?: number; top?: number; size?: number; accent?: string; lang?: "ar" | "en" }> =
  ({ text, at, until, top = 280, size = 76, accent = M.blue, lang = "ar" }) => {
    const { sp, ramp, exit } = useAnim();
    const e = until == null ? 0 : exit(until, 7);
    const words = text.split(" ");
    return (
      <div style={{
        position: "absolute", left: 50, right: 50, top, display: "flex", justifyContent: "center", flexWrap: "wrap",
        direction: lang === "ar" ? "rtl" : "ltr", columnGap: Math.round(size * 0.24),
        fontFamily: lang === "ar" ? theme.fonts.ar : theme.fonts.en, fontWeight: 900, fontSize: size, lineHeight: 1.45,
        color: M.text, opacity: 1 - e, transform: `translateY(${-16 * e}px)`,
      }}>
        {words.map((tok, i) => {
          const m = tok.match(/^\*(.+?)\*(.*)$/);
          const p = sp(at, theme.spring.smooth, i * 3);
          const u = m ? ramp(at + 0.25 + i * 0.1, 0.45, theme.ease.inOut) : 0;
          return (
            <span key={i} style={{ position: "relative", display: "inline-block", opacity: Math.min(1, p * 1.5), transform: `translateY(${lerp(size * 0.3, 0, p)}px)`, color: m ? accent : undefined }}>
              {m ? m[1] : tok}{m ? m[2] : ""}
              {m && <span style={{
                position: "absolute", left: 0, right: 0, bottom: size * 0.08, height: size * 0.09, borderRadius: 99, background: accent,
                transform: `scaleX(${u})`, transformOrigin: lang === "ar" ? "100% 50%" : "0% 50%",
              }} />}
            </span>
          );
        })}
      </div>
    );
  };

/** White card with a tinted icon tile, a title and an optional line under it. */
export const Card: React.FC<{
  at: number; delay?: number; x: number; y: number; w?: number; h?: number; Icon: LucideIcon; title: string; sub?: string; accent?: string;
}> = ({ at, delay = 0, x, y, w = 470, h = 150, Icon, title, sub, accent = M.blue }) => {
  const { sp } = useAnim();
  const p = sp(at, theme.spring.smooth, delay);
  const ic = sp(at, theme.spring.snappy, delay + 6);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", padding: "0 26px",
      display: "flex", direction: "rtl", alignItems: "center", gap: 22, borderRadius: 30,
      background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow,
      opacity: Math.min(1, p * 1.6), transform: `translateX(${lerp(60, 0, p)}px) scale(${lerp(0.95, 1, p)})`,
    }}>
      <div style={{ width: 88, height: 88, borderRadius: 24, background: tint(accent, 0.1), display: "grid", placeItems: "center", flex: "none", transform: `scale(${ic})` }}>
        <Icon size={48} color={accent} strokeWidth={2.2} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: title.length > 11 ? 38 : 44, color: M.text, lineHeight: 1.3, whiteSpace: "nowrap" }}>{title}</div>
        {sub && <div style={{ fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 28, color: M.muted, lineHeight: 1.3, whiteSpace: "nowrap", direction: /[A-Z0-9]/.test(sub[0]) ? "ltr" : "rtl", textAlign: "right" }}>{sub}</div>}
      </div>
    </div>
  );
};

/** A line that draws from (x1,y1) to (x2,y2) with an S-curve, dots at both ends. */
export const Connector: React.FC<{ at: number; x1: number; y1: number; x2: number; y2: number; accent?: string; dur?: number }> =
  ({ at, x1, y1, x2, y2, accent = M.blue, dur = 0.45 }) => {
    const { ramp, sp } = useAnim();
    const k = ramp(at, dur, theme.ease.inOut);
    const a = sp(at, theme.spring.snappy), b = sp(at + dur, theme.spring.snappy);
    const mx = (x1 + x2) / 2;
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
        <path d={`M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} fill="none" stroke={M.line} strokeWidth={4} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        <circle cx={x1} cy={y1} r={9 * a} fill={accent} />
        <circle cx={x2} cy={y2} r={7 * b} fill={accent} />
      </svg>
    );
  };

/** Kicker pill + big title + Arabic subtitle, centred. */
export const Title: React.FC<{ at: number; kicker: string; title: string; sub?: string; subAt?: number; accent: string; top?: number }> =
  ({ at, kicker, title, sub, subAt, accent, top = 290 }) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <In at={at} y={20}>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 34, padding: "8px 24px", borderRadius: 999, color: accent, background: tint(accent, 0.1), direction: "ltr" }}>{kicker}</div>
      </In>
      <In at={at} delay={4} y={30}>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 104, letterSpacing: -2, color: M.text, lineHeight: 1.05 }}>{title}</div>
      </In>
      {sub && (
        <In at={subAt ?? at} delay={subAt ? 0 : 8} y={20}>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 50, color: M.muted, direction: "rtl" }}>{sub}</div>
        </In>
      )}
    </div>
  );

/** LA KAART → PIIRMI → VIIZA, right to left; `lit` = seconds at which each node fills. */
export const Timeline: React.FC<{ at: number; lit: [number?, number?, number?]; top?: number }> = ({ at, lit, top = 1520 }) => {
  const { frame, fps, sp } = useAnim();
  const colours = [M.blue, M.green, M.red];
  const names = ["LA KAART", "PIIRMI", "VIIZA"];
  // The bar grows from the previous lit node to the newest one.
  const filled = lit.filter((t) => t != null && frame >= t * fps).length;
  const lastAt = lit[Math.max(0, filled - 1)] ?? at;
  const width = lerp(Math.max(0, (filled - 2) / 2), Math.max(0, (filled - 1) / 2), sp(lastAt, theme.spring.smooth));
  return (
    <In at={at} y={30} style={{ position: "absolute", left: 130, right: 130, top }}>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 28, height: 6, borderRadius: 3, background: M.line }} />
        <div style={{ position: "absolute", right: 30, top: 28, height: 6, borderRadius: 3, background: colours[Math.max(0, filled - 1)], width: `calc(${width * 100}% - ${width * 60}px)` }} />
        <div style={{ display: "flex", justifyContent: "space-between", direction: "rtl" }}>
          {names.map((n, i) => {
            const on = lit[i] != null && frame >= (lit[i] as number) * fps;
            const k = on ? sp(lit[i] as number, theme.spring.snappy) : 0;
            return (
              <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 62, height: 62, borderRadius: "50%", boxSizing: "border-box", transform: `scale(${on ? lerp(0.7, 1, k) : 1})`,
                  background: on ? colours[i] : M.bg, border: `6px solid ${on ? colours[i] : M.line}`,
                }} />
                <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 32, color: on ? M.text : M.muted }}>{n}</div>
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};
