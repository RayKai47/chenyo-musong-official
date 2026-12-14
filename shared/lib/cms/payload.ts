/**
 * 前台讀取 Payload 的入口（目前預設關閉）。
 *
 * 開關：.env 加上 CHENYO_CMS=on（沐嵩是 MUSONG_CMS=on）。
 * 沒開的時候完全不會載入 Payload，也不需要資料庫，網站照樣能建置與執行。
 * 開了但資料庫連不上時，會在終端機印出警告，然後改用靜態內容，網站不會壞掉。
 */
import type { Payload } from "payload";

export function cmsEnabled(): boolean {
  const site = process.env.SITE;
  if (!site) return false;
  return process.env[`${site.toUpperCase()}_CMS`] === "on";
}

let client: Promise<Payload> | null = null;

/** 取得 Payload（只在開關打開時才載入，整個程式共用同一個） */
export async function getCms(): Promise<Payload | null> {
  if (!cmsEnabled()) return null;
  client ??= (async () => {
    const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
    return getPayload({ config });
  })();
  return client;
}

/**
 * 從後台讀資料；後台沒開、讀取失敗或回傳空的，就用 fallback（靜態內容）。
 * read 裡面寫「怎麼從 Payload 讀、怎麼轉成網站用的型別」。
 */
export async function fromCms<T>(label: string, read: (payload: Payload) => Promise<T | null | undefined>, fallback: T): Promise<T> {
  const payload = await getCms().catch((err) => {
    console.warn(`[cms] 無法連線 Payload，改用靜態內容：${String(err)}`);
    client = null;
    return null;
  });
  if (!payload) return fallback;
  try {
    return (await read(payload)) ?? fallback;
  } catch (err) {
    console.warn(`[cms] 讀取「${label}」失敗，改用靜態內容：${String(err)}`);
    return fallback;
  }
}
