import Link from "next/link";
import type { ServiceField } from "@/shared/lib/chenyo/types";
import { HexBadge } from "@/shared/components/ui/Icon";

/** 服務領域膠囊連結（點了跳到服務內容頁的該領域） */
export function FieldChips({ fields, className = "fc" }: { fields: ServiceField[]; className?: string }) {
  return (
    <div className={className}>
      {fields.map((f) => (
        <Link key={f.slug} href={`/services#${f.slug}`}>
          <HexBadge name={f.icon} />
          {f.title}
        </Link>
      ))}
    </div>
  );
}
