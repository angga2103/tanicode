# Tani Code Website — v2.2

Website resmi **Tani Code** (*Independent Software Studio & Technology Community*) — *Technology for Real Businesses. Cultivated with care. Built to grow. Membumi di Akar, Jelas di Kode.*

Versi **2.2** memisahkan konten dari kode React agar dapat dikelola melalui **Pages CMS**, mendistribusikan aplikasi gratis/berbayar melalui **GitHub Releases**, dan siap di-deploy berbiaya minimal di **Cloudflare Workers Static Assets** — tetap 100% **local-first** saat pengembangan dan **static-first** di produksi dengan identitas visual *Living Systems*.

---

## Persyaratan Sistem

- **Node.js** 20+ (teruji pada Node.js v24.11.0)
- **npm** 10+ (teruji pada npm 11.6.1)

---

## Instalasi & Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (umumnya `http://localhost:5173`). Website tidak membutuhkan koneksi ke Pages CMS, API key, atau layanan berbayar untuk berjalan secara lokal.

---

## Validasi Konten, Build Produksi & Preview

```bash
npm run validate:content
npm run build
npm run preview
```

`npm run build` otomatis menjalankan `scripts/validate-content.mjs` sebelum mem-build aset statis ke folder `dist/`.

---

## Mengelola Konten, Rilis & Deployment

- **Kelola konten tanpa edit React**: Hubungkan repository GitHub ke [Pages CMS](https://app.pagescms.org/) menggunakan `.pages.yml`. Lihat [`docs/PAGES_CMS_SETUP.md`](./docs/PAGES_CMS_SETUP.md).
- **Distribusi aplikasi gratis/berbayar (APK, installer, ZIP)**: Unggah biner ke **GitHub Releases** (bukan ke folder media website), lalu masukkan tautan dan SHA-256 di Pages CMS. Lihat [`docs/GITHUB_RELEASES_GUIDE.md`](./docs/GITHUB_RELEASES_GUIDE.md).
- **Deploy ke Cloudflare Workers Static Assets**: Gunakan `wrangler.jsonc` dan Cloudflare Workers Builds. Lihat [`docs/CLOUDFLARE_DEPLOYMENT.md`](./docs/CLOUDFLARE_DEPLOYMENT.md).

> **Catatan Kurasi Katalog**: Katalog awal menampilkan **Tani POS** dan **Sistem Manajemen Sekolah & Pesantren** dengan status pengembangan aktual. **TaniFlow** tidak dimasukkan sebelum ada keputusan eksplisit, dan **Ansor Studio** tetap dipisahkan sebagai brand tersendiri.

---

## Struktur Folder

```text
tani-code-website/
├── .agents/skills/
│   ├── frontend-design/             # Skill metodologi desain (Anthropic)
│   └── tani-code-brand-design/      # Skill identitas brand Tani Code
├── content/
│   ├── products/                    # Produk & metadata rilis (Markdown + YAML)
│   ├── posts/                       # Artikel jurnal (Markdown + YAML)
│   ├── announcements/               # Pengumuman opsional (Markdown + YAML)
│   ├── academy/                     # Jalur belajar Akademi (Markdown + YAML)
│   └── pages/                       # Copy terstruktur About & Community (JSON)
├── data/
│   ├── site-settings.json           # Pengaturan situs, kontak, sosial & SEO
│   ├── services.json                # Daftar layanan, fase kerja & matriks kecocokan
│   └── navigation.json              # Navigasi utama
├── public/uploads/                  # Media gambar lokal (products, journal, academy, brand)
├── scripts/
│   └── validate-content.mjs         # Validasi skema konten saat build
├── src/
│   ├── components/                  # Header, Footer, Router, Diagram, ProductDownloadSection
│   ├── pages/                       # 10 halaman utama Tani Code
│   ├── services/                    # contentRepository.js (abstraksi akses konten)
│   ├── styles/                      # CSS modular (tokens, base, layout)
│   └── utils/                       # frontmatter, contentValidation, markdown renderer aman
├── docs/                            # Dokumentasi lengkap V2.0 & V2.2
├── .pages.yml                       # Konfigurasi resmi Pages CMS
├── wrangler.jsonc                   # Konfigurasi Cloudflare Workers Static Assets
└── README.md
```

---

## Lokasi Dokumentasi V2.2

- Audit arsitektur V2.2: `docs/V22_ARCHITECTURE_AUDIT.md`
- Model & skema konten: `docs/CONTENT_MODEL.md`
- Panduan Pages CMS: `docs/PAGES_CMS_SETUP.md`
- Panduan distribusi GitHub Releases: `docs/GITHUB_RELEASES_GUIDE.md`
- Panduan Cloudflare Workers Deployment: `docs/CLOUDFLARE_DEPLOYMENT.md`
- Catatan keamanan: `docs/SECURITY_NOTES.md`
- Laporan QA V2.2: `docs/V22_QA_REPORT.md`
- Laporan implementasi V2.2: `docs/V22_IMPLEMENTATION_REPORT.md`
