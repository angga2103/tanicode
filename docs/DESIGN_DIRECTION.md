# Design Direction — Tani Code Website

Dokumen ini disusun menggunakan metodologi desain `frontend-design` dan prioritas identitas `tani-code-brand-design` melalui proses dua tahap (perencanaan token & struktur -> kritik terhadap pola generik -> penetapan arah final).

---

## 1. Konsep Visual Tani Code

**Tani Code** hadir sebagai *Independent Software Studio & Technology Community* dengan gagasan utama: **perangkat lunak yang baik dirawat seperti ekosistem hidup**.

Alih-alih tampil seperti perusahaan SaaS serba mengilap dengan jargon futuristik, website Tani Code mengambil referensi dari **buku catatan lapangan (*field manual*) yang dipadukan dengan cetak biru arsitektur teknis (*engineering blueprint*)**. Ada kehangatan kertas alami, keteraturan garis struktur yang jujur, dan keberanian untuk menampilkan proses yang sedang bertumbuh apa adanya.

> **Uji Keunikan**: Jika logo Tani Code dilepas, kombinasi kanvas Warm Ivory, diagram *Living System* yang menghubungkan realitas lapangan dengan struktur kode, komposisi editorial asimetris tanpa banjir kartu SaaS, serta bahasa Indonesia yang tenang dan jujur tetap langsung dikenali sebagai Tani Code.

---

## 2. Art Direction

**Arah Kreatif**: *Living Systems — Technology Rooted in Real Life.*

- **Atmosfer**: Tenang, jernih, membumi, terbuka, dan terpercaya.
- **Keseimbangan Visual**: Pertemuan antara **geometri organik** (kurva aliran sistem, sudut melengkung proporsional, palet bumi) dan **struktur teknis** (garis kisi halus, hierarki tipografi presisi, spesifikasi modul nyata).
- **Penempatan Keberanian (*Spend Boldness in One Place*)**: Momen visual paling berkarakter ditempatkan pada **Diagram Living System & Cetak Biru Alur Kerja** (SVG lokal presisi yang menggambarkan hubungan nyata antara kebutuhan lapangan, modul perangkat lunak, dan komunitas), sementara elemen sekelilingnya dibuat tenang dan disiplin.

---

## 3. Identitas Visual

- **Wordmark & Tanda Brand**: Tanda grafis geometris-organik (tunas + struktur kurung/node kode dalam satu marka SVG kustom lokal) dipadukan wordmark **TANI CODE** dengan sub-keterangan fungsional *Technology for Real Businesses*.
- **Slogan Utama**: *Cultivated with care. Built to grow.*
- **Slogan Pendukung**: *Membumi di Akar, Jelas di Kode.*
- **Suara & Nada Copywriting**:
  - Kalimat aktif, sederhana, menggunakan bahasa yang dipahami pelaku usaha dan pembelajar.
  - Sentence case untuk judul dan label.
  - Jujur soal status pengembangan produk — tidak ada statistik fiktif, testimoni buatan, atau klaim "solusi terbaik nomor satu".

---

## 4. Palet Warna

Seluruh antarmuka dibangun di atas 5 warna inti Tani Code dan turunan tonalnya yang terkendali:

| Token CSS | Nama | Hex | Fungsi Utama |
| --- | --- | --- | --- |
| `--color-olive` | **Olive Green** | `#536B45` | Identitas utama, tautan aktif, garis aliran hidup, aksen struktural studio |
| `--color-slate` | **Slate Blue** | `#26394B` | Bidang kontras tinggi (panel arsitektur, band penutup, footer), heading tegas |
| `--color-amber` | **Harvest Amber** | `#D99A38` | Aksi utama (CTA), penanda status pengembangan/fokus, titik energi hemat |
| `--color-ivory` | **Warm Ivory** | `#F3F1E9` | Kanvas latar utama halaman yang hangat dan nyaman dibaca |
| `--color-charcoal` | **Deep Charcoal** | `#252A27` | Teks utama, garis penegas kontras tinggi |

Turunan tonal terkendali (hanya dari 5 warna inti):
- `--surface-paper`: `#FAF9F5` (permukaan terang untuk bidang baca/form)
- `--surface-sage`: `#E8ECE2` (permukaan lembut bernuansa Olive untuk catatan/panel sekunder)
- `--ink-muted`: `#525C54` (teks pendukung dengan rasio kontras > 6:1 di atas `#F3F1E9`)
- `--border-hairline`: `rgba(37, 42, 39, 0.14)` (garis pemisah struktural)

