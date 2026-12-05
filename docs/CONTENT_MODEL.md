# Content Model — Tani Code Website V2.2

Dokumen ini mendefinisikan struktur konten, format file, dan aturan validasi untuk seluruh konten yang dikelola melalui **Pages CMS** dan disimpan di repository GitHub.

---

## 1. Pemisahan Konten & Presentasi

```text
content/
├── products/         # Markdown + YAML front matter (produk & metadata rilis)
├── posts/            # Markdown + YAML front matter (artikel jurnal)
├── announcements/    # Markdown + YAML front matter (pengumuman opsional)
├── academy/          # Markdown + YAML front matter (jalur & kurikulum akademi)
└── pages/            # JSON terstruktur (about.json, community.json)

data/
├── site-settings.json
├── services.json
└── navigation.json

public/
└── uploads/
    ├── products/
    ├── journal/
    ├── academy/
    └── brand/
```

Seluruh halaman React membaca konten **hanya melalui** `src/services/contentRepository.js`, bukan mengakses path CMS secara langsung.

---

## 2. Skema Koleksi

### A. Products (`content/products/*.md`, `yaml-frontmatter`)
- **Identitas**: `name`, `slug` (kebab-case unik), `code`, `shortDescription`, `category`, `productType`, `targetUsers`.
- **Teknis & Status**: `platforms` (`Web`, `Android`, `Windows`, `macOS`, `Linux`, `iOS`, `CLI`), `status` (`Concept`, `In Development`, `Beta`, `Live`, `Archived`), `stage`, `pricingModel` (`Free`, `Freemium`, `Paid`).
- **Lisensi Jujur**: `licenseType` (`Free to Download`, `Free for Personal Use`, `Free for Commercial Use`, `Open-Source Software`, `Proprietary Freeware`, `Commercial License`) dan `licenseSummary`.
- **Distribusi GitHub Releases**: `version`, `releaseDate` (`YYYY-MM-DD`), `fileSize`, `sha256` (64 hex), `githubRepoUrl`, `githubReleaseUrl`, `directDownloadUrl`, `documentationUrl`, `demoUrl`, `installationInstructions`, `changelog`.
- **Media Lokal**: `productIcon`, `coverImage`, `screenshots` (semua wajib di `/uploads/...`, dilarang biner).
- **Struktur Living Systems**: `mainFeatures` (list objek `code`, `title`, `detail`), `workflowSteps` (list objek `id`, `label`, `sub`), `note`.
- **SEO & Publikasi**: `seoTitle`, `seoDescription`, `featured` (boolean), `publicationStatus` (`draft` | `published`).
- **Body Markdown**: Deskripsi lengkap produk.

### B. Journal / Posts (`content/posts/*.md`, `yaml-frontmatter`)
- `title`, `slug`, `summary`, `category` (`Behind the Build`, `Code in Practice`, `Product Journal`, `From the Field`), `coverImage`, `author`, `publicationDate`, `updatedDate`, `status` (`draft` | `published`), `featured`, `readTime`, `seoTitle`, `seoDescription`, dan body Markdown penuh.

### C. Academy (`content/academy/*.md`, `yaml-frontmatter`)
- `programName`, `slug`, `code`, `summary`, `learningObjectives` (list), `targetParticipants`, `prerequisites`, `curriculum` (list), `practiceOutput`, `duration`, `deliveryFormat`, `status` (`Planned`, `Upcoming`, `Active`, `Completed`, `Archived`), `coverImage`, `registrationUrl`, `publicationStatus` (`draft` | `published`), `order`, dan body Markdown deskripsi.

### D. Announcements (`content/announcements/*.md`, `yaml-frontmatter`)
- `title`, `slug`, `summary`, `type`, `publicationDate`, `expirationDate`, `status` (`draft` | `published`), `linkUrl`, `linkLabel`, dan body Markdown.
- Hanya tampil di Beranda apabila `status === "published"` dan belum melewati `expirationDate`. Jika tidak ada pengumuman aktif, section tidak dirender sama sekali.

### E. Data & Halaman Terpilih (`data/*.json`, `content/pages/*.json`)
- `data/site-settings.json`: Pengaturan merek, email/WhatsApp kontak, tautan sosial, footer, dan default SEO (tanpa membuka pengubahan warna/tipografi inti brand).
- `data/services.json`: Daftar layanan, 4 tahapan kerja, dan matriks kejujuran kerja sama.
- `data/navigation.json`: Tautan navigasi utama dan CTA header.
- `content/pages/about.json` & `content/pages/community.json`: Copy terstruktur untuk halaman Tentang dan Komunitas.

---

## 3. Validasi Build-Time

Skrip `scripts/validate-content.mjs` berjalan otomatis pada tahap `prebuild` (`npm run validate:content` & `npm run build`) untuk memeriksa:
1. Kelengkapan judul/nama dan keunikan `slug` di seluruh koleksi.
2. Validitas nilai enum `status`, `pricingModel`, `licenseType`, `platforms`, dan `category`.
3. Validitas URL (`http://` / `https://`) dan larangan path biner (`.apk`, `.exe`, `.zip`, dll.) di `public/uploads/`.
4. Kewajiban mencantumkan `licenseType` pada produk publik yang memiliki tautan unduhan.
5. Format versi (`1.0.0` / `v1.0.0`), tanggal (`YYYY-MM-DD`), dan checksum `sha256` (64 karakter hex).

---

## 4. Kesiapan Integrasi Telegram di Masa Depan

Karena seluruh koleksi berupa file Markdown + YAML front matter dan JSON terstruktur di GitHub dengan aturan validasi otomatis, bot Telegram di fase mendatang (melalui Cloudflare Worker terautentikasi + GitHub API) dapat langsung membuat draf (`status: "draft"` / `publicationStatus: "draft"`) pada folder yang sama tanpa mengubah kode React.
