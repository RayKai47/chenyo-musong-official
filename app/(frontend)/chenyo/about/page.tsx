import type { Metadata } from "next";
import { getAboutContent, getFacts, getPageHead, getServiceFields } from "@/shared/lib/chenyo/data";
import { PageHead } from "@/shared/components/chenyo/sections/common/PageHead";
import { AboutIntro } from "@/shared/components/chenyo/sections/about/AboutIntro";
import { ValuesMap } from "@/shared/components/chenyo/sections/about/ValuesMap";

export const metadata: Metadata = { title: "關於我們" };

/** 關於我們：頁首 → 公司簡介 → 經營理念 */
export default async function AboutPage() {
  const [head, about, facts, fields] = await Promise.all([getPageHead("about"), getAboutContent(), getFacts(), getServiceFields()]);
  return (
    <>
      <PageHead variant="blue" {...head} />
      <AboutIntro {...about.intro} facts={facts} fields={fields} />
      <ValuesMap {...about.valuesIntro} values={about.values} />
    </>
  );
}
