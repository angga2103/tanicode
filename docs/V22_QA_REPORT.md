# QA Report — Tani Code Website V2.2

Tanggal pengujian: 2026-12-05  
Lingkungan: Windows, Node.js v24.11.0, Vite v6.4.6 (`vite preview`), Google Chrome Headless via Chrome DevTools Protocol (CDP).

---

## 1. Ringkasan Hasil Pengujian (14 Poin Phase 6)

| # | Area Uji | Metode | Hasil | Catatan |
| --- | --- | --- | --- | --- |
| 1 | Local development | `npm run validate:content` & Vite dev/preview | **Lulus** | Tidak butuh koneksi runtime ke Pages CMS |
| 2 | Production build | `npm run build` (`prebuild` + `vite build`) | **Lulus** | Exit code 0 dalam 6.21s; validasi konten berjalan otomatis |
| 3 | Product creation dari konten terstruktur | `content/products/*.md` -> `contentRepository.js` | **Lulus** | 2 produk kurasi (`Tani POS`, `Sistem Manajemen Sekolah & Pesantren`) + filter kategori & platform (`Android` -> 1 hasil, `Semua` -> 2 hasil) |
| 4 | Product detail rendering | Chrome Headless (`/produk/tani-pos`) | **Lulus** | `ProductBlueprint`, deskripsi Markdown, modul, rail spesifikasi, dan `ProductDownloadSection` tampil utuh |
| 5 | Journal rendering | Chrome Headless (`/jurnal/mengapa-kami-mulai-dari-alur-kerja-bukan-fitur`) | **Lulus** | Markdown (`h2`, list, bold), metadata penulis/tanggal, SEO title dinamis, dan 2 artikel terkait tampil rapi |
| 6 | Draft visibility | `content/announcements/contoh-pengumuman-draft.md` (`status: draft`) | **Lulus** | `.announcement-bar` tidak dirender (`announcementBarVisible: false`) |
| 7 | Published content visibility | Beranda, Produk, Akademi, Jurnal, Layanan, Tentang, Komunitas | **Lulus** | Seluruh konten berstatus `published` tampil lengkap |
| 8 | Image paths & larangan biner | `scripts/validate-content.mjs` + unit test | **Lulus** | Path `.apk` pada field gambar ditolak validator; `public/uploads/` bersih dari biner |
| 9 | Release URLs & tombol kondisional | Inspeksi DOM `/produk/tani-pos` | **Lulus** | Status `In Development` tidak menampilkan tombol unduh menyesatkan (`hasMisleadingDownloadBtn: false`) |
| 10 | Invalid content handling | Unit test `contentValidation.js` | **Lulus** | Menangkap 11 error produk invalid, kewajiban `licenseType` pada produk unduhan, slug duplikat, URL `javascript:`, tanggal/versi/SHA-256 invalid |
| 11 | SPA direct-route fallback | Akses langsung `/produk/tani-pos`, `/jurnal/<slug>`, `wrangler.jsonc` | **Lulus** | Direct route render dengan status 200 di preview; `wrangler.jsonc` dikonfigurasi `not_found_handling: "single-page-application"` |
| 12 | Mobile responsiveness (`360px`) | 10 rute di viewport `360×800` | **Lulus** | **0 horizontal overflow** (`overflows: []`) |
| 13 | Konsistensi desain Living Systems | Inspeksi visual screenshot aktual V2.2 | **Lulus** | Palet, tipografi lokal, diagram, dan komposisi editorial V2.0 terjaga penuh |
| 14 | Offline local rendering | Pemantauan Network CDP | **Lulus** | **0 external requests**, **0 failed requests**, **0 console errors** |

---

## 2. Validasi Statis `.pages.yml` & `wrangler.jsonc`

Pengujian statis dengan parser `yaml` menemukan dan memperbaiki kesalahan kutip YAML pada 4 baris `description:` yang mengandung tanda titik dua (`contoh: ...`). Setelah diperbaiki:
- **`.pages.yml`**: **Valid** (8 koleksi/file terkelola, 4 media library lokal, `settings.content.merge: true`, seluruh path file/folder terverifikasi ada, seluruh tipe field sesuai dokumentasi resmi Pages CMS).
- **`wrangler.jsonc`**: **Valid** (static-only tanpa `main`, `assets.directory: "./dist"`, `assets.not_found_handling: "single-page-application"`).

> **Batasan Uji Hosted Services**: Pengujian login aktual ke `https://app.pagescms.org/` dan deployment aktual ke akun Cloudflare pemilik belum dilakukan karena memerlukan kredensial akun GitHub & Cloudflare pemilik. Panduan uji edit pertama dan verifikasi pasca-deploy tersedia di `docs/PAGES_CMS_SETUP.md` dan `docs/CLOUDFLARE_DEPLOYMENT.md`.

---

## 3. Bukti Screenshot V2.2

- [`v22-home-1440.png`](./screenshots/v22-home-1440.png)
- [`v22-products-1440.png`](./screenshots/v22-products-1440.png)
- [`v22-product-detail-1440.png`](./screenshots/v22-product-detail-1440.png)
- [`v22-journal-article-1440.png`](./screenshots/v22-journal-article-1440.png)
