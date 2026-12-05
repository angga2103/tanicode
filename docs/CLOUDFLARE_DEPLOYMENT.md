# Cloudflare Workers Static Assets & Builds Deployment Guide

Panduan konfigurasi dan deployment **Tani Code Website V2.2** pada **Cloudflare Workers Static Assets** dengan CI/CD **Cloudflare Workers Builds** (target biaya hosting `$0/bulan` dalam batas paket gratis).

Referensi resmi:
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/ci-cd/

> **Catatan Status**: Konfigurasi `wrangler.jsonc` dan build produksi lokal telah disiapkan dan diverifikasi di repository ini. Koneksi akun Cloudflare serta deployment aktual ke domain publik perlu dilakukan oleh pemilik akun Cloudflare mengikuti langkah di bawah.

---

## 1. Konfigurasi Proyek (`wrangler.jsonc`)

File `wrangler.jsonc` di root repository telah dikonfigurasi dalam mode **static-only** (tanpa script `main` agar tidak memicu eksekusi Worker untuk permintaan aset statis):

```jsonc
{
  "name": "tani-code-website",
  "compatibility_date": "2026-12-05",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

- **`directory: "./dist"`**: sesuai output default `vite build`.
- **`not_found_handling: "single-page-application"`**: memastikan akses langsung ke `/produk/tani-pos`, `/jurnal/...`, `/akademi`, dll. otomatis mengembalikan `index.html` dengan status `200 OK` sehingga router SPA React menangani halaman tanpa error 404 server.

---

## 2. Menghubungkan Cloudflare Workers Builds ke GitHub

1. Masuk ke **Cloudflare Dashboard** -> menu **Workers & Pages** -> klik **Create**.
2. Pilih tab **Workers** -> pilih **Connect with Git** (GitHub).
3. Otorisasi aplikasi Cloudflare pada repository website Tani Code saja.
4. Atur konfigurasi build:
   - **Project / Worker name**: `tani-code-website`
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
   - **Root directory**: `/` (biarkan kosong/default)
5. **Preview deployments**: aktifkan untuk branch non-produksi agar perubahan kode/desain dapat ditinjau terlebih dahulu tanpa menimpa produksi (`main`).
6. Klik **Save and Deploy**.

---

## 3. Alur Publikasi Otomatis (Pages CMS -> GitHub -> Cloudflare)

1. Pemilik mengedit produk, jurnal, akademi, atau pengaturan di **Pages CMS** (`https://app.pagescms.org/`).
2. Pages CMS melakukan commit ke branch `main` di GitHub.
3. **Cloudflare Workers Builds** otomatis mendeteksi commit baru, menjalankan `npm run build` (termasuk `prebuild` validasi konten `scripts/validate-content.mjs`), lalu men-deploy folder `dist/` ke **Cloudflare Workers Static Assets**.

---

## 4. Kontrol Biaya & Batas Paket Gratis (Workers Free Plan)

Berdasarkan dokumentasi resmi Cloudflare Workers Static Assets:
- **Permintaan aset statis**: Gratis & tidak terbatas (*unlimited*).
- **Bandwidth / egress**: Gratis.
- **Batas jumlah file statis**: hingga 20.000 file per versi Worker.
- **Batas ukuran per file**: maksimal 25 MiB (berkas aplikasi APK/EXE tidak boleh dimasukkan ke sini — gunakan **GitHub Releases**).
- **Tanpa `main` script & tanpa `run_worker_first`**: mencegah pemakaian kuota eksekusi Worker yang tidak diperlukan.

---

## 5. Verifikasi Pasca-Deployment

Setelah deployment pertama selesai pada URL `*.workers.dev` atau custom domain:
1. Buka `/` dan pastikan font lokal serta diagram *Living Systems* tampil penuh.
2. Buka langsung URL dalam (deep link) seperti `/produk/tani-pos` dan `/jurnal/mengapa-kami-mulai-dari-alur-kerja-bukan-fitur` dengan hard refresh (`Ctrl+Shift+R`) untuk memastikan SPA fallback bekerja tanpa 404.
3. Buka `/halaman-tidak-ada` untuk memastikan halaman `NotFoundPage` React tampil rapi.
4. Hubungkan custom domain resmi di tab **Settings -> Domains & Routes** pada Worker terkait.
