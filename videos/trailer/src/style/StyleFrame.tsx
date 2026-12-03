// StyleFrame.tsx — one still of the same beat (LA KAART) in three motion-
// graphics directions built only from symbols, cards and lines, so the user
// can pick a look before a whole video is animated in it.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BookOpen, Headphones, Sprout } from "lucide-react";
import { theme } from "../theme";
import { Book } from "../components/Book";
import { LOGO, logoSize } from "../components/brand";

type Variant = "light" | "dark" | "brand";
const V = {
  light: {
    bg: "#F6F7FB", grid: "radial-gradient(circle, #D9DEEA 1.6px, transparent 1.6px)",
    card: "#FFFFFF", border: "#E4E8F1", shadow: "0 18px 40px -18px rgba(20,30,80,0.22)",
    text: "#0E1838", muted: "#6B7591", accent: "#2B36C9", iconBg: "#EEF0FF", line: "#C9D0E2", logo: "none",
  },
  dark: {
    bg: "#0A0C12", grid: "radial-gradient(circle, rgba(255,255,255,0.07) 1.6px, transparent 1.6px)",
    card: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.12)", shadow: "0 20px 50px -20px rgba(0,0,0,0.8)",
    text: "#F5F7FF", muted: "#97A0BC", accent: "#7C86FF", iconBg: "rgba(124,134,255,0.16)", line: "rgba(255,255,255,0.22)", logo: "invert(1)",
  },
  brand: {
    bg: "#2B36C9", grid: "radial-gradient(circle, rgba(255,255,255,0.12) 1.6px, transparent 1.6px)",
    card: "#FFFFFF", border: "transparent", shadow: "0 22px 44px -18px rgba(5,10,60,0.55)",
    text: "#0B1B4D", muted: "#5D6890", accent: "#2B36C9", iconBg: "#FFC72C", line: "rgba(255,255,255,0.55)", logo: "invert(1)",
  },
} as const;

const CARDS = [
  { Icon: Sprout, title: "من الصفر", sub: "A0 → A1", y: 720 },
  { Icon: BookOpen, title: "19 درس", sub: "مع تمارين لكل درس", y: 935 },
  { Icon: Headphones, title: "صوت لكل جملة", sub: "غير بسكان الكود", y: 1150 },
];

export const StyleFrame: React.FC<{ variant: Variant }> = ({ variant }) => {
  const c = V[variant];
  const { scale, height } = logoSize(280);
  const onBrand = variant === "brand";
  return (
    <AbsoluteFill style={{ background: c.bg }}>
      <AbsoluteFill style={{ backgroundImage: c.grid, backgroundSize: "36px 36px", opacity: 0.9 }} />
      {variant === "dark" && <div style={{ position: "absolute", left: -200, top: 600, width: 1100, height: 900, background: "radial-gradient(ellipse, rgba(90,100,255,0.28), transparent 65%)" }} />}

      <div style={{ position: "absolute", left: 400, top: 110, width: 280, height, overflow: "hidden" }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", width: 512 * scale, height: 512 * scale, maxWidth: "none", left: -LOGO.bbox[0] * scale, top: -LOGO.bbox[1] * scale, filter: c.logo }} />
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{
          fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 34, padding: "8px 24px", borderRadius: 999, direction: "ltr",
          color: onBrand ? "#0B1B4D" : c.accent, background: onBrand ? "#FFC72C" : c.iconBg,
        }}>Level 1 · A0 → A1</div>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 96, letterSpacing: -2, color: onBrand ? "#fff" : c.text, lineHeight: 1.05 }}>LA KAART</div>
        <div style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 50, color: onBrand ? "rgba(255,255,255,0.8)" : c.muted, direction: "rtl" }}>المستوى الأول · كتبدا من الصفر</div>
      </div>

      {/* connector lines: book → cards */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {CARDS.map((k, i) => {
          const y1 = 860 + i * 130, y2 = k.y + 85;
          return (
            <g key={i}>
              <path d={`M465 ${y1} C 515 ${y1}, 520 ${y2}, 572 ${y2}`} fill="none" stroke={c.line} strokeWidth={4} strokeLinecap="round" />
              <circle cx={465} cy={y1} r={9} fill={onBrand ? "#FFC72C" : c.accent} />
              <circle cx={572} cy={y2} r={7} fill={onBrand ? "#fff" : c.accent} />
            </g>
          );
        })}
      </svg>

      <div style={{ position: "absolute", left: 80, top: 760 }}>
        <Book src="lakaart-book" width={370} depth={26} rotY={-16} />
      </div>

      {CARDS.map(({ Icon, title, sub, y }) => (
        <div key={title} style={{
          position: "absolute", left: 580, width: 430, top: y, height: 170, boxSizing: "border-box", padding: "0 26px",
          display: "flex", direction: "rtl", alignItems: "center", gap: 22, borderRadius: 30,
          background: c.card, border: `2px solid ${c.border}`, boxShadow: c.shadow, backdropFilter: "blur(12px)",
        }}>
          <div style={{ width: 92, height: 92, borderRadius: 24, background: c.iconBg, display: "grid", placeItems: "center", flex: "none" }}>
            <Icon size={50} color={onBrand ? "#0B1B4D" : c.accent} strokeWidth={2.2} />
          </div>
          <div>
            <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 46, color: c.text, lineHeight: 1.3 }}>{title}</div>
            <div style={{ fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 30, color: c.muted, lineHeight: 1.3 }}>{sub}</div>
          </div>
        </div>
      ))}

      {/* level timeline */}
      <div style={{ position: "absolute", left: 120, right: 120, top: 1470 }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 28, height: 6, borderRadius: 3, background: c.line }} />
        <div style={{ position: "absolute", right: 30, width: "16%", top: 28, height: 6, borderRadius: 3, background: onBrand ? "#FFC72C" : c.accent }} />
        <div style={{ display: "flex", justifyContent: "space-between", direction: "rtl" }}>
          {["LA KAART", "PIIRMI", "VIIZA"].map((n, i) => (
            <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 62, height: 62, borderRadius: "50%", boxSizing: "border-box",
                background: i === 0 ? (onBrand ? "#FFC72C" : c.accent) : c.bg, border: `6px solid ${i === 0 ? (onBrand ? "#FFC72C" : c.accent) : c.line}`,
              }} />
              <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 32, color: i === 0 ? (onBrand ? "#fff" : c.text) : c.muted }}>{n}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
