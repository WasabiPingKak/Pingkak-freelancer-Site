# UI Kit — 一頁式接案網站 (One-page freelance site)

A high-fidelity recreation of 山葵冰角 PingKak's single-page service site, built entirely from the design-system components.

## Run
Open `index.html`. It loads `../../styles.css`, the compiled `_ds_bundle.js`, React, and Lucide, then mounts the sections.

## Sections (one file each, exported to `window`)
| File | Section | Notes |
|---|---|---|
| `Nav.jsx` | Sticky frosted top bar | turns to glass on scroll |
| `Hero.jsx` | Headline + proof strip + ice-cube visual | floating category tags |
| `About.jsx` | 關於我 — capabilities + honest design disclaimer | |
| `Portfolio.jsx` | 作品集 — GeoPingKak / VTaxon / VTMap | uses `ProjectCard` |
| `Services.jsx` | 服務項目與價格 — 6 need-based categories | uses `PriceCard` |
| `Faq.jsx` | 常見問題 accordion | uses `FAQItem` |
| `Contact.jsx` | Dark closing section + enquiry form | form is mock; channels marked 待補 |
| `Footer.jsx` | Wordmark, nav, open-source repos | |
| `Icon.jsx` | Lucide wrapper (`<i data-lucide>`) | |
| `app.jsx` | Composes everything, injects responsive CSS | |

## Components used
`Button`, `Tag`, `Card`, `SectionLabel`, `ProjectCard`, `PriceCard`, `StatPill`, `FAQItem`, `Input`, `Textarea` — all from `window.FreelanceLandingPageDesignSystem_482ccc`.

## Notes / things left blank on purpose
- **Contact channels** — content.md lists 聯絡方式 as 待補, so Email/Discord show「即將公布」. The form is visual only (no backend).
- All copy is verbatim from `content.md`.
