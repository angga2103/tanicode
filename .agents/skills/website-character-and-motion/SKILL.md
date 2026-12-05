---
name: website-character-and-motion
description: Audit a rendered website and elevate its visual character through intentional color pairing, tonal surface depth, expressive typography, and context-aware micro-animations tailored to each page and post without breaking brand identity or falling into generic AI templates.
---

# Website Character & Contextual Motion

Panduan sistematis untuk **menganalisis tampilan website yang sudah berjalan**, menemukan titik yang terasa datar atau generik, lalu **memperbaikinya agar lebih berkarakter** melalui perpaduan warna yang hidup, tipografi yang berwibawa, dan animasi bermakna yang mengikuti konteks konten.

Skill ini bekerja melengkapi `frontend-design` (metode desain anti-template) dan `tani-code-brand-design` (prioritas identitas brand). **Jangan pernah melanggar warna inti, tipografi resmi, atau aturan brand yang sudah ditetapkan.**

---

## 1. Tahap Audit Visual Berbasis Render Aktual

Jangan menilai karakter website hanya dari membaca kode sumber. Lakukan audit pada tampilan yang benar-benar dirender (Desktop `1440px` dan Mobile `360px`):

1. **Uji Titik Fokus (*Focal Point*)**: Dalam 3 detik pertama, apakah mata langsung tahu elemen utama halaman tersebut?
2. **Uji Ritme Permukaan (*Surface Rhythm*)**: Apakah transisi antar-section memiliki kontras warna/tekstur yang nyaman, atau terasa seperti deretan kotak putih/krem yang seragam?
3. **Uji Kedalaman Warna (*Color Pairing*)**: Apakah warna brand sudah bekerja harmonis (dominasi 60%, penyeimbang 30%, aksen 10%), atau terlalu pucat/terlalu ramai?
4. **Uji Suara Tipografi (*Typographic Voice*)**: Apakah skala heading, jarak antarbaris, dan pembedaan teks teknis vs teks baca sudah memberi karakter editorial yang kuat?
5. **Uji Gerak Kontekstual (*Contextual Motion*)**: Apakah ada elemen yang terasa "mati" saat berinteraksi, atau sebaliknya ada animasi yang sekadar dekorasi?

Catat 3–5 temuan paling berdampak sebelum menulis satu baris CSS atau JS pun.

---

## 2. Perpaduan Warna & Kedalaman Permukaan

Alih-alih menambah warna baru di luar palet brand, bangun karakter dari **kedalaman tonal dan ritme kontras**:

- **Aturan 60 / 30 / 10**:
  - **60% Kanvas Tenang**: Permukaan utama hangat (`#F3F1E9` / turunannya) agar teks panjang nyaman dibaca.
  - **30% Struktur Penyeimbang**: Bidang gelap/berbobot (`#26394B`) atau tonal lembut (`#E8ECE2`, `#FAF9F5`) untuk memisahkan bab konten tanpa harus membungkus semua hal ke dalam kartu.
  - **10% Aksen Energi**: Warna aksen (`#D99A38` dan `#536B45`) hanya pada CTA utama, simpul aktif, batas penegas, dan indikator status bermakna.
- **Tekstur Halus yang Membumi**: Gunakan pola kisi cetak biru (*ledger dot/grid*) SVG yang sangat tipis atau garis pembatas (*hairline rules*) untuk memberi rasa *craft* tanpa membuat latar berisik.
- **Kontras Aksesibel**: Setiap pasangan warna teks/latar wajib memenuhi WCAG AA (minimal 4.5:1 untuk teks isi, 3:1 untuk teks besar).
- **Larangan**: Jangan menambahkan gradient neon/ungu-biru atau bayangan abu-abu tebal seragam pada setiap elemen.

---

## 3. Penajaman Tipografi Berkarakter

