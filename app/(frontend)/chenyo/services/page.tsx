import type { Metadata } from "next";
import { getCta, getPageHead, getServiceFields, getServicesLayout } from "@/shared/lib/chenyo/data";
import { PageHead } from "@/shared/components/chenyo/sections/common/PageHead";
import { CtaBanner } from "@/shared/components/chenyo/sections/common/CtaBanner";
import { ServicesList } from "@/shared/components/chenyo/sections/services/ServicesList";

export const metadata: Metadata = { title: "服務內容" };

/** 服務內容：頁首 → 六大領域（版型由 SERVICES_LAYOUT 決定）→ 行動呼籲 */
export default async function ServicesPage() {
  const [head, fields, layout, cta] = await Promise.all([getPageHead("services"), getServiceFields(), getServicesLayout(), getCta("services")]);
  return (
    <>
      <PageHead variant="photo" {...head} />
      <ServicesList layout={layout} fields={fields} />
      <CtaBanner {...cta} href="/contact#inquiry" />
    </>
  );
}
