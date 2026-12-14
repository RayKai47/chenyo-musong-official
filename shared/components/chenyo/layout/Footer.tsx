import Link from "next/link";
import type { SiteInfo } from "@/shared/lib/chenyo/types";

/** 頁尾：註冊商標 logo + 公司資訊 + 網站導覽 */
export function Footer({ site }: { site: SiteInfo }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chenyo/logo.svg" alt={`${site.name} ${site.nameEn}`} width={114} height={96} />
          </div>
          <div className="fco">
            <b>{site.name}</b>
            <small className="fen">{site.nameEn}</small>
            <dl>
              <dt>電話</dt>
              <dd>
                <a href={site.tel.href}>
                  {site.tel.display}
                  {site.tel.ext && ` #${site.tel.ext}`}
                </a>
              </dd>
              <dt>傳真</dt>
              <dd>{site.fax}</dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt>地址</dt>
              <dd>{site.address}</dd>
            </dl>
          </div>
          <div className="flinks">
            <h4>網站導覽</h4>
            <nav aria-label="網站導覽">
              {site.nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="cp">
          <span>
            © {year} {site.name} {site.nameEn}
          </span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
