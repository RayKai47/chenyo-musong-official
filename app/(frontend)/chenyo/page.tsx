import { getFacts, getHomeContent, getServiceFields, getCta } from "@/shared/lib/chenyo/data";
import { HeroSlider } from "@/shared/components/chenyo/sections/home/HeroSlider";
import { HomeServices } from "@/shared/components/chenyo/sections/home/HomeServices";
import { CapabilityStrip } from "@/shared/components/chenyo/sections/home/CapabilityStrip";
import { CtaBanner } from "@/shared/components/chenyo/sections/common/CtaBanner";

/** 首頁：輪播 → 六大服務蜂巢 → 斜切照片條 → 行動呼籲 */
export default async function Home() {
  const [home, fields, facts, cta] = await Promise.all([getHomeContent(), getServiceFields(), getFacts(), getCta("home")]);
  return (
    <>
      <HeroSlider slides={home.heroSlides} />
      <HomeServices {...home.services} fields={fields} facts={facts} />
      <CapabilityStrip {...home.capabilitiesIntro} items={home.capabilities} />
      <CtaBanner {...cta} />
    </>
  );
}
