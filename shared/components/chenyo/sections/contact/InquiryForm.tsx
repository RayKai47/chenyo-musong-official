"use client";

import { useState, type FormEvent } from "react";
import { sendInquiry } from "@/shared/lib/chenyo/inquiry";

type Props = { kicker: string; title: string; lead: string; topics: string[] };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** 聯絡我們：線上詢問表單。送出後交給 sendInquiry（目前尚未連接後台，見 shared/lib/chenyo/inquiry.ts） */
export function InquiryForm({ kicker, title, lead, topics }: Props) {
  const [bad, setBad] = useState<Set<string>>(new Set());
  const [error, setError] = useState("");
  const [done, setDone] = useState<null | { delivered: boolean }>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const invalid = new Set(["name", "tel", "email", "message"].filter((k) => !get(k) || (k === "email" && !EMAIL.test(get(k)))));
    setBad(invalid);
    if (invalid.size) {
      setError("請填寫標示 * 的必填欄位。");
      setDone(null);
      form.querySelector<HTMLElement>(`[name="${[...invalid][0]}"]`)?.focus();
      return;
    }
    setBusy(true);
    const res = await sendInquiry({ name: get("name"), company: get("company"), tel: get("tel"), email: get("email"), topic: get("topic"), message: get("message") }).catch(() => ({ ok: false as const, error: "送出失敗，請稍後再試或直接來電。" }));
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setError("");
    setDone({ delivered: res.delivered });
    form.reset();
  }

  const fld = (name: string, full = false) => `fld${full ? " full" : ""}${bad.has(name) ? " bad" : ""}`;

  return (
    <section className="cform" id="inquiry">
      <div className="wrap">
        <div className="fcard">
          <div className="fintro">
            <p className="kicker">{kicker}</p>
            <h2>{title}</h2>
            <p className="lead2">{lead}</p>
            <p className="fnote">
              <b>*</b> 為必填欄位
            </p>
          </div>
          <form onSubmit={onSubmit} noValidate>
            <div className="fgrid2">
              <label className={fld("name")}>
                <span className="fl">
                  姓名 <b>*</b>
                </span>
                <input name="name" required autoComplete="name" />
              </label>
              <label className={fld("company")}>
                <span className="fl">公司名稱</span>
                <input name="company" autoComplete="organization" />
              </label>
              <label className={fld("tel")}>
                <span className="fl">
                  電話 <b>*</b>
                </span>
                <input name="tel" type="tel" required autoComplete="tel" />
              </label>
              <label className={fld("email")}>
                <span className="fl">
                  Email <b>*</b>
                </span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label className={fld("topic", true)}>
                <span className="fl">詢問項目</span>
                <select name="topic" defaultValue="">
                  <option value="">請選擇</option>
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className={fld("message", true)}>
                <span className="fl">
                  需求說明 <b>*</b>
                </span>
                <textarea name="message" rows={5} required />
              </label>
            </div>
            <div className="fact">
              <button className="btn o" type="submit" disabled={busy}>
                {busy ? "送出中…" : "送出詢問 →"}
              </button>
              <p className="ferr" role="alert">
                {error}
              </p>
            </div>
            {done && (
              <p className="fok" role="status">
                已收到您的詢問，我們會盡快與您聯繫。
                {!done.delivered && "（表單尚未連接後台，目前不會實際寄出，請先來電或來信。）"}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
