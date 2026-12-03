// Reel.tsx — "Level test" Instagram Reel (1080×1920). Curiosity first (what's
// your level? A2 or B1?), then the real Inglizi level test in a phone, the
// real result (B1), the benefit (no lessons too easy or too hard), and the CTA.
// White dot-grid canvas, navy/blue accents, red only for emphasis. All copy is
// verbatim from the founder's voice-over (timing.ts → VO_LINES).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { X } from "lucide-react";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { SoundBed, type Sfx } from "../components/sound";
import { Canvas, Caption, In, M, tint } from "../motion/parts";
import { Phone, SCREEN_H, SCREEN_W, type Screen, type Tap } from "./Phone";
import { DURATION_S, R } from "./timing";

const NAVY = "#14215A";
const LADDER = ["A0", "A1", "A2", "B1", "B2", "C1"];

/** Show children only inside [from, to) seconds, with a short fade at both ends. */
const Window: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const { frame, at } = useAnim();
  if (frame < at(from) || frame >= at(to)) return null;
  const o = Math.min(1, (frame - at(from)) / 4, (at(to) - frame) / 5);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/* ── 0–7.8 s · Hook + problem: the level ladder and a vague "average" ─────── */
const Hook: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const fuzz = sp(R.average, theme.spring.smooth);
  // A question mark hops along the ladder: nobody knows where they sit.
  const hop = Math.floor(frame / 9) % 4;
  const qx = [1, 3, 2, 4][hop];
  return (
    <Window from={0} to={R.which}>
      <Caption text="إلا سولتك شنو هو *المستوى* ديالك فاللغة الإنجليزية؟" at={R.hook} until={R.answer - 0.05} size={78} top={300} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 860, display: "flex", justifyContent: "space-between", direction: "ltr" }}>
        {LADDER.map((l, i) => (
          <In key={l} at={R.hook + 0.05} delay={i * 2} y={40} s={0.7}>
            <div style={{
              width: 128, height: 128, borderRadius: 32, display: "grid", placeItems: "center",
              background: M.card, border: `3px solid ${M.border}`, boxShadow: M.shadow,
              fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 46, color: NAVY,
            }}>{l}</div>
          </In>
        ))}
      </div>
      {/* the hopping "?" until the answer comes */}
      {frame < at(R.average) && (
        <div style={{
          position: "absolute", top: 760, left: 90 + qx * ((900 - 128) / 5) + 64 - 40, width: 80, height: 80, borderRadius: 40,
          background: M.blue, color: "#fff", display: "grid", placeItems: "center", fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 52,
          opacity: Math.min(1, sp(R.level, theme.spring.snappy) * 1.5), transform: `translateY(${Math.abs(Math.sin(frame / 9 * Math.PI)) * -14}px)`,
        }}>?</div>
      )}
      {/* "average": a blurry band over A2–B1 */}
      <div style={{
        position: "absolute", top: 830, left: 90 + 2 * ((900 - 128) / 5) - 20, width: (900 - 128) / 5 + 128 + 40, height: 188, borderRadius: 40,
        background: tint(M.blue, 0.14), border: `3px dashed ${M.blue}`, opacity: fuzz, transform: `scale(${lerp(1.2, 1, fuzz)})`,
      }} />
      <In at={R.answer} y={50} s={0.9} style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center" }}>
        <div style={{
          padding: "26px 44px 32px", borderRadius: "48px 48px 48px 12px", background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow,
          fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 64, color: NAVY, direction: "rtl",
        }}>
          أنا المستوى ديالي <span style={{ color: M.blue }}>متوسط</span>
        </div>
      </In>
    </Window>
  );
};

