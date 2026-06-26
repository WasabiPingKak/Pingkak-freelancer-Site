# Handoff：山葵冰角 PingKak — 技術外包一頁式網站

## Overview（這是什麼）

一頁式（single-page）接案形象網站，業主是 **山葵冰角 PingKak**（VTuber × 後端工程師），提供技術外包服務。網站定位為**專業技術實作的接案者**，核心任務是**讓訪客願意主動聯絡、踏出第一步**。

頁面由上而下的區塊順序：
`Nav → Hero → 怎麼合作(Spectrum) → 為什麼找我(About) → 作品集(Portfolio) → 服務項目與價格(Services) → 常見問題(FAQ) → 聯絡(Contact) → Footer`

部署目標：**GitHub Pages**（純靜態）。

---

## About the Design Files（這包檔案是什麼）

這包裡的檔案是用 **HTML + React(JSX，瀏覽器端 Babel) 做出來的設計參考稿**——展示「最終長相與行為」的原型，**不是要直接搬上 production 的程式碼**。

你的任務是：**在目標 codebase 既有的環境裡，把這些設計重新實作出來**。因為部署在 GitHub Pages、且內容是純靜態行銷頁，建議用以下任一方式落地：

- **最簡單**：直接寫成靜態 HTML + CSS（把設計系統的 CSS token 留著當變數），不需要 React。
- 或用 **Astro / 11ty / Vite + 靜態輸出** 等 SSG，把每個區塊拆成元件。
- 表單（Contact）需要一個真正能收件的後端或第三方服務（見 Interactions 段）。

原型裡用 React 只是為了快速做互動；**最終不必沿用 React**。設計系統的價值在 **CSS 變數(token) 與每個元件的視覺規格**，那些請忠實還原。

> ⚠️ `source/` 內的程式碼檔（`.jsx`、`index.html`）都加了 **`.txt` 後綴**（例如 `Hero.jsx.txt`）——這是為了不讓它們污染主專案的設計系統編譯器，純文字一樣可讀。要在你的環境裡用，把 `.txt` 拿掉即可。要看「跑起來的樣子」，請開 `PingKak-Landing-preview.html`（已內聯所有資源、可離線開啟）。

---

## Fidelity

**High-fidelity（hifi）**。顏色、字體、間距、圓角、陰影、互動都是最終值，請**像素級還原**。所有設計值都以 CSS 變數定義在 `source/tokens/`，下方〈Design Tokens〉也完整列出。

---

## 全站通用規則

