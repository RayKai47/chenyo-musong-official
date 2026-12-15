import type { Metadata } from "next";
import {
  getAboutContent,
  getFacts,
  getPageHead,
  getPageSeo,
  getServiceFields,
  getSite,
} from "@/shared/lib/chenyo/data";
import { buildPageMetadata } from "@/shared/lib/chenyo/seo";
import { PageHead } from "@/shared/components/chenyo/sections/common/PageHead";
import { AboutIntro } from "@/shared/components/chenyo/sections/about/AboutIntro";
import { ValuesMap } from "@/shared/components/chenyo/sections/about/ValuesMap";

export async function generateMetadata(): Promise<Metadata> {
  const [site, seo] = await Promise.all([getSite(), getPageSeo("about")]);
  return buildPageMetadata(seo, site);
}

/** 關於我們：頁首 → 公司簡介 → 經營理念 */
export default async function AboutPage() {
  const [head, about, facts, fields] = await Promise.all([
    getPageHead("about"),
    getAboutContent(),
    getFacts(),
    getServiceFields(),
  ]);
  return (
    <>
      <PageHead variant="blue" {...head} />
      <AboutIntro {...about.intro} facts={facts} fields={fields} />
      <ValuesMap {...about.valuesIntro} values={about.values} />
    </>
  );
}