/* ── 7.8–14.9 s · A2 or B1? The gap is big ─────────────────────────────────── */
const Contrast: React.FC = () => {
  const { frame, at, sp, ramp } = useAnim();
  const gap = ramp(R.big - 0.2, 0.6, theme.ease.inOut);
  const shake = frame >= at(R.veryBig) && frame < at(R.veryBig) + 14 ? Math.sin((frame - at(R.veryBig)) * 2.4) * 10 * (1 - (frame - at(R.veryBig)) / 14) : 0;
  const card = (label: string, sub: string, at0: number, side: 1 | -1, colour: string) => {
    const p = sp(at0, theme.spring.snappy);
    return (
      <div style={{
        position: "absolute", top: 780, left: 540 - 170 + side * lerp(200, 290, gap), width: 340, height: 380, borderRadius: 48,
        background: colour, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        boxShadow: `0 40px 80px -30px ${colour}`, opacity: Math.min(1, p * 1.6), transform: `translateY(${lerp(80, 0, p)}px) scale(${lerp(0.7, 1, p)})`,
      }}>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 150, lineHeight: 1 }}>{label}</div>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 34, opacity: 0.8, marginTop: 10 }}>{sub}</div>
      </div>
    );
  };
  return (
    <Window from={R.which} to={R.start}>
      <Caption text="واش *A2* ولا *B1*؟" at={R.which} until={R.diff - 0.05} size={96} top={320} />
      <Caption text="الفرق ما بين A2 و B1 هو فرق *كبير*" at={R.diff} until={R.veryBig - 0.05} size={78} top={300} />
      <div style={{ transform: `translateX(${shake}px)` }}>
        <Caption text="وكبير *بزاف*" at={R.veryBig} size={96} top={320} accent={M.red} />
      </div>
      {card("A2", "Elementary", R.a2, 1, M.blue)}
      {card("B1", "Intermediate", R.b1, -1, NAVY)}
      {/* the measuring line between them */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: gap }}>
        <line x1={540 - lerp(30, 120, gap)} y1={1240} x2={540 + lerp(30, 120, gap)} y2={1240} stroke={M.red} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${540 - lerp(30, 120, gap) + 18} 1222 l-18 18 l18 18 M${540 + lerp(30, 120, gap) - 18} 1222 l18 18 l-18 18`} stroke={M.red} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Window>
  );
};

/* ── 14.9–42.3 s · The product in the phone ───────────────────────────────── */
const SCREENS: Screen[] = [
  { src: "intro", at: 0 },
  { src: "a0-q1-blank", at: R.q1 },
  { src: "a0-q1-picked", at: R.tapB + 0.05 },
  { src: "a0-q1-correct", at: R.tapCheck + 0.08 },
  { src: "a1-progress", at: R.progress },
  { src: "levelup-a1", at: R.levelA1 },
  { src: "a2-q1-blank", at: R.q2 },
  { src: "a2-q1-picked", at: R.tapSaw + 0.05 },
  { src: "levelup-a2", at: R.levelA2 },
  { src: "result-0", at: R.result, zoom: [R.scroll, R.scroll + 1.0, 1.22, 0.86] },
  { src: "intro", at: R.mustTest },
];
const TAPS: Tap[] = [
  { at: R.tapStart, x: 0.5, y: 0.34 }, { at: R.tapB, x: 0.5, y: 0.39 }, { at: R.tapCheck, x: 0.5, y: 0.95 },
  { at: R.levelA1 + 0.55, x: 0.5, y: 0.895 }, { at: R.tapSaw, x: 0.5, y: 0.39 }, { at: R.mustTest + 0.9, x: 0.5, y: 0.34 },
];

const Product: React.FC = () => {
  const { frame, at, sp, ramp } = useAnim();
  const enter = sp(R.phoneIn, theme.spring.smooth);
  const out = ramp(R.ctaOut, 0.45, theme.ease.in);
  const punch = (s: number) => { const k = ramp(s, 0.35); return k > 0 && k < 1 ? Math.sin(k * Math.PI) * 0.035 : 0; };
  const scale = 1 + punch(R.result) + punch(R.levelA1) * 0.5 + punch(R.levelA2) * 0.5;
  const W = SCREEN_W + 32;
  return (
    <>
      <Phone screens={SCREENS} taps={TAPS} style={{
        left: 540 - W / 2, top: 570, opacity: enter * (1 - out),
        transform: `translateY(${lerp(700, 0, enter) + out * 400}px) rotate(${lerp(8, 0, enter)}deg) scale(${scale})`,
      }} />

      {/* level chips that light up as the test climbs */}
      {frame >= at(R.q1 - 0.1) && frame < at(R.result) && (
        <div style={{ position: "absolute", right: 46, top: 760, display: "flex", flexDirection: "column", gap: 22 }}>
          {[["A0", R.q1], ["A1", R.levelA1], ["A2", R.levelA2]].map(([l, t]) => {
            const k = sp(t as number, theme.spring.snappy);
            const on = frame >= at(t as number);
            return (
              <div key={l as string} style={{
                width: 120, height: 92, borderRadius: 26, display: "grid", placeItems: "center",
                background: on ? M.blue : M.card, color: on ? "#fff" : M.muted, border: `2px solid ${on ? M.blue : M.border}`, boxShadow: M.shadow,
                fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 40, transform: `scale(${on ? lerp(0.8, 1, k) : 0.9})`,
              }}>{l as string}</div>
            );
          })}
        </div>
      )}

      {/* many questions: real question cards stack up beside the phone */}
      {frame >= at(R.many) && frame < at(R.result) && ["a1-q1-blank", "a2-q1-blank", "a0-q1-blank"].map((src, i) => {
        const k = sp(R.many + i * 0.18, theme.spring.smooth);
        return (
          <div key={src} style={{
            position: "absolute", left: 40 + i * 14, top: 820 + i * 70, width: 200, height: 200 * (SCREEN_H / SCREEN_W) * 0.55, borderRadius: 24, overflow: "hidden",
            background: "#fff", boxShadow: M.shadow, border: `2px solid ${M.border}`, opacity: Math.min(1, k * 1.6),
            transform: `translateX(${lerp(-160, 0, k)}px) rotate(${-8 + i * 5}deg)`,
          }}>
            <Img src={staticFile(`ui/${src}.png`)} style={{ width: 200 }} />
          </div>
        );
      })}

      {/* result: the level, big, beside the phone */}
      {frame >= at(R.real) && frame < at(R.benefit) && (() => {
        const k = sp(R.real, theme.spring.bouncy);
        return (
          <div style={{ position: "absolute", left: 40, top: 900, width: 220, height: 220, borderRadius: 56, background: NAVY, color: "#fff",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 30px 60px -20px ${NAVY}`,
            opacity: Math.min(1, k * 1.5), transform: `scale(${lerp(0.4, 1, k)}) rotate(${lerp(-12, -4, k)}deg)` }}>
            <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 96, lineHeight: 1 }}>B1</div>
            <div style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 30, marginTop: 6 }}>بالضبط</div>
          </div>
        );
      })()}

      {/* benefit: not too easy, not too hard */}
      {frame >= at(R.easy - 0.1) && frame < at(R.mustTest) && (
        <>
          {[["ساهلين بزاف", R.easy, { left: 30 }, 760], ["صعاب عليك", R.hard + 0.3, { right: 30 }, 1000]].map(([t, s, side, y]) => {
            const k = sp(s as number, theme.spring.snappy);
            const strike = ramp((s as number) + 0.35, 0.3, theme.ease.inOut);
            return (
              <div key={t as string} style={{
                position: "absolute", ...(side as React.CSSProperties), top: y as number, whiteSpace: "nowrap", padding: "16px 24px 20px", borderRadius: 26, background: M.card,
                border: `2px solid ${M.border}`, boxShadow: M.shadow, display: "flex", alignItems: "center", gap: 10, direction: "rtl",
                opacity: Math.min(1, k * 1.5), transform: `scale(${lerp(0.7, 1, k)})`,
              }}>
                <span style={{ position: "relative", fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 40, color: M.muted }}>
                  {t as string}
                  <span style={{ position: "absolute", left: -6, right: -6, top: "52%", height: 5, borderRadius: 3, background: M.red, transform: `scaleX(${strike})`, transformOrigin: "100% 50%" }} />
                </span>
                <X size={34} color={M.red} strokeWidth={3} style={{ opacity: strike }} />
              </div>
            );
          })}
        </>
      )}
    </>
  );
};

