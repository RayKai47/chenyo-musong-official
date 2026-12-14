import type { Img } from "@/shared/lib/types";
import { bgVars } from "@/shared/components/ui/bg";
import { ButtonLink, Buttons } from "@/shared/components/ui/ButtonLink";

/** 頁尾上方的照片行動呼籲區塊 */
export function CtaBanner({ title, text, button, href = "/contact", image }: { title: string; text: string; button: string; href?: string; image: Img }) {
  return (
    <div className="cta" style={bgVars(image)}>
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <Buttons>
          <ButtonLink href={href}>{button}</ButtonLink>
        </Buttons>
      </div>
    </div>
  );
}
