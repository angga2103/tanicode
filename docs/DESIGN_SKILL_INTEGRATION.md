# Design Skill Integration Guide — Tani Code Website

Dokumen ini mengatur tata kelola 5 skill desain yang kini aktif di `.agents/skills/` agar bekerja selaras tanpa konflik identitas.

---

## 1. Inventaris 5 Skill Terpasang

| Skill | Lokasi | Sumber / Commit | Lisensi | Fungsi Utama |
| --- | --- | --- | --- | --- |
| `tani-code-brand-design` | `.agents/skills/tani-code-brand-design/` | Internal proyek Tani Code v2.0 | Internal | Identitas brand, 5 warna inti, slogan, batasan katalog, *Living Systems* |
| `frontend-design` | `.agents/skills/frontend-design/` | `anthropics/skills` (`c82f95bc`) | Apache 2.0 | Disiplin desain anti-template AI, komposisi frontend, penulisan UX aktif |
| `website-character-and-motion` | `.agents/skills/website-character-and-motion/` | Internal proyek Tani Code (`50efb96`) | Internal | Karakter visual, kedalaman tonal, koreografi animasi kontekstual & `reduced-motion` |
| `designing-beautiful-websites` | `.agents/skills/designing-beautiful-websites/` | `tristanmanchester/agent-skills` (`2b11ad44`) | Repo publik sumber | Arsitektur informasi, alur pengguna, aksesibilitas semantik, audit desain |
| `ui-ux-pro-max` | `.agents/skills/ui-ux-pro-max/` | `liuchiawei/agent-skills` (`f5a7853d`) | MIT / repo sumber | Design intelligence (prioritas UX, kontras, touch target, performa, React rules) |

---

## 2. Urutan Prioritas Saat Terjadi Konflik

1. **Otoritas Brand (`tani-code-brand-design`)**: Warna inti (`#536B45`, `#26394B`, `#D99A38`, `#F3F1E9`, `#252A27`), tipografi lokal (`Manrope`, `Inter`, `JetBrains Mono`), dan arah *Living Systems* tidak boleh diganti demi mengikuti rekomendasi generik skill lain.
2. **Kebutuhan Pengguna & Semantik Halaman (`designing-beautiful-websites`)**: Struktur informasi, keterbacaan, pola keyboard/ARIA yang benar, dan kejelasan aksi pengguna menjadi prioritas utama implementasi.
3. **Aksesibilitas & Performa (`ui-ux-pro-max` + `designing-beautiful-websites`)**: WCAG 2.2 AA (kontras >= 4.5:1, touch target, keyboard nav) dan animasi bebas reflow tidak boleh dikorbankan demi estetika.
4. **Disiplin Anti-Template (`frontend-design`)**: Menolak pola kartu seragam, eyebrow ALL-CAPS, dan dekorasi tanpa fungsi.
5. **Karakter & Motion Kontekstual (`website-character-and-motion`)**: Menambah gerak halus yang bermakna dan terjeda di luar viewport / saat `prefers-reduced-motion`.

---

## 3. Cara Penggunaan Terpadu dalam Satu Pekerjaan

- **Membuat / Mengaudit Halaman Baru**: Mulai dari `tani-code-brand-design` (identitas) -> `designing-beautiful-websites` (struktur, user flow, aksesibilitas) -> `frontend-design` (komposisi anti-template) -> `ui-ux-pro-max` (cek prioritas UX, touch target, performa) -> `website-character-and-motion` (poles interaksi & motion kontekstual).
- **Perbaikan Komponen Lokal**: Cukup merujuk `designing-beautiful-websites` (tetap lokal, jangan perluas menjadi redesign) + `ui-ux-pro-max` (aksesibilitas & performa) + `tani-code-brand-design` (konsistensi warna/font).
