# V2.3 Implementation Report — Tani Code Website

Tanggal: 2026-12-05  
Baseline: Commit `92d483e` (V2.2.2) -> V2.3

---

## File yang Dimodifikasi

| File | Ringkasan Perubahan |
| --- | --- |
| `src/styles/tokens.css` | Penambahan token skala tipografi (`--text-display`, `--text-h1..h3`, `--text-lead`, `--text-body`, `--text-caption`, `--text-mono`), permukaan tonal (`--surface-slate-soft`), spasi, dan elevasi lembut |
| `src/styles/base.css` | Integrasi token skala tipografi, komponen `.kicker-dot`, dan penyempurnaan tombol |
| `src/styles/layout.css` | Gaya V2.3 untuk `.hero-display`, `.manifesto-quote-block`, `.spec-summary-strip`, `.pathway-bar`, `.journal-featured-lead`, `.article-toc`, `.roots-diptych`, `.direct-channels-box`, serta aturan responsif `980px` & `560px` |
| `src/utils/markdown.jsx` | Penambahan `slugifyHeading()` dan `extractHeadings()` serta atribut `id` pada heading `##` untuk daftar isi artikel |
| `src/pages/HomePage.jsx` | Peningkatan display headline, kicker dot, manifesto quote accent, jumlah modul & platform di etalase produk, serta penanda `Ruang 01–03` pada ekosistem |
| `src/pages/ProductDetailPage.jsx` | Penambahan `spec-summary-strip` 4 kolom di header produk |
| `src/pages/AcademyPage.jsx` | Penambahan `pathway-bar` interaktif (`Tahap 01–03`) di atas syllabus explorer |
| `src/pages/JournalPage.jsx` | Penambahan `journal-featured-lead` pada indeks dan `article-toc` otomatis pada halaman baca artikel |
| `src/pages/AboutPage.jsx` | Penambahan `roots-diptych` (`Akar 01: Tani`, `Akar 02: Code`) |
| `src/pages/ContactPage.jsx` | Penambahan `direct-channels-box` dinamis (email & WhatsApp dari Pages CMS `data/site-settings.json`) |

## Yang Dipertahankan Utuh
- Seluruh 5 skill di `.agents/skills/`, `.pages.yml`, `wrangler.jsonc`, `content/`, `data/`, `LivingSystemDiagram`, `ProductBlueprint`, dan `ProductDownloadSection`.
