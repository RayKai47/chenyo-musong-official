import Link from "next/link";
import type { ServiceField } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";
import { bgVars } from "@/shared/components/ui/bg";
import { Icon } from "@/shared/components/ui/Icon";
import { StepList } from "./StepList";

/** 服務內容 B 版：斜切照片跳轉列 + 左右交錯的斜切照片區塊 */
export function ServicesSlanted({ fields }: { fields: ServiceField[] }) {
  return (
    <div>
      <div className="wrap">
        <div className="bstrip">
          {fields.map((f, i) => (
            <Link key={f.slug} href={`#${f.slug}`}>
              <div style={bgVars(f.photo)} />
              <b>{no(i)}</b>
              <span>
                <Icon name={f.icon} />
                {f.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
      {fields.map((f, i) => (
        <article key={f.slug} className={i % 2 ? "fb r" : "fb"} id={f.slug}>
          <div className="ph" style={bgVars(f.photo)} role="img" aria-label={f.photo.alt}>
            <em>{no(i)}</em>
          </div>
          <span className="slash" aria-hidden="true" />
          <div className="ct">
            <span className="k">{f.titleEn.toUpperCase()}</span>
            <h2>{f.title}</h2>
            <p className="intro">{f.intro}</p>
            <StepList items={f.items} />
          </div>
        </article>
      ))}
    </div>
  );
}
