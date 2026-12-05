# Panduan Operasional Pemilik — Tani Code Website V2.2

Panduan praktis berbahasa Indonesia bagi pemilik Tani Code untuk mengelola konten, merilis aplikasi gratis/berbayar, memantau deployment, dan memulihkan perubahan tanpa menyentuh kode React.

---

## 1. Cara Login ke Pages CMS

1. Buka **https://app.pagescms.org/** di browser.
2. Klik **Sign in with GitHub** menggunakan akun GitHub pemilik (`angga2103`).
3. Pilih repository **angga2103/tanicode** dan branch **main**.
4. Daftar koleksi konten akan muncul di sidebar kiri.

---

## 2. Cara Menambah Produk Baru

1. Buka menu **Products** di Pages CMS -> klik **Add an entry**.
2. Isi field wajib:
   - **Product Name** (contoh: nama aplikasi resmi)
   - **Slug** (huruf kecil tanpa spasi, contoh: `tani-pos`)
   - **Short Description**, **Category**, **Target Users**, **Platforms**
   - **Product Status** (`Concept`, `In Development`, `Beta`, `Live`, atau `Archived`)
   - **Pricing Model** (`Free`, `Freemium`, atau `Paid`)
   - **License Type** & **License Explanation** (bedakan jelas antara *Open-Source Software* dan *Proprietary Freeware*)
   - **Publication Status**: pilih `draft` terlebih dahulu untuk menyimpan tanpa menayangkan, atau `published` bila siap tampil.
3. Tulis deskripsi lengkap di **Full Description**, lalu klik **Save**.

---

## 3. Cara Mengedit Produk

1. Buka menu **Products** -> klik produk yang ingin diperbarui (misalnya `Tani POS`).
2. Ubah informasi yang diperlukan (status, modul, catatan, atau metadata rilis).
3. Klik **Save**. Pages CMS akan menyimpan perubahan sebagai commit baru di branch `main` (pengaturan `merge: true` menjaga field internal seperti diagram alur kerja tetap aman).

---

## 4. Cara Membuat Artikel Jurnal

1. Buka menu **Journal Posts** -> klik **Add an entry**.
2. Isi **Title**, **Slug** (kebab-case), **Summary**, **Category** (`Behind the Build`, `Code in Practice`, `Product Journal`, atau `From the Field`), **Author**, dan **Publication Date** (`YYYY-MM-DD`).
3. Tulis isi artikel dengan Markdown di **Article Body**.
4. Pilih **Status**: `draft` untuk draf, atau `published` untuk menerbitkan.
5. Klik **Save**.

---

## 5. Cara Mengunggah Gambar

1. Buka menu **Media** -> pilih folder sesuai kebutuhan:
   - `Product Images` (`public/uploads/products`)
   - `Journal Images` (`public/uploads/journal`)
   - `Academy Images` (`public/uploads/academy`)
   - `Brand Media` (`public/uploads/brand`)
2. Unggah gambar berformat `.png`, `.jpg`, `.jpeg`, `.webp`, atau `.svg` (usahakan ukuran ringan di bawah 500 KB).
3. **Jangan pernah mengunggah file `.apk`, `.exe`, `.msi`, atau `.zip` ke folder Media.** Gunakan GitHub Releases.

---

## 6. Cara Menerbitkan Pengumuman

1. Buka menu **Announcements** -> klik **Add an entry** (atau edit template draf yang ada).
2. Isi **Title**, **Slug**, **Summary**, **Announcement Type**, **Publication Date**, dan opsional **Expiration Date** (`YYYY-MM-DD`).
3. Jika ingin menyertakan tombol tautan, isi **Optional Link URL** (bisa `/produk/tani-pos` atau `https://...`) dan **Optional Link Label**.
4. Ubah **Status** ke `published` -> klik **Save**.
5. Bila tidak ada pengumuman aktif atau tanggal kedaluwarsa sudah lewat, bar pengumuman otomatis tidak tampil di beranda.

---

## 7. Cara Membuat GitHub Release & Memasukkan Link Download

1. Buka repository aplikasi produk di GitHub -> tab **Releases** -> **Draft a new release**.
2. Buat tag versi (contoh: `v1.0.0`), tulis judul dan catatan perubahan, lalu unggah berkas `.apk` / installer / `.zip` pada **Attach binaries**.
3. Klik **Publish release**.
4. Hitung SHA-256 berkas di PowerShell:
   ```powershell
   Get-FileHash .\nama-berkas.apk -Algorithm SHA256
   ```
5. Buka **Pages CMS -> Products -> pilih produk**:
   - Pastikan **Product Status** adalah `Beta` atau `Live` (tombol unduh sengaja tidak ditampilkan pada status `Concept` / `In Development`).
   - Pastikan **License Type** sudah terisi.
   - Masukkan **Version Number**, **Release Date**, **Download File Size**, **SHA-256 Checksum**, **GitHub Release URL**, dan **Direct Download Asset URL**.
   - Isi **Installation Instructions** & **Changelog** bila perlu -> klik **Save**.

---

## 8. Cara Memeriksa Status Deployment

1. Buka **https://dash.cloudflare.com/** -> **Workers & Pages** -> pilih Worker **tani-code-website**.
2. Buka tab **Deployments** / **Builds** untuk melihat log build terbaru dari setiap commit `main`.
3. Jika build gagal, baca pesan pada bagian `[Tani Code Content Validation]` — biasanya menunjukkan field yang salah format (misalnya slug duplikat atau URL tidak valid). Perbaiki lewat Pages CMS lalu simpan ulang.

---

## 9. Cara Memulihkan Perubahan Melalui GitHub

Setiap klik **Save** di Pages CMS tersimpan sebagai commit Git:
1. Buka **https://github.com/angga2103/tanicode/commits/main**.
2. Pilih commit sebelum kesalahan terjadi untuk melihat isi file sebelumnya, atau gunakan fitur **Revert** / salin ulang isi file melalui Pages CMS atau Git lokal:
   ```bash
   git pull origin main
   git revert <commit-hash>
   git push origin main
   ```
3. Cloudflare Workers Builds akan otomatis men-deploy versi yang telah dipulihkan.
