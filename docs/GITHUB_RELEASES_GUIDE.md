# GitHub Releases Distribution Guide — Tani Code

Panduan resmi mendistribusikan aplikasi gratis atau berbayar Tani Code (APK Android, installer Windows, paket ZIP, dll.) menggunakan **GitHub Releases** secara terpisah dari repository website.

Referensi resmi: https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases

---

## 1. Mengapa Dipisah dari Repository Website?

- Repository website tetap ringan, cepat di-clone, dan cepat di-build di Cloudflare Workers Builds.
- Tidak melanggar batas ukuran aset statis (25 MiB per file pada Workers Static Assets).
- Setiap rilis aplikasi memiliki tag versi permanen, catatan perubahan (*release notes*), dan tautan unduhan langsung yang stabil.

---

## 2. Langkah Membuat Rilis di GitHub Releases

1. Buka repository aplikasi produk (atau repository khusus rilis produk tersebut) di GitHub.
2. Pilih tab **Releases** -> klik **Draft a new release**.
3. Buat **Tag version** mengikuti semver, misalnya `v1.0.0`.
4. Isi **Release title** (contoh: `Tani POS v1.0.0 — Rilis Perdana`) dan tulis **Release notes** (fitur baru, perbaikan bug, catatan kompatibilitas).
5. Unggah berkas aplikasi final (misalnya `tani-pos-v1.0.0-android.apk` atau `tani-pos-v1.0.0-setup.exe`) pada bagian **Attach binaries**.
6. Klik **Publish release**.

---

## 3. Membuat Checksum SHA-256

Sebelum memperbarui metadata di Pages CMS, hitung checksum SHA-256 dari berkas yang diunggah agar pengguna dapat memverifikasi keaslian berkas.

### Windows (PowerShell)
```powershell
Get-FileHash .\tani-pos-v1.0.0-android.apk -Algorithm SHA256
```

### Linux / macOS
```bash
sha256sum tani-pos-v1.0.0-android.apk
```

Salin nilai 64 karakter heksadesimal (ubah ke huruf kecil bila perlu).

---

## 4. Memperbarui Metadata Produk di Pages CMS

1. Masuk ke **Pages CMS** (`https://app.pagescms.org/`) -> buka **Products** -> pilih produk terkait.
2. Lengkapi field berikut:
   - **Product Status**: ubah ke `Beta` atau `Live` (tombol unduh sengaja tidak ditampilkan bila status masih `Concept` atau `In Development`).
   - **Pricing Model**: `Free`, `Freemium`, atau `Paid`.
   - **License Type**: pilih dengan akurat (`Free to Download`, `Free for Personal Use`, `Free for Commercial Use`, `Open-Source Software`, `Proprietary Freeware`, atau `Commercial License`).
   - **License Explanation**: jelaskan hak pakai secara jujur (aplikasi gratis tidak otomatis open source).
   - **Version Number**: `1.0.0` atau `v1.0.0`.
   - **Release Date**: tanggal rilis (`YYYY-MM-DD`).
   - **Download File Size**: contoh `18.4 MB`.
   - **SHA-256 Checksum**: tempel 64 karakter hex.
   - **GitHub Release URL**: URL halaman rilis (contoh: `https://github.com/<org>/<repo>/releases/tag/v1.0.0`).
   - **Direct Download Asset URL**: URL aset langsung (contoh: `https://github.com/<org>/<repo>/releases/download/v1.0.0/tani-pos-v1.0.0-android.apk`).
   - **Installation Instructions** & **Changelog**: tulis ringkas dalam format Markdown.
3. Simpan perubahan.

---

## 5. Verifikasi Unduhan

Setelah website selesai ter-deploy:
1. Buka halaman `/produk/<slug>` di browser.
2. Pastikan nomor versi, tanggal rilis, ukuran berkas, lisensi, dan tombol **Unduh aplikasi** tampil dengan benar.
3. Klik tombol unduh dan pastikan file terunduh tanpa error 404.
4. Cocokkan SHA-256 file yang terunduh dengan checksum yang tertera di halaman produk.
