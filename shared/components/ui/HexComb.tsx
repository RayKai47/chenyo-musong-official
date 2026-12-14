import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Img } from "@/shared/lib/types";
import { bgVars } from "./bg";

/**
 * 六角形蜂巢排版。
 *
 * 每一格用「第幾欄 c、第幾列 r」指定位置（奇數列自動往右錯開半格），
 * 這裡換算成百分比位置，所以蜂巢會跟著容器寬度等比縮放，不需要 JavaScript。
 * 桌機、手機各給一組排法（desktop / mobile），用 CSS 在 760px 切換。
 */

export type HexCell = {
  c: number;
  r: number;
  /** 縮放比例 0–1（小裝飾六角形用） */
  s?: number;
} & (
  | { deco: "l" | "lw" | "o" | "t" }
  | { photo: Img }
  | { href?: string; className?: string; content: ReactNode; label?: string }
);

export type HexLayout = {
  cells: HexCell[];
  /** 一格的寬度（px，最大值） */
  width: number;
  /** 格與格的間距（px） */
  gap: number;
  /**
   * 依容器寬度決定格子大小：格寬 = (容器寬 − pad) ÷ cols（不超過 width）。
   * 不設定時格寬固定為 width，容器太窄才等比縮小。
   */
  fit?: { cols: number; pad: number; cap?: boolean };
  /** 允許蜂巢超出容器右側多少 px（讓裝飾六角形伸進留白處，不壓縮主要格子） */
  bleed?: number;
};

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(4)}%`;

function Comb({ layout, className }: { layout: HexLayout; className: string }) {
  const { cells, width: W, gap: g, fit, bleed } = layout;
  const H = W * 1.1547;
  const ux = W + g;
  const uy = H * 0.75 + g * 0.866;
  // 以「半格」為單位的水平位置，方便算總寬
  const ks = cells.map((o) => o.c + (o.r & 1) / 2);
  const kMin = Math.min(...ks);
  const kMax = Math.max(...ks);
  const rMin = Math.min(...cells.map((o) => o.r));
  const mw = (kMax - kMin) * ux + W;
  const mh = (Math.max(...cells.map((o) => o.r)) - rMin) * uy + H;

  let size: CSSProperties = bleed ? { width: `calc(100% + ${bleed}px)`, maxWidth: mw } : { width: "100%", maxWidth: mw };
  if (fit) {
    // 總寬 = (Δk+1)·W + Δk·g，其中 W = (容器寬 − pad) / cols
    const dk = kMax - kMin;
    const f = (dk + 1) / fit.cols;
    size = { width: `calc(${f.toFixed(5)} * 100% + ${(dk * g - f * fit.pad).toFixed(2)}px)`, maxWidth: fit.cap === false ? undefined : mw };
  }

  return (
    <div className={`comb ${className}`} style={{ ...size, aspectRatio: `${mw.toFixed(2)} / ${mh.toFixed(2)}` }}>
      {cells.map((o, i) => {
        const s = o.s ?? 1;
        const w = W * s;
        const h = H * s;
        const x = (ks[i] - kMin) * ux + (W - w) / 2;
        const y = (o.r - rMin) * uy + (H - h) / 2;
        const pos: CSSProperties = { left: pct(x, mw), top: pct(y, mh), width: pct(w, mw), height: pct(h, mh) };
        if ("deco" in o) return <i key={i} className={`deco ${o.deco === "lw" ? "l lw" : o.deco}`} style={pos} aria-hidden="true" />;
        if ("photo" in o)
          return (
            <i key={i} className="hc ph" style={bgVars(o.photo, pos)} role="img" aria-label={o.photo.alt}>
              <span className="b" />
              <span className="f" />
            </i>
          );
        const inner = (
          <>
            <span className="b" />
            <span className="f" />
            <span className="c">{o.content}</span>
          </>
        );
        const cls = `hc ${o.className ?? ""}`;
        return o.href ? (
          <Link key={i} className={cls} href={o.href} style={pos} aria-label={o.label}>
            {inner}
          </Link>
        ) : (
          <div key={i} className={cls} style={pos}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export function HexComb({ desktop, mobile, className = "", style }: { desktop: HexLayout; mobile?: HexLayout; className?: string; style?: CSSProperties }) {
  if (!mobile) return <div className={className} style={style}><Comb layout={desktop} className="" /></div>;
  return (
    <div className={className} style={style}>
      <Comb layout={desktop} className="comb-d" />
      <Comb layout={mobile} className="comb-m" />
    </div>
  );
}
