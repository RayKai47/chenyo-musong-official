"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useState } from "react";
import type { SiteInfo } from "@/shared/lib/chenyo/types";

/**
 * 導覽列：只放文字名稱（註冊商標 logo 只用在聯絡頁與頁尾）。
 * 捲動超過 30px 後換成實心底色。
 * 目前頁面用 useSelectedLayoutSegment 判斷（不用 usePathname，避免網址分流造成伺服器與瀏覽器不一致）。
 */
export function Header({ brand, nav }: { brand: SiteInfo["brand"]; nav: SiteInfo["nav"] }) {
  const segment = useSelectedLayoutSegment();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = (href: string) => (href === "/" ? segment === null : segment === href.slice(1));

  return (
    <header className={scrolled ? "site scrolled" : "site"}>
      <div className="wrap">
        <Link className="brand" href="/">
          <span>
            <b>{brand.name}</b>
            <small>{brand.en}</small>
          </span>
        </Link>
        <nav className="main" aria-label="主選單">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
