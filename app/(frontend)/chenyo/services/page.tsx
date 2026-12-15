import type { Metadata } from "next";
import {
  getCta,
  getPageHead,
  getPageSeo,
  getServiceFields,
  getServicesLayout,
  getSite,
} from "@/shared/lib/chenyo/data";
import { buildPageMetadata } from "@/shared/lib/chenyo/seo";
import { PageHead } from "@/shared/components/chenyo/sections/common/PageHead";
import { CtaBanner } from "@/shared/components/chenyo/sections/common/CtaBanner";
import { ServicesList } from "@/shared/components/chenyo/sections/services/ServicesList";

export async function generateMetadata(): Promise<Metadata> {
  const [site, seo] = await Promise.all([getSite(), getPageSeo("services")]);
  return buildPageMetadata(seo, site);
}

/** 服務內容：頁首 → 六大領域（版型由 SERVICES_LAYOUT 決定）→ 行動呼籲 */
export default async function ServicesPage() {
  const [head, fields, layout, cta] = await Promise.all([
    getPageHead("services"),
    getServiceFields(),
    getServicesLayout(),
    getCta("services"),
  ]);
  return (
    <>
      <PageHead variant="photo" {...head} />
      <ServicesList layout={layout} fields={fields} />
      <CtaBanner {...cta} href="/contact#inquiry" />
    </>
  );
}
