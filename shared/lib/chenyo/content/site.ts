import type { Fact, SiteInfo, ServicesLayout } from "../types";

/** 公司資訊。後台接上後，對應 Payload 的 SiteSettings（公司資訊）。 */
export const site: SiteInfo = {
  name: "辰銪科技有限公司",
  nameEn: "CHEN-YO TECHNOLOGY CO., LTD.",
  brand: { name: "辰銪科技", en: "CHEN-YO TECHNOLOGY" },
  foundedYear: 2012,
  tel: { display: "(03) 493-3933", href: "tel:+88634933933", alt: "493-3934", ext: "10", contact: "陳小姐" },
  fax: "(03) 493-3935",
  email: "lisa_chen@chenyo-tech.com.tw",
  address: "320 桃園市中壢區中園路 200 之 3 號 6 樓",
  addressNote: "憶聲電子",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.387954281567!2d121.23753267624181!3d24.986930140182917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346821ed369ddfbd%3A0xa750978184ea7b1f!2zMzIw5qGD5ZyS5biC5Lit5aOi5Y2A5YWn5a6a6YeM5Lit5ZyS6LevMjAw5LmLMuiZnzbmqJM!5e0!3m2!1szh-TW!2stw!4v1794383224705!5m2!1szh-TW!2stw",
  description: "辰銪科技有限公司：專注電子產品研發與生產，整合軟體、硬體、韌體，陪客戶把構想做成產品。",
  nav: [
    { href: "/", label: "首頁" },
    { href: "/services", label: "服務內容" },
    { href: "/about", label: "關於我們" },
    { href: "/contact", label: "聯絡我們" },
  ],
};

/** 成立年數，依今年自動計算（2026 年 → 14 年） */
export const yearsInBusiness = () => new Date().getFullYear() - site.foundedYear;

export const facts = (): Fact[] => [
  { value: String(yearsInBusiness()), unit: "年", label: "深耕經營" },
  { value: "軟・硬・韌", label: "三者整合研發" },
];

/**
 * 服務內容頁用哪一種版型：A 蜂巢 / B 斜切 / C 視差。
 * 三種都已做好，改這一個值就能切換。
 */
export const SERVICES_LAYOUT: ServicesLayout = "c";
