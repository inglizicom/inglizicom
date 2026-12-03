// real/parts.tsx — the visual system of "Books · real": a dark cinematic
// world, real footage in one big rounded card (720p stock stays sharp at this
// size) over a blurred, darkened copy of itself, clean white Arabic captions
// with one yellow word, glass pills, and a small white logo. Motion is calm:
// smooth springs, no bounce, dissolves between scenes.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { LOGO, logoSize } from "../components/brand";

export const RC = {
  bg: "#0C0E13",
  text: "#FFFFFF",
  dim: "rgba(255,255,255,0.62)",
  glass: "rgba(255,255,255,0.10)",
  line: "rgba(255,255,255,0.16)",
  hero: theme.colors.hero,
  whatsapp: "#25D366",
};
export const CARD = { left: 80, top: 360, size: 920, radius: 46 };

export type Seg = { src: string; from: number; to: number };

/** Plays pre-trimmed clips (public/clips) back to back over absolute windows. */
const Segments: React.FC<{ segs: Seg[]; style?: React.CSSProperties; zoom?: [number, number] }> = ({ segs, style, zoom = [1.03, 1.12] }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  return (
    <>
      {segs.map((s, i) => {
        const a = Math.round(s.from * fps), b = Math.round(s.to * fps);
        const k = interpolate(frame, [a, b], zoom, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a)} layout="none">
            <AbsoluteFill style={{ overflow: "hidden" }}>
              <OffthreadVideo src={staticFile(`clips/${s.src}.mp4`)} muted
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`, ...style }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

/** Full-screen backdrop: blurred, darkened footage, or the plain dark world with a glow. */
export const Backdrop: React.FC<{ segs?: Seg[]; glow?: string }> = ({ segs, glow }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: RC.bg }}>
      {segs && <Segments segs={segs} zoom={[1.35, 1.45]} style={{ filter: "blur(46px) brightness(0.42) saturate(1.15)" }} />}
      {glow && (
        <div style={{
          position: "absolute", left: -300, top: 500 + Math.sin(frame / 50) * 40, width: 1680, height: 1100,
          background: `radial-gradient(ellipse at center, ${glow}55, transparent 62%)`,
        }} />
      )}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(12,14,19,0.55), transparent 22%, transparent 60%, rgba(12,14,19,0.85))" }} />
    </AbsoluteFill>
  );
};

/** The footage card. Enters with a calm rise; clips cut inside it. */
export const ClipCard: React.FC<{ segs: Seg[]; at: number; children?: React.ReactNode }> = ({ segs, at, children }) => {
  const { sp, breathe } = useAnim();
  const p = sp(at, theme.spring.smooth);
  return (
    <div style={{
      position: "absolute", left: CARD.left, top: CARD.top, width: CARD.size, height: CARD.size,
      opacity: Math.min(1, p * 1.6), transform: `translateY(${lerp(60, 0, p)}px) scale(${lerp(0.94, 1, p) * breathe(0, 0.006)})`,
    }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: CARD.radius, overflow: "hidden",
        boxShadow: "0 50px 100px -30px rgba(0,0,0,0.8), 0 0 0 2px rgba(255,255,255,0.10)",
      }}>
        <Segments segs={segs} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.25), transparent 30%, transparent 75%, rgba(0,0,0,0.35))" }} />
      </div>
      {children}
    </div>
  );
};

/** White caption, word by word; `*word*` is set in yellow. Fades out at `until`. */
export const Cap: React.FC<{
  text: string; at: number; until?: number; size?: number; top: number; weight?: number; color?: string; lang?: "ar" | "en";
}> = ({ text, at, until, size = 84, top, weight = 900, color = RC.text, lang = "ar" }) => {
  const { sp, exit } = useAnim();
  const e = until == null ? 0 : exit(until, 7);
  return (
    <div style={{
      position: "absolute", left: 40, right: 40, top, display: "flex", justifyContent: "center", flexWrap: "wrap",
      direction: lang === "ar" ? "rtl" : "ltr", columnGap: Math.round(size * 0.24),
      fontFamily: lang === "ar" ? theme.fonts.ar : theme.fonts.en, fontWeight: weight, fontSize: size, lineHeight: 1.35,
      color, opacity: 1 - e, transform: `translateY(${-24 * e}px)`, textShadow: "0 6px 30px rgba(0,0,0,0.45)",
    }}>
      {text.split(" ").map((tok, i) => {
        const m = tok.match(/^\*(.+?)\*(.*)$/);
        const p = sp(at, theme.spring.smooth, i * 3);
        return (
          <span key={i} style={{
            display: "inline-block", opacity: Math.min(1, p * 1.4),
            transform: `translateY(${lerp(size * 0.32, 0, p)}px)`, filter: p < 0.6 ? `blur(${(0.6 - p) * 10}px)` : undefined,
            color: m ? RC.hero : undefined,
          }}>{m ? m[1] : tok}{m ? m[2] : ""}</span>
        );
      })}
    </div>
  );
};

/** Frosted pill (labels, chips). */
export const Pill: React.FC<{ at: number; until?: number; children: React.ReactNode; style?: React.CSSProperties; strong?: boolean }> =
  ({ at, until, children, style, strong }) => {
    const { sp, exit } = useAnim();
    const p = sp(at, theme.spring.smooth);
    const e = until == null ? 0 : exit(until, 6);
    return (
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 14, padding: "10px 28px 14px", borderRadius: 999,
        background: strong ? RC.hero : "rgba(20,22,28,0.55)", color: strong ? "#111" : RC.text,
        border: strong ? "none" : `2px solid ${RC.line}`, backdropFilter: "blur(14px)",
        fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 44, whiteSpace: "nowrap",
        opacity: Math.min(1, p * 1.5) * (1 - e), transform: `translateY(${lerp(24, 0, p) - 16 * e}px) scale(${lerp(0.92, 1, p)})`,
        ...style,
      }}>{children}</div>
    );
  };

/** Small white logo, top centre, on every frame. */
export const LogoBug: React.FC = () => {
  const { sp } = useAnim();
  const W = 300;
  const { scale, height } = logoSize(W);
  const p = sp(0.2, theme.spring.smooth);
  return (
    <div style={{ position: "absolute", left: 540 - W / 2, top: 150, width: W, height, opacity: 0.92 * p, overflow: "hidden" }}>
      <Img src={staticFile("logo.png")} style={{
        position: "absolute", width: 512 * scale, height: 512 * scale, maxWidth: "none",
        left: -LOGO.bbox[0] * scale, top: -LOGO.bbox[1] * scale, filter: "invert(1)",
      }} />
    </div>
  );
};

/** Scene wrapper: dissolve in (with a slight settle) and out. */
export const Dissolve: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = Math.round(from * fps), b = Math.round(to * fps);
  const o = interpolate(frame, [a, a + 8, b - 6, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(frame, [a, a + 12], [1.04, 1], { easing: theme.ease.out, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