- **容器**：`.wrap` = `max-width: 1120px` 置中，左右 padding `clamp(1.25rem, 5vw, 4rem)`。
- **區塊垂直間距**：`--section-gap` = `clamp(4rem, 9vw, 8rem)`（每個 section 上下各一份）。
- **頁面背景**：`--surface-page` = `#f6f9f1`（極淡的山葵白）。
- **字體**：CJK 內文/標題 = Noto Sans TC；拉丁顯示字/價格/數字 = Space Grotesk；工程師感標籤 = Space Mono。
- **圖示**：用 [Lucide](https://lucide.dev) 圖示庫（原型用 `lucide@0.460.0`）。下方各區塊會標出用到的圖示名。
- **滾動**：錨點連結，`html { scroll-behavior: smooth }`。
- **RWD**：原型主要為桌面寬度設計（grid 多為兩欄/三欄）。手機需求請見各區塊「響應式」註記——通用原則是多欄塌成單欄。

---

## Screens / Views（逐區塊規格）

### 1. Nav（置頂導覽列）
- **Layout**：`sticky; top:0; z-index:50`，高度 `72px`，`.wrap` 內 flex `space-between`。
- **行為**：頁面捲動 > 20px 時，背景由透明變成**霜面玻璃**：`background: var(--glass-bg)`（`rgba(251,253,247,0.72)`）+ `backdrop-filter: var(--glass-blur)`（`saturate(1.4) blur(14px)`）+ 底部 `1px` 細線 `--border-subtle`。過場 `220ms var(--ease-out)`。
- **左**：logo（`assets/logo-mark.svg`，34×34）＋ 直排文字「山葵冰角」(900, 17px, `--ink-900`) ／「PINGKAK」(Space Grotesk 600, 10px, letter-spacing 0.12em, `--color-primary`)。
- **中／右連結**（15px, 500, `--text-body`，hover 變 `--color-primary`）：`服務價格 #services`、`怎麼合作 #how`、`為什麼找我 #about`、`常見問題 #faq`。
- **右側 CTA**：Button（primary, sm）文字「**免費諮詢**」→ `#contact`。

### 2. Hero
- **Layout**：兩欄 grid `1.05fr 0.95fr`，gap 56，置中對齊。手機：塌成單欄、視覺區移到下方或隱藏。
- **背景**：兩道 radial-gradient 暈染（右上 frost、左上 wasabi），`pointer-events:none`。
- **左欄**：
  - 徽章 pill：小圓點(`--color-primary`) ＋ Space Mono 12px「VTuber × 後端工程師」。
  - **H1**（`--fs-display`，line-height 1.08，`--ink-900`）：`卡在技術` + 「**這一關？**」。其中「技術」二字底下有一條 `--wasabi-200` 的螢光筆底線色塊（絕對定位，高度約 38%、置於文字底部）。
  - 主句（`--fs-lg`，`--text-body`，max-width 482）：「不管是部署上線、功能開發，還是做到一半過不去，**技術的問題，交給專業的處理。**」（粗體段用 `--text-strong` 700）
  - 輔句（`--fs-base`，`--text-muted`，max-width 462）：「從技術顧問、AI 教學到委託開發，按你的需求選擇合作方式。」
  - **CTA 列**：Button(primary, lg)「免費聊聊你的需求」→`#contact`（右側 arrow-right 圖示）；Button(outline, lg)「看服務與報價」→`#services`。
  - CTA 下方小字（13px, `--text-faint`）：「諮詢不收費，確認需求後才報價。」
  - **數據條**（StatPill ×3，用 `1px` 細線分隔）：`20,000+ 累計使用者`、`3 上線中的產品`(frost)、`3 個月 開發保固`(heat)。
- **右欄（視覺）**：高度 440，置中一張 logo（`assets/logo-mark.svg`，220×220，drop-shadow）＋ 後方 frost radial 光暈；周圍 5 個漂浮 Tag（`floaty` 動畫，見下）：`個人品牌頁`(wasabi)、`粉絲投稿系統`(frost)、`資料導流站`(heat)、`活動報名抽選`(violet)、`雲端部署代辦`(ink)。

### 3. Spectrum（怎麼合作）`#how`
- **標題區**（置中，max-width 620）：SectionLabel「怎麼合作」＋ H2「**合作到什麼程度，你來決定**」＋ 說明「不是每件事都得整包外包。從指出方向、分工協作，到完整接手，依你目前的進度選擇。」
- **三欄卡片** grid `repeat(3,1fr)` gap 20，每張：白底卡(`--surface-card`, border `--border-subtle`, radius `--radius-lg`, padding 28, `--shadow-sm`)。內含：圖示方塊(46×46，分類色底) ＋ 右上 Space Mono 標記 `0N · kicker` ＋ H4 標題 ＋ 內文 ＋ 底部 Space Mono 註腳(上方 1px 分隔線)。
  1. icon `compass`(frost)，kicker「顧問」，標題「**指出方向**」，內文「你自己做、或用 AI 開發到一半卡住。診斷問題在哪、給出可行的下一步，你接手完成。」，註腳「技術顧問 · AI 協作顧問」。
  2. icon `handshake`(wasabi)，kicker「協作」，標題「**你出內容，我做功能**」，內文「你準備內容與規格方向，我負責功能開發與上線，讓它真的能跑。」，註腳「大部分委託落在這裡」。
  3. icon `package-check`(ink)，kicker「全包」，標題「**完整委託**」，內文「從開發、上線到維運全程處理，交付一個能直接使用的成品。」，註腳「部署代辦 · 完整製作」。
- **底部一行**（置中，14px, `--text-faint`）：「不確定自己需要哪一種？**聊聊就知道** —— 諮詢不收費。」（連結 `#contact`）

### 4. About（為什麼找我）`#about`
- **Layout**：兩欄 grid `0.9fr 1.1fr`，gap 64，top 對齊。
- **左**：SectionLabel「為什麼找我」＋ H2「**我自己是創作者，也是工程師**」＋ 兩段內文：
  - 「山葵冰角（PingKak），VTuber 兼後端工程師。我做過三個自己社群在用的工具，從需求、開發到上線維運都一個人包辦——所以我懂創作圈的需求，也知道怎麼把一個模糊的想法，問成做得出來的東西。」
  - （`--text-muted`）「不限身份，任何有想法、卡在技術的人，都能找我。」
- **右**：兩張 Card 直疊 gap 18：
  - Card(elevation sm, accent `--wasabi-500`)：標題列(圖示 `check-check`) +「**服務範圍**」；無序清單(check 圖示)：`功能開發、資料庫、帳號登入、API 串接`／`雲端部署、上線、維運`／`評估技術可行性、預估成本、建議執行方式`。
  - Card(tone sunken)：標題列(圖示 `palette`) +「**視覺設計的部分**」；內文「我專注在功能和技術，**不負責美術**。你可以自己提供設計稿，或由我協助安排設計師合作（設計費另計）。」

### 5. Portfolio（作品集）`#work`
- **背景**：整段 `--surface-card`(白) ＋ 上下 `1px` 細線。
- **標題區**（置中）：SectionLabel「作品集」＋ H2「**不是概念稿，是真的在跑的產品**」＋ 說明「三個從需求發現到上線維運都我自己包辦的工具，累計超過兩萬人使用。」
- **三欄 ProjectCard** grid `repeat(3,1fr)` gap 22。每張資料：
  1. **GeoPingKak**(wasabi)，eyebrow `GEO_RESOURCE_SITE`，副標「GeoGuessr 中文資源站」，描述「每日自動更新的遊戲資源站，用 SEO 策略讓 Google 搜得到，不到一年突破萬人。」，stats `16,000+ 使用者`／`#1 Google 流量來源`，site `geopingkak.com`，repo `github.com/WasabiPingKak/GeoPingKak`。
  2. **VTaxon**(frost)，eyebrow `VTUBER_TAXONOMY`，副標「VTuber 物種圖鑑」，描述「將 VTuber 角色形象對應到生物分類學體系，上線首月在社群大量轉發。支援 YouTube / Twitch 雙平台登入。」，stats `2,600+ 使用者`／`400+ 位創作者收錄`，site `vtaxon.com`，repo `github.com/WasabiPingKak/VTaxon`。
  3. **VTMap**(heat)，eyebrow `CHANNEL_ANALYTICS`，副標「頻道分析與導流工具」，描述「面向 VTuber 的頻道數據分析工具，補足 YouTube 缺乏的直播監控功能。」，stats `1,500+ 使用者`／`200+ 位頻道主授權`，site `vtmap.net`，repo `github.com/WasabiPingKak/youtube-channel-info-fetcher`。

> 註：作品集裡「SEO 讓 Google 搜得到、突破萬人」是**業主自家產品的實際成績**（用來證明能力），這是刻意保留的例外——其餘服務文案一律避免承諾「成果」。

### 6. Services（服務項目與價格）`#services` — 本網站重心
- **標題區**（置中，max-width 640）：SectionLabel「服務項目與價格」＋ H2「**從需求出發分類，報價公開透明**」＋ 說明「下面是常見範例，不是服務的上限。從金流串接、OBS 整合到數據報表都能做——真正要做什麼由你帶需求來，完全客製到你個人、或整個事務所（企業勢）的品牌。」
- **所有權承諾橫幅**（緊接說明下方，max-width 720，wasabi-50 底 + wasabi-200 邊 + radius-lg）：圖示方塊 `badge-check`(wasabi-500 底白圖) ＋ 文案「**交付的成品都是你的。**原始碼、資料庫、網域全部交給你——沒有月費、沒有抽成、不綁在我或任何平台上。日後想自己改、或交給別人接手，都行。」
- **條件列**（置中 pill ×4，白底細邊）：`shield-check 所有製作類含 3 個月保固`／`palette 不含視覺設計，可協助安排設計師`／`cloud 託管免費方案，超額部分自付`／`headset 直接對接開發者本人，不踢皮球`。
- **七大分類**（直排 gap 52）。每個分類：一條標頭（圖示方塊 44×44 分類色底 ＋ Space Mono 序號 ＋ H3 分類名(900) ＋ 可選副標 ＋ 一條 1px 延伸線 ＋ 右側 Tag「N 項」），下方是 PriceCard 網格 `repeat(auto-fill, minmax(248px, 1fr))` gap 16。
- **每張 PriceCard**：左上小方點(分類色) ＋ H4 標題；內文 14px；底部價格(Space Grotesk 700, 22px) + 單位「元」+ 可選 note。**製作類（01–06）的每張卡底部多一行**綠色小字「✓ 成品與資料都是你的」（`owned` 標記）；**技術支援(07) 不掛**（那是服務、沒有交付物）。

**分類與品項（含參考價，單位：新台幣）：**

- **01 品牌頁與網站**（wasabi, icon `globe`）
  - 個人品牌頁面 `3,500 ~ 10,000`｜把你的自介、作品、社群連結整理成一個專屬介紹頁。含手機適配、網域設定。
  - 直播排程頁 `3,000 ~ 6,000`｜一個你能自己更新的直播排程頁，開台時間整理上去就好。
  - 內容站 / 攻略站 `10,000 ~ 25,000`｜結構與自動更新機制都搭好的主題站，適合攻略、教學資源；內容怎麼經營由你決定。
  - 現成網站調整 `2,000 ~ 8,000`｜已經有的網站（WordPress 或其他）要改版面、加功能、搬家或處理設定問題，都能接。
- **02 互動工具**（frost, icon `messages-square`）
  - 抽獎 / 轉盤 / 投票 `1,000 ~ 3,000`｜直播或活動用的互動小工具，也可以當 OBS 瀏覽器來源。
  - 粉絲投稿蒐集 `3,000 ~ 8,000`｜歌回點歌、Q&A 提問、繪圖投稿。有品牌感的提交頁面，附管理後台。
  - 粉絲圖展示牆 `5,000 ~ 12,000`｜集中展示粉絲創作，支援投稿上傳和審核。
  - 會員系統 `18,000 ~ 40,000`｜用 YouTube 或 Twitch 帳號登入的會員系統，含個人頁面與管理後台。
- **03 直播斗內與應援**（rose, icon `hand-coins`）
  - 斗內收款頁 `8,000 ~ 20,000`｜串綠界、歐付寶、PayPal，款項直接進你的帳戶；自動開立發票（載具/統編），無月費、無抽成、無收款上限。
  - OBS 斗內字卡 + 進度條 `5,000 ~ 15,000`｜自訂圖片、字體、多角色語音通知與動畫；目標累計進度條可綁金額、曲目、發票等變數。
  - 加班台 / 倒數機器人 `3,000 ~ 8,000`｜斗內自動加直播時間、倒數計時，金額對應規則自訂，可當 OBS 來源。
  - 斗內排行榜 `3,000 ~ 8,000`｜金額、禮物、點數、刷卡手速多維度排行，直播間與斗內頁面同步顯示。
  - 選歌 / 點歌系統 `5,000 ~ 12,000`｜每首定價、Spotify / CSV 匯入、集資歌曲、許願歌曲、斗內解鎖。
  - 斗內數據報表 `5,000 ~ 15,000`｜斗內趨勢、粉絲行為分析、金流明細匯出 Excel，後台一站管理。
  - 忠誠點數系統 `18,000 ~ 40,000`｜跨平台點數累積、兌換任務、後台增減；資料庫是你的，不鎖在別人平台。
- **04 銷售與金流**（heat, icon `shopping-bag`）
  - 數位商品小舖 `12,000 ~ 25,000`｜賣語音包、桌布、原創素材。包含商品展示頁和金流串接（綠界/藍新）。
  - 實體周邊販售頁 `12,000 ~ 25,000`｜壓克力、徽章、明信片等商品展示與訂購。包含金流串接，物流由委託方自理。
  - 付費會員 / 訂閱內容 `25,000 ~ 45,000`｜付費解鎖專屬內容的機制，含會員系統、金流串接、內容管理後台。
- **05 活動與報名**（violet, icon `party-popper`）
  - 活動頁面 `2,000 ~ 6,000`｜週年慶、生日企劃、合作企劃的臨時頁面。活動結束可關閉。
  - 報名 + 抽選系統 `5,000 ~ 12,000`｜線下聚會、簽名會的報名與公平抽選，附結果通知。
- **06 自動化與機器人**（amber, icon `bot`）
  - 自動化排程 `5,000 ~ 15,000`｜定時發佈內容、更新資料，或各種平台機器人（Discord、社群自動回覆等），依需求客製。
  - 開台自動通知 `8,000 ~ 15,000`｜一開台就自動到 Discord、X（推特）等地方發通知，不用每次手動貼連結，也不只靠 YouTube 訂閱通知。
- **07 技術支援**（ink, icon `wrench`，副標「適合自己有動手、卡在技術瓶頸的人」）
  - 部署代辦 `3,000 ~ 8,000`｜已經做好的網站或工具，代為部署上線、設定網域，並提供後續自行更新的教學。
  - AI 協作顧問 `1,000 ~ 1,500 / 小時`｜使用 AI 開發到一半遇到障礙，協助診斷問題、提供解決方向。
  - 技術顧問 `1,000 ~ 1,500 / 小時`｜評估技術可行性、預估開發成本、建議執行方式。
  - 健檢與修復 `1,500 起 / 次`｜現有網站的問題排查與修復。

- **底部 open-ended 橫幅**（虛線邊框 dashed）：圖示 `sparkles`(wasabi) ＋ H4「**這些都是範例——真正的規格由你帶來**」＋ 內文「需求是你的，不是套餐：個人勢的完整企劃，或企業勢整箱藝人的品牌系統，都能從零客製。」＋ 右側 Button(primary, md)「說說我的需求」→`#contact`。

> ⚠️ 價格目前是**參考區間**，業主仍在評估「是否顯示上限大數字 / 改成『起價』」的呈現方式。實作時請把價格做成**容易抽換的資料**（建議一份 JSON / 資料陣列驅動整個 Services 區），方便日後改數字或改顯示格式。

### 7. FAQ（常見問題）`#faq`
- **背景**：`--surface-card` ＋ 上方 1px 線。**Layout**：兩欄 grid `0.7fr 1.3fr` gap 56。
- **左**（sticky, top 100）：SectionLabel「常見問題」＋ H2「**先把<br>顧慮講清楚**」＋ 小字「還有其他問題？直接**聊聊**，我會老實回答。」(連結 `#contact`)
- **右**：FAQItem 手風琴 ×5（第一題預設展開）：
  1. 「我完全不懂技術，可以找你嗎？」→「可以。你只需要告訴我『你想做什麼』，技術的部分我來處理。我自己就是創作者，不會用你聽不懂的術語跟你溝通。」
  2. 「不含視覺設計是什麼意思？」→「我負責『功能做出來、網站跑起來』，但配色、排版、插圖這些美術的部分不是我的專長。你可以自己準備設計稿，或者我幫你找設計師合作，設計費用另外算。」
  3. 「3 個月保固包含什麼？」→「交付後 3 個月內，如果網站有 bug（功能跟當初約定的不一樣），我免費修。但如果是『我想加新功能』或『我想改成另一個樣子』，那算新的案子。」
  4. 「網站做好之後的維護費用呢？」→「網站會部署在免費的雲端方案上，大部分情況不會有額外費用。如果你的流量大到超出免費額度，超出的部分由你自付（我會事先跟你說）。保固結束後如果需要修改或維護，按次計費。」
  5. 「價格為什麼是一個範圍？」→「因為同一類需求的複雜度差很多。比如『抽獎工具』，最簡單的轉盤可能 1,000 元，但如果要記錄結果、防重複、跟 OBS 連動，就會往上走。聊過需求之後我會給你明確報價。」

### 8. Contact（聯絡）`#contact`
- **背景**：深色 `--surface-ink`(`#161d18`) ＋ 兩道 radial 光暈（frost / wasabi）。**Layout**：兩欄 grid `1fr 1fr` gap 56 置中。
- **左**：eyebrow「// 聯絡方式」(frost-300) ＋ H1(白)「**說說你的需求，<br>我們聊聊怎麼做**」＋ 說明(`--text-on-dark`)「不管是還沒動工的想法，還是做到一半卡住的東西，描述你的狀況，我會回你可行的做法和大概的費用。」＋ 三條聯絡方式列(圖示方塊 + 標籤 + 值)：`mail Email 即將公布`／`message-circle Discord 即將公布`／`github GitHub WasabiPingKak`。
- **右（表單卡）**：白卡 radius-lg padding 32。欄位：Input「你的暱稱 / 頻道名稱」(placeholder「例如：山葵冰角」, required)、Input「Email 或 Discord」(placeholder「方便我回覆你的方式」, required)、Textarea「你的需求 / 卡在哪？」(rows 4, placeholder「例如：用 AI 做了一半的點歌頁面，串 OBS 時卡住了…」)、Button(primary, lg, fullWidth)「送出，免費諮詢」(send 圖示)。底部小字「聊聊不收費，也不保證一定接案 — 先確認彼此適不適合。」
- **送出後**：原型只切換成「收到了，謝謝你！」成功狀態（check 圓圈 + 文案 + 「再填一次」按鈕），**並未真的送出**。實作時需接真正的收件管道（見下）。

### 9. Footer
- 深色 `--ink-900`。三欄 grid `1.4fr 1fr 1fr`：
  - 品牌：logo(`assets/logo-mark-frost.svg`) ＋「山葵冰角 / PINGKAK」＋ 標語(`--ink-400`)「VTuber × 後端工程師。為創作者解決技術門檻。」
  - 導覽（Space Mono 小標「導覽」）：關於我 `#about`、作品集 `#work`、服務價格 `#pricing`、常見問題 `#faq`、聯絡方式 `#contact`。
  - 開源專案（小標「開源專案」）：三個 repo 連結（Space Mono，前綴 `</> `，開新分頁）。
- 底部分隔線下：`© 2026 山葵冰角 PingKak`／`Deployed on GitHub Pages`(Space Mono)。

---

## Interactions & Behavior

- **錨點導覽**：所有 nav / CTA 都是 `#id` 錨點 + 平滑捲動。
- **Nav 玻璃化**：捲動 > 20px 時切換背景/模糊/底線，過場 `220ms var(--ease-out)`。
- **PriceCard hover**：邊框變該分類色、陰影由 `--shadow-xs` 升到 `--shadow-md`，過場 `220ms`。
- **Hero 漂浮 Tag**：`@keyframes floaty`（上下浮動，6s ease-in-out 無限循環，每個 0.6s 階梯延遲）。請加 `@media (prefers-reduced-motion: reduce)` 關閉。
- **FAQItem**：點擊展開/收合（手風琴），可多開；第一題預設開。
- **Contact 表單**：原型 `e.preventDefault()` 後僅切成功畫面。**正式實作需要真的收件**——GitHub Pages 是純靜態，建議用 [Formspree](https://formspree.io)、Web3Forms、或 Google Form / serverless function 之類第三方端點。送出成功/失敗都要有狀態回饋。
- **連結 hover**：nav 連結文字色 → `--color-primary`。

## State Management
原型只有兩個區域性 UI state，純前端：
- `Nav.scrolled`（boolean，由 scroll 事件驅動，控制玻璃化）。
- `Contact.sent`（boolean，控制表單 ↔ 成功畫面切換）。
- `FAQItem` 各自的開合狀態。
沒有任何資料抓取需求；除了 Contact 表單的提交端點外，全站可純靜態。

---

## Design Tokens

> 完整定義見 `source/tokens/*.css`。以下為實作可直接照抄的清單。

### 顏色
**Wasabi（主色，黃綠）**：50 `#f1f7e7`／100 `#dfeec5`／200 `#c6e096`／300 `#a8cd66`／400 `#8bb73f`／500 `#6f9a2a`(primary)／600 `#587d20`／700 `#45611e`／800 `#374d1d`／900 `#2c3e1c`
**Frost（次色，冰藍）**：50 `#ecfbfb`／100 `#cdf2f4`／200 `#a3e6ea`／300 `#6fd2da`／400 `#38b6c2`／500 `#1d97a4`／600 `#197883`／700 `#1a5f69`／800 `#1a4d55`／900 `#173f47`
**Heat（辣味點綴，極少量用）**：100 `#ffe1d6`／300 `#ff9d7d`／500 `#f0673c`／600 `#d24e26`
**Ink（冷調中性，帶綠灰）**：900 `#161d18`／800 `#232d26`／700 `#36433a`／600 `#4e5d52`／500 `#6a7a6f`／400 `#8e9c92`／300 `#b6c0b8`／200 `#d6ddd6`(border)／100 `#e8ede7`／50 `#f3f6f1`
**表面**：white `#ffffff`／frost-bg(頁面底) `#f6f9f1`／frost-card `#fbfdf7`
**語意別名**：primary=`wasabi-500`／primary-hover=`wasabi-600`／accent=`frost-400`／text-strong=`ink-900`／text-body=`ink-700`／text-muted=`ink-500`／text-faint=`ink-400`／text-link=`wasabi-600`／surface-page=`frost-bg`／surface-card=`white`／surface-sunken=`frost-50`／surface-ink=`ink-900`／border-subtle=`ink-200`／border-strong=`ink-300`
**分類識別色（7 組）**：cat-know=`wasabi-400`／cat-engage=`frost-400`／cat-donate=`#cf5a82`(rose)／cat-sell=`heat-500`／cat-event=`#b58df0`(violet)／cat-time=`#e0a92e`(amber)／cat-support=`ink-500`

### 字體
- 家族：sans=`'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui`／display=`'Space Grotesk', 'Noto Sans TC', system-ui`／mono=`'Space Mono', 'JetBrains Mono', ui-monospace`
- 載入：Google Fonts（Noto Sans TC 400/500/700/900、Space Grotesk 400/500/600/700、Space Mono 400/700）。**註：原型用的是替代字體，有授權的品牌字請替換。**
- 字重：400 / 500 / 700 / 900
- 字級：display `clamp(2.75rem,6vw,4.5rem)`／h1 `clamp(2rem,4vw,3rem)`／h2 `clamp(1.6rem,3vw,2.25rem)`／h3 `1.375rem`／h4 `1.125rem`／lg `1.0625rem`／base `1rem`／sm `0.9375rem`／xs `0.8125rem`／label `0.75rem`
- 行高：tight 1.1／snug 1.3／normal 1.6／relaxed 1.85
- 字距：tight `-0.02em`／normal 0／label `0.16em`

### 間距 / 佈局（4px 基準）
space 1–10 = `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128` px。
container-max `1120px`／container-pad `clamp(1.25rem,5vw,4rem)`／section-gap `clamp(4rem,9vw,8rem)`。

### 圓角 / 陰影 / 動態
- radius：xs 6／sm 10／md 14／lg 20／xl 28／pill 999（px）
- shadow（皆冷調綠灰）：xs `0 1px 2px rgba(34,45,38,.06)`／sm `0 2px 6px rgba(34,45,38,.07), 0 1px 2px rgba(34,45,38,.05)`／md `0 6px 20px rgba(34,45,38,.09), 0 2px 6px rgba(34,45,38,.05)`／lg `0 16px 40px rgba(34,45,38,.12), 0 4px 12px rgba(34,45,38,.06)`／frost `0 8px 30px rgba(56,182,194,.16)`／wasabi `0 8px 24px rgba(111,154,42,.28)`
- focus ring：`0 0 0 3px rgba(139,183,63,.4)`
- 玻璃：glass-bg `rgba(251,253,247,.72)`／glass-blur `saturate(1.4) blur(14px)`
- 動態：ease-out `cubic-bezier(.22,1,.36,1)`／ease-spring `cubic-bezier(.34,1.56,.64,1)`／dur fast 140ms / base 220ms / slow 380ms

### 共用 class
- `.ds-eyebrow`：Space Mono、label 級、`letter-spacing .16em`、大寫、`--color-primary`、700。整站「工程師感」小標都用它。

---

## Assets
- `source/assets/logo-mark.svg` — 主 logo（淺底用）。Nav、Hero 視覺。
- `source/assets/logo-mark-frost.svg` — 霜色 logo（深底用）。Footer。
- `source/assets/logo-mark-mono.svg` — 單色 logo（備用）。
- 圖示：全部來自 **Lucide**（用到的名稱已在各區塊標出：`arrow-right, badge-check, bot, check, check-check, cloud, compass, github, globe, hand-coins, handshake, headset, id-card(改 globe), mail, message-circle, messages-square, package-check, palette, party-popper, send, shield-check, shopping-bag, sparkles, timer(改 bot), wrench`）。請用目標專案既有的 icon 方案載入同名 Lucide 圖示。

---

## Files（這包裡有什麼）
- `PingKak-Landing-preview.html` — **可離線開啟的單檔完整原型**。看「跑起來的樣子」開這個。（註：logo 因打包器抓不到寫在 JSX 字串內的圖片路徑，離線時會顯示破圖；SVG 原檔在 `source/assets/`，不影響版面判讀。）
- `source/onepage/` — 原始 JSX 區塊（`index.html.txt` + `Nav/Hero/Spectrum/About/Portfolio/Services/Faq/Contact/Footer/Icon/app` 的 `.jsx.txt`）。**規格閱讀用**；裡面 `../../styles.css`、`../../_ds_bundle.js` 等相對路徑在此資料夾不會 resolve。
- `source/styles.css` + `source/tokens/*.css` — 設計系統全域樣式與所有 token（**請原樣沿用這些 CSS 變數**）。
- `source/components/*.jsx.txt` — 設計系統元件原始碼（Button / Tag / Card / SectionLabel / PriceCard / ProjectCard / StatPill / FAQItem / Input / Textarea），看視覺規格與 props 用。
- `source/assets/*.svg` — logo。

## 已知待辦 / 業主仍在決定的事
1. **價格呈現**：是否顯示區間上限的大數字，或改「起價」、淡化上限——請把價格做成資料驅動，方便抽換。
2. **服務分類順序**：是否把「技術支援」往前移（目前在最後）。
3. **聯絡方式**：Email / Discord 仍「即將公布」，待業主補上；表單收件端點待接。
