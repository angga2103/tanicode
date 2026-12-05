# Architecture Audit — Tani Code Website V2.2

Tanggal audit: 2026-12-05  
Basis proyek: Tani Code Website V2.0 (`c:\tani-code-website`)

---

## 1. Arsitektur Saat Ini (V2.0)

| Lapisan | Implementasi V2.0 | Status |
| --- | --- | --- |
| Frontend | React 19 + Vite 6 + `@vitejs/plugin-react` + `lucide-react` | Stabil, dipertahankan |
| Routing | Custom History API (`src/components/Router.jsx`, `src/App.jsx`) | Diperluas untuk `/jurnal/:slug` tetap kompatibel dengan `?artikel=` |
| Tipografi & Aset | `@fontsource/manrope`, `@fontsource/inter`, `@fontsource/jetbrains-mono` + SVG lokal (`BrandMark`, `LivingSystemDiagram`, `ProductBlueprint`) | 100% lokal & offline, dipertahankan |
| Desain Visual | Modular CSS (`src/styles/tokens.css`, `base.css`, `layout.css`) dengan palet Living Systems | Dipertahankan penuh, hanya ditambah kelas kecil untuk blok baru (pengumuman, rilis/unduhan, galeri, Markdown) |
| Penyimpanan Konten | Hardcoded JS di `src/data/products.js`, `src/data/academy.js`, `src/data/journal.js`, `src/config.js`, serta teks statis di komponen halaman (`ServicesPage`, `AboutPage`, `CommunityPage`, `HomePage`) | Perlu dipisah ke `content/` & `data/` agar dapat dikelola lewat Pages CMS |
| Build & Hosting | `vite build` menghasilkan `dist/`; belum ada `wrangler.jsonc` atau skrip validasi konten | Perlu konfigurasi Cloudflare Workers Static Assets & validasi build-time |

---

## 2. Kondisi Penyimpanan Konten Saat Ini

1. **`src/data/products.js`**: Berisi 2 produk kurasi (`tani-pos` dan `school-management`) dalam array JavaScript. Belum memiliki field rilis perangkat lunak (versi, tanggal rilis, lisensi rinci, URL GitHub Releases, SHA-256, panduan instalasi, changelog, platform, model harga, status publikasi `draft`/`published`).
2. **`src/data/journal.js`**: Berisi 3 artikel sebagai array paragraf string (`body: [...]`), belum berupa file Markdown dengan front matter, belum memiliki `author`, `updatedDate`, `draft/published`, `featured`, `coverImage`, atau metadata SEO.
3. **`src/data/academy.js`**: Berisi 3 jalur belajar (`fondasi-web`, `sistem-bisnis`, `merawat-kode`), belum memiliki status program, tujuan belajar, prasyarat, durasi, atau URL pendaftaran opsional.
4. **`src/config.js`**: Menyimpan `SITE_CONFIG` dalam file JS, belum berbentuk JSON terkelola (`data/site-settings.json`).
5. **Pengumuman (`announcements`)**: Belum tersedia.
6. **Layanan (`services`), Navigasi (`navigation`), Halaman statis terpilih (`pages`)**: Masih tertanam langsung di JSX (`ServicesPage.jsx`, `Header.jsx`, `AboutPage.jsx`, `CommunityPage.jsx`).
7. **Media terunggah (`public/uploads/`)**: Folder belum tersedia.

---

## 3. Komponen yang Memerlukan Perubahan

| File / Area | Perubahan yang Diperlukan |
| --- | --- |
| `content/` & `data/` (baru) | Struktur konten terpisah berbasis Markdown (YAML front matter) & JSON tervalidasi |
| `src/services/contentRepository.js` (baru) | Lapisan abstraksi akses konten agar halaman React tidak bergantung pada detail CMS |
| `src/utils/markdown.jsx` (baru) | Parser & renderer Markdown lokal aman (tanpa `dangerouslySetInnerHTML`, mencegah injeksi HTML tak terpercaya) |
| `src/utils/contentValidation.js` & `scripts/validate-content.mjs` (baru) | Validasi skema konten saat build (slug unik, URL valid, status/platform/lisensi valid, larangan publikasi produk unduhan tanpa lisensi) |
| `src/components/ProductDownloadSection.jsx` (baru) | Komponen rilis & unduhan GitHub Releases yang reusable, menampilkan checksum SHA-256, lisensi jujur, changelog, dan panduan instalasi hanya bila relevan |
| `src/components/AnnouncementBar.jsx` (baru) | Band pengumuman opsional di Beranda; otomatis tidak dirender bila tidak ada pengumuman aktif |
| `src/pages/HomePage.jsx` | Membaca produk unggulan, pengumuman aktif, catatan lapangan terbaru, dan copy terpilih melalui `contentRepository` |
| `src/pages/ProductsPage.jsx` | Tambah filter platform, badge model harga (Gratis/Freemium/Berbayar), penanda produk unggulan, menyembunyikan `draft` dan `archived` dari katalog aktif |
| `src/pages/ProductDetailPage.jsx` | Membaca metadata lengkap, galeri screenshot (lazy-loaded bila ada), dan merender `ProductDownloadSection` |
| `src/pages/JournalPage.jsx` | Mendukung Markdown penuh, kategori V2.2 (`Behind the Build`, `Code in Practice`, `Product Journal`, `From the Field`), artikel terkait, cover image opsional, rute `/jurnal/:slug` dan `?artikel=` |
| `src/pages/AcademyPage.jsx` | Membaca koleksi `content/academy/`, menyaring draft, menampilkan status program, tujuan belajar, prasyarat, durasi, format, dan tombol pendaftaran kondisional |
| `src/pages/ServicesPage.jsx`, `AboutPage.jsx`, `CommunityPage.jsx`, `ContactPage.jsx`, `Header.jsx`, `Footer.jsx`, `App.jsx` | Membaca `data/services.json`, `data/site-settings.json`, `data/navigation.json`, dan `content/pages/` via `contentRepository` serta memperbarui SEO `<title>` dan `<meta name="description">` |

