// Book.tsx — a real cover (public/books/*.jpg) built into a CSS 3D book:
// front, spine and page block, with a soft floor shadow and an optional gloss
// sweep across the cover. Covers are A4 (1 : 1.414).
import React from "react";
import { Img, staticFile } from "remotion";
import { theme } from "../theme";

export const Book: React.FC<{
  src: string; width: number; rotY?: number; rotX?: number; rotZ?: number; depth?: number;
  gloss?: number; shadow?: number; style?: React.CSSProperties;
}> = ({ src, width, rotY = 0, rotX = 0, rotZ = 0, depth, gloss = -1, shadow = 1, style }) => {
  const h = width * 1.414;
  const d = depth ?? Math.round(width * 0.08);
  const url = staticFile(`books/${src}.jpg`);
  const face: React.CSSProperties = { position: "absolute", backfaceVisibility: "hidden" };
  return (
    <div style={{ position: "relative", width, height: h, perspective: 2200, ...style }}>
      <div style={{
        position: "absolute", left: width * 0.05, right: width * 0.05, bottom: -h * 0.05, height: h * 0.1,
        borderRadius: "50%", background: "radial-gradient(ellipse, rgba(40,25,5,0.45), transparent 70%)",
        opacity: shadow, filter: "blur(6px)", transform: `translateX(${-rotY * 1.2}px)`,
      }} />
      <div style={{
        position: "absolute", inset: 0, transformStyle: "preserve-3d",
        transform: `rotateZ(${rotZ}deg) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
      }}>
        {/* page block (fore-edge) */}
        <div style={{
          ...face, top: 4, height: h - 8, width: d, left: (width - d) / 2,
          transform: `rotateY(90deg) translateZ(${width / 2 - 3}px)`,
          background: "repeating-linear-gradient(90deg, #FFFDF6 0 2px, #DDD5C2 2px 3px)",
        }} />
        {/* top edge */}
        <div style={{
          ...face, left: 4, width: width - 8, height: d, top: (h - d) / 2,
          transform: `rotateX(90deg) translateZ(${h / 2 - 3}px)`,
          background: "repeating-linear-gradient(0deg, #FFFDF6 0 2px, #DDD5C2 2px 3px)",
        }} />
        {/* spine */}
        <div style={{
          ...face, top: 0, height: h, width: d, left: (width - d) / 2,
          transform: `rotateY(-90deg) translateZ(${width / 2}px)`,
          backgroundImage: `url(${url})`, backgroundSize: `${width}px ${h}px`, backgroundPosition: "left",
          filter: "brightness(0.62)",
        }} />
        {/* back */}
        <div style={{ ...face, inset: 0, transform: `rotateY(180deg) translateZ(${d / 2}px)`, background: theme.colors.inkSoft, borderRadius: 4 }} />
        {/* front cover */}
        <div style={{ ...face, inset: 0, transform: `translateZ(${d / 2}px)`, borderRadius: "3px 6px 6px 3px", overflow: "hidden", boxShadow: "inset 6px 0 10px -6px rgba(0,0,0,0.5)" }}>
          <Img src={url} style={{ width: "100%", height: "100%", display: "block" }} />
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 10, width: 3, background: "rgba(0,0,0,0.18)" }} />
          {gloss >= 0 && gloss <= 1 && (
            <div style={{
              position: "absolute", top: -h * 0.2, height: h * 1.4, width: width * 0.35,
              left: `${-40 + gloss * 160}%`, transform: "rotate(18deg)",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
            }} />
          )}
        </div>
      </div>
    </div>
  );
};

/** A loose inside page (A4) with a thin paper edge and soft shadow. */
export const Page: React.FC<{ src: string; width: number; style?: React.CSSProperties; children?: React.ReactNode }> =
  ({ src, width, style, children }) => (
    <div style={{
      position: "relative", width, height: width * 1.414, background: "#fff", borderRadius: 6, overflow: "hidden",
      boxShadow: "0 30px 60px -20px rgba(40,25,5,0.5), 0 0 0 1px rgba(0,0,0,0.08)", ...style,
    }}>
      <Img src={staticFile(`books/${src}.jpg`)} style={{ width: "100%", height: "100%", display: "block" }} />
      {children}
    </div>
  );
