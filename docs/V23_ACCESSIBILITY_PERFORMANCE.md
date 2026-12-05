# V2.3 Accessibility & Performance Report — Tani Code

Tanggal: 2026-12-05

---

## 1. Aksesibilitas (Pedoman WCAG 2.2 AA)
- **Kontras warna**: Seluruh pasangan warna baru (`spec-summary-strip`, `pathway-bar`, `journal-featured-lead`, `article-toc`, `roots-diptych`, `direct-channels-box`) menggunakan token inti yang memenuhi >= 4.5:1 (AA/AAA).
- **Semantik HTML & ARIA**: `<dl>` untuk ringkasan teknis, `<ol>` untuk jalur progresi belajar, `<nav aria-label="Daftar isi artikel">` untuk TOC, WAI-ARIA Tabs + roving `tabIndex` pada Akademi, `skip-link` aktif.
- **Reduced Motion**: Seluruh animasi SVG dan transisi panel tetap dinonaktifkan pada `@media (prefers-reduced-motion: reduce)`.
- **Touch Target**: Tombol pathway, tab, filter, dan kanal kontak langsung memiliki area sentuh nyaman di mobile (`>= 40px`).

## 2. Performa & Build
- **Dependensi baru**: **0** (tidak menambah library animasi atau UI eksternal).
- **Build output (`npm run build`)**:
  - `dist/assets/index-b4mk0jAp.css`: `89.14 kB` (`gzip: 33.13 kB`)
  - `dist/assets/index-1ALcxuCy.js`: `420.40 kB` (`gzip: 128.53 kB`)
  - Waktu build: `10.68s` (termasuk `prebuild` validasi konten).
- **Font & Aset**: 100% lokal (`@fontsource` + SVG lokal), 0 external runtime requests, 0 layout reflow saat hover.
