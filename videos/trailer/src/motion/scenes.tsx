// motion/scenes.tsx — "Books · motion" beats, in the Light system. Same voice
// and timings as the illustrated cut (illus/timing.ts). Every beat is made of
// the same few parts: an icon card per spoken idea, a line that ties it to the
// book, and the level timeline filling as each level is named.
import React from "react";
import { Img, staticFile } from "remotion";
import {
  Bell, BookOpen, Croissant, GraduationCap, Headphones, Languages, Laptop, MessageCircle, PenLine, Phone, Plane,
  ScanLine, ShoppingBasket, Sparkles, Sprout, Stethoscope,
} from "lucide-react";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { Book } from "../components/Book";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { I } from "../illus/timing";
import { Caption, Card, Connector, In, M, Scene, Timeline, Title, tint } from "./parts";

export const W = {
  hook: [0, I.books], books: [I.books, I.levels], levels: [I.levels, I.lakaart], lakaart: [I.lakaart, I.piirmi],
  piirmi: [I.piirmi, I.viiza], viiza: [I.viiza, I.pack], pack: [I.pack, I.audio], audio: [I.audio, I.cta], cta: [I.cta, 57.5],
} as const;

/** Book on the left with cards on the right, joined by lines. */
const BookWithCards: React.FC<{
  id: "lakaart" | "piirmi" | "viiza"; at: number; accent: string;
  cards: { Icon: typeof Bell; title: string; sub?: string; at: number }[];
}> = ({ id, at, accent, cards }) => {
  const { frame, sp } = useAnim();
  const p = sp(at, theme.spring.smooth);
  const top = 700, gap = 180;
  return (
    <>
      <div style={{ position: "absolute", left: 70, top: 690, opacity: Math.min(1, p * 2), transform: `translateY(${lerp(80, 0, p) + Math.sin(frame / 32) * 5}px)` }}>
        <Book src={`${id}-book`} width={360} depth={26} rotY={lerp(-40, -16, p) + Math.sin(frame / 40) * 3} gloss={(frame - Math.round((at + 0.4) * 30)) / 30} />
      </div>
      {cards.map((c, i) => {
        const y = top + i * gap + (3 - cards.length) * gap / 2;
        return (
          <React.Fragment key={c.title}>
            <Connector at={c.at - 0.15} x1={450} y1={820 + i * 110} x2={560} y2={y + 75} accent={accent} />
            <Card at={c.at} x={560} y={y} w={460} Icon={c.Icon} title={c.title} sub={c.sub} accent={accent} />
          </React.Fragment>
        );
      })}
    </>
  );
};

/* 1 · Hook: the phone, then the book --------------------------------------- */
export const MHook: React.FC = () => {
  const { sp } = useAnim();
  const dim = sp(I.cafe, theme.spring.smooth);
  const bells: [number, number, number][] = [[0.7, 150, 640], [1.1, 760, 760], [1.5, 120, 1020]];
  return (
    <Scene end={W.hook[1]}>
      <Caption text="عييتي من *التيليفون*؟" at={0.1} until={I.cafe} />
      <Caption text="رجع تقرا من *الكتاب*" at={I.cafe + 0.1} />
      <div style={{ opacity: lerp(1, 0.35, dim), transform: `translateX(${lerp(0, -170, dim)}px) scale(${lerp(1, 0.82, dim)})`, position: "absolute", inset: 0 }}>
        <In at={0.15} y={80} style={{ position: "absolute", left: 390, top: 600 }}>
          <div style={{
            width: 300, height: 560, borderRadius: 54, background: M.card, border: `10px solid ${M.text}`, boxShadow: M.shadow,
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, padding: "70px 26px", boxSizing: "border-box", alignContent: "start",
          }}>
            {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 64, borderRadius: 18, background: tint(M.blue, 0.08 + (i % 3) * 0.05) }} />)}
          </div>
        </In>
        {bells.map(([t, x, y], i) => (
          <In key={i} at={t} y={20} s={0.6} style={{ position: "absolute", left: x, top: y }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", borderRadius: 22, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow }}>
              <Bell size={34} color={M.red} strokeWidth={2.4} />
              <div style={{ width: 90 + i * 20, height: 12, borderRadius: 6, background: M.line }} />
            </div>
          </In>
        ))}
        <In at={3.85} y={30} s={0.8} style={{ position: "absolute", left: 700, top: 1180 }}>
          <div style={{ width: 120, height: 120, borderRadius: 30, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, display: "grid", placeItems: "center" }}>
            <Laptop size={64} color={M.muted} strokeWidth={2} />
          </div>
        </In>
      </div>
      <Connector at={I.cafe + 0.2} x1={420} y1={900} x2={640} y2={900} accent={M.blue} />
      <In at={I.cafe + 0.45} x={80} y={0} style={{ position: "absolute", left: 640, top: 760 }}>
        <div style={{
          width: 360, height: 300, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18,
        }}>
          <div style={{ width: 130, height: 130, borderRadius: 36, background: tint(M.blue, 0.1), display: "grid", placeItems: "center" }}>
            <BookOpen size={76} color={M.blue} strokeWidth={2.1} />
          </div>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 48, color: M.text }}>الكتاب</div>
        </div>
      </In>
    </Scene>
  );
};