/* ── 43–48 s · CTA ────────────────────────────────────────────────────────── */
const Cta: React.FC = () => {
  const { sp, breathe } = useAnim();
  const { scale, height } = logoSize(560);
  const logo = sp(R.cta + 0.15, theme.spring.smooth);
  const url = sp(R.cta + 0.6, theme.spring.snappy);
  return (
    <Window from={R.ctaOut + 0.2} to={DURATION_S + 1}>
      <div style={{ position: "absolute", left: 260, top: 560, width: 560, height, opacity: logo, transform: `translateY(${lerp(40, 0, logo)}px) scale(${lerp(0.92, 1, logo)})` }}>
        <LogoPart region={LOGO.bbox} scale={scale} />
      </div>
      <Caption text="دوز الاختبار ديالك" at={R.cta} size={92} top={820} />
      <Caption text="وعرف بالضبط منين خاصك *تبدا*" at={R.cta + 0.35} size={68} top={960} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 16, padding: "22px 44px", borderRadius: 999, background: M.blue, color: "#fff",
          fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 52, direction: "ltr", boxShadow: `0 26px 50px -18px ${M.blue}`,
          opacity: Math.min(1, url * 1.5), transform: `translateY(${lerp(40, 0, url)}px) scale(${lerp(0.85, 1, url) * breathe(0, 0.012)})`,
        }}>inglizi.com/level-test</div>
      </div>
    </Window>
  );
};

