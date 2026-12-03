// B7 · Arabic explanations + audio — the camera dives into a real lesson
// page, first to its Arabic explanations, then to the QR code in the header,
// which gets scanned; a phone slides in and plays the sentence.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Page } from "../components/Book";
import { Play } from "../components/icons";
import { BCUE } from "./timing";

const PW = 760, PH = PW * 1.414, LEFT = 160, TOP = 470;
// Focus points in page pixels: the Arabic heading block, then the header QR code.
const FOCUS_AR = { x: PW * 0.72, y: PH * 0.2, s: 1.55 };
const FOCUS_QR = { x: PW * 0.957, y: PH * 0.026, s: 2.7 };
const VIEW = { x: 540 - LEFT, y: 900 - TOP };
const BARS = Array.from({ length: 22 }, (_, i) => 0.3 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.5)) * 0.7);

export const B7Audio: React.FC = () => {
  const { frame, sp, ramp, exit } = useAnim();
  const k1 = ramp(BCUE.arabic + 0.2, 0.9, theme.ease.inOut);
  const k2 = ramp(BCUE.sound, 0.8, theme.ease.inOut);
  const s = lerp(lerp(1, FOCUS_AR.s, k1), FOCUS_QR.s, k2);
  const fx = lerp(FOCUS_AR.x, FOCUS_QR.x, k2), fy = lerp(FOCUS_AR.y, FOCUS_QR.y, k2);
  const tx = lerp(0, VIEW.x - s * fx, Math.max(k1, k2)), ty = lerp(0, VIEW.y - s * fy, Math.max(k1, k2));
  const scan = ramp(BCUE.scan - 0.4, 0.6);
  const scanLine = (Math.sin(frame / 4) + 1) / 2;
  const scanned = sp(BCUE.scan + 0.2, theme.spring.bouncy);
  const playing = ramp(BCUE.scan + 0.5, 1.2, theme.ease.inOut);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: LEFT, top: TOP, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s}) rotate(${lerp(-3, 0, k1)}deg)` }}>
        <Enter at={BCUE.cut6 + 0.1} y={300} s={0.9} r={6} cfg={theme.spring.smooth}>
          <Page src="lakaart-p03" width={PW}>
            {/* scanner brackets around the QR */}
            <div style={{
              position: "absolute", left: PW * 0.918, top: PH * 0.0, width: PW * 0.078, height: PW * 0.078,
              opacity: scan, transform: `scale(${lerp(1.6, 1, scan)})`,
            }}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
                <div key={i} style={{
                  position: "absolute", width: "34%", height: "34%", [cx ? "right" : "left"]: -4, [cy ? "bottom" : "top"]: -4,
                  borderColor: theme.colors.hero, borderStyle: "solid", borderWidth: 0,
                  [`border${cy ? "Bottom" : "Top"}Width`]: 3, [`border${cx ? "Right" : "Left"}Width`]: 3,
                } as React.CSSProperties} />
              ))}
              <div style={{ position: "absolute", left: 0, right: 0, top: `${scanLine * 100}%`, height: 2, background: theme.colors.hero, opacity: 1 - scanned }} />
            </div>
          </Page>
        </Enter>
      </div>

      <At top={190}>
        <div style={{ position: "relative", width: 1080, height: 150 }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - exit(BCUE.sound, 8), transform: `translateY(${-40 * exit(BCUE.sound, 8)}px)` }}>
            <Words text="الشرح *بالعربية*" at={BCUE.arabic} size={100} />
          </div>
          <div style={{ position: "absolute", inset: 0 }}>
            <Words text="والصوت ديال كل جملة" at={BCUE.sound} size={84} />
          </div>
        </div>
      </At>

      {/* phone playing the sentence */}
      <div style={{ position: "absolute", left: 520, top: 1150 }}>
        <Enter at={BCUE.scan + 0.15} x={300} y={300} s={0.7} r={-14} cfg={theme.spring.smooth} style={{ transform: "rotate(-5deg)" }}>
          <Card at={BCUE.scan + 0.15} pad="26px 30px 30px" radius={48} style={{ width: 460, boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, direction: "ltr" }}>
              <div style={{ width: 92, height: 92, borderRadius: "50%", background: theme.colors.ink, display: "grid", placeItems: "center", flex: "none", position: "relative" }}>
                <Play size={48} />
                {[0, 1].map((i) => {
                  const r = ((frame / 18 + i * 0.5) % 1);
                  return <div key={i} style={{ position: "absolute", inset: -6, borderRadius: "50%", border: `4px solid ${theme.colors.ink}`, opacity: playing > 0 ? (1 - r) * 0.6 : 0, transform: `scale(${1 + r * 0.8})` }} />;
                })}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, height: 80, flex: 1 }}>
                {BARS.map((h, i) => {
                  const on = i / BARS.length < playing;
                  return <div key={i} style={{ flex: 1, height: `${h * 100 * (on ? 1 + Math.sin(frame * 1.1 + i) * 0.2 : 1)}%`, borderRadius: 5, background: on ? theme.colors.ink : "#CFC6B4" }} />;
                })}
              </div>
            </div>
            <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 52 }}>Hello!</span>
              <span style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 44, color: theme.colors.dim }}>مرحبا</span>
            </div>
          </Card>
        </Enter>
      </div>

      <At top={330}>
        <Enter at={BCUE.scan} y={30} s={0.6} cfg={theme.spring.bouncy}>
          <div style={{
            display: "flex", direction: "rtl", alignItems: "center", gap: 12, padding: "6px 26px 10px", borderRadius: 999,
            background: theme.colors.ink, color: theme.colors.card, fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 48,
          }}>
            غير بسكان ديال الكود
            <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={theme.colors.card} strokeWidth={2.4} strokeLinecap="round">
              <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />
            </svg>
          </div>
        </Enter>
      </At>
    </AbsoluteFill>
  );
};
