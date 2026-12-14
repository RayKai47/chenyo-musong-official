import type { ServiceField } from "../types";

/** 換照片：把新照片放到 public/chenyo/img/，改這裡的檔名即可 */
const img = (file: string) => `/chenyo/img/${file}.jpg`;

/** 六大服務領域。後台接上後，對應 Payload 的 services（服務領域）。 */
export const serviceFields: ServiceField[] = [
  {
    slug: "ind",
    icon: "ind",
    title: "工業控制",
    titleEn: "Industrial Control",
    intro: "從感測元件、人機介面到控制板與測試設備，提供工業設備所需的客製化軟硬體。",
    items: [
      { name: "近接開關", desc: "電感、電容、光電式，偵測物體接近並送出訊號給 PLC。" },
      { name: "人機介面 HMI", desc: "操作工業機台，並即時顯示設備狀態。" },
      { name: "工業控制板", desc: "客製化 PLC 控制板與 LCD 控制模組。" },
      { name: "伺服器可靠度測試機", desc: "自動執行測試循環，確認伺服器資訊與周邊裝置相符。" },
    ],
    tags: ["PLC", "HMI", "近接開關", "LCD 模組"],
    photo: { src: img("f-ind"), alt: "工業控制設備" },
    wide: { src: img("fp-ind"), alt: "工業自動化控制設備" },
  },
  {
    slug: "car",
    icon: "car",
    title: "車用電子",
    titleEn: "Automotive",
    intro: "依原廠規格開發車用電子產品，符合更嚴格的 EMI、EMC、EMS 要求。",
    items: [
      { name: "客製化車用電子", desc: "中控系統、車內裝置等與原廠相容的設計。" },
      { name: "電動窗升降裝置", desc: "分析原廠訊號開發，增加原廠沒有的功能，同時符合車規。" },
    ],
    tags: ["中控系統", "車內裝置", "EMI / EMC / EMS"],
    photo: { src: img("f-auto"), alt: "汽車中控面板" },
    wide: { src: img("fp-car"), alt: "車用電子" },
  },
  {
    slug: "bty",
    icon: "bty",
    title: "醫美儀器",
    titleEn: "Beauty Devices",
    intro: "客製化醫療美容儀器的研發與生產。",
    items: [
      { name: "導入導出儀", desc: "以電波打開毛孔，幫助保養品吸收或帶出髒污。" },
      { name: "深層清潔儀", desc: "物理方式去除老廢角質，並以真空吸引帶出毛孔髒污。" },
      { name: "電波拉提・射頻 RF", desc: "依客戶需求開發各類醫美儀器。" },
    ],
    tags: ["導入導出", "去角質", "電波拉提", "射頻 RF"],
    photo: { src: img("f-beauty"), alt: "醫美儀器", position: "center 40%" },
    wide: { src: img("fp-bty"), alt: "醫美保養儀器" },
  },
  {
    slug: "iot",
    icon: "iot",
    title: "物聯網與無線",
    titleEn: "IoT & Wireless",
    intro: "讓產品連上網路或彼此連線，涵蓋 Wi-Fi、藍牙、2.4G 與 RFID。",
    items: [
      { name: "Wi-Fi 與藍牙", desc: "依 802.11 等標準設計，讓產品連上網際網路或其他裝置。" },
      { name: "2.4G Wireless", desc: "LoRa、FLRC、(G)FSK，距離長、抗干擾、低功耗。" },
      { name: "無線通訊控制設備", desc: "門禁系統、車道控制、資料庫傳輸。" },
    ],
    tags: ["Wi-Fi", "Bluetooth", "LoRa", "RFID"],
    photo: { src: img("f-iot"), alt: "無線通訊模組" },
    wide: { src: img("fp-iot"), alt: "物聯網裝置" },
  },
  {
    slug: "sw",
    icon: "sw",
    title: "軟體控制",
    titleEn: "Software Control",
    intro: "為設備與伺服器開發測試與控制軟體。",
    items: [
      { name: "設備測試 GUI 軟體", desc: "測試工業設備與儀器的可用性及可靠性，支援 Windows、Linux、Android。" },
      { name: "伺服器可靠性測試軟體", desc: "在受測伺服器上持續收發資料，驗證傳輸是否可靠。" },
    ],
    tags: ["Windows", "Linux", "Android"],
    photo: { src: img("f-sw"), alt: "撰寫程式碼" },
    wide: { src: img("fp-sw"), alt: "軟體開發" },
  },
  {
    slug: "cus",
    icon: "cus",
    title: "客製化開發",
    titleEn: "Custom Development",
    intro: "依客戶的產品構想，從需求洽談、概念驗證到打樣驗證，提供軟體、硬體、韌體的客製化開發。",
    items: [
      { name: "需求洽談與規劃", desc: "與客戶討論需求，提出解決方案雛形與規格。" },
      { name: "POC 概念驗證", desc: "研發團隊進行概念驗證，確認方向可行。" },
      { name: "打樣與 EVT / DVT", desc: "製作樣品，驗證可用性與可靠性。" },
    ],
    tags: ["軟體", "硬體", "韌體", "小量打樣"],
    photo: { src: img("f-cus"), alt: "麵包板與三用電表" },
    wide: { src: img("fp-cus"), alt: "電子工作台" },
  },
];
