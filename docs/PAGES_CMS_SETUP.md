# Pages CMS Setup Guide — Tani Code Website V2.2

Panduan menghubungkan repository GitHub Tani Code dengan layanan resmi **Pages CMS** (`https://app.pagescms.org/`) tanpa perlu self-hosting, database, atau dashboard admin kustom.

---

## 1. Prinsip Kerja

- **Pages CMS** membaca konfigurasi `.pages.yml` di root repository GitHub Anda dan menyediakan formulir edit visual.
- Setiap kali Anda menekan **Save** di Pages CMS, Pages CMS membuat commit perubahan pada file Markdown/JSON atau gambar di repository GitHub.
- Pages CMS **tidak** menjalankan build atau deploy; proses build & deploy otomatis dijalankan oleh **Cloudflare Workers Builds** setiap kali branch `main` menerima commit baru.
- Pengaturan `settings.content.merge: true` aktif di `.pages.yml` sehingga key internal (seperti `workflowSteps`, `brandName`, atau `primarySlogan`) tidak terhapus saat Anda menyimpan perubahan.

---

## 2. Langkah Koneksi Pertama Kali

1. Pastikan proyek Tani Code Website V2.2 (termasuk `.pages.yml`) sudah di-push ke repository GitHub Anda (branch produksi: `main`).
2. Buka **https://app.pagescms.org/** dan masuk menggunakan akun GitHub pemilik repository (pastikan 2FA GitHub sudah aktif).
3. Berikan izin **Pages CMS GitHub App** hanya pada repository website Tani Code (prinsip *least privilege*, jangan pilih "All repositories").
4. Pilih repository Tani Code dan pilih branch `main`.
5. Pages CMS akan otomatis mendeteksi `.pages.yml` dan menampilkan menu:
   - **Products** (`content/products/`)
   - **Journal Posts** (`content/posts/`)
   - **Announcements** (`content/announcements/`)
   - **Academy Programs** (`content/academy/`)
   - **Site Settings** (`data/site-settings.json`)
   - **Services** (`data/services.json`)
   - **About Page Content** (`content/pages/about.json`)
   - **Community Page Content** (`content/pages/community.json`)
   - **Media**: `Product Images`, `Journal Images`, `Academy Images`, `Brand Media`

---

## 3. Uji Edit Pertama (Wajib Dilakukan Pemilik)

1. Buka **Site Settings** di Pages CMS.
2. Isi **Official Contact Email** atau perbarui sedikit **Footer Description**, lalu klik **Save**.
3. Periksa riwayat commit di GitHub (`git log` atau halaman Commits GitHub):
   - Pastikan commit baru muncul di `main`.
   - Pastikan key `brandName`, `positioning`, `primarySlogan`, dan `supportingSlogan` di `data/site-settings.json` tetap utuh (`merge: true` bekerja).
4. Buka **Products** -> pilih `Tani POS` -> simpan tanpa mengubah struktur -> pastikan `workflowSteps` tetap utuh.
5. Pastikan **Cloudflare Workers Builds** otomatis memicu build baru setelah commit masuk.

---

## 4. Aturan Aman Mengelola Konten

- **Draf sebelum terbit**: Gunakan `draft` saat menulis artikel, produk, atau pengumuman baru; ubah ke `published` hanya jika sudah siap tampil publik.
- **Dilarang mengunggah biner aplikasi ke Media**: Media dibatasi hanya untuk gambar (`png`, `jpg`, `jpeg`, `webp`, `svg`). File `.apk`, `.exe`, `.msi`, atau `.zip` wajib diunggah ke **GitHub Releases**.
- **Validasi otomatis**: Setiap build menjalankan `npm run validate:content`. Jika slug duplikat atau URL salah format, build akan berhenti dengan pesan kesalahan yang jelas sebelum menimpa situs produksi.
