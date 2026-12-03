// S1 · Hook — the fear of speaking. An alarm clock ticks while hesitant
// English speech bubbles pop up; on "الخوف" they get scribbled out and fall,
// the clock rings and its hands spin.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Scribble } from "../components/icons";
import { AlarmClock } from "../components/brand";

const BUBBLES = [
  { text: "Hello?", at: CUE.bubble1, left: 60, top: 300, r: -7, w: 330 },
  { text: "How are… um…", at: CUE.bubble2, left: 560, top: 250, r: 6, w: 470 },
  { text: "I… I…", at: CUE.bubble3, left: 80, top: 760, r: -4, w: 270 },
];

export const S1Hook: React.FC = () => {
  const { frame, fps, at, sp, ramp, breathe } = useAnim();

  // Clock: second hand ticks every half second until the fear beat, then everything spins.
  const beat = Math.round(fps / 2);
  const ticks = Math.min(Math.floor(frame / beat), Math.floor(at(CUE.fear) / beat));
  const tickSpring = sp(0, theme.spring.stamp, ticks * beat);
  const spin = ramp(CUE.fear, 0.9, theme.ease.inOut);
  const second = (ticks - 1 + tickSpring) * 30 + spin * 1080;
  const ring = frame >= at(CUE.fear) ? Math.sin(frame * 2.4) * Math.max(0, 1 - (frame - at(CUE.fear)) / 24) : 0;
  const clockIn = sp(0, theme.spring.bouncy);

  return (
    <AbsoluteFill>
      <At top={330}>
        <div style={{
          transform: `translateY(${lerp(120, 0, clockIn)}px) scale(${lerp(0.5, 1, clockIn) * breathe()}) rotate(${lerp(-18, 0, clockIn) + ring * 4}deg)`,
          opacity: Math.min(1, clockIn * 2),
        }}>
          <AlarmClock size={430} hour={300 + spin * 360} minute={60 + spin * 720} second={second} ring={ring} />
        </div>
      </At>

      {BUBBLES.map((b, i) => {
        const fall = ramp(CUE.fear + 0.55 + i * 0.05, 0.4, theme.ease.in);
        const scrib = ramp(CUE.fear + 0.05 + i * 0.08, 0.3);
        return (
          <div key={i} style={{
            position: "absolute", left: b.left, top: b.top,
            transform: `translateY(${fall * 420}px) rotate(${fall * (i % 2 ? 30 : -30)}deg)`, opacity: 1 - fall,
          }}>
            <Enter at={b.at} y={50} s={0.4} r={b.r * 3} cfg={theme.spring.bouncy} style={{ transform: `rotate(${b.r}deg)` }}>
              <div style={{ position: "relative", width: b.w }}>
                <Card at={b.at} pad="20px 34px" radius={40}>
                  <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 54, whiteSpace: "nowrap" }}>{b.text}</div>
                </Card>
                <div style={{
                  position: "absolute", bottom: -22, left: i === 1 ? undefined : 60, right: i === 1 ? 70 : undefined,
                  width: 40, height: 40, background: theme.colors.card, transform: "rotate(45deg)",
                  borderRight: `6px solid ${theme.colors.ink}`, borderBottom: `6px solid ${theme.colors.ink}`,
                }} />
                <Scribble width={b.w} height={110} draw={scrib} />
              </div>
            </Enter>
          </div>
        );
      })}

      <At top={1030}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          <Words text="شحال من مرة بغيتي" at={CUE.line1} size={92} />
          <Words text="تهضر بالإنجليزية…" at={CUE.line2} size={92} />
          <div style={{ transform: `translateX(${frame >= at(CUE.fear) ? Math.sin(frame * 2.2) * 10 * Math.max(0, 1 - (frame - at(CUE.fear)) / 18) : 0}px)` }}>
            <Words text="وحبسك *الخوف*؟" at={CUE.fear - 0.25} size={126} per={4} />
          </div>
        </div>
      </At>
    </AbsoluteFill>
  );
};
