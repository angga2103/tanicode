# Skill Installation Report — Tani Code Website

Tanggal instalasi & verifikasi: 2026-12-05  
Lokasi direktori skill proyek: `.agents/skills/`

---

## 1. Ringkasan Instalasi

| Skill | Sumber | Status | Lokasi | Versi / Commit | Lisensi |
| --- | --- | --- | --- | --- | --- |
| `frontend-design` | `https://github.com/anthropics/skills` (`skills/frontend-design/`) | **Terpasang & Terverifikasi** | `.agents/skills/frontend-design/SKILL.md` | Commit `c82f95bc9d46711013adb11f692bcd915f559ce0` (2026-12-04) | Apache License 2.0 (`LICENSE.txt`) |
| `tani-code-brand-design` | Dibuat langsung berdasarkan spesifikasi resmi Tani Code V2.0 | **Terpasang & Terverifikasi** | `.agents/skills/tani-code-brand-design/SKILL.md` | v2.0 (2026-12-05) | Internal proyek Tani Code |

---

## 2. Detail Skill Pertama: `frontend-design`

- **Metode pengambilan**: Shallow clone + sparse-checkout resmi dari `https://github.com/anthropics/skills.git` (`--depth 1 --filter=blob:none --sparse`, target `skills/frontend-design`), disalin langsung ke `.agents/skills/frontend-design/`. Tidak ada skrip atau executable dari repository yang dijalankan.
- **File yang tersalin**:
  - `.agents/skills/frontend-design/SKILL.md` (9.461 bytes)
  - `.agents/skills/frontend-design/LICENSE.txt` (10.351 bytes — Apache License 2.0)
- **Integritas instruksi**: Isi asli `SKILL.md` dipertahankan utuh tanpa modifikasi.
- **Ringkasan isi**:
  - Menetapkan pendekatan *design lead* yang menolak pola template generik dan membumikan desain pada subjek nyata.
  - Menghindari ciri khas halaman AI generik: penekanan 1 kata italic/berwarna di headline, label ALL-CAPS berulang, eyebrow dekoratif di atas setiap blok, kartu SaaS seragam dengan shadow abu-abu, penomoran non-sekuensial, animasi fade-slide di setiap section, serta penambahan panah `→` di semua tautan.
  - Menetapkan alur kerja dua tahap: menyusun rencana desain ringkas (token warna, tipografi, layout/wireframe, prinsip), lalu mengkritik rencana terhadap pola generik sebelum menulis kode.
  - Menegaskan aturan penulisan UX yang jernih, aktif, memakai bahasa pengguna, dan memperlakukan empty state / error sebagai arahan yang jelas.

---

## 3. Detail Skill Kedua: `tani-code-brand-design`

- **Lokasi**: `.agents/skills/tani-code-brand-design/SKILL.md`
- **Ringkasan isi**:
  - Memuat identitas inti **TANI CODE** (*Technology for Real Businesses*, *Cultivated with care. Built to grow.*, *Membumi di Akar, Jelas di Kode*).
  - Menetapkan arah kreatif **Living Systems — Technology Rooted in Real Life**.
  - Mengunci palet 5 warna inti (`#536B45`, `#26394B`, `#D99A38`, `#F3F1E9`, `#252A27`) dan sistem tipografi lokal (`Manrope`, `Inter`, `JetBrains Mono`).
  - Memuat batasan entitas (katalog awal hanya Tani POS & Sistem Manajemen Sekolah/Pesantren; tanpa TaniFlow; Ansor Studio tetap terpisah).
  - Memuat seluruh *mandatory restrictions* serta rubrik evaluasi mandiri 8 poin.

---

## 4. Hasil Verifikasi & Penyelarasan Konflik

1. **Keberadaan file**: Kedua file `SKILL.md` telah diverifikasi ada dan terbaca penuh.
2. **Analisis potensi konflik**:
   - `frontend-design` mencontohkan latar krem hangat (`#F4F1EA`) sebagai salah satu pola default AI apabila *tidak* diminta brief, namun secara eksplisit menyatakan: *"Where the brief pins down a visual direction, follow it exactly — the brief's own words always win."*
   - Dengan demikian, tidak ada konflik: **Warm Ivory (`#F3F1E9`)** dan palet resmi Tani Code menjadi prioritas identitas, sementara prinsip metodologi `frontend-design` (menghindari ALL-CAPS eyebrows, menghindari single-word highlight gimmick di headline, menghindari SaaS card-kit seragam, menghindari animasi dekoratif, serta memakai copywriting aktif & jujur) diterapkan sepenuhnya.
3. **Masalah yang ditemukan**:
   - Pada percobaan pertama `git sparse-checkout set`, menyertakan nama file `README.md` dalam cone mode menimbulkan error karena cone mode hanya menerima direktori. Masalah segera diselesaikan dengan menjalankan `git sparse-checkout set skills/frontend-design` secara bersih dan memverifikasi integritas file hasil salinan.
