import type { Metadata } from "next";
import {
  getFacts,
  getHomeContent,
  getPageSeo,
  getServiceFields,
  getCta,
  getSite,
} from "@/shared/lib/chenyo/data";
import { buildPageMetadata } from "@/shared/lib/chenyo/seo";
import { HeroSlider } from "@/shared/components/chenyo/sections/home/HeroSlider";
import { HomeServices } from "@/shared/components/chenyo/sections/home/HomeServices";
import { CapabilityStrip } from "@/shared/components/chenyo/sections/home/CapabilityStrip";
import { CtaBanner } from "@/shared/components/chenyo/sections/common/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const [site, seo] = await Promise.all([getSite(), getPageSeo("home")]);
  return buildPageMetadata(seo, site);
}

/** 首頁：輪播 → 六大服務蜂巢 → 斜切照片條 → 行動呼籲 */
export default async function Home() {
  const [home, fields, facts, cta] = await Promise.all([
    getHomeContent(),
    getServiceFields(),
    getFacts(),
    getCta("home"),
  ]);
  return (
    <>
      <HeroSlider slides={home.heroSlides} />
      <HomeServices {...home.services} fields={fields} facts={facts} />
      <CapabilityStrip {...home.capabilitiesIntro} items={home.capabilities} />
      <CtaBanner {...cta} />
    </>
  );
}
