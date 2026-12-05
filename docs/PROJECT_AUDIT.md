# Project Audit — Tani Code Website

Tanggal audit: 2026-12-05  
Workspace: `c:\tani-code-website`

---

## 1. Struktur Proyek Saat Ini

```text
tani-code-website/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/        (kosong)
    ├── data/
    │   └── products.js
    └── pages/             (kosong)
```

Status folder tambahan:
- `.agents/skills/`: **Belum tersedia** (`False`).
- `docs/`: **Belum tersedia** (dibuat pada fase ini).
- `node_modules/`: **Belum terpasang** (perlu `npm install`).
- `vite.config.js`: **Belum tersedia**.
- Aset lokal (`public/` atau `src/assets/`): **Belum tersedia**.

---

## 2. Kondisi Source Code

- **`package.json`**: Menggunakan `type: "module"`, skrip `dev`, `build`, dan `preview` berbasis Vite. Dependensi: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, dan `lucide-react` (semuanya menggunakan versi `"latest"` dan berada di `dependencies`).
- **`index.html`**: Menetapkan `lang="id"`, metadata dasar, dan memuat Google Fonts (`DM Sans` dan `Manrope`) dari CDN eksternal.
- **`src/main.jsx`**: Entry point React standar menggunakan `createRoot` dan `React.StrictMode`.
- **`src/App.jsx`**: Seluruh aplikasi (router berbasis History API, Header, Footer, ContactForm, dan 8 halaman: Home, Products, ProductDetail, Services, Community, About, Contact, NotFound) dipadatkan dalam satu file sepanjang 31 baris (format hampir ter-minifikasi).
- **`src/styles.css`**: Seluruh stylesheet ditulis dalam 3 baris panjang (ter-minifikasi), sulit dibaca dan dipelihara.
- **`src/data/products.js`**: Berisi 2 data produk kurasi awal (`tani-pos` dan `school-management`) dengan status pengembangan yang jujur dan transparan.
- **`src/components/` & `src/pages/`**: Sudah dibuat tetapi masih kosong.

---

## 3. Teknologi yang Digunakan

| Lapisan | Teknologi | Catatan |
| --- | --- | --- |
| UI Framework | React (`latest`) | Dipertahankan |
| Build Tool | Vite (`latest`) + `@vitejs/plugin-react` | Dipertahankan, perlu `vite.config.js` eksplisit |
| Ikon | `lucide-react` | Dipertahankan untuk ikon UI fungsional |
| Routing | Custom History API | Dipertahankan atau dirapikan dalam modul router lokal tanpa dependensi berat |
| Styling | Vanilla CSS (`src/styles.css`) | Dipertahankan & dipecah menjadi sistem CSS modular dengan design tokens |
| Runtime Lokal | Node.js v24.11.0, npm 11.6.1, Git 2.55.0 | Siap digunakan |

---

## 4. Komponen & Prinsip yang Dapat Dipertahankan

1. **Stack inti React + Vite + CSS murni** — ringan, cepat, lokal-first, tanpa ketergantungan backend/CMS.
2. **Kurasi katalog awal di `src/data/products.js`**:
   - Hanya `Tani POS` dan `Sistem Manajemen Sekolah/Pesantren`.
   - Status pengembangan jujur (tidak mengklaim produk siap jual, tidak ada testimoni/statistik palsu).
   - Pemisahan tegas: `TaniFlow` tidak dimasukkan, dan `Ansor Studio` tetap terpisah.
3. **Konsep kontak tanpa backend berbayar**: Menggunakan konfigurasi email/WhatsApp lokal dengan fallback salin pesan ke clipboard.
4. **Identitas dasar & copy jujur**: Arah nilai *Membumi di Akar, Jelas di Kode* dan slogan *Cultivated with care. Built to grow.* sudah muncul di v1.0 dan menjadi fondasi yang tepat untuk diperkuat.

---

## 5. Masalah yang Ditemukan

### A. Arsitektur & Kode
1. **Tidak ada `vite.config.js`**: `@vitejs/plugin-react` tercantum di `package.json`, tetapi belum didaftarkan pada konfigurasi Vite.
2. **Kode monolitik & terkompresi**: `src/App.jsx` dan `src/styles.css` tidak modular; folder `src/components` dan `src/pages` kosong.
3. **Halaman wajib belum lengkap**: Halaman **Academy** dan **Journal** belum tersedia.
4. **Menu mobile tidak menutup otomatis**: Saat pengguna mengklik tautan di menu mobile, state `open` pada `Header` tetap `true`.
5. **Anchor link footer rusak di sebagian halaman**: Tautan `#kontak-info` pada Footer tidak memiliki target elemen pada halaman yang tidak merender `ContactStrip` (Services, Community, About, Contact).

