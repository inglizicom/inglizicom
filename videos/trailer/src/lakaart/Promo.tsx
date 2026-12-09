// The two marketing reels: LA KAART ENGLISH and PIIRMI ENGLISH. One component, two configs (colours, words, covers).
// 1080×1920, 22 s: hook → what you live → the three books → inside the book → proof and the order.
// Rendered by scripts/render-promo.mjs. Arabic is set by WORD so the letters stay joined; assets are in public/promo.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brico, kufi, ramp } from "../home/steps";
import { Grain, Mesh, Vignette } from "./kit";

export const PROMO_FPS = 30;
export const PROMO_FRAMES = 660;

export interface PromoConfig {
  id: "lakaart" | "piirmi";
  navy: string; accent: string; red: string; paper: string; mesh: [string, string, string];
  brand: string; level: string; url: string;
  hook: string[]; hookAccent: number; english: string;
  chips: string[]; chipsTitle: string;
  booksTitle: string; pages: string[]; insideTitle: string; insideLines: string[];
  art: string[]; ctaLine: string; offer: string;
}

export const KAART: PromoConfig = {
  id: "lakaart", navy: "#0E1240", accent: "#F2B300", red: "#A3262A", paper: "#FBF6EC", mesh: ["#2B3FB5", "#A3262A", "#1B2470"],
  brand: "LA KAART", level: "ENGLISH · A0 → A1", url: "inglizi.com/lakaart",
  hook: ["سنوات", "من", "الإنجليزية…", "ولا", "تقدر", "تقول"], hookAccent: 3, english: "Good morning",
  chips: ["اقرأ", "اسمع", "تكلّم"], chipsTitle: "في الصفحة نفسها",
  booksTitle: "ثلاثة كتب وكتاب تفاعلي", pages: ["lakaart-p02.jpg", "lakaart-p04.jpg", "lakaart-p05.jpg"],
  insideTitle: "من الصفر… خطوة بخطوة", insideLines: ["صورة لكل كلمة", "صوت واضح في كل صفحة", "محادثات تعيدها بصوتك"],
  art: ["art-talk.jpg", "art-cafe.jpg", "art-souk.jpg"], ctaLine: "ابدأ اليوم من أول حرف", offer: "1670 د.م · حتى 31 دجنبر",
};

export const PIIRMI: PromoConfig = {
  id: "piirmi", navy: "#1F2A5C", accent: "#E0A11A", red: "#7A1F2C", paper: "#F7F0E2", mesh: ["#34437F", "#7A1F2C", "#141C42"],
  brand: "PIIRMI", level: "ENGLISH · A1 → A2", url: "inglizi.com/piirmi-english",
  hook: ["دوّز", "البيرمي…", "بالإنجليزية!"], hookAccent: 2, english: "Can I have a coffee, please?",
  chips: ["المقهى", "الصيدلية", "الطاكسي", "الفندق"], chipsTitle: "19 موقفًا من حياتك",
  booksTitle: "ثلاثة كتب وكتاب تفاعلي", pages: ["piirmi-p02.jpg", "piirmi-p04.jpg", "piirmi-p05.jpg"],
  insideTitle: "عبارات تنفعك غدًا", insideLines: ["كلمات الموقف بالصور", "محادثة بصوتين تسمعها", "جملة تقولها أنت"],
  art: ["art-cafe.jpg", "art-doctor.jpg", "art-airport.jpg"], ctaLine: "ابدأ بأول موقف اليوم", offer: "اسأل عن العرض على واتساب",
};

