// illus/scenes.tsx — the beats of "Books · illustrated". Each section is one
// illustration of the same young woman (her story: tired of the phone → back
// to the book → everyday life → travel), with one caption at a time; the real
// covers appear as 3D books where each level is named.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { Book } from "../components/Book";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { Cap, IC, Illus, Pill, Stage } from "./parts";
import { I, ISCENES } from "./timing";

type Lv = "lakaart" | "piirmi" | "viiza";
const LABEL: Record<Lv, string> = { lakaart: "Level 1 · A0 → A1", piirmi: "Level 2 · A1 → A2", viiza: "Level 3 · A2 → B1" };

/** A level's book slides up into the lower corner of its illustration. */
const LevelBook: React.FC<{ id: Lv; at: number; side?: "left" | "right" }> = ({ id, at, side = "right" }) => {
  const { frame, sp } = useAnim();
  const p = sp(at, theme.spring.smooth);
  const s = side === "right" ? 1 : -1;
  return (
    <div style={{
      position: "absolute", [side]: 60, top: 1180, opacity: Math.min(1, p * 2),
      transform: `translateY(${lerp(500, Math.sin(frame / 30) * 6, p)}px) rotate(${s * lerp(18, 6, p)}deg)`,
    }}>
      <Book src={`${id}-book`} width={290} depth={22} rotY={s * (-18 + Math.sin(frame / 34) * 4)} gloss={(frame - Math.round((at + 0.5) * 30)) / 30} />
      <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
        <Pill at={at + 0.3} style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 30, padding: "6px 20px 9px" }}>{LABEL[id]}</Pill>
      </div>
    </div>
  );
};

const range = (k: keyof typeof ISCENES) => [ISCENES[k][0], ISCENES[k][1]] as const;

export const SPhone: React.FC = () => (
  <AbsoluteFill>
    <Illus src="phone" from={range("phone")[0]} to={range("phone")[1] + 0.3} />
    <Cap text="عييتي من *التيليفون*؟" at={0.1} until={I.cafe} />
  </AbsoluteFill>
);

export const SCafe: React.FC = () => (
  <AbsoluteFill>
    <Illus src="cafe" from={I.cafe} to={I.books + 0.6} />
    <Cap text="رجع تقرا من *الكتاب*" at={I.cafe + 0.2} />
  </AbsoluteFill>
);

export const SBooks: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const { scale, height } = logoSize(600);
  const logo = sp(I.brand, theme.spring.smooth);
  return (
    <AbsoluteFill>
      <Stage />
      <Cap text="ها هوما الكتب ديال" at={I.books + 0.15} top={290} />
      {(["viiza", "piirmi", "lakaart"] as Lv[]).map((id, i) => {
        const p = sp(I.books + 0.25 + i * 0.16, theme.spring.smooth);
        return (
          <div key={id} style={{
            position: "absolute", left: [110, 390, 670][i], top: 700 + (i === 1 ? -40 : 0), zIndex: i === 1 ? 2 : 1, opacity: Math.min(1, p * 2),
            transform: `translateY(${lerp(400, Math.sin((frame + i * 20) / 30) * 6, p)}px) rotate(${[-7, 0, 7][i]}deg)`,
          }}>
            <Book src={`${id}-book`} width={300} depth={22} rotY={[14, 0, -14][i]} gloss={(frame - at(I.books + 0.9) - i * 5) / 30} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 240, top: 1330, width: 600, height, opacity: logo, transform: `translateY(${lerp(30, 0, logo)}px)` }}>
        <LogoPart region={LOGO.bbox} scale={scale} />
      </div>
    </AbsoluteFill>
  );
};

export const SLevels: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const lit = [I.zero, (I.zero + I.fluent) / 2 - 0.4, I.fluent - 0.6];
  return (
    <AbsoluteFill>
      <Stage accent={IC.terracotta} />
      <Cap text="3 ديال *المستويات*" at={I.levels + 0.05} top={290} size={90} />
      {(["lakaart", "piirmi", "viiza"] as Lv[]).map((id, i) => {
        const p = sp(I.levels + 0.2 + i * 0.14, theme.spring.smooth);
        const on = frame >= at(lit[i]);
        const k = sp(lit[i], theme.spring.smooth);
        return (
          <div key={id} style={{ position: "absolute", left: [740, 410, 80][i], top: 760 - i * 70, opacity: Math.min(1, p * 2), transform: `translateY(${lerp(300, 0, p)}px)` }}>
            <div style={{ transform: `scale(${on ? lerp(0.9, 1.04, k) : 0.9})`, filter: on ? "none" : "saturate(0.3) brightness(0.9)", opacity: on ? 1 : 0.6 }}>
              <Book src={`${id}-book`} width={260} depth={18} rotY={-10} />
            </div>
            <div style={{ marginTop: 34, textAlign: "center", fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 40, color: IC.navy, direction: "ltr", opacity: on ? 1 : 0.45 }}>
              {LABEL[id].split("· ")[1]}
            </div>
          </div>
        );
      })}
      <Cap text="من الصفر حتى *B1*" at={I.zero} until={I.fluent} top={1470} size={70} />
      <Cap text="ولا حتى *الطلاقة*" at={I.fluent + 0.05} top={1470} size={70} />
    </AbsoluteFill>
  );
};

