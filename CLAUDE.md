# PingKak Freelancer Site

山葵冰角接案服務一頁式網站。

## Tech Stack

- **Framework**: Astro (SSG)
- **Deployment**: GitHub Pages via GitHub Actions
- **Styling**: CSS variables (design tokens in `src/styles/tokens/`)
- **Icons**: Lucide (CDN, `data-lucide` attributes)
- **Fonts**: Google Fonts (Noto Sans TC, Space Grotesk, Space Mono)

## Project Structure

```
src/
  components/   # Astro 元件（Nav, Hero, Spectrum, About, Portfolio, Services, Faq, Contact, Footer）
  data/         # 資料驅動內容（services.json 價格資料）
  layouts/      # BaseLayout（SEO meta, structured data）
  pages/        # 路由
  styles/       # 全域 CSS + design tokens
  assets/       # Logo SVG
public/         # 靜態檔案（favicon, logos, robots.txt）
docs/           # 規劃文件（handoff, content, planning）
design_handoff_pingkak_landing/  # Claude Design 設計稿（參考用）
```

## Commands

- `npm run dev` — 啟動 dev server
- `npm run build` — 靜態 build 到 `dist/`
- `npm run preview` — 預覽 build 結果

## Design Tokens

CSS 變數定義在 `src/styles/tokens/`，從設計稿搬過來的。修改顏色、字體、間距請改這些檔案。

## 價格資料

服務價格在 `src/data/services.json`，資料驅動，方便日後調整。

## 待辦

- 聯絡方式待補（Email / Discord）
- 表單需要接上真正的收件服務（Formspree 或類似）
- 作品獨立頁面（`/work/geopingkak` 等）待建
- 部落格路由（`/blog`）待建
