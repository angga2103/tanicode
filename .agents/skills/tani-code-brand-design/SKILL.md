---
name: tani-code-brand-design
description: Brand identity, creative direction, visual system, UX principles, and design evaluation rubric for Tani Code — Independent Software Studio & Technology Community.
---

# Tani Code Brand Design

Panduan desain resmi untuk seluruh pengalaman digital **Tani Code**. Skill ini menjadi prioritas identitas visual dan editorial, bekerja berdampingan dengan metode desain pada `frontend-design`.

---

## 1. Inti Identitas Brand

- **Brand**: TANI CODE
- **Positioning**: *Technology for Real Businesses.*
- **Primary Slogan**: *Cultivated with care. Built to grow.*
- **Supporting Slogan**: *Membumi di Akar, Jelas di Kode.*
- **Brand Category**: Independent Software Studio & Technology Community.
- **Personality**:
  - **Grounded** — berpijak pada proses kerja dan masalah operasional nyata, bukan jargon abstrak.
  - **Reliable** — jujur tentang status produk, batas kemampuan, dan arsitektur yang teruji.
  - **Curious** — terus bereksperimen, belajar melalui praktik, dan terbuka terhadap pertanyaan.
  - **Collaborative** — membangun bersama pengguna, pelaku usaha, dan pembelajar tanpa menggurui.
  - **Adaptive** — perangkat lunak dan sistem yang tumbuh bertahap mengikuti kebutuhan lapangan.

### Batasan Entitas & Katalog
- Katalog awal hanya menampilkan produk terkurasi dengan status pengembangan jujur: **Tani POS** dan **Sistem Manajemen Sekolah/Pesantren**.
- **TaniFlow** tidak dimasukkan ke katalog Tani Code sebelum ada keputusan eksplisit.
- **Ansor Studio** adalah brand terpisah dan tidak dimasukkan ke dalam struktur brand Tani Code.

---

## 2. Arah Kreatif: Living Systems — Technology Rooted in Real Life

Konsep **Living Systems** memandang perangkat lunak seperti ekosistem yang dirawat: berakar kuat pada realitas bisnis sehari-hari, memiliki struktur teknis yang jernih, dan bertumbuh secara organik melalui umpan balik pengguna.

Secara visual, *Living Systems* diwujudkan melalui:
1. **Komposisi Editorial**: Ritme baca yang tenang, tipografi tegas dengan hierarki skala yang nyata, panjang baris nyaman (< 80 karakter), serta kolom asimetris yang terencana.
2. **Geometri Organik yang Terkendali**: Sudut membulat yang proporsional (bukan satu radius seragam di semua elemen), kurva jalur sistem/akar (diagram alur operasional berbasis SVG presisi), dan bidang warna hangat yang tidak steril.
3. **Struktur Teknis yang Jujur**: Garis bantu tipis yang berfungsi sebagai pemisah struktur (bukan dekorasi), skema modul nyata, catatan status pengembangan yang jelas, dan spesifikasi teknis yang mudah dipahami.
4. **Bukti Produk Nyata**: Menampilkan alur kerja, modul, arsitektur data, dan konteks pemakaian aktual alih-alih mockup kosmetik atau klaim statistik palsu.
5. **Ruang Kosong Terencana (*Deliberate Whitespace*)**: Memberi napas agar setiap bagian memiliki bobot dan fokus tunggal.

---

## 3. Sistem Warna

Gunakan lima warna inti ini sebagai fondasi utama. Hindari variasi warna acak di luar turunan tonalnya.

| Peran | Nama | Hex | Penggunaan |
| --- | --- | --- | --- |
| Primary Brand / Living Accent | **Olive Green** | `#536B45` | Identitas utama, tautan aktif, penanda struktur hidup, panel fokus studio |
| Structural Deep / Anchor | **Slate Blue** | `#26394B` | Permukaan kontras tinggi, struktur teknis, heading dominan, footer/band penutup |
| Warm Energy / Action | **Harvest Amber** | `#D99A38` | Aksi utama (CTA), penanda status penting, aksen titik energi yang hemat |
| Canvas / Ground | **Warm Ivory** | `#F3F1E9` | Latar utama yang hangat dan nyaman dibaca, latar dokumen editorial |
| Ink / Primary Text | **Deep Charcoal** | `#252A27` | Teks utama, garis kontras tinggi, elemen tipografi berwibawa |

### Aturan Penggunaan Warna
- **Dominasi Permukaan**: Warm Ivory (`#F3F1E9`) dan permukaan kertas hangat turunannya menjadi kanvas utama, diimbangi bidang Slate Blue (`#26394B`) atau Olive Green (`#536B45`) pada momen kunci.
- **Disiplin Aksen**: Harvest Amber (`#D99A38`) dipakai hemat untuk aksi utama dan penanda bermakna; jangan mengobralnya pada setiap ikon atau dekorasi.
- **Kontras Aksesibel**: Pastikan rasio kontras teks memenuhi standar WCAG AA (minimal 4.5:1 untuk teks isi, 3:1 untuk teks besar).
- **Larangan**: Tidak boleh menggunakan gradient ungu-biru generik atau latar neon/gelap ala template AI.

