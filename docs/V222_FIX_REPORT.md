# V2.2.2 Fix Report — Tani Code Website

Tanggal: 2026-12-05  
Ruang lingkup: Perbaikan terukur atas temuan audit V2.2.2 tanpa mengubah identitas visual, CMS, atau arsitektur deployment.

---

## Daftar Perbaikan yang Diterapkan

| # | File | Masalah Sebelumnya | Perbaikan Aktual |
| --- | --- | --- | --- |
| 1 | `src/components/ReadingProgressBar.jsx` | Menghitung progress dari `doc.scrollHeight` (termasuk header, related posts, ContactBand, footer) tanpa `rAF` throttling | Menggunakan `targetRef` (`.article-body`) dan `requestAnimationFrame` throttling sehingga dimulai dari `0%` dan mencapai `100%` tepat saat konten artikel selesai dibaca |
| 2 | `src/pages/JournalPage.jsx` | Normalisasi slug kategori tidak memangkas tanda hubung tepi dan belum memiliki pemetaan warna eksplisit dengan fallback | Menambahkan `normalizeCategorySlug()` + `CATEGORY_TONE_MAP` eksplisit (`product-journal`, `behind-the-build`, `code-in-practice`, `from-the-field`, fallback `default`) dan meneruskan `articleBodyRef` ke `ReadingProgressBar` |
| 3 | `src/components/LivingSystemDiagram.jsx` | Animasi SVG tetap berjalan di luar viewport; belum mendukung panah kiri/kanan keyboard | Menambahkan `IntersectionObserver` (`.is-paused` saat offscreen) dan navigasi `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` antar simpul |
| 4 | `src/components/ProductBlueprint.jsx` | Animasi umpan balik SVG tetap berjalan saat di luar viewport | Menambahkan `IntersectionObserver` (`.is-paused` saat offscreen) |
| 5 | `src/pages/AcademyPage.jsx` | Tab ARIA belum memiliki roving `tabIndex` dan navigasi panah keyboard | Menerapkan WAI-ARIA Tabs penuh (`tabIndex={isSelected ? 0 : -1}`, `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End` dengan manajemen fokus ref, dan `tabIndex={0}` pada `tabpanel`) |
| 6 | `src/styles/layout.css` | `.dossier-row:hover` menganimasikan `padding-left` (layout reflow); belum ada `.is-paused`; touch target filter kecil di mobile | Menghapus animasi `padding-left` (0 reflow), menambahkan `.is-paused { animation-play-state: paused }`, dan menambah `min-height: 40px` untuk tombol filter/salin pada mobile (`<= 820px`) |

---

## Yang Sengaja Tidak Diubah
- Konfigurasi Pages CMS (`.pages.yml`) dan seluruh konten di `content/` & `data/`.
- Konfigurasi Cloudflare (`wrangler.jsonc`).
- Sistem warna 5 inti (`src/styles/tokens.css`) dan tipografi lokal (`Manrope`, `Inter`, `JetBrains Mono`).
