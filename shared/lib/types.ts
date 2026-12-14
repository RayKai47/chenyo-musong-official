/** 兩家公司共用的基本型別 */

/** 一張圖片。src 是網址（/chenyo/img/xxx.jpg，或之後 Payload 的 /api/media/file/xxx.jpg） */
export type Img = {
  src: string;
  alt: string;
  /** CSS background-position，例如 "center 40%"。照片主體不在正中間時才需要 */
  position?: string;
};

export type Link = { label: string; href: string };