/* 2 · The books ------------------------------------------------------------- */
export const MBooks: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const { scale, height } = logoSize(560);
  const logo = sp(I.brand, theme.spring.smooth);
  return (
    <Scene end={W.books[1]}>
      <Caption text="ها هوما الكتب ديال" at={I.books + 0.1} />
      <In at={I.books + 0.05} y={60} s={0.98} style={{ position: "absolute", left: 70, top: 560 }}>
        <div style={{ width: 940, height: 640, borderRadius: 48, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow }} />
      </In>
      {(["viiza", "piirmi", "lakaart"] as const).map((id, i) => {
        const p = sp(I.books + 0.2 + i * 0.15, theme.spring.smooth);
        return (
          <div key={id} style={{
            position: "absolute", left: [130, 395, 660][i], top: 640 + (i === 1 ? -30 : 0), zIndex: i === 1 ? 2 : 1, opacity: Math.min(1, p * 2),
            transform: `translateY(${lerp(140, Math.sin((frame + i * 18) / 30) * 5, p)}px) rotate(${[-6, 0, 6][i]}deg)`,
          }}>
            <Book src={`${id}-book`} width={290} depth={22} rotY={[14, 0, -14][i]} gloss={(frame - at(I.books + 0.8) - i * 5) / 30} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 260, top: 1300, width: 560, height, opacity: logo, transform: `translateY(${lerp(30, 0, logo)}px)` }}>
        <LogoPart region={LOGO.bbox} scale={scale} />
      </div>
    </Scene>
  );
};

/* 3 · Three levels ----------------------------------------------------------- */
export const MLevels: React.FC = () => {
  const { sp } = useAnim();
  const lit: [number, number, number] = [I.zero, I.zero + 0.55, 15.0];
  const xs = [919, 540, 161];
  return (
    <Scene end={W.levels[1]}>
      <Caption text="3 ديال *المستويات*" at={I.levels + 0.05} size={84} />
      {(["lakaart", "piirmi", "viiza"] as const).map((id, i) => {
        const p = sp(I.levels + 0.2 + i * 0.14, theme.spring.smooth);
        return (
          <div key={id} style={{ position: "absolute", left: xs[i] - 115, top: 700, opacity: Math.min(1, p * 2), transform: `translateY(${lerp(80, 0, p)}px)` }}>
            <Book src={`${id}-book`} width={230} depth={16} rotY={-10} />
          </div>
        );
      })}
      <Timeline at={I.levels + 0.3} lit={lit} top={1110} />
      <Caption text="من الصفر حتى *B1*" at={I.zero} until={I.fluent} top={1300} size={66} />
      <Caption text="ولا حتى *الطلاقة*" at={I.fluent + 0.05} top={1300} size={66} />
      <In at={I.fluent + 0.3} y={20} s={0.6} style={{ position: "absolute", left: 130, top: 1010 }}>
        <Sparkles size={56} color={M.red} strokeWidth={2.2} />
      </In>
    </Scene>
  );
};

/* 4 · LA KAART ------------------------------------------------------------- */
export const MLaKaart: React.FC = () => (
  <Scene end={W.lakaart[1]}>
    <Title at={I.lakaart + 0.05} kicker="Level 1 · A0 → A1" title="LA KAART" sub="الكتاب الأول" accent={M.blue} />
    <BookWithCards id="lakaart" at={I.lakaart + 0.2} accent={M.blue} cards={[
      { Icon: Sprout, title: "من الصفر", sub: "A0 → A1", at: I.lkZero },
      { Icon: BookOpen, title: "19 درس", sub: "وتمارين لكل درس", at: I.lk19 },
    ]} />
    <Timeline at={I.lakaart + 0.3} lit={[I.lakaart + 0.4]} />
  </Scene>
);

/* 5 · PIIRMI --------------------------------------------------------------- */
export const MPiirmi: React.FC = () => (
  <Scene end={W.piirmi[1]}>
    <Title at={I.piirmi + 0.05} kicker="Level 2 · A1 → A2" title="PIIRMI" sub="المواقف اليومية" subAt={I.daily} accent={M.green} />
    <BookWithCards id="piirmi" at={I.piirmi + 0.2} accent={M.green} cards={[
      { Icon: ShoppingBasket, title: "فالسوق", at: I.souk },
      { Icon: Stethoscope, title: "عند الطبيب", at: I.doctor },
      { Icon: Croissant, title: "فالخبازة", at: I.bakery },
    ]} />
    <Timeline at={I.piirmi + 0.3} lit={[I.piirmi, I.piirmi + 0.4]} />
  </Scene>
);

/* 6 · VIIZA ---------------------------------------------------------------- */
export const MViiza: React.FC = () => (
  <Scene end={W.viiza[1]}>
    <Title at={I.viiza + 0.05} kicker="Level 3 · A2 → B1" title="VIIZA" sub="خود الفيزا ديالك" subAt={I.pathVz} accent={M.red} />
    <BookWithCards id="viiza" at={I.viiza + 0.2} accent={M.red} cards={[
      { Icon: MessageCircle, title: "كتولي قادر تهضر", at: I.speak },
      { Icon: PenLine, title: "وتكتب بثقة", at: 38.0 },
      { Icon: Plane, title: "تسافر بلا مشاكل", at: 39.9 },
    ]} />
    <Timeline at={I.viiza + 0.3} lit={[I.pathLk, I.pathPr, I.pathVz]} />
  </Scene>
);

/* 7 · The pack ------------------------------------------------------------- */
export const MPack: React.FC = () => {
  const { frame, sp } = useAnim();
  const items = [
    { src: "lakaart-book", Icon: GraduationCap, label: "كتاب الطالب", at: I.student, x: 835 },
    { src: "lakaart-workbook", Icon: PenLine, label: "كتاب التمارين", at: I.workbook, x: 540 },
    { src: "lakaart-vocab", Icon: Languages, label: "كتاب المفردات", at: I.vocab, x: 245 },
  ];
  return (
    <Scene end={W.pack[1]}>
      <Caption text="كل *مستوى* فيه" at={I.pack + 0.1} size={84} />
      {items.map((it, i) => {
        const p = sp(it.at - 0.2, theme.spring.smooth);
        return (
          <React.Fragment key={it.src}>
            <div style={{ position: "absolute", left: it.x - 120, top: 600, opacity: Math.min(1, p * 2), transform: `translateY(${lerp(80, Math.sin((frame + i * 15) / 32) * 5, p)}px)` }}>
              <Book src={it.src} width={240} depth={16} rotY={-10} />
            </div>
            <Connector at={it.at} x1={it.x} y1={960} x2={it.x} y2={1060} accent={M.blue} dur={0.3} />
            <In at={it.at + 0.15} y={30} style={{ position: "absolute", left: it.x - 140, top: 1070 }}>
              <div style={{
                width: 280, height: 210, borderRadius: 30, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
              }}>
                <div style={{ width: 84, height: 84, borderRadius: 22, background: tint(M.blue, 0.1), display: "grid", placeItems: "center" }}>
                  <it.Icon size={46} color={M.blue} strokeWidth={2.2} />
                </div>
                <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 36, color: M.text, whiteSpace: "nowrap" }}>{it.label}</div>
              </div>
            </In>
          </React.Fragment>
        );
      })}
      <In at={I.vocab + 0.45} y={20} style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px", borderRadius: 999, background: tint(M.blue, 0.1), direction: "rtl" }}>
          {[M.blue, M.green, M.red].map((c) => <span key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />)}
          <span style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 38, color: M.text }}>فكل مستوى من التلاتة</span>
        </div>
      </In>
    </Scene>
  );
};

