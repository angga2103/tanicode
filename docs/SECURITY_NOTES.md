# Security & Operational Safety Notes — Tani Code Website V2.2

Dokumen ini merangkum langkah keamanan dan perlindungan operasional yang diterapkan pada arsitektur static-first Tani Code Website V2.2.

---

## 1. Keamanan Aplikasi Publik

- **Tanpa login admin publik**: Website publik tidak memuat halaman login, sesi admin, atau endpoint autentikasi apa pun.
- **Tanpa token atau rahasia di frontend**: Tidak ada GitHub token, Telegram token, API key, atau kredensial database di dalam kode JavaScript klien maupun repository.
- **Renderer Markdown bebas injeksi HTML**: `src/utils/markdown.jsx` mengubah Markdown langsung menjadi elemen React murni tanpa `dangerouslySetInnerHTML`, serta membatasi skema tautan hanya pada `https://`, `http://`, `mailto:`, `/`, dan `#`.
- **Validasi konten saat build**: `scripts/validate-content.mjs` menolak URL tidak valid, path gambar di luar `/uploads/`, file biner di folder media, slug duplikat, dan publikasi produk unduhan tanpa lisensi.
- **Pemisahan draf & arsip**: Konten berstatus `draft` dan produk `Archived` disaring sebelum dirender di antarmuka publik.

---

## 2. Keamanan Repository & Akses GitHub

Rekomendasi wajib untuk pemilik proyek:
1. Aktifkan **Two-Factor Authentication (2FA)** pada akun GitHub dan akun Cloudflare.
2. Berikan izin **Pages CMS GitHub App** dan **Cloudflare Workers Builds** hanya pada repository website Tani Code (bukan seluruh akun).
3. Gunakan riwayat commit Git sebagai *audit trail* perubahan konten dan cadangan (backup) alami yang mudah di-rollback bila terjadi kesalahan edit.
4. Jangan pernah menyimpan file `.env` berisi token atau rahasia di dalam repository.

---

## 3. Kesiapan Keamanan Integrasi Telegram (Fase Mendatang)

Bot Telegram **tidak** diimplementasikan pada V2.2. Ketika diimplementasikan pada fase berikutnya (melalui Cloudflare Worker terpisah):
- Wajib menerapkan **allowlist Telegram User ID** pemilik.
- Wajib memakai GitHub App / Fine-grained PAT dengan izin seminimal mungkin (hanya tulis pada folder `content/`).
- Wajib membuat konten dalam status `draft` terlebih dahulu dengan konfirmasi eksplisit pemilik sebelum dipublikasikan.
- Wajib menerapkan rate limiting dan audit log commit.
