# V2.2.2 Visual QA & Accessibility Report — Tani Code Website

Tanggal pengujian: 2026-12-05  
Lingkungan uji: Build lokal V2.2.2 (`npm run build` -> `dist/`) diuji dengan Google Chrome Headless via Chrome DevTools Protocol (CDP). *(Pengujian produksi live `https://tanicode.rayyan-kontak.workers.dev` dilakukan setelah push commit V2.2.2.)*

---

## 1. Hasil Pengujian Responsivitas (66 Kombinasi)

11 rute (`/`, `/produk`, `/produk/tani-pos`, `/akademi`, `/jurnal`, `/jurnal/mengapa-kami-mulai-dari-alur-kerja-bukan-fitur`, `/jurnal/keterbukaan-status-produk-sebagai-tanggung-jawab`, `/tentang`, `/layanan`, `/komunitas`, `/kontak`) × 6 viewport:

| Viewport | Dimensi | Rute Lulus | Horizontal Overflow | Console Errors |
| --- | --- | --- | --- | --- |
| Desktop lebar | 1440×900 | 11 / 11 | 0 | 0 |
| Laptop | 1366×768 | 11 / 11 | 0 | 0 |
| Tablet landscape | 1024×768 | 11 / 11 | 0 | 0 |
| Tablet portrait | 768×1024 | 11 / 11 | 0 | 0 |
| Mobile | 390×844 | 11 / 11 | 0 | 0 |
| Mobile kecil | 360×800 | 11 / 11 | 0 | 0 |

---

## 2. Verifikasi Fitur, Motion & Aksesibilitas

| Pengujian | Bukti Hasil Aktual | Status |
| --- | --- | --- |
| `LivingSystemDiagram` off-viewport pause | `inViewInitial: true`, `pausedOffscreen: true` | **Lulus** |
| `LivingSystemDiagram` keyboard `ArrowRight` | Berpindah dari simpul 1 ke `"Struktur Kode"` | **Lulus** |
| `ReadingProgressBar` akurasi artikel (`390×640`) | Awal: `scaleX(0)`, selesai `.article-body`: `scaleX(1)` | **Lulus** |
| `JournalPage` aksen kategori *Behind the Build* | `tone-behind-the-build` aktif, garis kiri Harvest Amber terverifikasi visual | **Lulus** |
| `AcademyPage` keyboard WAI-ARIA Tabs (`ArrowDown`) | `tabIndex`: `[0,-1,-1]` -> `[-1,0,-1]`, panel berubah ke `"Membangun Aplikasi untuk Kebutuhan Bisnis"` | **Lulus** |
| `prefers-reduced-motion: reduce` | `getComputedStyle('.living-flow-pulse').animationName === 'none'` | **Lulus** |

---

## 3. Bukti Screenshot V2.2.2 (`docs/screenshots/v222/`)

- [`home-1440.png`](./screenshots/v222/home-1440.png) (diverifikasi visual: botanical-ledger dot grid + pulsa jalur Living Systems + halo simpul aktif)
- [`tani-pos-1440.png`](./screenshots/v222/tani-pos-1440.png)
- [`academy-1440.png`](./screenshots/v222/academy-1440.png)
- [`journal-product-1440.png`](./screenshots/v222/journal-product-1440.png)
- [`journal-behind-1440.png`](./screenshots/v222/journal-behind-1440.png) (diverifikasi visual: garis aksen Harvest Amber untuk kategori *Behind the Build*)
- [`home-360.png`](./screenshots/v222/home-360.png), [`tani-pos-360.png`](./screenshots/v222/tani-pos-360.png), [`journal-product-360.png`](./screenshots/v222/journal-product-360.png)
