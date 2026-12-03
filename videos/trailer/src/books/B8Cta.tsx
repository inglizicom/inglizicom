// B8 · Call to action — all nine covers flip onto a shelf grid under "order
// your books now", then the WhatsApp order button lands and gets tapped. The
// number is the one printed in every book. (No site link, by request.)
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Book } from "../components/Book";
import { BCUE } from "./timing";

const GRID = ["lakaart", "piirmi", "viiza"].flatMap((lv) => ["book", "workbook", "vocab"].map((k) => `${lv}-${k}`));
const GREEN = "#25D366";

const ChatPhone: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z" fill="#fff" />
  </svg>
);

export const B8Cta: React.FC = () => {
  const { sp, ramp, breathe } = useAnim();
  const W = 168;
  const tap = ramp(BCUE.tap - 0.05, 0.4);
  const press = Math.sin(Math.min(1, tap * 1.6) * Math.PI) * (tap < 0.62 ? 1 : 0);
  const finger = ramp(BCUE.tap - 0.6, 0.55);
  const fingerOut = ramp(BCUE.tap + 0.3, 0.35, theme.ease.in);

  return (
    <AbsoluteFill>
      <At top={200}>
        <Words text="طلب الكتب ديالك *دابا*" at={BCUE.browse} size={86} />
      </At>

      <div style={{ position: "absolute", left: 540 - (3 * W + 2 * 40) / 2, top: 400, display: "grid", gridTemplateColumns: `repeat(3, ${W}px)`, columnGap: 40, rowGap: 22, direction: "rtl" }}>
        {GRID.map((src, i) => {
          const row = Math.floor(i / 3), col = i % 3;
          const p = sp(BCUE.browse + 0.1, theme.spring.smooth, (row + col) * 3);
          return (
            <div key={src} style={{ opacity: p > 0.02 ? 1 : 0, transform: `translateY(${lerp(80, 0, p)}px) scale(${breathe(i * 7, 0.008)})` }}>
              <Book src={src} width={W} depth={12} rotY={lerp(-90, -6, p)} />
            </div>
          );
        })}
      </div>

      <At top={1250}>
        <Enter at={BCUE.whatsapp - 0.05} y={160} s={0.4} r={-8} cfg={theme.spring.bouncy}>
          <div style={{ transform: `translate(${press * 8}px, ${press * 8}px) scale(${1 - press * 0.04})` }}>
            <Card at={BCUE.whatsapp - 0.05} fill={GREEN} color="#fff" radius={999} pad="14px 56px 22px"
              style={{ boxShadow: `${14 - press * 10}px ${14 - press * 10}px 0 ${theme.colors.ink}` }}>
              <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 24 }}>
                <ChatPhone size={78} />
                <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 76, lineHeight: 1.35 }}>طلب على الواتساب</span>
              </div>
            </Card>
          </div>
        </Enter>
      </At>
      <At top={1440}>
        <Enter at={BCUE.whatsapp + 0.3} y={30} s={0.9}>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 60, letterSpacing: 3, direction: "ltr" }}>0707 90 20 91</div>
        </Enter>
      </At>

      <div style={{
        position: "absolute", left: lerp(990, 850, finger), top: lerp(1720, 1300, finger), width: 90, height: 90, borderRadius: "50%",
        background: "rgba(20,20,20,0.85)", border: "6px solid #fff", boxSizing: "border-box",
        opacity: finger > 0 ? 1 - fingerOut : 0, transform: `scale(${1 - press * 0.2})`,
      }} />
      {tap > 0 && tap < 1 && (
        <div style={{
          position: "absolute", left: 895 - 100, top: 1345 - 100, width: 200, height: 200, borderRadius: "50%",
          border: `8px solid ${theme.colors.ink}`, opacity: 1 - tap, transform: `scale(${lerp(0.3, 1.8, tap)})`,
        }} />
      )}
    </AbsoluteFill>
  );
};