const sp = (f: number, at: number, fps: number, cfg = { damping: 13, stiffness: 150, mass: 0.7 }) => spring({ frame: f - at, fps, config: cfg });
const fade = (f: number, d: number) => interpolate(f, [0, 8, d - 8, d], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Arabic text dropping in by word. */
const Line: React.FC<{ words: string[]; at: number; size: number; color: string; accent: string; accentFrom?: number; style?: React.CSSProperties }> = ({ words, at, size, color, accent, accentFrom, style }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <div style={{ direction: "rtl", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 22px", fontFamily: kufi, fontWeight: 800, fontSize: size, lineHeight: 1.4, ...style }}>
      {words.map((w, i) => { const s = sp(f, at + i * 5, fps); return <span key={i} style={{ display: "inline-block", color: accentFrom !== undefined && i >= accentFrom ? accent : color, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -50}px) scale(${0.85 + 0.15 * s})` }}>{w}</span>; })}
    </div>
  );
};

const Stage: React.FC<{ c: PromoConfig; children: React.ReactNode; d: number }> = ({ c, children, d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: fade(f, d) }}>
      <Mesh tones={c.mesh} base={c.navy} />
      <AbsoluteFill style={{ opacity: 0.07, backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 2px)", backgroundSize: "46px 46px" }} />
      {children}
    </AbsoluteFill>
  );
};

/** 1 · the hook */
const Hook: React.FC<{ c: PromoConfig }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = sp(f, 56, fps, { damping: 11, stiffness: 170, mass: 0.7 });
  const bob = Math.sin(f / 12) * 6;
  return (
    <Stage c={c} d={120}>
      <div style={{ position: "absolute", top: 300, left: 70, right: 70 }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: c.accent, textAlign: "center", marginBottom: 40, opacity: ramp(f, 0, 12) }}>{c.brand} {c.level.split(" ")[0]}</div>
        <Line words={c.hook} at={6} size={c.id === "lakaart" ? 88 : 104} color="#fff" accent={c.accent} accentFrom={c.hookAccent} />
        {c.id === "lakaart" && (
          <div style={{ marginTop: 30, textAlign: "center", fontFamily: brico, fontWeight: 800, fontSize: 108, color: c.accent, opacity: Math.min(1, e * 1.5), transform: `translateY(${(1 - e) * 60 + bob}px) scale(${0.8 + 0.2 * e})` }}><bdi dir="ltr">{c.english}?</bdi></div>
        )}
      </div>
      <Img src={staticFile("promo/talk.png")} style={{ position: "absolute", bottom: -230, left: "50%", width: 1000, transform: `translateX(-50%) translateY(${bob}px)`, opacity: ramp(f, 30, 18) }} />
      <Vignette strength={0.3} />
    </Stage>
  );
};

/** 2 · what you live / what you get */
const Chips: React.FC<{ c: PromoConfig }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const col = [c.accent, "#fff", c.accent, "#fff"];
  return (
    <Stage c={c} d={120}>
      <div style={{ position: "absolute", top: 260, left: 60, right: 60 }}>
        <Line words={c.chipsTitle.split(" ")} at={2} size={88} color="#fff" accent={c.accent} />
      </div>
      <div style={{ position: "absolute", top: 640, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 34 }}>
        {c.chips.map((t, i) => {
          const s = sp(f, 16 + i * 8, fps);
          return (
            <div key={t} style={{ direction: "rtl", background: col[i], color: c.navy, fontFamily: kufi, fontWeight: 800, fontSize: 96, padding: "26px 50px", borderRadius: 6, boxShadow: `14px 14px 0 ${c.red}`, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * (i % 2 ? -400 : 400)}px) rotate(${(1 - s) * 4}deg)` }}>
              <span style={{ fontFamily: brico, fontSize: 54, marginLeft: 26, opacity: 0.45 }}>{i + 1}</span>{t}
            </div>
          );
        })}
      </div>
      <Vignette strength={0.3} />
    </Stage>
  );
};

/** 3 · the three books */
const Books: React.FC<{ c: PromoConfig }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const imgs = [`${c.id}-work.jpg`, `${c.id}-book.jpg`, `${c.id}-vocab.jpg`];
  const pos = [{ x: -360, y: 90, r: -9 }, { x: 0, y: -20, r: 0 }, { x: 360, y: 90, r: 9 }];
  const order = [1, 0, 2];
  return (
    <Stage c={c} d={150}>
      <div style={{ position: "absolute", top: 230, left: 60, right: 60 }}>
        <Line words={c.booksTitle.split(" ")} at={2} size={84} color="#fff" accent={c.accent} accentFrom={2} />
      </div>
      {imgs.map((src, i) => {
        const s = sp(f, 20 + order.indexOf(i) * 9, fps, { damping: 12, stiffness: 120, mass: 0.9 });
        const b = Math.sin(f / 16 + i) * 8;
        return <Img key={src} src={staticFile(`promo/${src}`)} style={{ position: "absolute", left: 540 - 220 + pos[i].x, top: 760 + pos[i].y + (1 - s) * 900 + b, width: 440, boxShadow: `14px 14px 0 ${c.accent}`, transform: `rotate(${pos[i].r * s}deg) scale(${i === 1 ? 1.25 : 1})`, zIndex: i === 1 ? 2 : 1 }} />;
      })}
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, textAlign: "center", fontFamily: kufi, fontWeight: 800, fontSize: 64, color: "#fff", opacity: ramp(f, 70, 14), direction: "rtl" }}>
        + <span style={{ color: c.accent }}>الصوت في كل صفحة</span> برمز QR
      </div>
      <Vignette strength={0.3} />
    </Stage>
  );
};

