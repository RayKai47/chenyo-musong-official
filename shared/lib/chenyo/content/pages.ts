/**
 * 各頁的文字與照片（首頁、服務內容、關於我們、聯絡我們）。
 * 換照片：把新照片放到 public/chenyo/img/，改這裡的檔名即可。
 */
import type { Capability, HeroSlide, Img, Value } from "../types";

const img = (file: string, alt: string, position?: string): Img => ({ src: `/chenyo/img/${file}.jpg`, alt, position });

/* ---------- 首頁 ---------- */

export const heroSlides: HeroSlide[] = [
  {
    image: img("hero-full", "電子實驗室的量測儀器"),
    tag: "系統整合研發　SINCE 2012",
    title: ["軟體、硬體、韌體", "整合成"],
    highlight: "一件好產品",
    lead: "辰銪科技專注電子產品的研發與生產，從需求洽談、概念驗證到量產前的可靠度確認，一路陪客戶把構想做成產品。",
  },
  {
    image: img("hero-2", "工程師焊接電路板"),
    tag: "從電路到系統",
    title: ["從電路設計到驗證", ""],
    highlight: "一站完成",
    lead: "電路設計、韌體開發、軟體控制與測試驗證，由同一個團隊整合負責，溝通更直接，品質更一致。",
  },
  {
    image: img("hero-3", "工業自動化控制設備"),
    tag: "14 年跨產業經驗",
    title: ["跨足多元產業", ""],
    highlight: "深耕十四年",
    lead: "工業控制、車用電子、醫美儀器、物聯網與無線通訊，我們與各產業的客戶一起，把想法做成穩定可靠的產品。",
  },
];

export const homeServices = {
  kicker: "Our Services",
  title: ["六大服務領域", "整合成完整解決方案"],
  lead: "從感測元件、控制板到無線連線與測試軟體，辰銪以軟體、硬體、韌體的整合能力，陪客戶把構想做成產品。",
};

export const capabilitiesIntro = {
  kicker: "Capabilities",
  title: ["從電路到系統，", "一站完成"],
  lead: "研發範圍涵蓋軟體、硬體與韌體，與大小型廠商合作，累積跨產業的經驗。",
};

export const capabilities: Capability[] = [
  { title: "研發設計", sub: "需求、POC 到規格", image: img("cap-rd", "電路設計") },
  { title: "電路設計", sub: "規劃電路與元件", image: img("cap-circuit", "IC 電路板") },
  { title: "韌體與打樣", sub: "韌體開發與打樣", image: img("cap-firmware", "焊接打樣") },
  { title: "工控系統整合", sub: "控制板到整櫃設備", image: img("cap-integration", "檢查 PLC 控制櫃") },
  { title: "測試與驗證", sub: "EVT、DVT 驗證", image: img("cap-test", "量測儀器") },
];

/** 頁尾上方的行動呼籲區塊 */
export const ctas = {
  home: { title: "有一個想做的產品嗎？", text: "告訴我們你的需求，我們會先提出解決方案的雛形。", button: "與我們聯繫" },
  services: { title: "找不到你需要的項目？", text: "相關需求種類眾多，歡迎直接詢問。", button: "直接詢問" },
  image: img("cta", "電子研發工作台"),
};

/* ---------- 各頁頁首 ---------- */

export const pageHeads = {
  services: {
    kicker: "Services",
    title: "服務內容",
    text: "提供軟體、硬體、韌體的研發與生產服務。其他相關需求種類眾多，歡迎直接來電或來信詢問。",
    image: img("svc-head", "電子研發工作台", "70% center"),
  },
  about: { kicker: "About", title: "關於我們", text: "專業的系統整合研發公司，涵蓋軟體、硬體與韌體。" },
  contact: {
    kicker: "Contact",
    title: "聯絡我們",
    text: "任何產品研發的想法或疑問，歡迎與我們聯繫。",
    image: img("contact-head", "隔著辦公桌握手洽談", "45% 20%"),
  },
};

/* ---------- 關於我們 ---------- */

export const aboutIntro = {
  title: "成立於 2012 年",
  paragraphs: [
    "業務橫跨工業控制設備、醫療美容儀器、車用電子產品與無線物聯網裝置，與大小型廠商皆有合作經驗。",
    "我們以優質的設計服務滿足客戶需求，並相信客戶、供應商與生產三方共創利益，才能永續經營。",
  ],
  image: img("about", "與客戶開會討論"),
};

export const valuesIntro = {
  kicker: "Our Values",
  title: "經營理念",
  lead: "以客戶需求為中心，串起時程、品質、服務與成本。以優質的設計服務達到雙贏，是我們成立 14 年來對每個專案的承諾。",
};

/** 五項經營理念（第 5 項以橘色強調） */
export const values: Value[] = [
  { icon: "clock", title: "準時交貨", en: "On Time", desc: "依約定的時程推進，準時交付每個階段。" },
  { icon: "check", title: "品質良好", en: "Quality", desc: "經 EVT、DVT 層層驗證，確保樣品可用、可靠。" },
  { icon: "chat", title: "服務周到", en: "Service", desc: "從洽談到結案全程陪同，隨時回應需求。" },
  { icon: "doc", title: "價格合理", en: "Fair Price", desc: "事先提出規格、時程與費用，清楚透明。" },
  { icon: "team", title: "產品有價值", en: "Value", desc: "做出有價值的產品，與客戶、供應商、生產三方共創利益。" },
];

/* ---------- 聯絡我們 ---------- */

export const inquiry = {
  kicker: "Inquiry",
  title: "線上詢問",
  lead: "留下您的聯絡方式與需求，我們會在 1–2 個工作天內與您聯繫。",
  /** 「詢問項目」下拉選單：六大領域 + 其他（由 serviceFields 自動帶入，這裡只放最後一項） */
  otherTopic: "其他",
};
