import type { Img } from "@/shared/lib/types";
import { bgVars } from "@/shared/components/ui/bg";

type Props = {
  kicker: string;
  title: string;
  text: string;
  /**
   * 頁首樣式：photo 整張照片加深色遮罩（服務內容）、
   * blue 純色塊（關於我們）、meet 左色塊右照片（聯絡我們）
   */
  variant: "photo" | "blue" | "meet";
  image?: Img;
};

/** 內頁頁首（深色大色塊） */
export function PageHead({ kicker, title, text, variant, image }: Props) {
  return (
    <div className={`phead ${variant}`} style={image ? bgVars(image) : undefined}>
      <div className="wrap">
        <p className="kicker light">{kicker}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}