export const SLaKaart: React.FC = () => (
  <AbsoluteFill>
    <Illus src="desk" from={I.lakaart} to={I.piirmi + 0.6} />
    <Cap text="LA KAART English" at={I.lkName} until={I.lkZero} lang="en" size={78} />
    <Cap text="كتبدا من *الصفر*" at={I.lkZero} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 352, display: "flex", justifyContent: "center" }}>
      <Pill at={I.lk19}>19 درس</Pill>
    </div>
    <LevelBook id="lakaart" at={I.lakaart + 0.5} side="left" />
  </AbsoluteFill>
);

export const SSouk: React.FC = () => (
  <AbsoluteFill>
    <Illus src="souk" from={I.piirmi} to={I.doctor + 0.4} />
    <Cap text="PIIRMI English" at={I.piirmi + 0.2} until={I.daily} lang="en" size={78} />
    <Cap text="المواقف *اليومية*" at={I.daily} until={I.souk} />
    <Cap text="فالسوق" at={I.souk + 0.05} />
    <LevelBook id="piirmi" at={I.piirmi + 0.5} side="left" />
  </AbsoluteFill>
);

export const SDoctor: React.FC = () => (
  <AbsoluteFill>
    <Illus src="doctor" from={I.doctor} to={I.bakery + 0.4} />
    <Cap text="عند الطبيب" at={I.doctor + 0.05} />
  </AbsoluteFill>
);

export const SBakery: React.FC = () => (
  <AbsoluteFill>
    <Illus src="bakery" from={I.bakery} to={I.viiza + 0.6} />
    <Cap text="فالخبازة" at={I.bakery + 0.05} until={I.daily2} />
    <Cap text="المواقف *اليومية*" at={I.daily2} />
  </AbsoluteFill>
);

