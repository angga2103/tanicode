# V2.2.2 Motion & Interaction Audit — Tani Code

Tanggal: 2026-12-05  
Acuan: `.agents/skills/website-character-and-motion/SKILL.md` dan `.agents/skills/ui-ux-pro-max/SKILL.md`

---

## 1. Audit Setiap Animasi pada Commit `0c395a0`

| Komponen | Animasi | Tujuan | Temuan Sebelum V2.2.2 | Tindakan V2.2.2 |
| --- | --- | --- | --- | --- |
| `LivingSystemDiagram.jsx` | `flowDash` (4.2s), `feedbackDash` (8s), `gentleHalo` (3.6s) | Menunjukkan keterhubungan hidup antar simpul aktif | Tetap berjalan saat diagram sudah di-scroll keluar layar | Menambahkan `IntersectionObserver` -> class `.is-paused` (`animation-play-state: paused`) saat offscreen |
| `ProductBlueprint.jsx` | `feedbackDash` (8s) | Menggambarkan siklus umpan balik iteratif lapangan | Tetap berjalan di luar viewport | Menambahkan `IntersectionObserver` -> `.is-paused` saat offscreen |
| `ReadingProgressBar.jsx` | `scaleX(progress)` (GPU) | Memberi orientasi posisi baca artikel | Menghitung seluruh halaman, bukan `.article-body`, tanpa `rAF` throttle | Dihitung berdasarkan `targetRef` (`.article-body`) + `requestAnimationFrame` throttling |
| `AcademyPage.jsx` | `panelReveal` (220ms `opacity` + `translateY(4px)`) | Konfirmasi visual perubahan silabus | Aman & ringan, tetapi navigasi keyboard tab belum lengkap | Dipertahankan; ditambahkan roving `tabIndex` & Arrow/Home/End keyboard nav |
| `layout.css` (`.dossier-row`) | Hover transisi `padding-left` | Umpan balik fokus baris produk | `padding-left` menyebabkan layout reflow | Diganti menjadi `padding-left: 16px` statis + transisi `border-color` & `background-color` (0 reflow) |

---

## 2. Verifikasi `prefers-reduced-motion: reduce`

- Diuji langsung di Google Chrome Headless menggunakan CDP `Emulation.setEmulatedMedia(prefers-reduced-motion: reduce)`.
- Hasil: `getComputedStyle(document.querySelector('.living-flow-pulse')).animationName === 'none'` (**Lulus**).
- Seluruh fungsionalitas (pemilihan simpul diagram, tab Akademi, progres baca Jurnal, filter produk) tetap 100% dapat digunakan tanpa animasi.
