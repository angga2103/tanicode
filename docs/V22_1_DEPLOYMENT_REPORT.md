# Deployment Report — Tani Code Website V2.2.1

Tanggal laporan: 2026-12-05  
Status keseluruhan: **LIVE & END-TO-END VERIFIED (GitHub + Pages CMS + Cloudflare Workers Builds)**

---

## 1. Repository URL
- `https://github.com/angga2103/tanicode.git` (`https://github.com/angga2103/tanicode`)
- Visibilitas: Public

## 2. Branch Produksi
- `main` (`defaultBranchRef` di GitHub)

## 3. Git Status
- Bersih dan sinkron dengan `origin/main` setelah menarik commit Pages CMS dan menyelaraskan nama Worker.

## 4. Commit Terakhir
- `f2e5690` — `chore: align wrangler worker name to tanicode`
- `2f2dcf4` — `Update data/site-settings.json (via Pages CMS)` (2026-12-05 11:55:57 +0700)
- `e1b3189` — `docs: add V2.2.1 deployment report and owner operations guide`
- `31561fb` — `Initial commit: Tani Code Website V2.2`

## 5. Push Status
- **Berhasil & Terverifikasi** (`git push origin main`, tanpa `--force`).

## 6. Security Pre-Push Result
- `.gitignore` mengecualikan `node_modules/`, `dist/`, `.env*`, `*.pem`, `*.key`, `.wrangler/`.
- Pemindaian file rahasia, pola token, dan file biner di `public/`: **0 temuan**.
- Status 2FA GitHub: tidak dapat dibaca via API token CLI (`two_factor_authentication: null`); pemilik tetap disarankan memastikan 2FA aktif di `https://github.com/settings/security`.

## 7. Pages CMS Connection Status
- **VERIFIED & CONNECTED** — `https://app.pagescms.org/github/angga2103/tanicode/main` terhubung resmi ke repository `angga2103/tanicode` branch `main`.

## 8. CMS Collection Verification
- Seluruh **8 koleksi/file** (`Products`, `Journal Posts`, `Announcements`, `Academy Programs`, `Site Settings`, `Services`, `About Page Content`, `Community Page Content`) dan **4 media library** (`Product Images`, `Journal Images`, `Academy Images`, `Brand Media`) terbaca utuh di UI Pages CMS.

## 9. First Save Test Result
- **VERIFIED** — Pemilik mengedit `Site Settings` melalui Pages CMS (`contactEmail: "admin@tanicode.com"`, `whatsappNumber: "6281775700114"`) dan menyimpan langsung ke `main`.
- Verifikasi `settings.content.merge: true`: field internal yang tidak ditampilkan di formulir CMS (`brandName`, `positioning`, `primarySlogan`, `supportingSlogan`, `location`) tetap utuh 100% di `data/site-settings.json`.

## 10. GitHub Commit Verification
- **VERIFIED** — Commit `2f2dcf46fccfdb6dfb631f2b989fded6f9084381` (`Update data/site-settings.json (via Pages CMS)`) hanya mengubah `data/site-settings.json` (`1 file changed, 4 insertions(+), 4 deletions(-)`).

## 11. Cloudflare Worker Name
- `tanicode` (diselaraskan pada `wrangler.jsonc` melalui commit `f2e5690`).

## 12. Cloudflare Git Connection Status
- **VERIFIED & CONNECTED** — Terhubung ke `angga2103/tanicode` branch `main` pada Cloudflare Workers & Pages.

## 13. Build Configuration
- **Worker name**: `tanicode`
- **Production branch**: `main`
- **Build command**: `npm run build` (otomatis menjalankan `scripts/validate-content.mjs` lalu `vite build`)
- **Deploy command**: `npx wrangler deploy`
- **Assets directory (`wrangler.jsonc`)**: `./dist`
- **SPA fallback (`wrangler.jsonc`)**: `not_found_handling: "single-page-application"`
- **Preview URL**: `*-tanicode.rayyan-kontak.workers.dev` (aktif)

## 14. Initial Deployment Status
- **VERIFIED (Ready)** — Build dan deployment berhasil di Cloudflare Workers Builds.

## 15. Public Website URL
- **https://tanicode.rayyan-kontak.workers.dev**

## 16. Direct-Route Test Results (Produksi Live)
Diperiksa pada `2026-12-05T04:58:46Z` menggunakan HTTP GET langsung dan Google Chrome Headless (CDP) dengan hard reload:

| Rute | HTTP Status | Rendered `<h1>` | Overflow | Console Errors |
| --- | --- | --- | --- | --- |
| `/` | 200 OK | Teknologi yang membumi, dibangun untuk pekerjaan nyata. | Tidak | 0 |
| `/produk` | 200 OK | Katalog produk Tani Code | Tidak | 0 |
| `/produk/tani-pos` | 200 OK | Tani POS | Tidak | 0 |
| `/produk/school-management` | 200 OK | Sistem Manajemen Sekolah & Pesantren | Tidak | 0 |
| `/jurnal/mengapa-kami-mulai-dari-alur-kerja-bukan-fitur` | 200 OK | Mengapa kami memulai pengembangan dari alur kerja lapangan, bukan daftar fitur | Tidak | 0 |
| `/akademi` | 200 OK | Akademi Tani Code: belajar teknologi lewat praktik yang membumi. | Tidak | 0 |
| `/tentang` | 200 OK | Membumi di akar, jelas di kode. | Tidak | 0 |
| `/komunitas` | 200 OK | Belajar dan membangun teknologi tidak harus berjalan sendiri. | Tidak | 0 |
| `/kontak` | 200 OK | Mari mulai dari percakapan yang jelas. | Tidak | 0 |
| `/halaman-tidak-ada` | 200 OK | Halaman yang Anda cari tidak tersedia. | Tidak | 0 |

## 17. End-to-End Publishing Test
- **VERIFIED** (`Pages CMS -> GitHub commit 2f2dcf4 -> Cloudflare Workers Builds -> https://tanicode.rayyan-kontak.workers.dev`):
  - Footer publik menampilkan tautan `mailto:admin@tanicode.com` (`footerHasEmail: true`).
  - Footer publik menampilkan tautan `https://wa.me/6281775700114` (`footerHasWhatsApp: true`).
  - Halaman `/kontak` (setelah hard reload `ignoreCache: true`) menampilkan `admin@tanicode.com` dan tombol formulir otomatis beralih ke **`Kirim lewat email`**.

## 18. Remaining Manual Tasks
- Opsional: Pastikan 2FA GitHub aktif di `https://github.com/settings/security`.
- Opsional: Hubungkan custom domain resmi (misalnya `tanicode.com`) melalui tab **Domains -> Add Domain** di Cloudflare Worker `tanicode` saat domain siap.

## 19. Known Issues
- Tidak ada kendala teknis aktif. Seluruh alur publikasi, validasi konten, SPA fallback, dan tampilan visual berjalan normal.

## 20. Exact Next Action Required from Owner
- Tidak ada tindakan wajib lagi untuk V2.2.1 — website sudah live dan siap dikelola harian melalui **Pages CMS** mengikuti `docs/OWNER_OPERATIONS_GUIDE.md`.