/* ── Captions over the product part ───────────────────────────────────────── */
const ProductCaptions: React.FC = () => (
  <>
    <Caption text="وهاد الشي هو اللي كيحدد انتا منين خاصك *تبدا*" at={R.start + 0.05} until={R.platform - 0.05} size={66} top={290} />
    <Caption text="مع منصة *إنجليزي* دوت كوم" at={R.platform} until={R.enter - 0.05} size={74} top={300} />
    <Caption text="غتدخل، غتدير *اختبار* ديال المستوى" at={R.enter} until={R.many - 0.05} size={68} top={300} />
    <Caption text="غيطرحو ليك *بزاف* ديال الأسئلة" at={R.many} until={R.fromZero - 0.05} size={70} top={300} />
    <Caption text="من المستوى *الصفر*" at={R.fromZero} until={R.result - 0.05} size={78} top={300} />
    <Caption text="وفالأخير غتعرف المستوى الحقيقي ديالك *بالضبط*" at={R.result} until={R.benefit - 0.05} size={66} top={290} />
    <Caption text="باش ما تبقاش تقرا دروس *ساهلين* بزاف" at={R.benefit} until={R.hard - 0.05} size={66} top={300} />
    <Caption text="ولا *صعاب* عليك" at={R.hard} until={R.mustTest - 0.05} size={86} top={310} accent={M.red} />
    <Caption text="خاصك دير *الاختبار*" at={R.mustTest} until={R.onPlatform - 0.05} size={80} top={310} />
    <Caption text="وهاد الاختبار غتلقاه فالمنصة *ديالنا*" at={R.onPlatform} until={R.ctaOut} size={66} top={300} />
  </>
);

const SFX: Sfx[] = [
  [R.a2, "pop", 0.22], [R.b1, "pop", 0.22], [R.veryBig, "whoosh-low", 0.18],
  [R.phoneIn, "whoosh", 0.2],
  [R.tapStart, "click", 0.35], [R.tapB, "click", 0.35], [R.tapCheck, "click", 0.35], [R.tapCheck + 0.1, "ding", 0.22],
  [R.levelA1, "pop-high", 0.22], [R.levelA1 + 0.55, "click", 0.3], [R.tapSaw, "click", 0.35], [R.levelA2, "pop-high", 0.22],
  [R.result, "ding-low", 0.3], [R.real, "sparkle", 0.22],
  [R.easy + 0.35, "scribble", 0.18], [R.hard + 0.65, "scribble", 0.18], [R.mustTest + 0.9, "click", 0.3],
  [R.cta + 0.6, "pop", 0.25],
];

export const LevelTestReel: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Canvas />
    <Hook />
    <Contrast />
    <Product />
    <ProductCaptions />
    <Cta />
    <SoundBed voice="voice-reel.wav" music="music-reel.wav" musicLevel={0.07} sfx={SFX} />
  </AbsoluteFill>
);
