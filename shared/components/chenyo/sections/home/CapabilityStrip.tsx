import Link from "next/link";
import type { Capability } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { bgVars } from "@/shared/components/ui/bg";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";

/** 首頁：深色斜切照片條（研發設計 → 測試與驗證） */
export function CapabilityStrip({ kicker, title, lead, items }: { kicker: string; title: string[]; lead: string; items: Capability[] }) {
  return (
    <section className="slant">
      <div className="wrap">
        <div>
          <SectionHeading kicker={kicker} title={title} lead={lead} light />
        </div>
        <div className="strip">
          {items.map((c, i) => (
            <Link key={c.title} href="/services" aria-label={c.title}>
              <div style={bgVars(c.image)} role="img" aria-label={c.image.alt} />
              <span>
                <b>{no(i)}</b>
                {c.title}
                <i>{c.sub}</i>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
