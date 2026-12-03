// S7 · Call to action — the logo assembles piece by piece (wordmark wipes in,
// Big Ben springs up, the Arabic band slides in, ".كوم" pops), then a yellow
// "بدا اليوم" button lands, gets tapped, and the frame holds on the brand.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter } from "../components/kit";
import { ArrowLeft } from "../components/icons";
import { LOGO, LogoPart, logoSize } from "../components/brand";

export const S7Cta: React.FC = () => {
  const { frame, sp, ramp, breathe, float } = useAnim();
  const W = 840;
  const { scale, height } = logoSize(W);
  const word = ramp(CUE.brand, 0.55);
  const tower = sp(CUE.brand + 0.4, theme.spring.bouncy);
  const band = sp(CUE.academy - 0.05, theme.spring.smooth);
  const kom = sp(CUE.academy + 0.45, theme.spring.bouncy);

  const tap = ramp(CUE.tap - 0.05, 0.4);
  const press = Math.sin(Math.min(1, tap * 1.6) * Math.PI) * (tap < 0.62 ? 1 : 0);
  const finger = ramp(CUE.tap - 0.6, 0.55);
  const fingerOut = ramp(CUE.tap + 0.3, 0.35, theme.ease.in);

  return (
    <AbsoluteFill>
      {/* slow sunburst behind the logo */}
      <div style={{ position: "absolute", left: 540, top: 690, opacity: 0.035 * ramp(CUE.brand, 1), transform: `rotate(${frame * 0.15}deg)` }}>
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} style={{
            position: "absolute", left: -10, top: 0, width: 20, height: 1000, background: theme.colors.ink,
            transformOrigin: "50% 0%", transform: `rotate(${i * 15}deg)`, borderRadius: 10,
          }} />
        ))}
      </div>

      <At top={520}>
        <div style={{ position: "relative", width: W, height, transform: `scale(${breathe(0, 0.008)}) translateY(${float(0, 5)}px)` }}>
          <LogoPart region={LOGO.word} scale={scale}
            style={{ transform: `translateX(${lerp(-60, 0, word)}px)` }}
            inner={{ clipPath: `inset(0 ${100 - word * 100}% 0 0)` }} />
          <LogoPart region={LOGO.tower} scale={scale}
            style={{ opacity: Math.min(1, tower * 2), transform: `translateY(${lerp(280, 0, tower)}px) rotate(${lerp(14, 0, tower)}deg)`, transformOrigin: "50% 100%" }} />
          <LogoPart region={LOGO.band} scale={scale}
            style={{ opacity: Math.min(1, band * 2), transform: `translateX(${lerp(320, 0, band)}px)` }}
            inner={{ clipPath: `inset(0 0 0 ${100 - band * 100}%)` }} />
          <LogoPart region={LOGO.kom} scale={scale}
            style={{ opacity: Math.min(1, kom * 2), transform: `scale(${kom}) rotate(${lerp(-25, 0, kom)}deg)` }} />
        </div>
      </At>

      <At top={1060}>
        <Enter at={CUE.cta - 0.05} y={160} s={0.4} r={-8} cfg={theme.spring.bouncy}>
          <div style={{ transform: `translate(${press * 8}px, ${press * 8}px) scale(${1 - press * 0.04})` }}>
            <Card at={CUE.cta - 0.05} fill={theme.colors.hero} radius={999} pad="18px 70px 26px"
              style={{ boxShadow: `${14 - press * 10}px ${14 - press * 10}px 0 ${theme.colors.ink}, 0 0 ${80 * ramp(CUE.cta + 0.3, 0.6)}px ${theme.colors.hero}88` }}>
              <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 26 }}>
                <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 96, lineHeight: 1.3 }}>بدا اليوم</span>
                <div style={{ transform: `translateX(${Math.sin(frame / 6) * 8}px)` }}><ArrowLeft size={84} /></div>
              </div>
            </Card>
          </div>
        </Enter>
      </At>

      <At top={1290}>
        <Enter at={CUE.cta + 0.25} y={40} s={0.9}>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 56, letterSpacing: 2 }}>inglizi.com</div>
        </Enter>
      </At>

      {/* tap: a fingertip comes in, presses, ripples */}
      <div style={{
        position: "absolute", left: lerp(120, 300, finger), top: lerp(1650, 1150, finger),
        width: 90, height: 90, borderRadius: "50%", background: "rgba(20,20,20,0.85)", border: "6px solid #fff",
        boxSizing: "border-box", opacity: finger > 0 ? 1 - fingerOut : 0, transform: `scale(${1 - press * 0.2})`,
      }} />
      {tap > 0 && tap < 1 && (
        <div style={{
          position: "absolute", left: 345 - 100, top: 1195 - 100, width: 200, height: 200, borderRadius: "50%",
          border: `8px solid ${theme.colors.ink}`, opacity: 1 - tap, transform: `scale(${lerp(0.3, 1.8, tap)})`,
        }} />
      )}
    </AbsoluteFill>
  );
};
