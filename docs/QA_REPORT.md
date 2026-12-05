# Quality Assurance Report — Tani Code Website

Tanggal pengujian: 2026-12-05  
Lingkungan: Windows, Node.js v24.11.0, Vite v6.4.6 (`vite preview` lokal di `http://127.0.0.1:4173`), Google Chrome Headless via Chrome DevTools Protocol (CDP).

---

## 1. Hasil Build Produksi

Perintah: `npm run build`

- **Status**: **Lulus (exit code 0)** dalam 4.67s (setelah perbaikan Phase 5).
- **Output utama**:
  - `dist/index.html` (1.14 kB)
  - `dist/assets/index-*.css` (78.31 kB, gzip 31.27 kB)
  - `dist/assets/index-*.js` (289.45 kB, gzip 87.81 kB)
  - Font lokal terbundel lengkap (`@fontsource/manrope`, `@fontsource/inter`, `@fontsource/jetbrains-mono` dalam format `.woff2` & `.woff`).

---

## 2. Pengujian Lintas Viewport & Rute

Seluruh **11 rute** diuji pada **5 viewport** (total **55 kombinasi**):
- Rute: `/`, `/produk`, `/produk/tani-pos`, `/produk/school-management`, `/layanan`, `/komunitas`, `/akademi`, `/jurnal`, `/tentang`, `/kontak`, dan `/halaman-tidak-ada` (404).

| Viewport | Dimensi | Rute Lulus | Horizontal Overflow | Broken Images | Console Errors |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | 11 / 11 | 0 | 0 | 0 |
| Laptop | 1366×768 | 11 / 11 | 0 | 0 | 0 |
| Tablet | 768×1024 | 11 / 11 | 0 | 0 | 0 |
| Mobile | 390×844 | 11 / 11 | 0 | 0 | 0 |
| Mobile kecil | 360×800 | 11 / 11 | 0 | 0 | 0 |

---

## 3. Pengujian Fungsional & Interaksi

| Area Uji | Skenario | Hasil |
| --- | --- | --- |
| Pencarian & Filter Produk (`/produk`) | Ketik `"pesantren"` -> hasil menyusut menjadi 1 produk; ketik `"tidak-ada-produk-xyz"` -> menampilkan empty state dengan tombol reset; klik reset -> kembali ke 2 produk | **Lulus** (`searchFilteredCount: 1`, `emptyStateShown: true`, `afterResetCount: 2`) |
| Detail Produk (`/produk/:slug`) | Akses `tani-pos` dan `school-management`, render `ProductBlueprint` SVG, rail spesifikasi, serta navigasi produk lain | **Lulus** |
| Tab Jalur Belajar (`/akademi`) | Klik tab kedua (`TRK-02`) -> panel silabus berganti dari *Fondasi Web dan Logika Pemrograman* ke *Membangun Aplikasi untuk Kebutuhan Bisnis* | **Lulus** (`changed: true`) |
| Indeks & Pembaca Jurnal (`/jurnal`) | Memuat 3 catatan lapangan; klik judul entri pertama -> membuka tampilan baca penuh dengan tombol kembali | **Lulus** (`totalJournal: 3`) |
| Validasi Formulir Kontak (`/kontak`) | Submit kosong -> memunculkan 3 pesan kesalahan per-field; isi nama, email valid, dan pesan >= 15 karakter -> menampilkan pratinjau pesan terformat siap kirim/salin | **Lulus** (`errorCountOnEmpty: 3`, `previewShown: true`) |
| Navigasi Mobile (`390×844`) | Klik tombol menu -> drawer terbuka; klik tautan `/layanan` -> berpindah halaman dan drawer menutup otomatis | **Lulus** (`menuOpened: true`, `menuClosedAfterNav: true`) |
| Halaman 404 | Akses `/halaman-tidak-ada` -> menampilkan halaman *Not Found* dengan tombol kembali ke beranda, produk, dan kontak | **Lulus** |

---

## 4. Pemeriksaan Local-First & Offline Behavior

- **External network requests**: **0** (seluruh font, ikon, dan diagram SVG dibundel secara lokal tanpa panggilan Google Fonts CDN atau sumber gambar eksternal).
- **Failed network requests**: **0**.
- **Ketergantungan API key / layanan berbayar**: **Tidak ada**.

---

## 5. Bukti Screenshot Aktual

Seluruh screenshot diambil langsung dari hasil render browser di `docs/screenshots/`:

- Beranda Desktop 1440px (setelah revisi): [`home-after-1440.png`](./screenshots/home-after-1440.png)
- Katalog Produk 1440px: [`products-1440.png`](./screenshots/products-1440.png)
- Detail Tani POS 1440px (setelah revisi): [`product-tani-pos-after-1440.png`](./screenshots/product-tani-pos-after-1440.png)
- Layanan 1440px: [`services-1440.png`](./screenshots/services-1440.png)
- Akademi 1440px: [`academy-1440.png`](./screenshots/academy-1440.png)
- Jurnal 1440px: [`journal-1440.png`](./screenshots/journal-1440.png)
- Kontak 1440px: [`contact-1440.png`](./screenshots/contact-1440.png)
- Beranda Mobile 360px: [`home-360.png`](./screenshots/home-360.png)
- Produk Mobile 360px: [`products-360.png`](./screenshots/products-360.png)
- Kontak Mobile 360px: [`contact-360.png`](./screenshots/contact-360.png)
