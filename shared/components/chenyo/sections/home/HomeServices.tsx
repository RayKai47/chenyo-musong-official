import type { Fact, ServiceField } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { HexComb, type HexCell } from "@/shared/components/ui/HexComb";
import { Icon } from "@/shared/components/ui/Icon";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { ButtonLink, Buttons } from "@/shared/components/ui/ButtonLink";
import { Facts } from "../common/Facts";

type Props = { kicker: string; title: string[]; lead: string; fields: ServiceField[]; facts: Fact[] };

/** 首頁：六大服務領域（左文字、右蜂巢） */
export function HomeServices({ kicker, title, lead, fields, facts }: Props) {
  const cell = (f: ServiceField, i: number, withEn: boolean) => ({
    href: `/services#${f.slug}`,
    label: f.title,
    content: (
      <>
        <Icon name={f.icon} />
        <span className="no">{no(i)}</span>
        <h3>{f.title}</h3>
        {withEn && <small>{f.titleEn}</small>}
      </>
    ),
  });

  // 桌機：上下兩排各 3 格，加 3 個裝飾六角形
  const desktop: HexCell[] = [
    ...fields.map((f, i) => ({ ...cell(f, i, true), c: i % 3, r: i < 3 ? 0 : 1 })),
    { c: 3, r: 0, deco: "l" },
    { c: -1, r: 1, deco: "o", s: 0.34 },
    { c: 2, r: 2, deco: "t", s: 0.26 },
  ];
  // 手機：兩欄
  const mobile: HexCell[] = fields.map((f, i) => ({ ...cell(f, i, false), c: i % 2, r: i >> 1 }));

  return (
    <section className="hx hexbg" id="home-services">
      <div className="wrap">
        <div>
          <SectionHeading kicker={kicker} title={title} lead={lead} />
          <Facts facts={facts} />
          <Buttons style={{ marginTop: 32 }}>
            <ButtonLink href="/services">了解服務內容 →</ButtonLink>
            <ButtonLink href="/about" variant="b">
              了解我們 →
            </ButtonLink>
          </Buttons>
        </div>
        <HexComb
          className="home-comb"
          desktop={{ cells: desktop, width: 186, gap: 10, bleed: 180 }}
          mobile={{ cells: mobile, width: 150, gap: 6, fit: { cols: 2.5, pad: 15, cap: false } }}
        />
      </div>
    </section>
  );
}