/** 4 · inside the book */
const Inside: React.FC<{ c: PromoConfig }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <Stage c={c} d={120}>
      <div style={{ position: "absolute", top: 210, left: 60, right: 60 }}>
        <Line words={c.insideTitle.split(" ")} at={2} size={84} color="#fff" accent={c.accent} />
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        {c.pages.map((p, i) => {
          const s = sp(f, 10 + i * 8, fps);
          return <Img key={p} src={staticFile(`promo/${p}`)} style={{ width: 318, height: 450, objectFit: "cover", border: `6px solid #fff`, boxShadow: `10px 10px 0 ${c.accent}`, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 300}px) rotate(${(i - 1) * 3}deg)` }} />;
        })}
      </div>
      <div style={{ position: "absolute", top: 1130, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 40 }}>
        {c.insideLines.map((t, i) => {
          const s = sp(f, 34 + i * 10, fps);
          return (
            <div key={t} style={{ direction: "rtl", display: "flex", alignItems: "center", gap: 28, fontFamily: kufi, fontWeight: 800, fontSize: 58, whiteSpace: "nowrap", color: "#fff", opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 260}px)` }}>
              <span style={{ width: 70, height: 70, flex: "none", background: c.accent, color: c.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46 }}>✓</span>{t}
            </div>
          );
        })}
      </div>
      <Vignette strength={0.3} />
    </Stage>
  );
};

/** 5 · proof and the order */
const Cta: React.FC<{ c: PromoConfig }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const n = Math.round(3000 * interpolate(f, [4, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) }));
  const b = sp(f, 56, fps, { damping: 11, stiffness: 160, mass: 0.7 });
  const pulse = 1 + Math.sin(f / 6) * 0.025;
  return (
    <Stage c={c} d={150}>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: brico, fontWeight: 800, fontSize: 190, color: c.accent, lineHeight: 1 }}>{n.toLocaleString("en-US")}+</div>
        <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 800, fontSize: 64, color: "#fff", marginTop: 8, opacity: ramp(f, 24, 12) }}>طالب تعلّم معنا</div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0 }}>
        <Line words={c.ctaLine.split(" ")} at={30} size={78} color="#fff" accent={c.accent} accentFrom={c.ctaLine.split(" ").length - 1} />
      </div>
      <div style={{ position: "absolute", top: 800, left: 90, right: 90, textAlign: "center", opacity: Math.min(1, b * 1.4), transform: `translateY(${(1 - b) * 80}px) scale(${pulse})` }}>
        <div style={{ direction: "rtl", background: c.accent, color: c.navy, fontFamily: kufi, fontWeight: 800, fontSize: 70, padding: "34px 30px", borderRadius: 6, boxShadow: `0 12px 0 ${c.red}` }}>اطلب الآن على واتساب</div>
        <div style={{ direction: "rtl", marginTop: 40, fontFamily: kufi, fontWeight: 800, fontSize: 54, color: "#fff" }}>{c.offer}</div>
      </div>
      <Img src={staticFile("promo/cheer.png")} style={{ position: "absolute", bottom: -20, right: -60, width: 760, opacity: ramp(f, 40, 14), transform: `translateY(${Math.sin(f / 10) * 8}px)` }} />
      <div style={{ position: "absolute", bottom: 90, left: 70, fontFamily: brico, fontWeight: 700, fontSize: 40, color: "rgba(255,255,255,.8)" }}>{c.url}</div>
      <Vignette strength={0.3} />
    </Stage>
  );
};

export const Promo: React.FC<{ cfg: PromoConfig }> = ({ cfg }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [PROMO_FRAMES - 10, PROMO_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cuts = [0, 120, 240, 390, 510];
  return (
    <AbsoluteFill style={{ background: cfg.navy }}>
      <Audio src={staticFile("music-reel.wav")} volume={(fr) => 0.22 * interpolate(fr, [PROMO_FRAMES - 40, PROMO_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      <Sequence from={0} durationInFrames={120}><Hook c={cfg} /></Sequence>
      <Sequence from={120} durationInFrames={120}><Chips c={cfg} /></Sequence>
      <Sequence from={240} durationInFrames={150}><Books c={cfg} /></Sequence>
      <Sequence from={390} durationInFrames={120}><Inside c={cfg} /></Sequence>
      <Sequence from={510} durationInFrames={150}><Cta c={cfg} /></Sequence>
      {cuts.map((at) => <Sequence key={at} from={at}><Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} /></Sequence>)}
      <Sequence from={540}><Audio src={staticFile("sfx/ding.wav")} volume={0.6} /></Sequence>
      <Grain opacity={0.06} />
      <AbsoluteFill style={{ background: "#000", opacity: 1 - out }} />
    </AbsoluteFill>
  );
};

export const KaartPromo: React.FC = () => <Promo cfg={KAART} />;
export const PiirmiPromo: React.FC = () => <Promo cfg={PIIRMI} />;
