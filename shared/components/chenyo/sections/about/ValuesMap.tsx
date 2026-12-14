"use client";

import { useState } from "react";
import type { Value } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { HexBadge } from "@/shared/components/ui/Icon";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";

/* 電路圖的座標（SVG viewBox 560×487）：中央 logo + 五個節點 */
const VW = 560;
const VH = 487;
const NW = 142; // 節點寬
const NH = 58; // 節點高
const HUB = { x: 205, y: 158, w: 150, h: 142 };
const NODES: [number, number][] = [[18, 58], [400, 58], [18, 300], [400, 300], [209, 400]];

/** 節點到中央的走線（圓角折線） */
function wirePath(i: number) {
  const [x, y] = NODES[i];
  if (i === 4) return `M${x + NW / 2} ${y}V${HUB.y + HUB.h}`;
  const left = x < 200;
  const sx = left ? x + NW : x;
  const sy = y + NH / 2;
  const tx = left ? HUB.x : HUB.x + HUB.w;
  const ty = HUB.y + (i < 2 ? 38 : 94);
  const dir = left ? 1 : -1;
  const mx = (sx + tx) / 2;
  const r = Math.min(12, Math.abs(ty - sy) / 2);
  const v = ty > sy ? 1 : -1;
  return `M${sx} ${sy}H${mx - dir * r}L${mx} ${sy + v * r}V${ty - v * r}L${mx + dir * r} ${ty}H${tx}`;
}

/** 中央上方的三根短接腳 */
const STUBS = [[240, 20, -14], [280, 8, 0], [320, 20, 14]] as const;

type Props = { kicker: string; title: string; lead: string; values: Value[] };

/** 關於我們：經營理念（左清單、右電路圖，滑過會互相連動高亮）。最後一項以橘色強調 */
export function ValuesMap({ kicker, title, lead, values }: Props) {
  const [on, setOn] = useState<number | null>(null);
  const hover = (i: number) => ({ onMouseEnter: () => setOn(i), onMouseLeave: () => setOn(null) });
  const cls = (base: string, i: number) => [base, i === 4 ? "o" : "", on === i ? "on" : ""].filter(Boolean).join(" ");

  return (
    <section className="values hexbg">
      <div className="wrap vmap">
        <div>
          <SectionHeading kicker={kicker} title={title} lead={lead} />
          <ol className="vlist">
            {values.map((v, i) => (
              <li key={v.title} className={on === i ? "on" : undefined} {...hover(i)}>
                <b>{no(i)}</b>
                <h3>
                  {v.title}
                  <small>{v.en}</small>
                </h3>
                <p>{v.desc}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="vdia">
          <div className="in" />
          <svg viewBox={`0 0 ${VW} ${VH}`} aria-hidden="true">
            <g>
              {STUBS.map(([x, y, j]) => (
                <g key={x}>
                  <path className="stub" d={`M${x} ${HUB.y}V${y + 40}L${x + j} ${y + 40 - Math.abs(j)}V${y}`} />
                  <circle className="pad" cx={x + j} cy={y} r={3.2} />
                </g>
              ))}
              {NODES.map((_, i) => (
                <g key={i}>
                  <path className={cls("wire", i)} d={wirePath(i)} />
                  <path className="pulse" d={wirePath(i)} stroke={i === 4 ? "#ec7a12" : "#2b89d9"} style={{ animationDelay: `${i * 0.6}s` }} />
                </g>
              ))}
            </g>
            <rect className="hub" x={HUB.x} y={HUB.y} width={HUB.w} height={HUB.h} />
            <image href="/chenyo/logo.svg" x={229} y={170} width={102} height={86} />
            <text x={280} y={286} textAnchor="middle" fontSize={9} letterSpacing={1.6} fill="#7d8da0" fontFamily="Montserrat,sans-serif" fontWeight={600}>
              CUSTOMER FIRST
            </text>
          </svg>
          {values.slice(0, NODES.length).map((v, i) => {
            const [x, y] = NODES[i];
            return (
              <div
                key={v.title}
                className={cls("vn", i)}
                style={{ left: `${(x / VW) * 100}%`, top: `${(y / VH) * 100}%`, width: `${(NW / VW) * 100}%`, height: `${(NH / VH) * 100}%` }}
                {...hover(i)}
              >
                <HexBadge name={v.icon} />
                <div>
                  <b>{v.title}</b>
                  <small>{v.en}</small>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
