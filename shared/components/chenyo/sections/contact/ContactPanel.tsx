import type { SiteInfo } from "@/shared/lib/chenyo/types";
import { HexBadge } from "@/shared/components/ui/Icon";

/** 聯絡我們：註冊商標 logo + 聯絡資訊（左）與 Google 地圖（右） */
export function ContactPanel({ site }: { site: SiteInfo }) {
  const { tel } = site;
  return (
    <div className="wrap">
      <div className="cpanel">
        <div className="clist">
          <div className="chead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="clogo" src="/chenyo/logo.svg" alt={`${site.name} ${site.nameEn}`} width={76} height={64} />
            <div>
              <h2>{site.name}</h2>
              <p className="csub">
                歡迎來電或來信，<span>我們會盡快與您聯繫。</span>
              </p>
            </div>
          </div>
          <ul>
            <li>
              <HexBadge name="phone" />
              <div>
                <small>電話</small>
                <p>
                  <a href={tel.href}>{tel.display}</a>
                  {tel.alt && ` / ${tel.alt}`}
                  {tel.ext && ` #${tel.ext}`}
                  {tel.contact && <span>{tel.contact}</span>}
                </p>
              </div>
            </li>
            <li>
              <HexBadge name="mail" />
              <div>
                <small>Email</small>
                <p>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </p>
              </div>
            </li>
            <li>
              <HexBadge name="fax" />
              <div>
                <small>傳真</small>
                <p>{site.fax}</p>
              </div>
            </li>
            <li>
              <HexBadge name="pin" />
              <div>
                <small>地址</small>
                <p>
                  {site.address}
                  {site.addressNote && `（${site.addressNote}）`}
                </p>
              </div>
            </li>
          </ul>
        </div>
        <div className="map">
          <iframe src={site.mapEmbedUrl} title={`${site.name}位置地圖`} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      </div>
    </div>
  );
}
