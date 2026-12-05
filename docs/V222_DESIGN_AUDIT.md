# V2.2.2 Design & Visual Intelligence Audit — Tani Code

Tanggal audit: 2026-12-05  
Baseline: Commit `0c395a0` (branch `main`), dievaluasi menggunakan `tani-code-brand-design`, `frontend-design`, `designing-beautiful-websites`, dan `ui-ux-pro-max`.

---

## 1. Evaluasi Tipografi

- **Stack saat ini**: `Manrope` (display/heading, bobot 600–800), `Inter` (body/UI, bobot 400–600), `JetBrains Mono` (metadata teknis, bobot 400–500) — seluruhnya dibundel lokal via `@fontsource`.
- **Temuan**:
  - Hierarki ukuran (`clamp(2.15rem, 4.1vw, 3.45rem)` untuk `h1`, `16px` body dengan `line-height: 1.65`, `max-width: 65ch`) sudah memenuhi standar keterbacaan mobile dan desktop pada `ui-ux-pro-max` dan `designing-beautiful-websites`.
  - **Keputusan**: **Pertahankan Manrope + Inter + JetBrains Mono.** Tidak ada alasan teknis mengganti font; performa lokal (0 request eksternal) dan kesesuaian karakter studio teknologi sudah tepat.

---

## 2. Evaluasi Sistem Warna

- **Palet inti**: Olive Green (`#536B45`), Slate Blue (`#26394B`), Harvest Amber (`#D99A38`), Warm Ivory (`#F3F1E9`), Deep Charcoal (`#252A27`).
- **Kontras & Semantik**:
  - `#252A27` di atas `#F3F1E9` (> 12:1, AAA).
  - `#26394B` di atas `#F3F1E9` (> 9.5:1, AAA).
  - `#525C54` (`--ink-muted`) di atas `#F3F1E9` (> 5.8:1, AA).
  - `#252A27` di atas `#D99A38` (tombol CTA Harvest Amber, > 6.5:1, AA).
  - Fokus keyboard (`outline: 2px solid #536B45`, `outline-offset: 3px`) terlihat jelas di seluruh permukaan terang.
- **Keputusan**: Tidak menambah warna baru di luar 5 warna inti dan turunan tonalnya.

---

## 3. Evaluasi Layout & Aksesibilitas

- **Yang sudah benar**: Komposisi tiap halaman berbeda sesuai tujuan (bukan kumpulan kartu identik), container `1160px`, *whitespace* lega, 0 horizontal overflow di semua viewport.
- **Temuan bug / perbaikan yang terbukti pada audit kode**:
  1. **Prioritas Tinggi — `ReadingProgressBar.jsx`**: Menghitung progress terhadap `doc.scrollHeight` (seluruh dokumen termasuk footer & ContactBand), bukan area artikel.
  2. **Prioritas Tinggi — `AcademyPage.jsx`**: Tab ARIA belum mengimplementasikan *roving tabindex* (`0` / `-1`) dan navigasi panah keyboard (`ArrowUp`/`ArrowDown`/`Home`/`End`) sesuai pola WAI-ARIA Tabs.
  3. **Prioritas Sedang — `layout.css` (`.dossier-row:hover`)**: Menganimasikan `padding-left: 0 -> 16px` saat hover yang menyebabkan layout reflow.
  4. **Prioritas Sedang — `LivingSystemDiagram.jsx` & `ProductBlueprint.jsx`**: Animasi SVG infinite tetap berjalan di luar viewport tanpa `IntersectionObserver`; simpul `LivingSystemDiagram` belum mendukung navigasi panah kiri/kanan.
  5. **Prioritas Rendah — `JournalPage.jsx`**: Normalisasi slug kategori belum memangkas tanda hubung awal/akhir dan belum memiliki peta kategori eksplisit dengan fallback `default`.
  6. **Prioritas Rendah — Touch target mobile**: Tombol `.filter-btn-sm` dan `.copy-mini-btn` di mobile perlu `min-height: 40px` agar lebih nyaman disentuh.

---

## 4. Rekomendasi untuk Tahap V2.3 (Tidak Dikerjakan di V2.2.2)

- Menambahkan dukungan *skip-to-section* atau daftar isi otomatis (*Table of Contents*) khusus untuk artikel Jurnal yang panjang (> 1.000 kata).
- Menambahkan tangkapan layar aktual produk (*real app screenshots*) saat Tani POS memasuki tahap Beta.
- Menambahkan dukungan *dark/high-contrast* opsional hanya jika dibutuhkan di riset pengguna V2.3.
