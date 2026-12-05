# V2.3 Full Website Design Audit — Tani Code

Tanggal audit: 2026-12-05  
Baseline yang diaudit: `https://tanicode.rayyan-kontak.workers.dev` (commit `92d483e`, V2.2.2) dengan 15 screenshot baseline di `docs/screenshots/v23/before/`.

---

## 1. Skor Audit Baseline V2.2.2 (Skala 1–10)

| Halaman | Visual Hierarchy | Typography | Color Balance | Layout Composition | Mobile UX | Accessibility | Temuan Kunci untuk V2.3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home (`/`) | 8.5 | 8.5 | 9.0 | 8.5 | 9.0 | 9.0 | Manifesto perlu aksen editorial lebih tegas; etalase produk bisa tampilkan jumlah modul & platform; pilar ekosistem butuh penanda ruang jelas |
| Produk (`/produk`) | 8.0 | 8.5 | 8.5 | 8.5 | 9.0 | 9.0 | Struktur dossier sudah kuat dan jujur; konsisten dengan beranda |
| Detail Produk (`/produk/tani-pos`) | 8.0 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Pengunjung perlu ringkasan teknis cepat (status, platform, lisensi, versi) di atas fold sebelum diagram |
| Akademi (`/akademi`) | 7.5 | 8.0 | 8.5 | 8.0 | 8.5 | 9.0 | Progresi bertahap antar jalur (`Tahap 01 -> 02 -> 03`) belum terlihat eksplisit secara visual |
| Jurnal (`/jurnal`) | 7.5 | 8.0 | 8.5 | 7.5 | 8.5 | 9.0 | Semua artikel tampil seragam tanpa *Featured Editorial Lead*; artikel panjang belum memiliki daftar isi otomatis |
| Detail Artikel (`/jurnal/:slug`) | 8.5 | 8.5 | 9.0 | 8.5 | 9.0 | 9.0 | Ukuran teks baca dapat dinaikkan sedikit (`1.0625rem`, `line-height: 1.85`) + TOC otomatis untuk heading `##` |
| Tentang (`/tentang`) | 8.0 | 8.5 | 8.5 | 8.0 | 8.5 | 9.0 | Dua akar makna (**Tani** & **Code**) dapat divisualkan sebagai diptych singkat agar filosofi studio langsung tertangkap |
| Layanan (`/layanan`) | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Sudah sangat jernih (ruled ledger + 4 fase + matriks kejujuran) |
| Komunitas (`/komunitas`) | 8.0 | 8.5 | 9.0 | 8.5 | 8.5 | 9.0 | Hangat dan terbuka; tidak perlu ditambah elemen fiktif |
| Kontak (`/kontak`) | 8.0 | 8.5 | 8.5 | 8.5 | 9.0 | 9.0 | Email resmi & WhatsApp dari Pages CMS belum tampil sebagai kartu kanal klik-langsung di kolom kiri |
| Not Found (`*`) | 8.0 | 8.5 | 8.5 | 8.0 | 9.0 | 9.0 | Jelas dan terarah |
