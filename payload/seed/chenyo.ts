/**
 * 辰銪的初始資料：公司資訊 + 六大服務領域（來源：shared/lib/chenyo/content/，與網站靜態內容同一份）。
 * 執行：yarn seed:chenyo
 * 可以重複執行：已存在的服務領域（依網址代稱）會更新，不會重複新增。
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { serviceFields } from "../../shared/lib/chenyo/content/services";
import { site } from "../../shared/lib/chenyo/content/site";

const payload = await getPayload({ config });

await payload.updateGlobal({
  slug: "site-settings",
  data: {
    companyName: site.name,
    companyNameEn: site.nameEn,
    foundedYear: site.foundedYear,
    tel: site.tel.display,
    fax: site.fax,
    email: site.email,
    address: site.address,
    mapUrl: site.mapEmbedUrl,
  },
});
payload.logger.info("公司資訊已寫入");

for (const [i, field] of serviceFields.entries()) {
  // 圖片先不寫入（照片仍放在 public/chenyo/img/），後台上傳後會自動取代
  const data = {
    title: field.title,
    slug: field.slug,
    order: (i + 1) * 10,
    intro: field.intro,
    items: field.items.map((it) => ({ name: it.name, desc: it.desc })),
  };
  const { docs } = await payload.find({ collection: "services", where: { slug: { equals: field.slug } }, limit: 1 });
  if (docs[0]) {
    await payload.update({ collection: "services", id: docs[0].id, data });
    payload.logger.info(`更新：${field.title}`);
  } else {
    await payload.create({ collection: "services", data });
    payload.logger.info(`新增：${field.title}`);
  }
}

payload.logger.info("完成");
process.exit(0);
