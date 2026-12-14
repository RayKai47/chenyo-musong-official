"use server";

/**
 * 線上詢問表單送出（Server Action）。
 *
 * 目前：只做伺服器端檢查，不儲存、不寄信（delivered: false），表單會顯示「尚未連接」提示。
 * 之後要真的收件，在標示 TODO 的地方擇一接上：
 *   1. Payload：新增 inquiries 資料表，在這裡 payload.create({ collection: "inquiries", data })
 *   2. Email：用 nodemailer 或 Payload 的 email adapter 寄給業務信箱
 * 詳見 docs/payload-銜接.md。
 */
export type InquiryInput = { name: string; company?: string; tel: string; email: string; topic?: string; message: string };
export type InquiryResult = { ok: true; delivered: boolean } | { ok: false; error: string };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function sendInquiry(input: InquiryInput): Promise<InquiryResult> {
  const d = {
    name: String(input.name ?? "").trim().slice(0, 100),
    company: String(input.company ?? "").trim().slice(0, 200),
    tel: String(input.tel ?? "").trim().slice(0, 50),
    email: String(input.email ?? "").trim().slice(0, 200),
    topic: String(input.topic ?? "").trim().slice(0, 50),
    message: String(input.message ?? "").trim().slice(0, 5000),
  };
  if (!d.name || !d.tel || !d.message || !EMAIL.test(d.email)) return { ok: false, error: "請填寫標示 * 的必填欄位。" };

  // TODO：接上後台或 Email 後，在這裡儲存／寄出 d，成功後回傳 delivered: true
  return { ok: true, delivered: false };
}