---

## 5. Sistem Tipografi

Seluruh typeface dibundel **secara lokal** menggunakan `@fontsource` agar 100% stabil tanpa koneksi internet:

| Peran | Typeface | Bobot | Penerapan |
| --- | --- | --- | --- |
| Display & Heading | **Manrope** | 600, 700, 800 | `h1` (`clamp(2.35rem, 4.4vw, 3.85rem)`, line-height `1.08`, tracking `-0.035em`), `h2` (`clamp(1.75rem, 2.8vw, 2.5rem)`), `h3` (`1.25rem–1.45rem`) |
| Body & Antarmuka | **Inter** | 400, 500, 600 | Paragraf (`1rem` / `16px`, line-height `1.7`, `max-width: 65ch`), navigasi, formulir, daftar |
| Teknis & Spesifikasi | **JetBrains Mono** | 400, 500 | Dipakai selektif hanya untuk informasi teknis nyata: kode modul (`MOD-POS-01`), rute/status teknis, tanggal log jurnal, dan ringkasan konfigurasi |

**Aturan Tipografi Ketat**:
- Tidak menggunakan ALL-CAPS eyebrow berulang di atas setiap heading.
- Tidak memberi italic/warna pada 1 kata tunggal di tengah headline sebagai dekorasi.
- Penomoran (`01`, `02`, `03`) hanya digunakan pada urutan langkah/fase nyata (seperti alur kerja layanan).

---

## 6. Layout Homepage (`/`)

Homepage dirancang sebagai perjalanan editorial yang berirama, bukan tumpukan kartu SaaS:

```text
+-----------------------------------------------------------------------+
| Header: [Logo Tani Code]    Produk  Layanan  Akademi  Komunitas ...   |
+-----------------------------------------------------------------------+
| HERO ASIMETRIS (Warm Ivory ground + Slate Blue Living System Panel)   |
| [Kiri 58%]                              | [Kanan 42%]                 |
| Judul editorial tegas (Manrope)         | Panel Slate Blue:           |
| Penjelasan ringkas peran Tani Code      | Diagram Living Systems SVG  |
| CTA Utama (Harvest Amber) + Sekunder    | (Lapangan -> Kode ->        |
| Catatan ringkas: fokus studio           |  Komunitas) + node interaktif|
+-----------------------------------------------------------------------+
| BAND MANIFESTO (Ruled 2-kolom asimetris 1:1.4)                        |
| Slogan: Membumi di Akar, Jelas di Kode  | Esai pendek cara kerja      |
+-----------------------------------------------------------------------+
| ETALASE PRODUK (Full-width Dossier Rows — BUKAN kartu kecil seragam)  |
| Row 1: Tani POS        | Ringkasan manfaat + modul + tautan detail    |
| Row 2: Sistem Sekolah  | Ringkasan manfaat + modul + tautan detail    |
+-----------------------------------------------------------------------+
| EKOSISTEM TANI CODE (Index 3 kolom bergaris tipis, tanpa kotak kartu) |
| Studio Perangkat Lunak | Akademi Praktik | Komunitas Terbuka          |
+-----------------------------------------------------------------------+
| CATATAN LAPANGAN TERBARU (2 entri ringkas menuju halaman Journal)     |
+-----------------------------------------------------------------------+
| BAND AJAKAN (Slate Blue tenang) — Mulai percakapan                    |
+-----------------------------------------------------------------------+
```

- **Alignment**: Rata kiri secara konsisten agar jalur mata (reading axis) kuat dan editorial.

---

## 7. Desain Katalog Produk (`/produk`)

- **Tujuan**: Memudahkan pelaku usaha memahami produk yang sedang dibangun, manfaat bisnisnya, dan status aktualnya secara transparan.
- **Komposisi**: Header katalog ringkas dengan **bilah pencarian & filter kategori/status** fungsional (real-time, tanpa backend), diikuti daftar **Product Dossier** melebar (bukan grid kartu seragam) yang menampilkan: kategori, status pengembangan, ringkasan operasional, target pengguna, pratinjau modul inti, dan tautan ke halaman detail.
- **Transparansi Katalog**: Panel catatan kurasi di bawah daftar menjelaskan secara jujur bahwa katalog hanya menampilkan proyek terkurasi (Tani POS & Sistem Manajemen Sekolah/Pesantren) dan akan bertambah seiring kesiapan produk.
- **Empty state pencarian**: Memberikan arahan jelas dan tombol reset filter satu klik.

