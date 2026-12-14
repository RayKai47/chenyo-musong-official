import type { ServiceField } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { HexComb, type HexCell } from "@/shared/components/ui/HexComb";
import { HexBadge, Icon } from "@/shared/components/ui/Icon";

/** 每個領域的項目數 → 項目在蜂巢裡的位置與裝飾 */
const ITEM_POS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[0, 0], [0, 1]],
  3: [[0, 0], [1, 0], [0, 1]],
  4: [[0, 0], [1, 0], [0, 1], [1, 1]],
};
const DECO: Record<number, HexCell[]> = {
  1: [{ c: 1, r: 1, deco: "o", s: 0.24 }],
  2: [{ c: 1, r: 1, deco: "t", s: 0.26 }, { c: -1, r: 1, deco: "o", s: 0.2 }],
  3: [{ c: -1, r: 1, deco: "o", s: 0.24 }],
  4: [{ c: 1, r: 2, deco: "o", s: 0.24 }],
};
/** 照片六角形放的位置 */
const PHOTO_POS: Record<number, [number, number]> = { 1: [1, 0], 2: [1, 0], 3: [1, 1], 4: [-1, 1] };

/** 服務內容 A 版：六角形跳轉 + 每個領域一組蜂巢 */
export function ServicesHoneycomb({ fields }: { fields: ServiceField[] }) {
  const jump = (mobile: boolean): HexCell[] =>
    fields.map((f, i) => ({
      c: i < 3 ? i : i - 3,
      r: i < 3 ? 0 : 1,
      href: `#${f.slug}`,
      label: f.title,
      content: (
        <>
          <Icon name={f.icon} />
          <h3 style={{ fontSize: mobile ? 14 : 16 }}>{f.title}</h3>
          {!mobile && <small>{f.titleEn}</small>}
        </>
      ),
    }));

  return (
    <div>
      <div className="wrap">
        <HexComb
          className="jump"
          desktop={{ cells: [...jump(false), { c: -1, r: 1, deco: "lw" }, { c: 3, r: 0, deco: "o", s: 0.26 }], width: 164, gap: 10 }}
          mobile={{ cells: jump(true), width: 100, gap: 5, fit: { cols: 3.5, pad: 20, cap: false } }}
        />
      </div>
      <div>
        {fields.map((f, i) => {
          const k = Math.min(Math.max(f.items.length, 1), 4);
          const items = f.items.slice(0, 4).map((it, j) => ({
            content: (
              <>
                <span className="no">{no(j)}</span>
                <h4>{it.name}</h4>
                <p>{it.desc}</p>
              </>
            ),
          }));
          const [pc, pr] = PHOTO_POS[k];
          return (
            <article className="fa" id={f.slug} key={f.slug}>
              <div className="wrap">
                <div className="fi">
                  <div className="big" aria-hidden="true">
                    {no(i)}
                  </div>
                  <h2>
                    <HexBadge name={f.icon} />
                    {f.title}
                  </h2>
                  <p>{f.intro}</p>
                  <div className="ex">
                    {f.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <HexComb
                  className="icomb"
                  desktop={{
                    cells: [...items.map((o, j) => ({ ...o, c: ITEM_POS[k][j][0], r: ITEM_POS[k][j][1] })), { c: pc, r: pr, photo: f.photo }, ...DECO[k]],
                    width: 210,
                    gap: 10,
                  }}
                  mobile={{
                    cells: [{ c: 0, r: 0, photo: f.photo }, ...items.map((o, j) => ({ ...o, c: 0, r: j + 1 }))],
                    width: 240,
                    gap: 8,
                    fit: { cols: 1.5, pad: 10 },
                  }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
