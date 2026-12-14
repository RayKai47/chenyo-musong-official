import type { ServiceField } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { bgVars } from "@/shared/components/ui/bg";
import { HexBadge } from "@/shared/components/ui/Icon";
import { FieldChips } from "../common/FieldChips";
import { StepList } from "./StepList";
import { Parallax } from "./Parallax";

/** 服務內容 C 版：膠囊跳轉 + 左右交錯的大照片（輕微視差） */
export function ServicesParallax({ fields }: { fields: ServiceField[] }) {
  return (
    <div>
      <div className="wrap">
        <FieldChips fields={fields} className="fc cjump" />
      </div>
      <Parallax>
        {fields.map((f, i) => (
          <article key={f.slug} className={i % 2 ? "fp r" : "fp"} id={f.slug}>
            <div className="bg" style={bgVars(f.wide)} role="img" aria-label={f.wide.alt} />
            <div className="fade" />
            <div className="wrap">
              <div className="ct">
                <div className="big" aria-hidden="true">
                  {no(i)}
                </div>
                <span className="k">{f.titleEn.toUpperCase()}</span>
                <h2>
                  <HexBadge name={f.icon} />
                  {f.title}
                </h2>
                <p className="intro">{f.intro}</p>
                <StepList items={f.items} />
              </div>
            </div>
          </article>
        ))}
      </Parallax>
    </div>
  );
}
