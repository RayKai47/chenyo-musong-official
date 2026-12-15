/**
 * 各頁 SEO 文案（title、description、canonical 路徑、OG 圖）。
 * 改 SEO 文案改這裡；頁面透過 data.getPageSeo() 讀取。
 */
import type { PageSeo } from "../types";
import type { Img } from "../types";

function img(file: string, alt: string): Img {
  return { src: `/chenyo/img/${file}.jpg`, alt };
}

export type SeoPageKey = keyof typeof pageSeo;

/** 各路由頁的 SEO；path 是訪客看到的網址（proxy 已去掉 /chenyo 前綴） */
export const pageSeo = {
  home: {
    title: "電子產品軟硬韌體整合研發",
    description:
      "辰銪科技有限公司：專注電子產品研發與生產，整合軟體、硬體、韌體，陪客戶把構想做成產品。",
    path: "/",
    /** 首頁用 absolute title，避免套用 layout 的「%s｜公司名」變成重複 */
    absoluteTitle: true,
    image: img("hero-full", "電子實驗室的量測儀器"),
  },
  services: {
    title: "服務內容",
    description:
      "辰銪提供工業控制、車用電子、醫美儀器、物聯網、軟體與客製化等六大領域的軟硬韌體研發與生產服務。",
    path: "/services",
    image: img("svc-head", "電子研發工作台"),
  },
  about: {
    title: "關於我們",
    description:
      "辰銪科技成立於 2012 年，專注電子產品系統整合研發，以準時交貨、品質與服務陪客戶把構想做成產品。",
    path: "/about",
    image: img("about", "與客戶開會討論"),
  },
  contact: {
    title: "聯絡我們",
    description:
      "歡迎來電或填寫線上詢問。辰銪科技位於桃園中壢，提供電子產品研發與生產諮詢，通常 1–2 個工作天內回覆。",
    path: "/contact",
    image: img("contact-head", "隔著辦公桌握手洽談"),
  },
} as const satisfies Record<string, PageSeo>;