---

## 4. Risiko Integrasi CMS & Mitigasinya

1. **Destructive save pada Pages CMS**: Secara default, Pages CMS menghapus key JSON/YAML yang tidak tercantum dalam `.pages.yml`. **Mitigasi**: Menetapkan `settings.content.merge: true` di `.pages.yml` serta mendefinisikan skema lengkap untuk setiap file terkelola.
2. **Kebocoran draf ke situs publik**: Konten berstatus `draft` atau `archived` bisa tidak sengaja tampil. **Mitigasi**: Filtering ketat di `contentRepository.js` (`published` saja untuk publik; `archived` disembunyikan dari katalog aktif) dan diuji pada fase QA.
3. **Injeksi HTML melalui Markdown**: Menggunakan `dangerouslySetInnerHTML` dapat membuka celah XSS. **Mitigasi**: Membangun renderer Markdown ke elemen React murni (`src/utils/markdown.jsx`) dengan validasi skema URL (`https://`, `http://`, `/`, `mailto:`).
4. **Pengunggahan biner besar (APK/EXE) ke repository website**: Akan membengkakkan repo dan melanggar batas aset statis. **Mitigasi**: Membatasi `extensions` & `categories: [image]` pada media library `.pages.yml`, dan mengarahkan semua distribusi biner ke **GitHub Releases**.
5. **Kegagalan build akibat salah ketik di CMS**: Editor bisa mengosongkan slug atau memasukkan URL tidak valid. **Mitigasi**: Skrip `npm run validate:content` berjalan otomatis sebelum `vite build` (`prebuild`) dengan pesan kesalahan yang spesifik.

---

## 5. Kompatibilitas Hosting (Cloudflare Workers Static Assets)

- `vite build` menghasilkan aset statis murni di `./dist`.
- Cloudflare Workers Static Assets mendukung mode **static-only** (tanpa script `main`) via `wrangler.jsonc` dengan `assets.directory = "./dist"` dan `assets.not_found_handling = "single-page-application"`.
- Permintaan aset statis gratis & tidak terbatas pada Workers Free Plan (maks. 20.000 file, 25 MiB/file), sehingga tidak memicu eksekusi Worker untuk file statis.
- Seluruh rute SPA (`/produk/tani-pos`, `/jurnal/...`, dll.) otomatis jatuh kembali ke `index.html` dengan status `200 OK`.

---

## 6. Strategi Migrasi

1. Pertahankan seluruh sistem desain V2.0 (`tokens.css`, `base.css`, `layout.css`, `LivingSystemDiagram`, `ProductBlueprint`, `BrandMark`, dan `@fontsource`).
2. Buat folder `content/`, `data/`, dan `public/uploads/` lalu migrasikan seluruh konten V2.0 (2 produk, 3 artikel jurnal, 3 jalur akademi, 3 layanan, pengaturan situs, halaman tentang/komunitas) tanpa kehilangan satu pun informasi asli.
3. Buat lapisan abstraksi `src/services/contentRepository.js` yang memuat file lokal pada waktu build menggunakan `import.meta.glob` Vite (sehingga 100% offline & tanpa runtime API).
4. Pertahankan file lama `src/data/*.js` dan `src/config.js` sebagai re-export tipis dari `contentRepository` agar kompatibilitas impor terjaga dan tidak ada penghapusan destruktif.
5. Tambahkan `.pages.yml`, `wrangler.jsonc`, validasi konten build-time, serta seluruh dokumentasi operasional V2.2.

---

## 7. File yang Harus Tetap Utuh / Tidak Diubah Secara Destruktif

- `.agents/skills/frontend-design/SKILL.md` dan `LICENSE.txt`
- `.agents/skills/tani-code-brand-design/SKILL.md`
- `src/components/BrandMark.jsx`
- `src/components/LivingSystemDiagram.jsx`
- `src/components/ProductBlueprint.jsx`
- `src/styles/tokens.css` (nilai 5 warna inti & font tetap utuh)
- Seluruh laporan historis V2.0 di `docs/` (`PROJECT_AUDIT.md`, `DESIGN_DIRECTION.md`, `QA_REPORT.md`, `DESIGN_REVIEW.md`, `IMPLEMENTATION_REPORT.md`, `SKILL_INSTALLATION_REPORT.md`, dan `docs/screenshots/`)
