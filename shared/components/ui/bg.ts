import type { CSSProperties } from "react";
import type { Img } from "@/shared/lib/types";

/**
 * 把照片交給 CSS：設定 --img（與 --pos），樣式表用 background: var(--img) 顯示。
 * 這樣換照片只要改資料，不用改 CSS。
 */
export function bgVars(img: Img, extra?: CSSProperties): CSSProperties {
  return { "--img": `url("${img.src}")`, ...(img.position ? { "--pos": img.position } : {}), ...extra } as CSSProperties;
}
