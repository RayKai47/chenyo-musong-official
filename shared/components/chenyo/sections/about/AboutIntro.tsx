import type { Fact, Img, ServiceField } from "@/shared/lib/chenyo/types";
import { bgVars } from "@/shared/components/ui/bg";
import { Facts } from "../common/Facts";
import { FieldChips } from "../common/FieldChips";

type Props = { title: string; paragraphs: string[]; image: Img; facts: Fact[]; fields: ServiceField[] };

/** 關於我們：公司簡介卡片（疊在頁首下緣） */
export function AboutIntro({ title, paragraphs, image, facts, fields }: Props) {
  return (
    <div className="wrap">
      <div className="panel">
        <div className="split">
          <div>
            <h2 style={{ margin: 0 }}>{title}</h2>
            {paragraphs.map((p) => (
              <p className="lead2" key={p}>
                {p}
              </p>
            ))}
            <Facts facts={facts} />
            <div className="fchips">
              <small>六大服務領域</small>
              <FieldChips fields={fields} />
            </div>
          </div>
          <div className="ph" style={bgVars(image)} role="img" aria-label={image.alt} />
        </div>
      </div>
    </div>
  );
}