/* 8 · Inside the book: Arabic + audio --------------------------------------- */
export const MAudio: React.FC = () => {
  const { sp } = useAnim();
  const PX = 70, PY = 620, PW = 470, PH = PW * 1.414;
  const qr = sp(I.scan, theme.spring.snappy);
  return (
    <Scene end={W.audio[1]}>
      <Caption text="الشرح *بالعربية*" at={I.arabic + 0.05} until={I.sound - 0.05} size={84} />
      <Caption text="والصوت ديال كل *جملة*" at={I.sound + 0.05} size={78} />
      <In at={I.audio + 0.1} y={60} style={{ position: "absolute", left: PX, top: PY }}>
        <div style={{ position: "relative", width: PW, height: PH, borderRadius: 18, overflow: "hidden", background: "#fff", border: `2px solid ${M.border}`, boxShadow: M.shadow }}>
          <Img src={staticFile("books/lakaart-p03.jpg")} style={{ width: "100%", display: "block" }} />
          <div style={{
            position: "absolute", left: PW * 0.915, top: PH * 0.0, width: PW * 0.085, height: PW * 0.085, borderRadius: 6,
            border: `4px solid ${M.blue}`, opacity: qr, transform: `scale(${lerp(1.8, 1, qr)})`,
          }} />
        </div>
      </In>
      <Connector at={I.arabic + 0.1} x1={PX + PW * 0.8} y1={PY + PH * 0.2} x2={575} y2={760} />
      <Card at={I.arabic + 0.25} x={575} y={685} w={445} Icon={Languages} title="الشرح بالعربية" sub="لكل قاعدة ولكل كلمة" />
      <Connector at={I.sound} x1={PX + PW * 0.85} y1={PY + PH * 0.5} x2={575} y2={975} />
      <Card at={I.sound + 0.15} x={575} y={900} w={445} Icon={Headphones} title="صوت لكل جملة" />
      <Connector at={I.scan - 0.1} x1={PX + PW * 0.96} y1={PY + PW * 0.085} x2={575} y2={1190} />
      <Card at={I.scan + 0.05} x={575} y={1115} w={445} Icon={ScanLine} title="غير بسكان واحد" sub="للكود فالصفحة" />
    </Scene>
  );
};

