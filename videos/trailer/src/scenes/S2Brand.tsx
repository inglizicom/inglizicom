// S2 · Brand — the logo is slammed onto the paper like a rubber stamp (ink
// ring + splatter, camera shake, the beat drops), then two cards answer the
// fear: English got easy, and it's explained in Arabic.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { LOGO, LogoPart, logoSize } from "../components/brand";

const SPLATS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.3;
  return { a, d: 380 + (i * 53) % 160, r: 10 + (i * 7) % 16 };
});

export const S2Brand: React.FC = () => {
  const { frame, at, sp, ramp, breathe, float } = useAnim();
  const W = 940;
  const { scale, height } = logoSize(W);
  const p = sp(CUE.logo - 0.12, theme.spring.stamp);
  const land = CUE.logo;
  const ringK = ramp(land, 0.6);
  const splat = ramp(land, 0.45);
  const settled = frame > at(land) + 10;

  return (
    <AbsoluteFill>
      <At top={420}>
        <div style={{ position: "relative", width: W, height }}>
          {/* ink ring + splatter from the impact */}
          <div style={{
            position: "absolute", left: W / 2 - 300, top: height / 2 - 300, width: 600, height: 600, borderRadius: "50%",
            border: `${lerp(26, 2, ringK)}px solid ${theme.colors.ink}`, opacity: ringK > 0 ? 0.5 * (1 - ringK) : 0,
            transform: `scale(${lerp(0.4, 1.9, ringK)})`,
          }} />
          {SPLATS.map((s, i) => (
            <div key={i} style={{
              position: "absolute", left: W / 2 + Math.cos(s.a) * s.d * splat - s.r, top: height / 2 + Math.sin(s.a) * s.d * 0.55 * splat - s.r,
              width: s.r * 2, height: s.r * 2, borderRadius: "50%", background: theme.colors.ink,
              opacity: splat > 0 ? 1 - splat : 0, transform: `scale(${1 - splat * 0.5})`,
            }} />
          ))}
          <div style={{
            position: "absolute", inset: 0, opacity: Math.min(1, p * 4),
            transform: `scale(${lerp(2.3, 1, p) * (settled ? breathe(0, 0.008) : 1)}) rotate(${lerp(-9, 0, p)}deg) translateY(${settled ? float(0, 4) : 0}px)`,
          }}>
            <LogoPart region={LOGO.bbox} scale={scale} />
          </div>
        </div>
      </At>

      <At top={880}>
        <Enter at={CUE.easy} y={140} s={0.85} r={-8} cfg={theme.spring.smooth} style={{ transform: "rotate(-2deg)" }}>
          <Card at={CUE.easy} pad="20px 56px 26px">
            <Words text="الإنجليزية ولات *ساهلة*" at={CUE.easy + 0.05} size={92} />
          </Card>
        </Enter>
      </At>

      <At top={1170}>
        <Enter at={CUE.arabic} y={140} s={0.85} r={8} cfg={theme.spring.smooth} style={{ transform: "rotate(2deg)" }}>
          <Card at={CUE.arabic} fill={theme.colors.ink} color={theme.colors.card} pad="18px 44px 24px">
            <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 30 }}>
              <Words text="وبشرح بالعربية" at={CUE.arabic + 0.05} size={84} color={theme.colors.card} />
              <Enter at={CUE.arabic + 0.35} y={0} s={0.3} r={-30} cfg={theme.spring.bouncy}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "6px 22px", borderRadius: 999,
                  border: `5px solid ${theme.colors.card}`, fontSize: 56, fontWeight: 900, direction: "ltr",
                }}>
                  <span style={{ fontFamily: theme.fonts.en }}>A</span>
                  <span style={{ fontFamily: theme.fonts.en, fontSize: 40 }}>⇄</span>
                  <span style={{ fontFamily: theme.fonts.ar }}>ع</span>
                </div>
              </Enter>
            </div>
          </Card>
        </Enter>
      </At>
    </AbsoluteFill>
  );
};