### B. Fungsionalitas
6. **Belum ada pencarian dan filter produk**: Halaman katalog belum mendukung pencarian kata kunci atau filter kategori/status.
7. **Validasi formulir kontak terlalu minim**: Hanya mengandalkan validasi bawaan browser tanpa umpan balik per-field, status salin yang jelas, atau opsi reset/salin ulang.

### C. Local-First & Tipografi
8. **Ketergantungan CDN Google Fonts**: `index.html` memuat `DM Sans` dan `Manrope` dari `fonts.googleapis.com`. Ini melanggar prinsip offline/local-first.
9. **Ketidaksesuaian tipografi brand**: Menggunakan `DM Sans`, padahal spesifikasi brand Tani Code menetapkan **Manrope**, **Inter**, dan **JetBrains Mono**.

### D. Desain & Identitas Visual
10. **Pola visual generik ala template AI**:
    - Hero menggunakan efek radial glow, cincin orbit, dan *floating pill cards* (`Thoughtful by design`, `Built with people`) yang sangat umum pada template startup AI.
    - Semua halaman dalam memakai komponen `PageIntro` identik (header abu-abu rata kiri + grid kartu di bawahnya) sehingga ritme antar-halaman monoton.
    - Kartu produk dan kapabilitas mengulang pola generik ikon-dalam-kotak-tumpul + judul + paragraf.
11. **Belum ada signature visual Living Systems**: Arah kreatif *Living Systems — Technology Rooted in Real Life* (komposisi editorial, geometri organik, struktur teknis/diagram sistem nyata, whitespace terencana) belum tercermin secara autentik.

---

## 6. Risiko Teknis

- **Versi `"latest"` di `package.json`**: Berisiko menimbulkan ketidakkonsistenan build di masa depan bila React/Vite merilis major version baru. Sebaiknya dikunci ke rentang semver stabil saat `npm install` dijalankan.
- **Offline font fallback**: Tanpa bundling font lokal (misalnya `@fontsource/manrope`, `@fontsource/inter`, `@fontsource/jetbrains-mono`), tampilan tipografi akan berubah drastis saat dijalankan tanpa internet.
- **SPA deep-linking**: Navigasi History API membutuhkan fallback ke `index.html` pada server produksi (sudah dicatat di README, tetap harus diverifikasi pada Vite dev & preview).
- **Aset visual**: Tidak boleh menggunakan gambar stok eksternal; seluruh ilustrasi teknis/diagram arsitektur produk harus berupa komponen SVG lokal yang presisi, jujur, dan fungsional.

---

## 7. Rencana Pengerjaan

1. **Phase 1 — Automatic Skill Installation**:
   - Mengunduh skill resmi `frontend-design` dari `https://github.com/anthropics/skills` ke `.agents/skills/frontend-design/`.
   - Membuat skill identitas brand `.agents/skills/tani-code-brand-design/SKILL.md`.
   - Memverifikasi kedua skill dan menulis `docs/SKILL_INSTALLATION_REPORT.md`.
2. **Phase 2 — Brand Design Direction**:
   - Menyusun `docs/DESIGN_DIRECTION.md` yang mencakup seluruh 16 poin arah visual, arsitektur halaman berbeda per-halaman, dan signature visual *Living Systems*.
3. **Phase 3 — Website Implementation**:
   - Menambahkan `vite.config.js`, memasang dependensi lokal termasuk font lokal (`@fontsource/manrope`, `@fontsource/inter`, `@fontsource/jetbrains-mono`), dan memecah arsitektur ke `src/components/`, `src/pages/`, `src/data/`, dan `src/styles/`.
   - Mengimplementasikan 10 halaman lengkap: Home, Products (dengan search & filter), Product Detail (dengan bukti arsitektur/alur kerja aktual), Services, Community, Academy, Journal, About, Contact (dengan validasi & local-first workflow), dan Not Found.
4. **Phase 4 — Quality Assurance**:
   - Menjalankan `npm run build` dan pengujian fungsional serta visual lintas viewport (1440px, 1366px, Tablet, 390px, 360px) menggunakan browser automation aktual.
   - Mendokumentasikan hasil dan screenshot di `docs/QA_REPORT.md`.
5. **Phase 5 — Design Self-Critique**:
   - Mengkritisi implementasi terhadap 8 pertanyaan evaluasi, memperbaiki kelemahan nyata, melakukan re-build/re-verifikasi, dan mendokumentasikan di `docs/DESIGN_REVIEW.md`.
6. **Phase 6 — Final Handover**:
   - Menulis `docs/IMPLEMENTATION_REPORT.md` dan memperbarui `README.md`.
