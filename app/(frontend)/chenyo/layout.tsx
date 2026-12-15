import type { Metadata, Viewport } from "next";
import { Header } from "@/shared/components/chenyo/layout/Header";
import { Footer } from "@/shared/components/chenyo/layout/Footer";
import { getSite } from "@/shared/lib/chenyo/data";
import { getChenyoMetadataBase } from "@/shared/lib/chenyo/seo";
// 樣式：tokens.css 是全站色票（換色只改這裡），其餘依區塊分檔
import "@/shared/styles/chenyo/tokens.css";
import "@/shared/styles/chenyo/base.css";
import "@/shared/styles/chenyo/layout.css";
import "@/shared/styles/chenyo/hex.css";
import "@/shared/styles/chenyo/pages.css";
import "@/shared/styles/chenyo/home.css";
import "@/shared/styles/chenyo/services.css";
import "@/shared/styles/chenyo/about.css";
import "@/shared/styles/chenyo/contact.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;600;700&family=Montserrat:wght@500;600&display=swap";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: getChenyoMetadataBase(),
    title: { default: site.name, template: `%s｜${site.name}` },
    // 各頁應自行設定 description；此為尚未定義時的後備
    description: site.description,
    openGraph: {
      type: "website",
      locale: "zh_TW",
      siteName: site.name,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05182a",
};

export default async function ChenyoLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    // 要換主題：加上 data-theme="light"（色票見 shared/styles/chenyo/tokens.css）
    <html lang="zh-Hant">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <Header brand={site.brand} nav={site.nav} />
        <main>{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