---

## 8. Desain Detail Produk (`/produk/:slug`)

- **Tujuan**: Menyajikan bukti struktur, manfaat operasional, dan keterbukaan status produk tanpa screenshot palsu.
- **Komposisi**: Layout **Technical Spec Sheet**:
  1. Breadcrumb kembali ke katalog + header produk dengan status aktual dan target pengguna.
  2. **Diagram Alur Kerja Operasional (SVG Lokal)** yang menggambarkan bagaimana modul produk saling terhubung di lapangan (contoh Tani POS: Pencatatan Kasir -> Stok & Produk -> Ringkasan Harian; contoh Sistem Sekolah: Unit & Kelas -> Kehadiran & Akademik -> Administrasi).
  3. Layout 2 kolom asimetris: Kiri berisi narasi masalah lapangan, daftar modul fokus pengembangan, dan prinsip arsitektur; Kanan berupa **Specification Rail** berisi status pengembangan, cakupan tahap saat ini, profil pengguna, dan CTA diskusi produk.

---

## 9. Desain Services (`/layanan`)

- **Tujuan**: Menjelaskan layanan studio secara konkret dan realistis.
- **Komposisi**:
  1. Pembukaan editorial split (judul + ringkasan pendekatan kerja).
  2. **Daftar Layanan Berstruktur** (baris horizontal dengan pemisah tipis: Pengembangan Aplikasi Operasional, Digitalisasi Alur Kerja, Pendampingan & Perbaikan Sistem) yang masing-masing merinci hasil kerja nyata.
  3. **Alur Kerja Bertahap** (4 langkah sekuensial nyata: `01 Pemetaan Masalah`, `02 Rancangan & Ruang Lingkup`, `03 Pengembangan Bertahap`, `04 Uji Lapangan & Rawat`) — menggunakan penomoran karena memang merupakan urutan proses.
  4. **Matriks Kejujuran Keterlibatan**: Dua kolom berdampingan — *Kapan Tani Code tepat untuk Anda* vs *Kapan sebaiknya mencari alternatif lain*.

---

## 10. Desain Community (`/komunitas`)

- **Tujuan**: Terasa hangat, terbuka, manusiawi, dan tidak korporat.
- **Komposisi**:
  1. Pembukaan hangat berlatar *Sage tint* (`#E8ECE2`) dengan ajakan kolaboratif.
  2. **Tata Letak Meja Terbuka**: Dua bidang kontras — kiri menjelaskan *Ruang Diskusi & Berbagi*, kanan menjelaskan *Kolaborasi Proyek Terbuka*.
  3. **Etika & Suasana Komunitas**: Daftar 4 prinsip sederhana tanpa kotak kartu (bertanya tanpa sungkan, belajar dari praktik, menghargai proses, saling bantu).
  4. Ajakan bergabung/berdiskusi melalui halaman Kontak.

---

## 11. Desain Academy (`/akademi`)

- **Tujuan**: Menampilkan ruang belajar berbasis praktik (*learning by building*) dengan jalur yang jelas.
- **Komposisi**:
  1. Pembukaan editorial dengan fokus metode belajar: memahami masalah -> merancang -> menulis kode -> menguji.
  2. **Interactive Curriculum Explorer**: Pengguna dapat memilih jalur belajar (tab fungsional: *Fondasi Web & Logika*, *Membangun Sistem Bisnis*, *Merawat & Menguji Perangkat Lunak*) untuk melihat topik praktik, proyek latihan, dan siapa yang cocok mengikuti jalur tersebut.
  3. Catatan jujur bahwa materi disusun bertahap dan terbuka untuk kolaborasi pengajar/praktisi.

---

## 12. Desain Journal (`/jurnal`)

- **Tujuan**: Menjadi buku catatan lapangan (*field logbook*) Tani Code — berbagi pemikiran nyata tentang produk, rekayasa perangkat lunak, dan ekosistem belajar.
- **Komposisi**:
  1. Header editorial bergaya indeks logbook + **filter topik** (*Semua*, *Catatan Produk*, *Praktik Rekayasa*, *Refleksi Studio*).
  2. Daftar artikel bergaris tipis (tanggal `JetBrains Mono`, topik, judul, ringkasan, estimasi baca) — bukan grid kartu gambar stok.
  3. **Tampilan Baca Penuh Terintegrasi**: Mengklik entri membuka artikel lengkap secara langsung di halaman (dengan tombol kembali ke indeks), sehingga setiap tulisan benar-benar dapat dibaca secara lokal.