---

## 4. Sistem Tipografi

Semua font dimuat **secara lokal** (local-first, tanpa ketergantungan CDN eksternal).

| Peran | Typeface | Karakter & Penggunaan |
| --- | --- | --- |
| Display & Heading | **Manrope** | Geometris-humanis yang tegas; dipakai untuk `h1`–`h3`, pernyataan editorial, dan navigasi utama dengan letter-spacing rapat pada ukuran display |
| Body & UI | **Inter** | Jernih dan sangat terbaca pada teks panjang, formulir, deskripsi produk, dan artikel |
| Technical & Metadata | **JetBrains Mono** | Dipakai selektif hanya untuk elemen yang memang bersifat teknis: kode modul, rute arsitektur, versi/status teknis, atau cuplikan konfigurasi — bukan untuk label dekoratif |

### Aturan Tipografi
- Gunakan **sentence case** untuk judul dan label. Hindari menumpuk label ALL-CAPS di atas setiap heading.
- Hindari memberi warna/italic pada satu kata tunggal di tengah headline sebagai trik dekoratif.
- Jaga panjang baris paragraf antara 55–75 karakter (`max-width: 65ch`).
- Penomoran (`01`, `02`, `03`) hanya dipakai apabila konten benar-benar merupakan urutan langkah atau fase.

---

## 5. Komposisi & Pengalaman Pengguna (UX)

1. **Komposisi Unik per Halaman**: Setiap halaman harus memiliki struktur visual yang sesuai dengan fungsinya — bukan mengulang hero + grid kartu yang sama di semua halaman.
2. **Jangan Membungkus Semua Hal Menjadi Kartu**: Gunakan daftar editorial dengan garis pemisah, tata letak dua kolom asimetris, blok spesifikasi, tabel kapabilitas, dan diagram alur teknis.
3. **Pengalaman Manusiawi**: Bahasa Indonesia yang natural, jujur, kalimat aktif, tanpa klaim berlebihan atau jargon korporat kosong.
4. **Gerak yang Fungsional**: Animasi hanya dipakai untuk umpan balik interaksi (menu, filter, tab, validasi form) dan satu momen pemuatan halus jika benar-benar memperjelas struktur. Hormati `prefers-reduced-motion`.
5. **Local-First & Offline Ready**: Tidak bergantung pada API key, layanan berbayar, atau aset/gambar eksternal.

---

## 6. Visual Storytelling & Pembuktian Nyata

- **Tidak ada foto stok generik** untuk mengisi ruang kosong.
- **Tidak ada screenshot palsu** yang dibuat-buat seolah produk sudah rilis final.
- **Tidak ada testimoni atau statistik fiktif** (misalnya "500+ klien", "99.9% uptime").
- **Gunakan bukti struktural**: Peta alur kerja sistem (misalnya alur transaksi kasir -> stok -> laporan pada Tani POS; alur unit -> kehadiran -> administrasi pada Sistem Manajemen Sekolah/Pesantren), daftar cakupan modul aktual, serta catatan keterbukaan status pengembangan.

---

## 7. Larangan Wajib (*Mandatory Restrictions*)

- Jangan menggunakan template startup generik.
- Jangan membuat semua section berbentuk card.
- Jangan menggunakan gradient ungu-biru generik.
- Jangan mengulang layout yang sama di setiap halaman.
- Jangan menggunakan animasi hanya sebagai dekorasi.
- Jangan menggunakan foto stok generik untuk mengisi ruang.
- Jangan membuat screenshot aplikasi palsu.
- Jangan membuat testimoni atau statistik fiktif.

---

## 8. Proses Evaluasi Desain (Self-Critique Rubric)

Sebelum menyatakan sebuah halaman selesai, uji terhadap delapan pertanyaan berikut:

1. **Uji Template AI**: Jika logo dilepas, apakah halaman ini bisa langsung dipakai 10 perusahaan software lain tanpa perubahan berarti? Jika ya, perkuat karakter Tani Code.
2. **Uji Variasi Komposisi**: Apakah ritme layout antar-halaman benar-benar berbeda sesuai tujuannya?
3. **Uji Identitas Tanpa Logo**: Apakah palet warna, tipografi, bahasa, dan struktur *Living Systems* langsung terasa sebagai Tani Code?
4. **Uji Living Systems**: Apakah sistem visual memadukan keteraturan teknis dengan kehangatan manusiawi?
5. **Uji Fokus Produk**: Apakah produk kurasi (Tani POS & Sistem Manajemen Sekolah/Pesantren) tampil jelas dengan manfaat bisnis dan status jujur?
6. **Uji Keterbukaan Komunitas**: Apakah bagian komunitas, akademi, dan jurnal terasa mengundang dan membumi?
7. **Uji Mobile & Aksesibilitas**: Apakah nyaman di 360px–390px, bebas horizontal overflow, dan kontras/fokus keyboard terjaga?
8. **Uji Kebersihan Dekorasi**: Apakah ada elemen visual atau label yang tidak membawa informasi nyata? Jika ada, hapus.
