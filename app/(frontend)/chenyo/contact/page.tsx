import type { Metadata } from "next";
import { getInquiryContent, getPageHead, getServiceFields, getSite } from "@/shared/lib/chenyo/data";
import { PageHead } from "@/shared/components/chenyo/sections/common/PageHead";
import { ContactPanel } from "@/shared/components/chenyo/sections/contact/ContactPanel";
import { InquiryForm } from "@/shared/components/chenyo/sections/contact/InquiryForm";

export const metadata: Metadata = { title: "聯絡我們" };

/** 聯絡我們：頁首 → 聯絡資訊與地圖 → 線上詢問表單 */
export default async function ContactPage() {
  const [head, site, inquiry, fields] = await Promise.all([getPageHead("contact"), getSite(), getInquiryContent(), getServiceFields()]);
  return (
    <>
      <PageHead variant="meet" {...head} />
      <ContactPanel site={site} />
      <InquiryForm kicker={inquiry.kicker} title={inquiry.title} lead={inquiry.lead} topics={[...fields.map((f) => f.title), inquiry.otherTopic]} />
    </>
  );
}
