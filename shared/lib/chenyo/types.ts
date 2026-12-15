/**
 * 辰銪網站的資料型別。
 *
 * 頁面與組件只認得這些型別，不管資料來自哪裡：
 * 目前來自 content/ 底下的靜態檔，之後可以改從 Payload 後台讀取（見 data.ts）。
 */
import type { IconName } from "@/shared/lib/icons";
import type { Img, Link } from "@/shared/lib/types";

export type { Img, Link };

/** 公司資訊（頁尾、聯絡我們頁） */
export type SiteInfo = {
  name: string;
  nameEn: string;
  /** 導覽列左上角的文字（導覽列不放註冊商標圖） */
  brand: { name: string; en: string };
  foundedYear: number;
  /** display 主號碼；alt 第二支號碼；ext 分機；contact 聯絡人 */
  tel: { display: string; href: string; alt?: string; ext?: string; contact?: string };
  fax: string;
  email: string;
  address: string;
  /** 聯絡頁顯示用：地址後面加上的括號備註（例如大樓名稱），不需要就留空 */
  addressNote?: string;
  mapEmbedUrl: string;
  description: string;
  nav: Link[];
};

/** 服務領域內的一個項目 */
export type ServiceItem = { name: string; desc: string };

/** 六大服務領域之一 */
export type ServiceField = {
  /** 英文代稱，同時是網址錨點（/services#ind） */
  slug: string;
  icon: IconName;
  title: string;
  titleEn: string;
  intro: string;
  items: ServiceItem[];
  /** 應用關鍵字（A 版的小標籤） */
  tags: string[];
  /** 方形照片（A 蜂巢、B 斜切） */
  photo: Img;
  /** 寬幅照片（C 視差） */
  wide: Img;
};

/** 首頁輪播的一張 */
export type HeroSlide = {
  image: Img;
  tag: string;
  /** 標題分兩行；highlight 是第二行中以橘色強調的字 */
  title: [string, string];
  highlight: string;
  lead: string;
};

/** 首頁斜切照片條的一格 */
export type Capability = { title: string; sub: string; image: Img };

/** 經營理念的一項 */
export type Value = { icon: IconName; title: string; en: string; desc: string };

/** 數字亮點（14 年 / 軟・硬・韌） */
export type Fact = { value: string; unit?: string; label: string };

/** 服務內容頁版型：A 蜂巢、B 斜切、C 視差 */
export type ServicesLayout = "a" | "b" | "c";

/** 單頁 SEO（內容層提供；generateMetadata 再組成 Next Metadata） */
export type PageSeo = {
  title: string;
  description: string;
  /** 訪客網址路徑，例如 "/"、"/about"；配合 metadataBase 組成 canonical */
  path: string;
  /** 為 true 時 title 使用 absolute，不套用 layout 的 title.template */
  absoluteTitle?: boolean;
  /** Open Graph / Twitter 分享圖；省略則不輸出 og:image */
  image?: Img;
};