- **Kontras Skala yang Tegas**: Biarkan judul utama (`h1`) memiliki bobot dan skala yang jauh lebih berwibawa dibanding teks isi, dengan tracking rapat (`-0.03em` hingga `-0.04em`) dan `line-height` padat (`1.08–1.15`).
- **Panjang Baris Nyaman**: Jaga paragraf editorial di kisaran `55–72ch` agar ritme baca terasa seperti majalah atau dokumentasi rekayasa yang terawat.
- **Peran Font yang Disiplin**:
  - Display (`Manrope`): pernyataan utama, judul section, navigasi aktif.
  - Body (`Inter`): narasi, deskripsi produk, artikel panjang, formulir.
  - Monospace (`JetBrains Mono`): hanya untuk data teknis nyata (kode modul, tanggal, versi, SHA-256, status build) — bukan label dekoratif.
- **Hindari Klise AI**: Jangan memberi italic/warna pada 1 kata acak di tengah headline, dan jangan menaruh label ALL-CAPS di atas setiap subjudul.

---

## 4. Sistem Animasi Kontekstual (*Meaningful Motion*)

Setiap animasi **harus menjawab pertanyaan: "Informasi atau nuansa konten apa yang sedang dijelaskan oleh gerak ini?"** Jika jawabannya hanya "agar terlihat ramai", hapus animasi tersebut.

### Matriks Konteks Konten -> Animasi yang Tepat

| Konteks Konten / Halaman | Animasi yang Disarankan | Pola yang Dilarang |
| --- | --- | --- |
| **Diagram Sistem & Arsitektur** (Beranda *Living Systems*, *Product Blueprint*) | Aliran garis SVG halus (`stroke-dashoffset`) mengikuti arah kerja sistem nyata; transisi halus saat simpul dipilih pengguna | Orbit berputar cepat tanpa makna, partikel melayang acak |
| **Katalog Produk, Filter & Tab Akademi** | Transisi state singkat (`180–220ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) pada indikator aktif dan panel yang berubah | Hover-lift tinggi + glow pada semua kartu sekaligus |
| **Artikel Jurnal / Post Panjang** | Bilah progres baca tipis (`2–3px`) di tepi atas layar; nuansa aksen halus sesuai kategori post (*Behind the Build*, *Code in Practice*, *Product Journal*, *From the Field*) | Animasi *fade-and-slide-up* pada setiap paragraf yang mengganggu pembacaan |
| **Distribusi Rilis & Formulir** (Salin SHA-256, validasi form, menu mobile) | Konfirmasi mikro taktil (ikon centang, transisi buka-tutup drawer yang rapi, fokus halus) | Getaran berlebihan atau toast pop-up bertumpuk |
| **Pemuatan Awal (*Page Load*)** | Maksimal satu momen masuk yang sangat halus pada elemen hero utama (atau tanpa animasi masuk agar langsung terbaca seketika) | Stagger berantai di semua section sepanjang halaman |

### Standar Teknis & Aksesibilitas Motion
- Gunakan hanya properti ringan GPU (`transform`, `opacity`, `stroke-dashoffset`, `background-color`, `border-color`).
- Durasi mikro-interaksi: `150ms–240ms`; aliran ambient SVG: lambat dan tenang (`6s–14s linear infinite` dengan opasitas rendah).
- **Wajib**: bungkus atau nonaktifkan seluruh gerak pada `@media (prefers-reduced-motion: reduce)`.
- Tidak memerlukan library animasi berat jika CSS murni + SVG + React state sudah cukup — jaga ukuran bundle tetap ringan dan local-first.

---

## 5. Alur Eksekusi & Verifikasi

1. **Audit**: Ambil screenshot kondisi sebelum perbaikan dan catat temuan spesifik.
2. **Rancang**: Pilih 1–2 momen keberanian (*spend boldness in one place*) dan petakan animasi kontekstual yang tepat untuk tiap tipe konten.
3. **Implementasi Terukur**: Terapkan perubahan CSS/komponen tanpa merusak struktur konten CMS atau performa build.
4. **Verifikasi**:
   - Jalankan `npm run build` (pastikan bebas error dan bundle tetap ringan).
   - Periksa di browser aktual (Desktop 1440px & Mobile 360px): 0 console error, 0 horizontal overflow, kontras terjaga, dan `prefers-reduced-motion` bekerja.
   - Bandingkan screenshot sebelum dan sesudah, lalu terapkan prinsip *restraint*: hapus satu elemen dekoratif yang tidak memberi nilai nyata.
