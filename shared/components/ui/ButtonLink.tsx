import Link from "next/link";

type Variant = "o" | "b" | "g";

/** 按鈕樣式的連結。variant：o 橘（主要）、b 品牌藍、g 白框（深色底上用） */
export function ButtonLink({ href, variant = "o", children }: { href: string; variant?: Variant; children: React.ReactNode }) {
  return (
    <Link className={`btn ${variant}`} href={href}>
      {children}
    </Link>
  );
}

/** 一排按鈕 */
export function Buttons({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="btns" style={style}>
      {children}
    </div>
  );
}
