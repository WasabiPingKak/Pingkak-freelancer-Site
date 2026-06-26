# 接案網站 — 新 Repo 實作 Handoff

## 這份文件是什麼

將接案一頁式網站從規劃 repo（Job-search-helper）移到獨立 repo 實作時的交接文件。
說明前因後果、已做的決策、設計稿來源、實作注意事項。

---

## 前因後果

### 為什麼做這個網站

冰角（PingKak）是 VTuber 兼後端工程師，目前處於求職過渡期（2026 年軟體工程師市場不好、38 歲、面試機會少）。決定同步開展接案/外包服務作為收入來源。

目標受眾：
- VTuber / 自媒體創作者
- 相關領域的觀眾（可能自己想做東西的人）
- 2026 年用 AI 工具自己做小工具、但卡在技術門檻的人

### 規劃過程

在 Job-search-helper repo 的 `freelance-site/` 目錄下完成了：
1. 技能盤點（接案視角）
2. 目標受眾分析
3. 競品研究（山羌互動 ValleyDeer 的定價與市場定位）
4. 定價策略討論與定案
5. 服務分類架構（從需求出發，不從技術分類）
6. 文案撰寫（content.md）
7. 設計稿生成（Claude Design → design_handoff_pingkak_landing/）

### 為什麼要開新 repo

- Job-search-helper 包含高度敏感資料（履歷、薪資、面試策略、個人資訊），不能公開
- GitHub Pages 免費方案需要 public repo
- 接案網站是對外服務，跟求職工具是不同用途

---

## 已確認的決策

### 網站定位

- **專業技術外包服務**，不是無償幫忙
- 核心任務：讓訪客願意開口聯絡（轉換），不是讓他讀完所有細節
- 語氣：專業但不冰冷，委託/合作的語氣

### 定價

- 含 3 個月保固，直接標總價
- 保固範圍：依合約規格修復 bug，超出規格 = 新案子
- 不設修改次數上限，用合約規格界定
- 託管在免費方案（Firebase Hosting / Vercel / Supabase 免費層），超額客戶自付
- 視覺設計費另計（可協助安排設計師合作）
- 價格是參考範圍，確認需求後提供正式報價

### 定價錨點

目標客群的消費心理錨點來自山羌互動：
- 月費 399~1,599 是創作者習慣的區間
- 年繳 19,188（Premium）是市場天花板
- 本服務的小工具 1,000~3,000 元起，對標「找繪師畫一張頭貼」的價位

### Hero 文案

> 卡在技術這一關？
>
> 不管是部署上線、功能開發還是做到一半過不去，
> 技術的問題，交給專業的處理。

### 能力邊界

能獨立交付：
- Python/Flask 後端、RESTful API、PostgreSQL/Firestore
- OAuth（YouTube/Twitch/Google）、外部 API 串接、WebSub
- GCP/Firebase 部署、GitHub Actions CI/CD、Docker
- 自動化排程、數據統計

靠 AI 協作交付（能用但無法 review）：
- React / Next.js 前端、CSS / Tailwind

完全不行（可找人協助，成本增加）：
- 視覺設計、美術、3D、UI/UX 設計

金流串接：
- 研究過綠界/藍新 API，部分開發，沒完整上線過。技術上能做，誠實標注。

---

## 檔案清單與用途

### 留在 Job-search-helper（內部參考，不搬）

| 檔案 | 用途 |
|---|---|
| `freelance-site/planning.md` | 完整規劃文件（定價策略、決策記錄、能力盤點） |
| `freelance-site/skills-inventory.md` | 技能盤點原始資料 |
| `freelance-site/content.md` | 網站文案定稿（設計稿的輸入源） |
| `freelance-site/HANDOFF.md` | 本文件 |

### 搬到新 repo（實作用）

| 來源 | 用途 |
|---|---|
| `freelance-site/design_handoff_pingkak_landing/` | 整個目錄搬過去，作為設計參考 |

---

## 設計稿說明

來源：Claude Design 生成

### 結構

- `PingKak-Landing-preview.html` — 可離線開啟的完整原型（看最終長相用這個）
- `source/tokens/*.css` — 設計系統 CSS 變數（顏色、字體、間距、圓角、陰影）
- `source/styles.css` — 全域樣式
- `source/components/*.jsx.txt` — 元件規格（Button、Card、PriceCard 等）
- `source/onepage/*.jsx.txt` — 頁面區塊規格（Hero、Services、FAQ 等）
- `source/assets/*.svg` — Logo SVG

### 重要注意

- JSX 檔是 `.txt` 後綴，避免污染編譯器。實作時拿掉 `.txt` 或直接參考規格重寫
- **設計稿是規格參考，不是 production code**。用什麼技術實作都行
- CSS token（`source/tokens/`）請忠實沿用，確保顏色、字體、間距一致
- 原型用 React（瀏覽器端 Babel），正式實作不需要用 React

### 設計稿 vs content.md 的差異

Claude Design 在生成時對內容做了一些擴充（例如新增了「直播斗內與應援」分類、「所有權承諾橫幅」、「怎麼合作 Spectrum 區塊」等）。這些擴充是好的方向，但**價格和服務項目以設計稿 README.md 為最新版**。

---

## 實作建議

### 技術方案

部署目標：GitHub Pages（純靜態）

建議方式（任選）：
1. **最簡單**：靜態 HTML + CSS，直接用設計系統的 CSS token
2. Astro / Vite SSG — 把區塊拆成元件，靜態輸出
3. 不需要 React；如果要用框架，Astro 最適合這種靜態行銷頁

### 表單

Contact 區塊有一個諮詢表單，GitHub Pages 是純靜態，需要第三方服務收件：
- Formspree（免費方案 50 次/月）
- Web3Forms
- Google Forms 嵌入
- Serverless function（Cloudflare Workers 等）

### 價格資料

設計稿建議把價格做成資料驅動（JSON 或資料陣列），方便日後調整。

### 響應式

設計稿主要為桌面寬度設計，手機版需要：
- 多欄塌成單欄
- Nav 改漢堡選單或簡化
- Hero 右側視覺區隱藏或縮小

---

## 待辦

- [ ] 建立新 repo
- [ ] 搬入設計稿
- [ ] 實作靜態網站
- [ ] 聯絡方式補上（Email / Discord / Twitter DM）
- [ ] 表單接上真正的收件服務
- [ ] 部署到 GitHub Pages
- [ ] 設定自訂網域（如果有的話）
- [ ] 價格呈現方式最終確認（區間 vs 起價）
