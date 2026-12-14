import type { Fact } from "@/shared/lib/chenyo/types";

/** 數字亮點：14 年 深耕經營 / 軟・硬・韌 三者整合研發 */
export function Facts({ facts }: { facts: Fact[] }) {
  return (
    <div className="facts">
      {facts.map((f) => (
        <div key={f.label}>
          <b>
            {f.value}
            {f.unit && <small>{f.unit}</small>}
          </b>
          <span>{f.label}</span>
        </div>
      ))}
    </div>
  );
}