/* 9 · Call to action ------------------------------------------------------- */
export const MCta: React.FC = () => {
  const { frame, sp, ramp } = useAnim();
  const tap = ramp(I.tap - 0.05, 0.4);
  const press = Math.sin(Math.min(1, tap * 1.6) * Math.PI) * (tap < 0.62 ? 1 : 0);
  return (
    <Scene end={58}>
      <Caption text="واش كتسنى *مازال*؟" at={I.wait + 0.05} until={I.order - 0.05} top={820} size={96} />
      <Caption text="طلب الكتب ديالك *دابا*" at={I.order + 0.05} accent={M.whatsapp} size={80} />
      {(["viiza", "piirmi", "lakaart"] as const).map((id, i) => {
        const p = sp(I.order + 0.1 + i * 0.12, theme.spring.smooth);
        return (
          <div key={id} style={{
            position: "absolute", left: [150, 405, 660][i], top: 520 + (i === 1 ? -24 : 0), zIndex: i === 1 ? 2 : 1, opacity: Math.min(1, p * 2),
            transform: `translateY(${lerp(120, Math.sin((frame + i * 18) / 30) * 5, p)}px) rotate(${[-6, 0, 6][i]}deg)`,
          }}>
            <Book src={`${id}-book`} width={270} depth={20} rotY={[14, 0, -14][i]} />
          </div>
        );
      })}
      <In at={I.whatsapp - 0.1} y={60} style={{ position: "absolute", left: 130, top: 1130 }}>
        <div style={{
          width: 820, height: 170, borderRadius: 999, background: M.whatsapp, display: "flex", direction: "rtl", alignItems: "center", justifyContent: "center", gap: 24,
          boxShadow: `0 24px 50px -18px ${M.whatsapp}`, transform: `scale(${1 - press * 0.04})`,
        }}>
          <MessageCircle size={70} color="#fff" strokeWidth={2.2} />
          <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 68, color: "#fff" }}>عبر الواتساب</span>
        </div>
      </In>
      <In at={I.whatsapp + 0.3} y={30} style={{ position: "absolute", left: 230, top: 1350 }}>
        <div style={{
          width: 620, height: 120, borderRadius: 30, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 20,
        }}>
          <Phone size={44} color={M.whatsapp} strokeWidth={2.3} />
          <span style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 52, color: M.text, letterSpacing: 2 }}>0707 90 20 91</span>
        </div>
      </In>
      {tap > 0 && tap < 1 && (
        <div style={{
          position: "absolute", left: 780 - 90, top: 1215 - 90, width: 180, height: 180, borderRadius: "50%",
          border: "6px solid #fff", opacity: (1 - tap) * 0.9, transform: `scale(${lerp(0.3, 1.7, tap)})`,
        }} />
      )}
    </Scene>
  );
};

export const SCENE_ORDER: [readonly [number, number], React.FC][] = [
  [W.hook, MHook], [W.books, MBooks], [W.levels, MLevels], [W.lakaart, MLaKaart], [W.piirmi, MPiirmi],
  [W.viiza, MViiza], [W.pack, MPack], [W.audio, MAudio], [W.cta, MCta],
];
