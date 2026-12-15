/**
 * 把內容層的 PageSeo 轉成 Next.js Metadata。
 * 僅供辰銪前台使用；沐嵩有自己的 layout metadata，不要共用此模組。
 */
import type { Metadata } from "next";
import type { PageSeo, SiteInfo } from "./types";

/** 正式網址基底；建置／本機未設 CHENYO_SERVER_URL 時用開發預設 */
function getChenyoSiteUrl(): string {
  return process.env.CHENYO_SERVER_URL ?? "http://chenyo.localhost:3000";
}

/** layout 用的 metadataBase，讓 canonical／og:image 等相對路徑能組成絕對網址 */
export function getChenyoMetadataBase(): URL {
  return new URL(getChenyoSiteUrl());
}

/**
 * 依單頁 SEO 與公司資訊組出 Metadata（title、description、canonical、OG、Twitter）。
 * absoluteTitle 的頁面（通常是首頁）不套用「%s｜公司名」模板。
 */
export function buildPageMetadata(seo: PageSeo, site: SiteInfo): Metadata {
  const fullTitle = `${seo.title}｜${site.name}`;
  const title = seo.absoluteTitle ? { absolute: fullTitle } : seo.title;
  const images = seo.image
    ? [{ url: seo.image.src, alt: seo.image.alt }]
    : undefined;

  return {
    title,
    description: seo.description,
    alternates: { canonical: seo.path },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      siteName: site.name,
      title: fullTitle,
      description: seo.description,
      url: seo.path,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: fullTitle,
      description: seo.description,
      ...(seo.image ? { images: [seo.image.src] } : {}),
    },
  };
}
