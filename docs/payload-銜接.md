# 辰銪前台與 Payload 後台的銜接方式

目前網站**完全不需要後台**：文字與照片都在 `shared/lib/chenyo/content/`，不用啟動資料庫也能開發、建置、上線。
這份文件說明「預留的位置」在哪裡，以及之後要讓後台管理內容時該怎麼接。

## 資料怎麼流到頁面

```
content/*.ts（靜態內容）──┐
                          ├─> data.ts（資料存取層）──> 頁面 page.tsx ──> 區塊組件 sections/*
Payload 後台（之後）───────┘
```

- 頁面只呼叫 `shared/lib/chenyo/data.ts` 的函式（`getSite()`、`getServiceFields()`、`getHomeContent()`…），不直接讀檔案或資料庫。
- `data.ts` 決定資料從哪裡來。後台沒開、連不上、或後台沒有那筆資料時，一律回到靜態內容，網站不會壞掉。
- 組件只認 `shared/lib/chenyo/types.ts` 的型別，所以換資料來源時組件不用改。

## 開關

在 `.env` 加一行：

```
CHENYO_CMS=on
```

沒有這行（或不是 `on`）時，前台完全不會載入 Payload。開啟後需要 `.env` 裡的 `CHENYO_DATABASE_URL` 等設定（見 `.env.example`）與資料庫。

## 目前已經接好的部分

| 網站資料 | 函式 | 後台位置 | 對應方式 |
| --- | --- | --- | --- |
| 公司資訊（頁尾、聯絡頁） | `getSite()` | 公司資訊（global `site-settings`） | 名稱、英文名、成立年、電話、傳真、Email、地址。地圖、導覽列仍用靜態內容 |
| 六大服務領域 | `getServiceFields()` | 服務領域（collection `services`） | 依「網址代稱」對應（ind、car、bty、iot、sw、cus）。標題、簡介、服務項目、代表圖片來自後台；圖示、英文名、標籤、C 版寬幅照片仍用靜態內容 |

`yarn seed:chenyo` 會把靜態內容寫進後台，當作初始資料。

## 只有靜態內容、之後可以搬進後台的部分

這些目前在 `data.ts` 裡直接回傳靜態內容（標示「目前只有靜態內容」）：

| 資料 | 靜態檔 | 建議的後台結構 |
| --- | --- | --- |
| 首頁輪播、斜切照片條、行動呼籲 | `content/pages.ts` | 新增 global `home`：`heroSlides`（array：圖片、小標、標題兩行、強調字、說明）、`capabilities`（array：標題、副標、圖片） |
| 各頁頁首 | `content/pages.ts` | 加到上面的 global，或每頁一個 global |
| 關於我們、經營理念 | `content/pages.ts` | 新增 global `about`：簡介段落、照片、`values`（array：圖示、標題、英文、說明） |
| 服務內容頁版型 | `content/site.ts` 的 `SERVICES_LAYOUT` | 加到公司資訊：select 欄位（a / b / c） |
| 線上詢問表單 | `shared/lib/chenyo/inquiry.ts` | 新增 collection `inquiries`（姓名、公司、電話、Email、項目、說明、處理狀態），在 `sendInquiry` 的 TODO 處 `payload.create`；或接 Email 寄送 |

服務領域若要讓後台也能改圖示、英文名、標籤、寬幅照片，在 `payload/collections/Services.ts` 加欄位：

```ts
{ name: "titleEn", label: "英文名稱", type: "text" },
{ name: "icon", label: "圖示", type: "select", options: ["ind", "car", "bty", "iot", "sw", "cus"] },
{ name: "tags", label: "標籤", type: "array", fields: [{ name: "text", type: "text", required: true }] },
{ name: "wideImage", label: "寬幅照片（C 版）", type: "upload", relationTo: "media" },
```

再到 `data.ts` 的 `getServiceFields()` 把這幾個欄位對應上去。

## 新增一種「由後台管理」的資料：步驟

1. **後台**：在 `payload/collections/` 或 `payload/globals/` 定義欄位，加到 `payload/chenyo.config.ts`。
2. **資料表**：`yarn migrate:create:chenyo 新增首頁欄位`，再 `yarn migrate:chenyo`；接著 `yarn generate:types` 更新型別。
3. **存取層**：在 `data.ts` 用 `fromCms("名稱", async (payload) => {...}, 靜態內容)` 包起來，把後台資料轉成 `types.ts` 的型別。
4. **初始資料**（可選）：在 `payload/seed/chenyo.ts` 把靜態內容寫進後台。
5. 頁面與組件不用改。

## 開啟後台讀取後要注意

- 現在每頁都是建置時產生的靜態頁。改用後台資料後，若希望後台一儲存網站就更新，請在頁面加上
  `export const revalidate = 60`（每 60 秒更新），或在 Payload 的 `afterChange` hook 呼叫 `revalidatePath("/")`。
- 後台上傳的圖片網址是 `/api/media/file/...`，`next.config.ts` 已允許。
- 照片仍建議遵守：免版權圖庫（Pexels / Unsplash / CC0），來源記在 `public/chenyo/img/CREDITS.md`。
