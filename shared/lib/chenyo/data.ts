/**
 * 辰銪網站的資料存取層：頁面只透過這裡拿資料。
 *
 * 現在：回傳 content/ 的靜態內容。
 * 以後：.env 設 CHENYO_CMS=on，有對應到後台的資料會改從 Payload 讀；
 *       後台沒有的欄位（例如圖示、英文名稱）仍用靜態內容補上。
 * 頁面與組件都不用改。詳見 docs/payload-銜接.md。
 */
import { cache } from "react";
import type { Media, Service, SiteSetting } from "@/payload/types/chenyo";
import { fromCms } from "@/shared/lib/cms/payload";
import type { Img, ServiceField, SiteInfo } from "./types";
import { site, facts, SERVICES_LAYOUT } from "./content/site";
import { serviceFields } from "./content/services";
import * as pages from "./content/pages";
import { pageSeo, type SeoPageKey } from "./content/seo";

/** Payload 上傳的圖片 → 網站用的 Img；沒有圖就用 fallback */
function mediaToImg(media: number | Media | null | undefined, fallback: Img): Img {
  if (!media || typeof media === "number" || !media.url) return fallback;
  return { src: media.sizes?.hero?.url ?? media.url, alt: media.alt || fallback.alt, position: fallback.position };
}

/** 公司資訊（後台：公司資訊） */
export const getSite = cache(() =>
  fromCms<SiteInfo>(
    "公司資訊",
    async (payload) => {
      const s = (await payload.findGlobal({ slug: "site-settings" })) as SiteSetting;
      if (!s?.companyName) return null;
      return {
        ...site,
        name: s.companyName,
        nameEn: s.companyNameEn || site.nameEn,
        foundedYear: s.foundedYear || site.foundedYear,
        tel: s.tel ? { ...site.tel, display: s.tel, href: `tel:${s.tel.replace(/[^\d+]/g, "")}` } : site.tel,
        fax: s.fax || site.fax,
        email: s.email || site.email,
        address: s.address || site.address,
      };
    },
    site,
  ),
);

/** 六大服務領域（後台：服務領域）。依後台排序；slug 對不到靜態內容的會略過圖示等欄位，用第一筆的補上 */
export const getServiceFields = cache(() =>
  fromCms<ServiceField[]>(
    "服務領域",
    async (payload) => {
      const { docs } = await payload.find({ collection: "services", sort: "order", limit: 50, depth: 1 });
      if (!docs.length) return null;
      return (docs as Service[]).map((doc) => {
        const base = serviceFields.find((f) => f.slug === doc.slug) ?? serviceFields[0];
        return {
          ...base,
          slug: doc.slug,
          title: doc.title,
          intro: doc.intro || base.intro,
          items: doc.items?.length ? doc.items.map((it) => ({ name: it.name, desc: it.desc ?? "" })) : base.items,
          photo: mediaToImg(doc.image, base.photo),
        };
      });
    },
    serviceFields,
  ),
);

/** 目前只有靜態內容的資料（後台還沒有對應的資料表，之後要讓後台管理再比照上面加上） */
export const getFacts = async () => facts();
export const getServicesLayout = async () => SERVICES_LAYOUT;
export const getHomeContent = async () => ({
  heroSlides: pages.heroSlides,
  services: pages.homeServices,
  capabilitiesIntro: pages.capabilitiesIntro,
  capabilities: pages.capabilities,
  cta: pages.ctas.home,
});
export const getPageHead = async (page: keyof typeof pages.pageHeads) => pages.pageHeads[page];
export const getCta = async (page: "home" | "services") => ({ ...pages.ctas[page], image: pages.ctas.image });
export const getAboutContent = async () => ({ intro: pages.aboutIntro, valuesIntro: pages.valuesIntro, values: pages.values });
export const getInquiryContent = async () => pages.inquiry;

/** 各頁 SEO 文案（目前靜態；之後若後台有 meta 欄位可在此接 CMS） */
export async function getPageSeo(page: SeoPageKey) {
  return pageSeo[page];
}
