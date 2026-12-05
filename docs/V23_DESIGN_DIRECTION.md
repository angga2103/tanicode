# V2.3 Page-Specific Design Direction — Tani Code

Dokumen ini merangkum arah peningkatan V2.3 berbasis 5 skill terpasang (`tani-code-brand-design`, `designing-beautiful-websites`, `ui-ux-pro-max`, `frontend-design`, `website-character-and-motion`) tanpa merusak identitas *Living Systems*.

---

## Arah Peningkatan per Halaman

1. **Homepage — Brand Experience**:
   - Skala display `var(--text-display)` pada headline utama + *kicker dot* Olive yang membumi.
   - Manifesto band diperkuat dengan garis vertikal editorial (`border-left: 3px solid var(--color-olive)`).
   - Etalase produk menampilkan jumlah fokus modul dan platform; pilar ekosistem diberi penanda `Ruang 01–03`.
2. **Product Detail — Product Confidence**:
   - Menambahkan **Readiness Summary Strip** 4 kolom (`Status`, `Platform`, `Lisensi & biaya`, `Rilis saat ini`) tepat di bawah header produk agar keterbukaan spesifikasi langsung terbaca di atas fold.
3. **Academy — Structured Learning Platform**:
   - Menambahkan **Learning Pathway Bar** interaktif (`Tahap 01 -> Tahap 02 -> Tahap 03`) yang memperlihatkan alur progresi kurikulum dan tersinkron dengan tab WAI-ARIA.
4. **Journal — Technology Publication**:
   - Menambahkan **Featured Editorial Lead** pada indeks Jurnal saat filter `Semua` aktif.
   - Menambahkan **Daftar Isi Otomatis** (`Di dalam catatan ini`) dari heading `##` Markdown + penyesuaian tipografi baca `1.0625rem` / `1.85`.
5. **About — Grounded Studio Philosophy**:
   - Menambahkan **Two-Root Diptych** (`Akar 01: Tani` & `Akar 02: Code`) untuk menegaskan identitas studio teknologi profesional (bukan situs pertanian).
6. **Contact — Frictionless Conversion**:
   - Menampilkan **Kanal Komunikasi Langsung** (email & WhatsApp dinamis dari `data/site-settings.json` Pages CMS) sebagai tautan klik-langsung di sebelah formulir tervalidasi.
