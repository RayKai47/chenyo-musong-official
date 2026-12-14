import type { ServiceItem } from "@/shared/lib/chenyo/types";
import { no } from "@/shared/lib/format";

/** 服務項目清單（斜切卡片，左側自動編號） */
export function StepList({ items }: { items: ServiceItem[] }) {
  return (
    <div className="steps">
      {items.map((it, j) => (
        <div key={it.name} data-n={no(j)}>
          <h4>{it.name}</h4>
          <p>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}