---

## 13. Desain About (`/tentang`)

- **Tujuan**: Menyampaikan cerita, akar filosofi, dan karakter Tani Code secara jujur.
- **Komposisi**:
  1. Pembukaan manifesto: *Membumi di Akar, Jelas di Kode.*
  2. **Narasi Dua Akar**: Kolom editorial yang membedah makna **Tani** (merawat proses, sabar, relevan dengan kehidupan sehari-hari) dan **Code** (ketelitian struktur, kejelasan logika, solusi yang dapat digunakan).
  3. **Lima Karakter Tani Code**: Daftar terstruktur (*Grounded, Reliable, Curious, Collaborative, Adaptive*) dengan penjelasan konkret dampaknya pada cara kerja.
  4. **Kejelasan Posisi Studio**: Pernyataan terbuka mengenai status studio independen dan kurasi produk.

---

## 14. Desain Contact (`/kontak`)

- **Tujuan**: Memulai percakapan yang mudah, jelas, dan 100% berfungsi lokal tanpa backend.
- **Komposisi**: **Conversation Desk** dua kolom:
  - **Kolom Kiri**: Panduan apa yang bisa dibicarakan (kebutuhan aplikasi, informasi produk, belajar/komunitas, kolaborasi), alur tindak lanjut yang realistis, dan informasi kanal kontak lokal (dengan catatan konfigurasi bila email/WA belum diisi).
  - **Kolom Kanan**: Formulir kontak dengan validasi per-field yang jelas (nama, email, topik, detail pesan), pratinjau format pesan yang siap kirim, aksi kirim via email (bila `EMAIL` terkonfigurasi) atau salin pesan ke clipboard secara aman dengan konfirmasi visual yang tegas.

---

## 15. Signature Visual yang Membedakan Tani Code

1. **Tani Code Living System Schematic**: Diagram SVG kustom berbasis garis organik-teknis yang memetakan keterhubungan nyata antara operasional bisnis, struktur perangkat lunak, dan ekosistem belajar.
2. **Product Dossier & Operational Blueprint**: Penyajian produk sebagai dokumen spesifikasi + diagram alur kerja aktual (bukan mockup layar palsu atau kartu promosi).
3. **Botanical-Ledger Hairlines**: Garis pemisah tipis yang terstruktur dengan ritme editorial di atas kanvas Warm Ivory (`#F3F1E9`), dipadukan kontras tegas Slate Blue (`#26394B`) dan Olive Green (`#536B45`).
4. **Kejujuran Status yang Terbaca**: Status pengembangan produk dan catatan batasan katalog menjadi bagian integral dari antarmuka, bukan disembunyikan di catatan kaki kecil.

---

## 16. Pola Desain Generik yang Sengaja Dihindari

| Pola Generik / AI Default | Keputusan Desain Tani Code |
| --- | --- |
| Hero gelap dengan radial glow, orbit, dan floating glass pills | Hero asimetris di atas Warm Ivory dengan panel cetak biru Living System yang bermakna |
| Memberi warna/italic pada 1 kata di tengah headline | Tipografi judul utuh, kuat lewat skala, bobot, dan penataan baris |
| Eyebrow ALL-CAPS di atas setiap section | Sentence case dan struktur hierarki alami tanpa label berulang |
| Semua konten dibungkus kartu rounded + drop shadow seragam | Kombinasi dossier lebar, daftar bergaris editorial, tabel spesifikasi, dan panel kontras |
| Gradient ungu-biru atau neon | 5 warna inti Tani Code yang solid, hangat, dan terukur |
| Foto stok generik & screenshot produk palsu | Diagram alur operasional SVG presisi dan spesifikasi modul aktual |
| Testimoni dan angka statistik fiktif | Keterbukaan status pengembangan dan fokus masalah nyata |
| Animasi fade-slide di setiap section | Gerak minimal yang hanya merespons interaksi pengguna |
| Layout halaman dalam yang identik di semua rute | Setiap halaman memiliki komposisi tersendiri sesuai fungsinya |
