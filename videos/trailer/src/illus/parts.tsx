// illus/parts.tsx — the visual system of "Books · illustrated": full-bleed
// flat-vector illustrations (scripts/make-illustration.mjs, style A) with a
// slow camera drift, a cream fade at the top that carries the caption, navy
// type with the key word on a saffron pill, and Moroccan-arch reveals between
// sections. Palette = the illustrations' own: navy, saffron, cream, terracotta.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { LOGO, logoSize } from "../components/brand";

export const IC = {
  cream: "#F6EBD7",
  navy: "#1B2A6B",
  saffron: "#FFC72C",
  terracotta: "#D9774B",
  whatsapp: "#25D366",
};

/**
 * The whole illustration (2:3) at full width, sitting under a cream band that
 * holds the logo and caption; its top edge melts into the band. A gentle drift
 * keeps it alive without cropping the composition.
 */
export const Illus: React.FC<{ src: string; from: number; to: number; drift?: [number, number]; origin?: string }> =
  ({ src, from, to, drift = [1.0, 1.06], origin = "50% 65%" }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const k = interpolate(frame, [from * fps, to * fps], drift, { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ background: IC.cream, overflow: "hidden" }}>
        <Img src={staticFile(`illus/${src}.png`)} style={{
          position: "absolute", left: 0, top: 330, width: 1080, height: 1620,
          transform: `scale(${k})`, transformOrigin: origin,
        }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 560, background: `linear-gradient(180deg, ${IC.cream} 0%, ${IC.cream} 62%, ${IC.cream}00 100%)` }} />
      </AbsoluteFill>
    );
  };

/** Flat cream stage with two soft geometric shapes, for the product (mockup) scenes. */
export const Stage: React.FC<{ accent?: string }> = ({ accent = IC.saffron }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: IC.cream, overflow: "hidden" }}>
      <div style={{
        position: "absolute", left: 140, top: 560 + Math.sin(frame / 60) * 10, width: 800, height: 1000,
        borderRadius: "400px 400px 0 0", background: accent, opacity: 0.9,
      }} />
      <div style={{
        position: "absolute", left: -180, top: 1380, width: 1440, height: 700, borderRadius: "50%", background: IC.navy, opacity: 0.08,
      }} />
    </AbsoluteFill>
  );
};

/** Navy caption, word by word; `*word*` sits on a saffron pill. */
export const Cap: React.FC<{ text: string; at: number; until?: number; top?: number; size?: number; lang?: "ar" | "en" }> =
  ({ text, at, until, top = 250, size = 82, lang = "ar" }) => {
    const { sp, exit } = useAnim();
    const e = until == null ? 0 : exit(until, 7);
    return (
      <div style={{
        position: "absolute", left: 50, right: 50, top, display: "flex", justifyContent: "center", flexWrap: "wrap",
        direction: lang === "ar" ? "rtl" : "ltr", columnGap: Math.round(size * 0.22), rowGap: 6,
        fontFamily: lang === "ar" ? theme.fonts.ar : theme.fonts.en, fontWeight: 900, fontSize: size, lineHeight: 1.4,
        color: IC.navy, opacity: 1 - e, transform: `translateY(${-20 * e}px)`,
      }}>
        {text.split(" ").map((tok, i) => {
          const m = tok.match(/^\*(.+?)\*(.*)$/);
          const p = sp(at, theme.spring.smooth, i * 3);
          const pill = m ? sp(at, theme.spring.smooth, i * 3 + 5) : 0;
          return (
            <span key={i} style={{
              position: "relative", display: "inline-block", zIndex: 0, opacity: Math.min(1, p * 1.5),
              transform: `translateY(${lerp(size * 0.35, 0, p)}px)`, padding: m ? "0 0.18em" : undefined,
            }}>
              {m && <span style={{
                position: "absolute", inset: "0.12em 0 0.08em", borderRadius: "0.3em", background: IC.saffron, zIndex: -1,
                transform: `scaleX(${pill})`, transformOrigin: lang === "ar" ? "100% 50%" : "0% 50%",
              }} />}
              {m ? m[1] : tok}{m ? m[2] : ""}
            </span>
          );
        })}
      </div>
    );
  };

/** Navy pill (chips, labels). */
export const Pill: React.FC<{ at: number; until?: number; children: React.ReactNode; style?: React.CSSProperties }> =
  ({ at, until, children, style }) => {
    const { sp, exit } = useAnim();
    const p = sp(at, theme.spring.smooth);
    const e = until == null ? 0 : exit(until, 6);
    return (
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 30px 14px", borderRadius: 999,
        background: IC.navy, color: IC.cream, fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 46, whiteSpace: "nowrap",
        boxShadow: "0 14px 30px -12px rgba(27,42,107,0.6)",
        opacity: Math.min(1, p * 1.5) * (1 - e), transform: `translateY(${lerp(24, 0, p) - 14 * e}px) scale(${lerp(0.9, 1, p)})`,
        ...style,
      }}>{children}</div>
    );
  };

/** The logo, small, top centre, tinted navy. */
export const LogoBug: React.FC = () => {
  const { sp } = useAnim();
  const W = 280;
  const { scale, height } = logoSize(W);
  return (
    <div style={{ position: "absolute", left: 540 - W / 2, top: 110, width: W, height, overflow: "hidden", opacity: sp(0.15, theme.spring.smooth) }}>
      <Img src={staticFile("logo.png")} style={{
        position: "absolute", width: 512 * scale, height: 512 * scale, maxWidth: "none",
        left: -LOGO.bbox[0] * scale, top: -LOGO.bbox[1] * scale,
      }} />
    </div>
  );
};

/** Section entrance: the scene grows out of a Moroccan arch, or simply dissolves in. */
export const Reveal: React.FC<{ at: number; kind: "arch" | "fade" | "cut"; children: React.ReactNode }> = ({ at, kind, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = Math.round(at * fps);
  if (kind === "cut") return <AbsoluteFill>{children}</AbsoluteFill>;
  if (kind === "fade") {
    const o = interpolate(frame, [a, a + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
  }
  const k = interpolate(frame, [a, a + 18], [0, 1], { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (k >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const w = lerp(120, 2300, k), h = lerp(170, 3400, k), base = lerp(1250, 2600, k);
  // Insets are clamped at 0 (negative values aren't reliable); once the arch
  // outgrows the frame the browser scales the radius down to a full-width dome.
  const left = Math.max(0, 540 - w / 2), right = left, top = Math.max(0, base - h), bottom = Math.max(0, 1920 - base);
  const clip = `inset(${top}px ${right}px ${bottom}px ${left}px round ${w / 2}px ${w / 2}px 0 0)`;
  return (
    <AbsoluteFill style={{ clipPath: clip }}>
      <AbsoluteFill style={{ transform: `scale(${lerp(1.08, 1, k)})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
