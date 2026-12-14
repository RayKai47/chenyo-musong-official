import type { ServiceField, ServicesLayout } from "@/shared/lib/chenyo/types";
import { ServicesHoneycomb } from "./ServicesHoneycomb";
import { ServicesSlanted } from "./ServicesSlanted";
import { ServicesParallax } from "./ServicesParallax";

/** 依設定選擇服務內容頁的版型（設定在 shared/lib/chenyo/content/site.ts 的 SERVICES_LAYOUT） */
export function ServicesList({ layout, fields }: { layout: ServicesLayout; fields: ServiceField[] }) {
  if (layout === "a") return <ServicesHoneycomb fields={fields} />;
  if (layout === "b") return <ServicesSlanted fields={fields} />;
  return <ServicesParallax fields={fields} />;
}