export const SAirport: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const steps: [Lv, number][] = [["lakaart", I.pathLk], ["piirmi", I.pathPr], ["viiza", I.pathVz]];
  return (
    <AbsoluteFill>
      <Illus src="airport" from={I.viiza} to={I.talk + 0.4} />
      <Cap text="VIIZA English" at={I.viiza + 0.2} until={I.pathLk - 0.15} lang="en" size={78} />
      <div style={{
        position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, direction: "rtl",
        opacity: frame >= at(I.pathLk - 0.12) ? 1 : 0,
      }}>
        {steps.map(([id, t], i) => {
          const k = sp(t, theme.spring.smooth);
          return (
            <React.Fragment key={id}>
              {i > 0 && <span style={{ color: IC.navy, fontSize: 56, fontFamily: theme.fonts.en, fontWeight: 900, opacity: k }}>←</span>}
              <div style={{ opacity: lerp(0.2, 1, k), transform: `translateY(${lerp(30, 0, k)}px) scale(${lerp(0.85, 1, k)})` }}>
                <Book src={`${id}-book`} width={130} depth={10} rotY={-8} shadow={0.6} />
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <LevelBook id="viiza" at={I.pathVz + 0.2} side="right" />
    </AbsoluteFill>
  );
};

export const STalk: React.FC = () => (
  <AbsoluteFill>
    <Illus src="talk" from={I.talk} to={I.pack + 0.6} origin="50% 75%" />
    <Cap text="كتولي قادر *تهضر*" at={I.speak} until={I.noProblem - 0.05} />
    <Cap text="بلا *مشاكل*" at={I.noProblem} />
  </AbsoluteFill>
);

export const SPack: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const books: [string, string, number, number, number][] = [
    ["lakaart-book", "كتاب الطالب", I.student, 830, 7],
    ["lakaart-workbook", "كتاب التمارين", I.workbook, 540, 0],
    ["lakaart-vocab", "كتاب المفردات", I.vocab, 250, -7],
  ];
  return (
    <AbsoluteFill>
      <Stage />
      <Cap text="كل مستوى فيه" at={I.pack + 0.1} top={290} size={88} />
      {books.map(([src, label, t, x, r], i) => {
        const p = sp(t - 0.15, theme.spring.smooth);
        return (
          <React.Fragment key={src}>
            <div style={{
              position: "absolute", left: lerp(540, x, p) - 140, top: 700, zIndex: i === 1 ? 2 : 1, opacity: frame >= at(I.pack + 0.3) ? 1 : 0,
              transform: `translateY(${lerp(60, Math.abs(r) * 3, p) + Math.sin((frame + i * 15) / 30) * 5}px) rotate(${lerp(0, r, p)}deg)`,
            }}>
              <Book src={src} width={280} depth={18} rotY={lerp(0, -r * 2, p)} />
            </div>
            <div style={{ position: "absolute", left: x - 150, width: 300, top: 1240, display: "flex", justifyContent: "center" }}>
              <Pill at={t} style={{ fontSize: 34, padding: "8px 22px 12px" }}>{label}</Pill>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const SAudio: React.FC = () => (
  <AbsoluteFill>
    <Illus src="scan" from={I.audio} to={I.cta + 0.6} origin="55% 70%" />
    <Cap text="الشرح *بالعربية*" at={I.arabic + 0.05} until={I.sound - 0.05} />
    <Cap text="والصوت ديال كل *جملة*" at={I.sound + 0.05} size={76} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 352, display: "flex", justifyContent: "center" }}>
      <Pill at={I.scan}>غير بسكان واحد للكود</Pill>
    </div>
  </AbsoluteFill>
);

export const SCta: React.FC = () => {
  const { sp, ramp } = useAnim();
  const btn = sp(I.whatsapp - 0.1, theme.spring.smooth);
  const tap = ramp(I.tap - 0.05, 0.4);
  const press = Math.sin(Math.min(1, tap * 1.6) * Math.PI) * (tap < 0.62 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Illus src="happy" from={I.cta} to={57.5} drift={[1.02, 1.08]} />
      <Cap text="واش كتسنى *مازال*؟" at={I.wait + 0.05} until={I.order - 0.05} size={90} />
      <Cap text="طلب الكتب ديالك *دابا*" at={I.order + 0.05} size={82} />
      <div style={{
        position: "absolute", left: 150, right: 150, top: 1390, height: 160, borderRadius: 999, background: IC.whatsapp,
        display: "flex", direction: "rtl", alignItems: "center", justifyContent: "center", gap: 24,
        opacity: Math.min(1, btn * 2), transform: `translateY(${lerp(80, 0, btn)}px) scale(${lerp(0.94, 1, btn) * (1 - press * 0.04)})`,
        boxShadow: "0 24px 50px -16px rgba(20,90,50,0.6)",
      }}>
        <svg width={74} height={74} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
          <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z" fill="#fff" />
        </svg>
        <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 68, color: "#fff" }}>عبر الواتساب</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center" }}>
        <Pill at={I.whatsapp + 0.3} style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 52, letterSpacing: 2 }}>0707 90 20 91</Pill>
      </div>
      {tap > 0 && tap < 1 && (
        <div style={{
          position: "absolute", left: 800 - 90, top: 1470 - 90, width: 180, height: 180, borderRadius: "50%",
          border: "6px solid #fff", opacity: (1 - tap) * 0.9, transform: `scale(${lerp(0.3, 1.7, tap)})`,
        }} />
      )}
    </AbsoluteFill>
  );
};
